// 首页海图：一艘纸船，五座岛，十个浮标，几只漂流瓶。
// 内容全部读自页面里的 #index 目录，这里只负责把它们摆到海上。
import {
  BufferGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide, EdgesGeometry,
  ExtrudeGeometry, Float32BufferAttribute, Fog, Group, HemisphereLight, InstancedMesh, LineBasicMaterial, LineLoop,
  LineSegments, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PCFShadowMap, PerspectiveCamera, Plane,
  PlaneGeometry, Quaternion, Raycaster, RingGeometry, Scene, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from 'three';
import { LAND, coast, seeded } from '../lib/coast';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const TAU = Math.PI * 2;
const INK = 0x1d2430;
const MAGENTA = 0xb3187c;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 820px)');

/* ---------- 目的地：文字来自页面，位置和形状在这里 ---------- */

const PLACES = {
  agent: { x: -21, z: -9, radius: 8.6, seed: 11, levels: 6 },
  'memory-rag': { x: 15, z: -17, radius: 7.4, seed: 23, levels: 5, archipelago: true },
  'harness-infra': { x: 31, z: 6, radius: 5.8, seed: 37, levels: 7 },
  'geo-product': { x: 7, z: 17, radius: 7, seed: 58, levels: 4 },
  handbook: { x: -23, z: 19, radius: 6.6, seed: 71, levels: 3, archipelago: true },
  'open-source': { x: -40, z: 1, radius: 6 },
};

const readSection = (section) => ({
  id: section.dataset.isle,
  port: section.dataset.port,
  title: $('h3', section).textContent,
  href: $('h3 a', section).getAttribute('href'),
  description: $('p', section).textContent,
  items: $$('li a', section).map((link) => ({ title: link.textContent, href: link.getAttribute('href'), ...link.dataset })),
});

const sections = $$('#index [data-isle]').map(readSection);
const destinations = sections.filter((section) => PLACES[section.id]).map((section) => ({ ...section, ...PLACES[section.id], reefs: [], lamps: [] }));
const islands = destinations.filter((place) => place.levels);
const openSource = destinations.find((place) => place.id === 'open-source');
const letters = sections.find((section) => section.id === 'x').items;

/* ---------- 场景 ---------- */

const canvas = $('#chart');
const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
const scene = new Scene();
scene.background = new Color(0xdcecef);
scene.fog = new Fog(0xdcecef, 75, 130);
const camera = new PerspectiveCamera(30, 1, 1, 260);
scene.add(new HemisphereLight(0xffffff, 0xb9cbd2, 2.1));
const sun = new DirectionalLight(0xfff3dc, 2.1);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 120 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

// 纸白和洋红略带自发光，背光面不会发灰
const GLOW = { [MAGENTA]: 0x5c0a3e, 0xffffff: 0x6a6e72 };
const paint = (color, options = {}) => new MeshLambertMaterial({ color, ...(GLOW[color] && !options.map && { emissive: GLOW[color] }), ...options });
const solid = (geometry, material, y = 0) => {
  const mesh = new Mesh(geometry, material);
  mesh.position.y = y;
  mesh.castShadow = true;
  return mesh;
};
const clickable = [];
const onClick = (meshes, action) => meshes.forEach((mesh) => { mesh.userData = action; clickable.push(mesh); });

/* ---------- 印在海面上的内容：经纬线、水深、罗经花、海域名 ---------- */

const SEA = { width: 150, height: 112 };
const WATERS = [
  { name: '脏数据洋', x: -4, z: -24, size: 2.1, turn: -0.1 },
  { name: '权限海峡', x: 23.5, z: -5.5, size: 1.35, turn: 0.5 },
  { name: '幻觉湾', x: -9, z: 9.5, size: 1.4, turn: -0.12 },
  { name: '准确率浅滩', x: 27, z: 19.5, size: 1.4, turn: 0.08 },
  { name: '开源海', x: -38, z: 2, size: 2, turn: 0 },
];
const ROSES = [{ x: -3, z: -1, radius: 5.6 }, { x: 48, z: -26, radius: 7 }];

function printSea() {
  const sheet = document.createElement('canvas');
  sheet.width = Math.min(4096, renderer.capabilities.maxTextureSize);
  sheet.height = Math.round((sheet.width * SEA.height) / SEA.width);
  const pen = sheet.getContext('2d');
  const scale = sheet.width / SEA.width;
  const X = (x) => (x + SEA.width / 2) * scale;
  const Y = (z) => (z + SEA.height / 2) * scale;
  const unit = sheet.width / 4096;

  pen.fillStyle = '#dcecef';
  pen.fillRect(0, 0, sheet.width, sheet.height);

  pen.strokeStyle = '#1d243038';
  pen.lineWidth = 2 * unit;
  pen.beginPath();
  for (let x = -70; x <= 70; x += 14) { pen.moveTo(X(x), 0); pen.lineTo(X(x), sheet.height); }
  for (let z = -56; z <= 56; z += 14) { pen.moveTo(0, Y(z)); pen.lineTo(sheet.width, Y(z)); }
  pen.stroke();

  // 水深数字：离岸越远越深，避开罗经花和海域名
  const taken = [
    ...ROSES.map((rose) => [rose.x, rose.z, rose.radius + 1.4]),
    ...WATERS.flatMap((water) => [-1, 0, 1].map((side) => [water.x + side * water.size * 2.2, water.z, 3.6])),
  ];
  const random = seeded(5);
  pen.fillStyle = '#1d2430a8';
  pen.textAlign = 'center';
  for (let i = 0; i < 620; i++) {
    const x = (random() - 0.5) * SEA.width;
    const z = (random() - 0.5) * SEA.height;
    const offshore = Math.min(...islands.map((isle) => Math.hypot(x - isle.x, z - isle.z) - isle.radius));
    if (offshore < 3 || taken.some(([tx, tz, gap]) => Math.hypot(tx - x, tz - z) < gap)) continue;
    taken.push([x, z, 3.4]);
    pen.font = `italic 500 ${(26 + Math.floor(random() * 4)) * unit}px "Chart Numerals", serif`;
    pen.fillText(Math.round(offshore * 3.1 + random() * 9), X(x), Y(z));
  }

  // 等深线
  pen.strokeStyle = '#3f86a6';
  for (const isle of islands) {
    for (const [offset, width] of [[4.2, 2.5], [7.5, 1.6]]) {
      pen.lineWidth = width * unit;
      pen.beginPath();
      for (let i = 0; i <= 120; i++) {
        const angle = (i / 120) * TAU;
        const r = isle.radius + offset + coast(isle.seed, angle) * isle.radius * 0.7;
        pen.lineTo(X(isle.x + Math.cos(angle) * r), Y(isle.z + Math.sin(angle) * r));
      }
      pen.stroke();
    }
  }

  // 罗经花
  for (const rose of ROSES) {
    const r = rose.radius * scale;
    pen.save();
    pen.translate(X(rose.x), Y(rose.z));
    pen.strokeStyle = pen.fillStyle = '#b3187c';
    for (const [size, width] of [[1, 4], [0.9, 2], [0.62, 2]]) {
      pen.lineWidth = width * unit;
      pen.beginPath();
      pen.arc(0, 0, r * size, 0, TAU);
      pen.stroke();
    }
    for (let degree = 0; degree < 360; degree += 2) {
      const major = degree % 10 === 0;
      pen.save();
      pen.rotate((degree * Math.PI) / 180);
      pen.lineWidth = (major ? 3 : 1.5) * unit;
      pen.beginPath();
      pen.moveTo(0, -r);
      pen.lineTo(0, -r * (major ? 0.92 : 0.955));
      pen.stroke();
      if (degree % 30 === 0) {
        pen.font = `italic 500 ${r * 0.095}px "Chart Numerals", serif`;
        pen.fillText(degree, 0, -r * 1.04);
      }
      pen.restore();
    }
    for (let i = 0; i < 8; i++) {
      const tip = -r * (i % 2 ? 0.5 : 0.86);
      pen.save();
      pen.rotate((i * Math.PI) / 4);
      pen.lineWidth = 2.5 * unit;
      for (const side of [1, -1]) {
        pen.beginPath();
        pen.moveTo(0, tip);
        pen.lineTo(side * r * 0.075, -r * 0.09);
        pen.lineTo(0, 0);
        if (side > 0) pen.fill(); else pen.stroke();
      }
      pen.restore();
    }
    pen.restore();
  }

  // 海域名用斜体，陆地名用正体，这是海图的制图惯例
  pen.fillStyle = '#1f6f93';
  for (const water of WATERS) {
    pen.save();
    pen.translate(X(water.x), Y(water.z));
    pen.rotate(water.turn);
    pen.transform(1, 0, -0.22, 1, 0, 0);
    pen.font = `900 ${water.size * scale}px "Chart Serif", serif`;
    pen.letterSpacing = `${water.size * scale * 0.5}px`;
    pen.fillText(water.name, 0, 0);
    pen.restore();
  }

  const texture = new CanvasTexture(sheet);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const sea = new Mesh(new PlaneGeometry(SEA.width, SEA.height).rotateX(-Math.PI / 2), paint(0xffffff, { map: texture }));
  sea.receiveShadow = true;
  scene.add(sea);
}

/* ---------- 剪纸岛屿 ---------- */

const outline = (seed, radius, x, z) => {
  const shape = new Shape();
  for (let i = 0; i <= 84; i++) {
    const angle = (i / 84) * TAU;
    const r = radius * (1 + coast(seed, angle));
    shape[i ? 'lineTo' : 'moveTo'](x + Math.cos(angle) * r, -(z + Math.sin(angle) * r));
  }
  return shape;
};

function stackLand(group, isle, { x, z, radius, seed, levels }) {
  for (const [spread, color, y] of [[1.36, 0xb9dcec, 0.03], [1.19, 0x8ec8e4, 0.09]]) {
    const shoal = new Mesh(new ShapeGeometry(outline(seed, radius * spread, x, z)), paint(color));
    shoal.rotation.x = -Math.PI / 2;
    shoal.position.y = y;
    shoal.receiveShadow = true;
    group.add(shoal);
  }
  const random = seeded(seed + 3);
  const lean = { x: (random() - 0.5) * 0.1 * radius, z: (random() - 0.5) * 0.1 * radius };
  const terraces = [];
  let y = 0.1;
  for (let level = 0; level < levels; level++) {
    const depth = level ? 0.52 : 0.24;
    const terrace = { x: x + lean.x * level, z: z + lean.z * level, radius: radius * (1 - level * (0.86 / levels)) };
    const shape = outline(seed, terrace.radius, terrace.x, terrace.z);
    const layer = new Mesh(new ExtrudeGeometry(shape, { depth, bevelEnabled: false }), paint(new Color(LAND[Math.min(level, 6)]).getHex()));
    layer.rotation.x = -Math.PI / 2;
    layer.position.y = y;
    layer.castShadow = layer.receiveShadow = true;
    onClick([layer], { sailTo: isle });
    y += depth;
    const contour = new LineLoop(
      new BufferGeometry().setFromPoints(shape.getPoints().map((point) => new Vector3(point.x, y + 0.012, -point.y))),
      new LineBasicMaterial({ color: 0x5b4416, transparent: true, opacity: 0.55 }),
    );
    group.add(layer, contour);
    terraces.push({ ...terrace, y });
  }
  return terraces;
}

/* ---------- 灯塔：一座对应一篇文章 ---------- */

const lamps = [];
const towerShape = new CylinderGeometry(0.13, 0.21, 1.15, 14);
const bandShape = new CylinderGeometry(0.172, 0.186, 0.24, 14);
const lanternShape = new CylinderGeometry(0.12, 0.12, 0.2, 12);
const roofShape = new ConeGeometry(0.23, 0.26, 14);
const beamShape = new ConeGeometry(0.85, 5, 20, 1, true).translate(0, -2.5, 0).rotateZ(Math.PI / 2);

function buildLighthouse(group, isle, position, item) {
  const tower = solid(towerShape, paint(0xffffff), 0.57);
  const band = solid(bandShape, paint(MAGENTA), 0.52);
  const lantern = solid(lanternShape, new MeshBasicMaterial({ color: 0xfff3b0 }), 1.24);
  const roof = solid(roofShape, paint(MAGENTA), 1.46);
  const beam = new Mesh(beamShape, new MeshBasicMaterial({ color: 0xffe45c, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide }));
  beam.position.y = 1.24;
  const model = new Group().add(tower, band, lantern, roof, beam);
  model.position.set(position.x, position.y, position.z);
  group.add(model);
  const lamp = { model, beam, item, glow: 0, lit: false, top: new Vector3(isle.x + position.x, position.y + 2.4, isle.z + position.z) };
  onClick([tower, band, roof], { lamp });
  lamps.push(lamp);
  isle.lamps.push(lamp);
}

for (const isle of islands) {
  const group = new Group();
  group.position.set(isle.x, 0, isle.z);
  scene.add(group);
  const { radius, seed, levels } = isle;
  const parts = isle.archipelago
    ? [[-0.28, 0.1, 0.66, levels], [0.62, -0.38, 0.4, Math.max(2, levels - 2)], [0.5, 0.62, 0.28, 2]]
    : [[0, 0, 1, levels]];
  const lands = parts.map(([x, z, size, height], index) => {
    const land = { x: x * radius, z: z * radius, radius: size * radius, seed: seed + index * 13, levels: height };
    isle.reefs.push({ x: isle.x + land.x, z: isle.z + land.z, radius: land.radius });
    return { ...land, terraces: stackLand(group, isle, land) };
  });
  const order = isle.archipelago ? [0, 0, 1, 0, 2] : [0];
  isle.items.slice(0, 12).forEach((item, index) => {
    const land = lands[order[index % order.length]];
    const level = (index * 2 + 1) % land.terraces.length;
    const terrace = land.terraces[level];
    const angle = index * 2.4 + seed;
    const middle = (terrace.radius + (land.terraces[level + 1]?.radius ?? 0)) / 2;
    const r = middle * (1 + coast(land.seed, angle) * 0.95);
    buildLighthouse(group, isle, { x: terrace.x + Math.cos(angle) * r, y: terrace.y, z: terrace.z + Math.sin(angle) * r }, item);
  });
  isle.height = lands[0].terraces.at(-1).y;
}

/* ---------- 浮标（开源项目）和漂流瓶（X 帖子） ---------- */

const buoys = openSource.items.map((item, index) => {
  const height = 0.7 + Number(item.merged) * 0.085;
  const base = solid(new CylinderGeometry(0.62, 0.78, 0.42, 18), paint(0xe23b2e), 0.25);
  const mast = solid(new CylinderGeometry(0.09, 0.36, height, 10), paint(index % 2 ? 0x1f9a5b : 0xe23b2e), 0.45 + height / 2);
  const top = solid(new SphereGeometry(0.17, 12, 10), paint(0xffffff), 0.55 + height);
  onClick([base, mast, top], { href: item.href });
  const model = new Group().add(base, mast, top);
  model.position.set(-46 + (index % 3) * 6.2 + (index % 2) * 1.4, 0, -8 + Math.floor(index / 3) * 6 + (index % 3) * 1.2);
  scene.add(model);
  return { model, item, height };
});

const bottles = letters.map((letter, index) => {
  const glass = paint(0x5fb38f, { transparent: true, opacity: 0.85 });
  const parts = [
    solid(new CylinderGeometry(0.3, 0.3, 0.95, 14), glass),
    solid(new CylinderGeometry(0.12, 0.2, 0.4, 12), glass, 0.66),
    solid(new CylinderGeometry(0.13, 0.13, 0.16, 10), paint(0xa8713a), 0.92),
    solid(new CylinderGeometry(0.13, 0.13, 0.7, 8), paint(0xffffff)),
  ];
  onClick(parts, { letter });
  const model = new Group().add(...parts);
  const [x, z] = [[2, 7], [-12, -19], [24, -27], [19, 9], [-9, 25]][index];
  model.position.set(x, 0.25, z);
  model.rotation.z = 1.15;
  scene.add(model);
  return model;
});

/* ---------- 纸船 ---------- */

const boat = new Group();
const hull = new Group();
const flag = new Mesh(new ShapeGeometry(new Shape([new Vector2(0, 0), new Vector2(-0.75, 0.2), new Vector2(0, 0.42)])), paint(MAGENTA, { side: DoubleSide }));
{
  const point = {
    bow: [1.7, 0.95, 0], stern: [-1.7, 0.95, 0], left: [0, 0.62, 0.66], right: [0, 0.62, -0.66],
    keelFront: [0.95, 0, 0], keelBack: [-0.95, 0, 0], keelLeft: [0, 0.02, 0.3], keelRight: [0, 0.02, -0.3],
    peak: [0, 1.85, 0], sailFront: [0.82, 0.5, 0], sailBack: [-0.82, 0.5, 0], sailLeft: [0, 0.5, 0.36], sailRight: [0, 0.5, -0.36],
  };
  const folds = [
    'bow keelFront left', 'keelFront keelLeft left', 'keelLeft keelBack left', 'keelBack stern left',
    'bow right keelFront', 'keelFront right keelRight', 'keelRight right keelBack', 'keelBack right stern',
    'peak sailLeft sailFront', 'peak sailBack sailLeft', 'peak sailFront sailRight', 'peak sailRight sailBack',
    'keelFront keelBack keelLeft', 'keelFront keelRight keelBack',
  ];
  const paper = new BufferGeometry();
  paper.setAttribute('position', new Float32BufferAttribute(folds.flatMap((fold) => fold.split(' ').flatMap((name) => point[name])), 3));
  paper.computeVertexNormals();
  const body = solid(paper, paint(0xffffff, { side: DoubleSide, flatShading: true }));
  const creases = new LineSegments(new EdgesGeometry(paper, 8), new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.6 }));
  const pole = solid(new CylinderGeometry(0.022, 0.022, 0.6), paint(INK), 1.98);
  flag.position.y = 1.82;
  hull.add(body, creases, pole, flag);
  boat.add(hull);
  boat.scale.setScalar(1.35);
  boat.position.set(3, 0, 3.5);
  scene.add(boat);
}

/* ---------- 航迹：洋红虚线和尾流 ---------- */

const TRACK = 150;
const track = new InstancedMesh(new PlaneGeometry(0.75, 0.14).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: MAGENTA }), TRACK);
track.frustumCulled = false;
const hidden = new Matrix4().makeScale(0, 0, 0);
for (let i = 0; i < TRACK; i++) track.setMatrixAt(i, hidden);
scene.add(track);
let dashes = 0;
const lastDash = boat.position.clone();

const ripples = Array.from({ length: 14 }, () => {
  const ripple = new Mesh(new RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
  ripple.position.y = 0.13;
  ripple.visible = false;
  scene.add(ripple);
  return { ripple, age: 9 };
});
let rippleIndex = 0;
let lastRipple = 0;

/* ---------- 标签 ---------- */

const labels = [];
const addLabel = (kind, content, position) => {
  const element = document.createElement('div');
  element.className = `label ${kind}`;
  element.append(content);
  $('#labels').append(element);
  const label = { element, position, visible: true };
  labels.push(label);
  return label;
};
for (const isle of islands) {
  const button = document.createElement('button');
  button.type = 'button';
  button.tabIndex = -1; // 底部地名栏提供同样的键盘操作
  button.textContent = isle.port;
  button.addEventListener('click', () => sailTo(isle));
  addLabel('island', button, new Vector3(isle.x, isle.height + 2.1, isle.z));
}
for (const { model, item, height } of buoys) addLabel('buoy', `${item.label} ${item.merged}`, new Vector3(model.position.x, height + 1.5, model.position.z));
const hint = addLabel('hint', '按住海面，纸船就往那儿开', new Vector3());
const tip = addLabel('tip', '', new Vector3());
tip.visible = false;
const floating = new Set([hint.element, tip.element]); // 提示和标题不能被屏幕边缘切掉

/* ---------- 卡片、地名栏和目录 ---------- */

const sheet = $('#sheet');
const index = $('#index');
const openButton = $('#open-index');
const external = (href) => href.startsWith('http');
const makeLink = ({ title, href }) => {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = title;
  if (external(href)) Object.assign(link, { target: '_blank', rel: 'noopener noreferrer' });
  return link;
};
const follow = (href) => (external(href) ? window.open(href, '_blank', 'noopener') : location.assign(href));

let shown = null;
let moved = false;
let route = null;
let holdSheetUntil = 0;

function showSheet(place) {
  if (shown === place) return;
  shown = place;
  $$('#ports button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.port === place?.id)));
  sheet.classList.toggle('open', Boolean(place));
  if (!place) return;
  const heading = document.createElement('h2');
  heading.append(place.href ? makeLink(place) : place.title);
  const description = document.createElement('p');
  description.textContent = place.description;
  const list = document.createElement('ul');
  place.items.forEach((item, i) => {
    const link = makeLink(item);
    const lamp = place.lamps?.[i];
    if (lamp) {
      const light = (on) => () => { lamp.lit = on; };
      link.addEventListener('pointerenter', light(true));
      link.addEventListener('pointerleave', light(false));
      link.addEventListener('focus', light(true));
      link.addEventListener('blur', light(false));
    }
    const row = document.createElement('li');
    row.append(link);
    list.append(row);
  });
  sheet.replaceChildren(heading, description, list);
  sheet.scrollTop = 0;
}

const setMoved = () => {
  if (moved) return;
  moved = true;
  hint.element.classList.add('gone');
  $('#title').classList.add('small');
};

function sailTo(place) {
  setMoved();
  const angle = Math.atan2(boat.position.z - place.z, boat.position.x - place.x);
  route = { place, x: place.x + Math.cos(angle) * (place.radius + 3.2), z: place.z + Math.sin(angle) * (place.radius + 3.2) };
}

function openBottle(letter) {
  showSheet({ title: '捞到一只漂流瓶', description: letter.note, items: [letter] });
  holdSheetUntil = performance.now() + 9000;
}

$('#ports').addEventListener('click', (event) => {
  const place = destinations.find(({ id }) => id === event.target.dataset.port);
  if (place) sailTo(place);
});

const toggleIndex = (open) => {
  index.classList.toggle('open', open);
  openButton.setAttribute('aria-expanded', String(open));
  (open ? index : openButton).focus({ preventScroll: true });
};
const indexOpen = () => index.classList.contains('open');
openButton.addEventListener('click', () => toggleIndex(true));
$('#close-index').addEventListener('click', () => toggleIndex(false));
if (location.hash === '#posts') toggleIndex(true); // 旧链接 /#posts 指向首页的文章列表

/* ---------- 操作：按住海面、方向键、点击物体 ---------- */

const raycaster = new Raycaster();
const water = new Plane(new Vector3(0, 1, 0), 0);
const pointer = new Vector2();
const aim = new Vector3();
const press = { active: false, at: 0, x: 0, y: 0 };
const keys = new Set();
const KEYS = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down' };

const setPointer = (event) => pointer.set((event.clientX / innerWidth) * 2 - 1, 1 - (event.clientY / innerHeight) * 2);
const pick = () => {
  raycaster.setFromCamera(pointer, camera);
  return raycaster.intersectObjects(clickable, false)[0]?.object.userData;
};

let hovered = null;
const hover = (lamp) => {
  if (hovered === lamp) return;
  if (hovered) hovered.lit = false;
  hovered = lamp;
  tip.visible = Boolean(lamp);
  if (!lamp) return;
  lamp.lit = true;
  tip.element.textContent = lamp.item.title;
  tip.position.copy(lamp.top);
};

canvas.addEventListener('pointerdown', (event) => {
  setPointer(event);
  Object.assign(press, { active: true, at: event.timeStamp, x: event.clientX, y: event.clientY });
  route = null;
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointermove', (event) => {
  setPointer(event);
  if (press.active || event.pointerType !== 'mouse') return;
  const target = pick();
  canvas.style.cursor = target ? 'pointer' : '';
  hover(target?.lamp ?? null);
});
canvas.addEventListener('pointerleave', () => hover(null));
canvas.addEventListener('pointercancel', () => { press.active = false; });
canvas.addEventListener('pointerup', (event) => {
  press.active = false;
  const tapped = event.timeStamp - press.at < 260 && Math.hypot(event.clientX - press.x, event.clientY - press.y) < 8;
  const target = tapped && pick();
  if (!target) return;
  if (target.lamp) follow(target.lamp.item.href);
  else if (target.href) follow(target.href);
  else if (target.sailTo) sailTo(target.sailTo);
  else if (target.letter) openBottle(target.letter);
});
addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && indexOpen()) return toggleIndex(false);
  const direction = KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
  if (!direction || event.metaKey || event.ctrlKey || event.altKey || indexOpen() || event.target.closest('#sheet, #ports')) return;
  event.preventDefault();
  keys.add(direction);
  route = null;
  setMoved();
});
addEventListener('keyup', (event) => keys.delete(KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key]));
addEventListener('blur', () => { keys.clear(); press.active = false; });

/* ---------- 航行 ---------- */

let speed = 0;
let heading = -0.5;

// 返回这一帧的目标点和油门；没有目标时返回 null，船会自己慢下来
function steer(now) {
  const { x, z } = boat.position;
  const kx = keys.has('right') - keys.has('left');
  const kz = keys.has('down') - keys.has('up');
  if (kx || kz) return { x: x + kx * 9, z: z + kz * 9, throttle: 1 };

  if (press.active) {
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.ray.intersectPlane(water, aim)) return null;
    const distance = Math.hypot(aim.x - x, aim.z - z);
    if (distance < 1.5) return null;
    if (now - press.at > 260) setMoved();
    return { x: aim.x, z: aim.z, throttle: Math.min(1, distance / 8 + 0.25) };
  }

  if (!route) return null;
  const distance = Math.hypot(route.x - x, route.z - z);
  if (distance < 1.2) {
    route = null;
    return null;
  }
  const target = { x: route.x, z: route.z, throttle: Math.min(1.7, distance / 6 + 0.3) };
  const dx = (route.x - x) / distance;
  const dz = (route.z - z) / distance;
  for (const isle of islands) {
    for (const reef of isle.reefs) {
      if (isle === route.place && distance < reef.radius + 4) continue;
      const ahead = (reef.x - x) * dx + (reef.z - z) * dz;
      const aside = (reef.x - x) * dz - (reef.z - z) * dx;
      const clearance = reef.radius * 1.45 + 2.4;
      if (ahead <= 0 || ahead >= Math.min(distance, clearance + 9) || Math.abs(aside) >= clearance) continue;
      const detour = (aside > 0 ? -1 : 1) * (clearance - Math.abs(aside) + 2) * 1.2;
      target.x = x + dx * 6 + dz * detour;
      target.z = z + dz * 6 - dx * detour;
    }
  }
  return target;
}

function sail(now, dt) {
  const position = boat.position;
  const target = steer(now);
  let throttle = 0;
  if (target) {
    const wanted = Math.atan2(-(target.z - position.z), target.x - position.x);
    const turn = ((wanted - heading + Math.PI * 3) % TAU) - Math.PI;
    heading += turn * Math.min(1, dt * 3.2);
    hull.rotation.x += (-turn * 0.35 - hull.rotation.x) * dt * 4;
    throttle = target.throttle * Math.max(0.25, Math.cos(turn));
  } else {
    hull.rotation.x *= 1 - dt * 3;
  }
  speed += (throttle * 10.5 - speed) * dt * (throttle ? 1.7 : 1.1);
  position.x += Math.cos(heading) * speed * dt;
  position.z -= Math.sin(heading) * speed * dt;

  for (const { reefs } of islands) {
    for (const reef of reefs) {
      const dx = position.x - reef.x;
      const dz = position.z - reef.z;
      const distance = Math.hypot(dx, dz);
      const shore = reef.radius * 1.12 + 1.5;
      if (distance >= shore) continue;
      position.x = reef.x + (dx / distance) * shore;
      position.z = reef.z + (dz / distance) * shore;
      speed *= 1 - dt * 2;
    }
  }
  position.x = Math.max(-58, Math.min(58, position.x));
  position.z = Math.max(-42, Math.min(42, position.z));
  boat.rotation.y = heading;
}

/* ---------- 动画 ---------- */

const swell = calm ? 0 : 1;
const temp = new Vector3();
const matrix = new Matrix4();
const rotation = new Quaternion();
const UP = new Vector3(0, 1, 0);
const ONE = new Vector3(1, 1, 1);

function animate(time, dt) {
  const position = boat.position;
  position.y = 0.1 + Math.sin(time * 1.7) * 0.06 * swell;
  hull.rotation.z = (Math.sin(time * 1.3) * 0.035 + speed * 0.006) * swell;
  flag.rotation.y = Math.sin(time * 5) * 0.3 * swell;

  if (position.distanceTo(lastDash) > 1.35) {
    rotation.setFromAxisAngle(UP, Math.atan2(-(position.z - lastDash.z), position.x - lastDash.x));
    matrix.compose(temp.set((position.x + lastDash.x) / 2, 0.14, (position.z + lastDash.z) / 2), rotation, ONE);
    track.setMatrixAt(dashes++ % TRACK, matrix);
    track.instanceMatrix.needsUpdate = true;
    lastDash.copy(position);
  }

  const underway = speed > 0.8;
  if (swell && time - lastRipple > (underway ? 0.22 : 1.7)) {
    const next = ripples[rippleIndex++ % ripples.length];
    const astern = underway ? 1.5 : 0;
    next.ripple.position.x = position.x - Math.cos(heading) * astern;
    next.ripple.position.z = position.z + Math.sin(heading) * astern;
    next.age = 0;
    lastRipple = time;
  }
  for (const item of ripples) {
    item.age += dt;
    const life = item.age / 1.7;
    item.ripple.visible = life < 1;
    item.ripple.scale.setScalar(1 + life * 2.6);
    item.ripple.material.opacity = Math.max(0, 1 - life) * 0.85;
  }

  buoys.forEach(({ model }, i) => model.rotation.set(Math.cos(time * 0.9 + i * 2) * 0.06 * swell, 0, Math.sin(time * 1.1 + i) * 0.07 * swell));
  bottles.forEach((bottle, i) => {
    bottle.position.y = 0.22 + Math.sin(time * 1.4 + i * 2) * 0.1 * swell;
    bottle.rotation.y = time * 0.12 * swell + i;
  });
  for (const lamp of lamps) {
    lamp.glow += (Number(lamp.lit) - lamp.glow) * Math.min(1, dt * 7);
    lamp.beam.visible = lamp.glow > 0.01;
    lamp.beam.material.opacity = lamp.glow * 0.62;
    lamp.beam.rotation.y = time * 1.5;
    lamp.model.scale.setScalar(1.15 + lamp.glow * 0.55);
  }
}

function findNearest(now) {
  if (now < holdSheetUntil) return;
  let nearest = null;
  let distance = Infinity;
  for (const place of destinations) {
    const d = Math.hypot(boat.position.x - place.x, boat.position.z - place.z) - place.radius;
    if (d < distance) [nearest, distance] = [place, d];
  }
  if (moved && distance < 6.3) showSheet(nearest);
  else if (distance > 8 || !moved) showSheet(null);
}

/* ---------- 镜头 ---------- */

const view = narrow.matches ? new Vector3(boat.position.x, 0, 1) : new Vector3(-1, 0, 0);
let zoom = calm ? 1 : 1.6;

function frameShot(dt) {
  const { x, z } = boat.position;
  const beside = shown && !narrow.matches ? 4.5 : 0; // 给右侧卡片让位
  const above = shown && narrow.matches ? 9.5 : 0; // 手机上给底部卡片让位
  const toward = shown?.radius ? 0.45 : 0; // 靠岸后镜头往岛上挪，岛和船都在画面里
  const middleX = x + (toward && (shown.x - x) * toward);
  const middleZ = z + (toward && (shown.z - z) * toward);
  zoom += (1 - zoom) * dt * 1.5;
  if (moved) view.lerp(temp.set(middleX + beside + Math.cos(heading) * speed * 0.35, 0, middleZ - Math.sin(heading) * speed * 0.35 + above), 1 - Math.exp(-dt * 2.6));
  const height = (narrow.matches ? 1.45 : 1.08) * zoom;
  camera.position.set(view.x, 35 * height, view.z + 30 * height);
  camera.lookAt(view.x, 0, view.z - 1);
  scene.fog.near = 70 * height;
  scene.fog.far = 135 * height;
  sun.position.set(view.x - 22, 34, view.z - 16);
  sun.target.position.copy(view);
  camera.updateMatrixWorld();
}

function placeLabels() {
  hint.position.set(boat.position.x, 4.4, boat.position.z);
  for (const { element, position, visible } of labels) {
    temp.copy(position).project(camera);
    const inView = visible && Math.abs(temp.x) < 1.15 && Math.abs(temp.y) < 1.15;
    element.style.visibility = inView ? 'visible' : 'hidden';
    if (!inView) continue;
    let x = (temp.x * 0.5 + 0.5) * innerWidth;
    if (floating.has(element)) {
      const half = element.offsetWidth / 2 + 10;
      x = Math.max(half, Math.min(innerWidth - half, x));
    }
    element.style.transform = `translate(${x}px, ${(0.5 - temp.y * 0.5) * innerHeight}px) translate(-50%, -100%)`;
  }
}

/* ---------- 主循环 ---------- */

let pixelRatio = Math.min(devicePixelRatio, 2);
const resize = () => {
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
};

// 帧率撑不住时先降分辨率，再关阴影
let slowFrames = 0;
const adapt = (elapsed) => {
  if (elapsed > 200) return; // 切回标签页时的长间隔不算
  slowFrames = Math.max(0, slowFrames + (elapsed > 30 ? 1 : -1));
  if (slowFrames < 45) return;
  slowFrames = 0;
  if (pixelRatio > 1) {
    pixelRatio = Math.max(1, pixelRatio - 0.5);
    resize();
  } else if (sun.castShadow) {
    sun.castShadow = false;
  }
};

let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (indexOpen()) { last = now; return; }
  const elapsed = now - last;
  last = now;
  adapt(elapsed);
  const dt = Math.min(0.05, elapsed / 1000);
  sail(now, dt);
  animate(now / 1000, dt);
  findNearest(now);
  frameShot(dt);
  placeLabels();
  renderer.render(scene, camera);
}

const names = WATERS.map((water) => water.name).join('');
await Promise.allSettled([document.fonts.load('900 20px "Chart Serif"', names), document.fonts.load('italic 500 20px "Chart Numerals"', '0123456789')]);
printSea();
resize();
addEventListener('resize', resize);
last = performance.now();
requestAnimationFrame((now) => {
  loop(now);
  canvas.classList.add('ready');
});
