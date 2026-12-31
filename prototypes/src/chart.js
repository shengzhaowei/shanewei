import * as THREE from 'three';
import { DIRS, PRS, XS, BOOK, SITE } from './data.js';
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=820;
const INK=0x1d2430,MAG=0xb3187c;
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296);
const link=t=>t.startsWith('http')?t:SITE+t;
const D=Object.fromEntries(DIRS.map(d=>[d.id,d]));
const isl=[
 {id:'agent',name:'Agent 岛',x:-21,z:-9,r:8.6,seed:11,lv:6,...pick('agent')},
 {id:'memory-rag',name:'记忆群岛',x:15,z:-17,r:7.4,seed:23,lv:5,split:1,...pick('memory-rag')},
 {id:'harness-infra',name:'Harness 岬',x:31,z:6,r:5.8,seed:37,lv:7,...pick('harness-infra')},
 {id:'geo-product',name:'GEO 岛',x:7,z:17,r:7,seed:58,lv:4,...pick('geo-product')},
 {id:'book',name:'出海手册礁',x:-23,z:19,r:6.6,seed:71,lv:3,split:1,title:'CraftSail 出海运营手册',desc:'32 篇中文实操文章，把海外增长拆成工程题。',items:BOOK.flatMap(c=>c.articles.map(a=>({t:a.title,to:`/craftsail-book/${c.id}/${a.slug}`})))}];
function pick(id){const d=D[id];const items=d.posts.map(p=>({t:p.title,to:p.to}));if(id==='harness-infra')items.push({t:'《Claude Code 源码精读》电子书，12 章加附录',to:'/books/claude-code'});return{title:d.name,desc:d.description,items}}
// ---- renderer
const R=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xdcecef);scene.fog=new THREE.Fog(0xdcecef,75,130);
const cam=new THREE.PerspectiveCamera(30,1,1,220);
scene.add(new THREE.HemisphereLight(0xffffff,0xb9cbd2,2.1));
const sun=new THREE.DirectionalLight(0xfff3dc,2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
const lam=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...(c===MAG?{emissive:0x5c0a3e}:c===0xffffff&&!o.map?{emissive:0x6a6e72}:{}),...o});
// ---- printed sea sheet
const W=150,H=112;
function seaTex(){const c=document.createElement('canvas');c.width=4096;c.height=Math.round(4096*H/W);const x=c.getContext('2d'),k=4096/W;const X=v=>(v+W/2)*k,Y=v=>(v+H/2)*k;
 x.fillStyle='#dcecef';x.fillRect(0,0,c.width,c.height);
 x.strokeStyle='#1d243038';x.lineWidth=2;for(let i=-70;i<=70;i+=14){x.beginPath();x.moveTo(X(i),0);x.lineTo(X(i),c.height);x.stroke()}for(let i=-56;i<=56;i+=14){x.beginPath();x.moveTo(0,Y(i));x.lineTo(c.width,Y(i));x.stroke()}
 const put=[[-3,-1,7],[48,-26,8.4],[-4,-24,7],[-9,-24,5],[1,-24,5],[23.5,-5.5,4],[-9,9.5,4],[27,19.5,5],[-38,2,5]],r=rng(5);x.fillStyle='#1d2430a8';x.textAlign='center';for(let i=0;i<620;i++){const px=(r()-.5)*W,pz=(r()-.5)*H;let dm=99;for(const s of isl)dm=Math.min(dm,Math.hypot(px-s.x,pz-s.z)-s.r);if(dm<3||put.some(q=>Math.hypot(q[0]-px,q[1]-pz)<q[2]))continue;put.push([px,pz,3.4]);const dep=Math.round(dm*3.1+r()*9);x.font=`italic 500 ${26+(r()*4|0)}px "Source Serif P"`;x.fillText(dep,X(px),Y(pz));}
 // depth contours around islands
 x.strokeStyle='#3f86a6';for(const s of isl)for(const [e,w] of [[4.2,2.5],[7.5,1.6]]){x.lineWidth=w;x.beginPath();for(let a=0;a<=120;a++){const t=a/120*Math.PI*2,q=s.r+e+blob(s.seed,t)*s.r*.7;x.lineTo(X(s.x+Math.cos(t)*q),Y(s.z+Math.sin(t)*q))}x.stroke()}
 // compass rose
 const rose=(cx,cz,rad)=>{x.save();x.translate(X(cx),Y(cz));const q=rad*k;x.strokeStyle=x.fillStyle='#b3187c';for(const [rr,w] of [[1,4],[.9,2],[.62,2]]){x.lineWidth=w;x.beginPath();x.arc(0,0,q*rr,0,7);x.stroke()}
  for(let i=0;i<360;i+=2){x.save();x.rotate(i*Math.PI/180);x.lineWidth=i%10?1.5:3;x.beginPath();x.moveTo(0,-q);x.lineTo(0,-q*(i%10?.955:.92));x.stroke();if(i%30===0){x.font=`italic 600 ${q*.095}px "Source Serif P"`;x.fillText(i,0,-q*1.04)}x.restore()}
  for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);const l=i%2?.5:.86;x.beginPath();x.moveTo(0,-q*l);x.lineTo(q*.075,-q*.09);x.lineTo(0,0);x.fill();x.lineWidth=2.5;x.beginPath();x.moveTo(0,-q*l);x.lineTo(-q*.075,-q*.09);x.lineTo(0,0);x.stroke();x.restore()}x.restore()};
 rose(-3,-1,5.6);rose(48,-26,7);
 // water names lean, as on real charts
 const sea=(t,cx,cz,s,rot=0)=>{x.save();x.translate(X(cx),Y(cz));x.rotate(rot);x.transform(1,0,-.22,1,0,0);x.fillStyle='#1f6f93';x.font=`700 ${s*k}px "Noto Serif SC P"`;x.letterSpacing=s*k*.5+'px';x.fillText(t,0,0);x.restore()};
 sea('脏数据洋',-4,-24,2.1,-.1);sea('权限海峡',23.5,-5.5,1.35,.5);sea('幻觉湾',-9,9.5,1.4,-.12);sea('准确率浅滩',27,19.5,1.4,.08);sea('开源海',-38,2,2,0);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();return t}
const blob=(seed,t)=>{const r=rng(seed);let v=0;for(let i=2;i<8;i++)v+=Math.sin(t*i+r()*6.28)*(r()*.55+.25)/(i*1.15);return v*.42};
// ---- cut-paper islands
const landC=[0xa9c46c,0xf7dc85,0xf4cf5e,0xefbf45,0xe8ab35,0xdd9329,0xcf7c22];
const lamps=[],hit=[];
function outline(seed,r,sc,ox,oz,n=84){const s=new THREE.Shape();for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,q=r*sc*(1+blob(seed,t)*(1.15-.25*(1-sc)));const x=ox+Math.cos(t)*q,y=-(oz+Math.sin(t)*q);i?s.lineTo(x,y):s.moveTo(x,y)}return s}
function stack(g,s,cx,cz,r,seed,lv){const rr=rng(seed+3),dx=(rr()-.5)*.22,dz=(rr()-.5)*.22;
 for(const [e,c,y] of [[1.36,0xb9dcec,.03],[1.19,0x8ec8e4,.09]]){const m=new THREE.Mesh(new THREE.ShapeGeometry(outline(seed,r,e,cx,cz)),lam(c));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;g.add(m)}
 let y=.1;const tops=[];for(let l=0;l<lv;l++){const sc=1-l*(.86/lv),h=l?.52:.24,sh=outline(seed+(l>2?1:0)*0,r,sc,cx+dx*r*l*.45,cz+dz*r*l*.45);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:1}),lam(landC[Math.min(6,l)]));m.rotation.x=-Math.PI/2;m.position.y=y;m.castShadow=m.receiveShadow=true;m.userData.isl=s;hit.push(m);g.add(m);y+=h;
  const ln=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(sh.getPoints().map(p=>new THREE.Vector3(p.x,y+.012,-p.y))),new THREE.LineBasicMaterial({color:0x5b4416,transparent:true,opacity:.55}));g.add(ln);tops.push({y,sc,ox:cx+dx*r*l*.45,oz:cz+dz*r*l*.45,r})}
 return tops}
const lhG=new THREE.CylinderGeometry(.13,.21,1.15,14),capG=new THREE.ConeGeometry(.23,.26,14),lampG=new THREE.CylinderGeometry(.12,.12,.2,12),beamG=new THREE.ConeGeometry(.85,5,20,1,true);beamG.translate(0,-2.5,0);beamG.rotateZ(Math.PI/2);
function lighthouse(g,x,y,z,item){const o=new THREE.Group();const a=new THREE.Mesh(lhG,lam(0xffffff));a.position.y=.57;const band=new THREE.Mesh(new THREE.CylinderGeometry(.172,.186,.24,14),lam(MAG));band.position.y=.52;const lm=new THREE.Mesh(lampG,new THREE.MeshBasicMaterial({color:0xfff3b0}));lm.position.y=1.24;const c=new THREE.Mesh(capG,lam(MAG));c.position.y=1.46;
 const bm=new THREE.Mesh(beamG,new THREE.MeshBasicMaterial({color:0xffe45c,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));bm.position.y=1.24;for(const m of [a,band,c])m.castShadow=true;o.add(a,band,lm,c,bm);o.position.set(x,y,z);o.scale.setScalar(1.15);g.add(o);const L={o,bm,item,k:0,want:0};lamps.push(L);[a,c,band].forEach(m=>{m.userData.lamp=L;hit.push(m)});return L}
for(const s of isl){const g=new THREE.Group();g.position.set(s.x,0,s.z);scene.add(g);s.lamps=[];s.col=[];
 const parts=s.split?[[-.28,.1,.66,s.lv],[.62,-.38,.4,Math.max(2,s.lv-2)],[.5,.62,.28,2]]:[[0,0,1,s.lv]];
 const where=s.split?[0,0,1,0,2]:[0];
 const tops=[];parts.forEach(([a,b,q,lv],i)=>{tops.push(stack(g,s,a*s.r,b*s.r,s.r*q,s.seed+i*13,lv));s.col.push([s.x+a*s.r,s.z+b*s.r,s.r*q])});
 const n=Math.min(s.items.length,12);for(let i=0;i<n;i++){const w=where[i%where.length],T=tops[w],l=Math.min(T.length-1,(i*2+1)%T.length),q=T[l],nx=T[l+1],a=i*2.4+s.seed,rad=q.r*((q.sc+(nx?nx.sc:0))/2)*(1+blob(s.seed+w*13,a)*.95);const L=lighthouse(g,q.ox+Math.cos(a)*rad,q.y,q.oz+Math.sin(a)*rad,s.items[i]);s.lamps.push(L)}
 s.h=tops[0].at(-1).y}
// ---- open-source buoys, taller = more merged PRs
const buoys=PRS.map((p,i)=>{const o=new THREE.Group(),h=.7+p.merged*.085;const b=new THREE.Mesh(new THREE.CylinderGeometry(.62,.78,.42,18),lam(0xe23b2e));b.position.y=.25;const t=new THREE.Mesh(new THREE.CylinderGeometry(.09,.36,h,10),lam(i%2?0x1f9a5b:0xe23b2e));t.position.y=.45+h/2;const s=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),lam(0xffffff));s.position.y=.55+h;[b,t,s].forEach(m=>{m.castShadow=true;m.userData.url=`https://github.com/${p.repo}`;hit.push(m)});o.add(b,t,s);o.position.set(-46+(i%3)*6.2+(i%2)*1.4,0,-8+Math.floor(i/3)*6+(i%3)*1.2);scene.add(o);return{o,p,h}});
// ---- bottles = posts on X
const bottles=XS.filter(x=>x.views).slice(0,5).map((x,i)=>{const o=new THREE.Group(),gl=lam(0x5fb38f,{transparent:true,opacity:.85});const a=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.95,14),gl),n=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,.4,12),gl),k=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.16,10),lam(0xa8713a)),pp=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.7,8),lam(0xffffff));n.position.y=.66;k.position.y=.92;o.add(a,n,k,pp);o.rotation.z=1.15;const P=[[2,7],[-12,-19],[24,-27],[19,9],[-9,25]][i];o.position.set(P[0],.25,P[1]);o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.userData.bottle=x;hit.push(m)}});scene.add(o);return{o,x}});
// ---- paper boat
const boat=new THREE.Group();{const v={b:[1.7,.95,0],s:[-1.7,.95,0],l:[0,.62,.66],r:[0,.62,-.66],kf:[.95,0,0],kb:[-.95,0,0],kl:[0,.02,.3],kr:[0,.02,-.3],p:[0,1.85,0],a:[.82,.5,0],c:[-.82,.5,0],q:[0,.5,.36],w:[0,.5,-.36]};
 const f='b kf l|kf kl l|kl kb l|kb s l|b r kf|kf r kr|kr r kb|kb r s|p q a|p c q|p a w|p w c|kf kb kl|kf kr kb'.split('|').flatMap(t=>t.split(' ').flatMap(k=>v[k]));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(f,3));g.computeVertexNormals();const m=new THREE.Mesh(g,lam(0xffffff,{side:THREE.DoubleSide,flatShading:true}));m.castShadow=true;
 const e=new THREE.LineSegments(new THREE.EdgesGeometry(g,8),new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:.6}));
 const fl=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0,0],[-.75,.2],[0,.42]].map(a=>new THREE.Vector2(...a)))),lam(MAG,{side:THREE.DoubleSide}));fl.position.set(0,1.82,0);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.6),lam(INK));pole.position.y=1.98;
 const inner=new THREE.Group();inner.add(m,e,fl,pole);boat.add(inner);boat.inner=inner;boat.flag=fl;boat.scale.setScalar(1.35);boat.position.set(3,0,3.5);scene.add(boat)}
// ---- course line, magenta dashes
const ND=150,dash=new THREE.InstancedMesh(new THREE.PlaneGeometry(.75,.14).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:MAG}),ND);dash.frustumCulled=false;const zero=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<ND;i++)dash.setMatrixAt(i,zero);scene.add(dash);let di=0,lastD=boat.position.clone();
// ---- wake rings
const rings=[...Array(14)].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));m.position.y=.13;m.t=9;scene.add(m);return m});let ri=0,lastR=0;
// ---- labels and panels
const labs=[];const lab=(html,cls,pos,fn)=>{const d=document.createElement('div');d.className='lab '+cls;d.innerHTML=html;$('#labs').append(d);if(fn)d.firstElementChild.onclick=fn;labs.push({d,pos,cls})};
isl.forEach(s=>lab(`<button>${s.name}</button>`,'isl',new THREE.Vector3(s.x,s.h+2.1,s.z),()=>sail(s)));
buoys.forEach(b=>lab(`<span>${b.p.name} ${b.p.merged}</span>`,'buoy',new THREE.Vector3(b.o.position.x,b.h+1.5,b.o.position.z)));
const oss={id:'oss',name:'开源海',x:-40,z:1,r:6,title:'87 个合并进上游的 PR',desc:'每个浮标是一个开源项目，越高代表合并得越多。点浮标去看仓库。',items:PRS.map(p=>({t:`${p.name}，合并 ${p.merged} 个`,to:`https://github.com/${p.repo}`})),col:[],lamps:[]};
const dest=[...isl,oss];
$('#ports').innerHTML=dest.map(s=>`<button data-i="${s.id}">${s.name}</button>`).join('');$('#ports').onclick=e=>{const b=e.target.closest('button');if(b)sail(dest.find(s=>s.id===b.dataset.i))};
lab('<div id="hint"><i>按住海面，纸船就往那儿开</i></div>','hint',{copy:0});const hintPos=new THREE.Vector3();labs.at(-1).pos=hintPos;
let near=null,auto=null,moved=false;
function show(s){if(near===s)return;near=s;document.querySelectorAll('#ports button').forEach(b=>b.setAttribute('aria-current',!!s&&b.dataset.i===s.id));const el=$('#sheet');if(!s)return el.classList.remove('on');
 el.innerHTML=`<h2>${s.title}</h2><p class="d">${s.desc}</p><ul>${s.items.map((p,i)=>`<li><a data-k="${i}" href="${link(p.to)}">${p.t}</a></li>`).join('')}</ul>`;el.scrollTop=0;el.classList.add('on');
 el.querySelectorAll('a').forEach(a=>{const L=s.lamps&&s.lamps[a.dataset.k];if(!L)return;a.onpointerenter=a.onfocus=()=>L.want=1;a.onpointerleave=a.onblur=()=>L.want=0})}
const hintOff=()=>{moved=true;$('#hint').style.opacity=0;$('#title').classList.add('small')};
function sail(s){hintOff();const d=Math.atan2(boat.position.z-s.z,boat.position.x-s.x);auto={s,x:s.x+Math.cos(d)*(s.r+3.2),z:s.z+Math.sin(d)*(s.r+3.2)}}
$('#cols').innerHTML=dest.map(s=>`<section><h3>${s.title}</h3><ul>${s.items.map(p=>`<li><a href="${link(p.to)}">${p.t}</a></li>`).join('')}</ul></section>`).join('')+`<section><h3>在 X 上写过</h3><ul>${XS.filter(x=>x.views).map(x=>`<li><a href="${x.url||'https://x.com/szw666888'}">${x.title}</a></li>`).join('')}</ul></section>`;
$('#open').onclick=()=>{$('#index').classList.add('on');$('#close').focus()};$('#close').onclick=()=>{$('#index').classList.remove('on');$('#open').focus()};addEventListener('keydown',e=>e.key==='Escape'&&$('#index').classList.remove('on'));
// ---- input
const key={},ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),pv=new THREE.Vector2(),gp=new THREE.Vector3();let down=false,dt0=0,dxy=[0,0];
addEventListener('keydown',e=>{if(/^Arrow|^[wasd]$/i.test(e.key)&&!$('#index').classList.contains('on')&&!e.target.closest('#sheet,#ports')){key[e.key.toLowerCase()]=1;auto=null;hintOff();e.preventDefault()}});addEventListener('keyup',e=>key[e.key.toLowerCase()]=0);
const cv=$('#c'),aim=e=>pv.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
cv.addEventListener('pointerdown',e=>{down=true;auto=null;dt0=e.timeStamp;dxy=[e.clientX,e.clientY];aim(e);cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{aim(e);if(!down&&e.pointerType==='mouse'){const h=cast();cv.style.cursor=h?'pointer':'crosshair';lamps.forEach(l=>{if(l.hov)l.want=l.hov=0});if(h&&h.lamp){h.lamp.want=h.lamp.hov=1}}});
const cast=()=>{ray.setFromCamera(pv,cam);const h=ray.intersectObjects(hit,false)[0];return h&&h.object.userData};
cv.addEventListener('pointerup',e=>{down=false;if(e.timeStamp-dt0<260&&Math.hypot(e.clientX-dxy[0],e.clientY-dxy[1])<8){const h=cast();if(!h)return;if(h.lamp)open(link(h.lamp.item.to),'_blank');else if(h.url)open(h.url,'_blank');else if(h.isl)sail(h.isl);else if(h.bottle)bottle(h.bottle)}});cv.addEventListener('pointercancel',()=>down=false);
function bottle(x){near=null;show({id:'b',title:'捞到一只漂流瓶',desc:x.summary,items:[{t:x.title,to:x.url||'https://x.com/szw666888'},...(x.internal?[{t:x.internalLabel,to:x.internal}]:[])]});hold=performance.now()+9000}
let hold=0;
// ---- loop
let vel=0,head=-.5,cs=new THREE.Vector3(-1,0,0),zoom=reduce?1:2.1,last=performance.now();const v3=new THREE.Vector3(),m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
function resize(){R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);
function step(now){const dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;let tx=null,tz=0,thr=0;
 const kx=(key.arrowright||key.d?1:0)-(key.arrowleft||key.a?1:0),kz=(key.arrowdown||key.s?1:0)-(key.arrowup||key.w?1:0);
 const B=boat.position;
 if(kx||kz){tx=B.x+kx*9;tz=B.z+kz*9;thr=1}
 else if(down){ray.setFromCamera(pv,cam);if(ray.ray.intersectPlane(pl,gp)){const d=Math.hypot(gp.x-B.x,gp.z-B.z);if(d>1.5){tx=gp.x;tz=gp.z;thr=Math.min(1,d/8+.25);if(now-0-dt0>260)hintOff()}}}
 else if(auto){const d=Math.hypot(auto.x-B.x,auto.z-B.z);if(d<1.2)auto=null;else{tx=auto.x;tz=auto.z;thr=Math.min(1.7,d/6+.3);
   for(const s of isl)for(const [cx,cz,cr] of s.col){if(s===auto.s&&d<cr+4)continue;const ex=cx-B.x,ez=cz-B.z,L=Math.hypot(ex,ez),dx=(auto.x-B.x)/d,dz=(auto.z-B.z)/d,al=ex*dx+ez*dz,pe=ex*dz-ez*dx,cl=cr*1.45+2.4;if(al>0&&al<Math.min(d,cl+9)&&Math.abs(pe)<cl){const sg=pe>0?-1:1;tx=B.x+dx*6+dz*sg*(cl-Math.abs(pe)+2)*(1.2);tz=B.z+dz*6-dx*sg*(cl-Math.abs(pe)+2)*(1.2)}}}}
 if(tx!==null){const want=Math.atan2(-(tz-B.z),tx-B.x);let da=((want-head+Math.PI*3)%(Math.PI*2))-Math.PI;head+=da*Math.min(1,dt*3.2);boat.inner.rotation.x+=(-da*.35-boat.inner.rotation.x)*dt*4;thr*=Math.max(.25,Math.cos(da))}else boat.inner.rotation.x*=1-dt*3;
 vel+=(thr*10.5-vel)*dt*(thr?1.7:1.1);B.x+=Math.cos(head)*vel*dt;B.z-=Math.sin(head)*vel*dt;
 for(const s of isl)for(const [cx,cz,cr] of s.col){const dx=B.x-cx,dz=B.z-cz,L=Math.hypot(dx,dz),m=cr*1.12+1.5;if(L<m){B.x=cx+dx/L*m;B.z=cz+dz/L*m;vel*=1-dt*2}}
 B.x=Math.max(-58,Math.min(58,B.x));B.z=Math.max(-42,Math.min(42,B.z));
 boat.rotation.y=head;const bob=reduce?0:1;B.y=.1+Math.sin(t*1.7)*.06*bob;boat.inner.rotation.z=(Math.sin(t*1.3)*.035+vel*.006)*bob;boat.flag.rotation.y=Math.sin(t*5)*.3*bob;
 if(B.distanceTo(lastD)>1.35){m4.compose(v3.set((B.x+lastD.x)/2,.14,(B.z+lastD.z)/2),qt.setFromAxisAngle(up,Math.atan2(-(B.z-lastD.z),B.x-lastD.x)),new THREE.Vector3(1,1,1));dash.setMatrixAt(di++%ND,m4);dash.instanceMatrix.needsUpdate=true;lastD.copy(B)}
 if((vel>.8&&t-lastR>.22)||t-lastR>1.7){const m=rings[ri++%14];m.position.x=B.x-Math.cos(head)*(vel>.8?1.5:0);m.position.z=B.z+Math.sin(head)*(vel>.8?1.5:0);m.t=0;lastR=t}
 for(const m of rings){m.t+=dt;const k=m.t/1.7;m.visible=k<1&&!reduce;if(m.visible){m.scale.setScalar(1+k*2.6);m.material.opacity=(1-k)*.85}}
 buoys.forEach((b,i)=>{b.o.rotation.z=Math.sin(t*1.1+i)*.07*bob;b.o.rotation.x=Math.cos(t*.9+i*2)*.06*bob});bottles.forEach((b,i)=>{b.o.position.y=.22+Math.sin(t*1.4+i*2)*.1*bob;b.o.rotation.y=t*.12*bob+i});
 for(const l of lamps){l.k+=(l.want-l.k)*dt*7;l.bm.material.opacity=l.k*.62;l.bm.visible=l.k>.01;l.bm.rotation.y=t*1.5;l.o.scale.setScalar(1.15+l.k*.55)}
 if(now>hold){let bst=null,bd=99;for(const s of dest){const d=Math.hypot(B.x-s.x,B.z-s.z)-s.r;if(d<bd){bd=d;bst=s}}if(moved&&bd<6.3)show(bst);else if(bd>8||!moved)show(null)}
 const wide=near&&!mob()?4.5:0;zoom+=(1-zoom)*dt*1.5;v3.set(B.x+wide+Math.cos(head)*vel*.35,0,B.z-Math.sin(head)*vel*.35+(mob()&&near?9.5:0));cs.lerp(v3,1-Math.exp(-dt*2.6));
 const D=(mob()?1.45:1.08)*zoom;cam.position.set(cs.x,35*D,cs.z+30*D);cam.lookAt(cs.x,0,cs.z-1);scene.fog.near=70*D;scene.fog.far=135*D;
 sun.position.set(cs.x-22,34,cs.z-16);sun.target.position.copy(cs);
 hintPos.set(B.x,4.4,B.z);cam.updateMatrixWorld();for(const l of labs){v3.copy(l.pos).project(cam);const o=Math.abs(v3.x)<1.15&&Math.abs(v3.y)<1.15&&(l.cls!=='buoy'||zoom<1.3);l.d.style.visibility=o?'visible':'hidden';if(o)l.d.style.transform=`translate(${(v3.x*.5+.5)*innerWidth}px,${(.5-v3.y*.5)*innerHeight}px) translate(-50%,-100%)`}
 R.render(scene,cam);requestAnimationFrame(step)}
(async()=>{await Promise.all([document.fonts.load('italic 500 20px "Source Serif P"','12'),document.fonts.load('700 20px "Noto Serif SC P"','脏数据洋权限海峡幻觉湾准确率浅滩开源海')]);
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(W,H).rotateX(-Math.PI/2),lam(0xffffff,{map:seaTex()}));sea.receiveShadow=true;scene.add(sea);window.__sail=id=>sail(dest.find(s=>s.id===id));window.__boat=boat;
 resize();last=performance.now();requestAnimationFrame(step)})();
