import { DIRS, PRS, XS, SITE } from './data.js';
import avatar from './avatar.jpg';import loop from './loop.webp';import gate from './gate.webp';import planes from './planes.webp';import board from './board.webp';import drawers from './drawers.webp';import stack from './stack.webp';import box from './box.webp';import tied from './tied.webp';import flags from './flags.webp';import ship from './ship.webp';import key from './key.webp';import bucket from './bucket.webp';
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=820;
document.documentElement.classList.add('js');
// panel = polygon in a 1000-wide spread; img box and sfx use the same units
const CH={
 agent:{no:'第一话',t:'让它动手，也管住它的手',tint:'#f8c8cd',h:590,p:[
  {pts:[[0,0],[560,0],[468,590],[0,590]],img:[loop,20,40,470,500],alt:'小黑沿着环形轨道跑，先想想、动手、看结果',sfx:['转啊转',36,470,92,'#17131a'],m:'linear-gradient(200deg,transparent 78%,#000)'},
  {pts:[[582,0],[1000,0],[1000,345],[528,345]],img:[gate,590,12,390,322],alt:'小黑守在金库大门前，挂着只读的锁',sfx:['哐！',860,215,128,'#e8202c']},
  {pts:[[525,365],[1000,365],[1000,590],[490,590]],img:[planes,530,375,450,205],alt:'小黑同时派出两只纸飞机',sfx:['嗖',528,372,84,'#17131a']}]},
 'memory-rag':{no:'第二话',t:'它怎么记住你',tint:'#bfe6d0',h:700,p:[
  {pts:[[0,0],[1000,0],[1000,268],[0,350]],img:[board,30,12,560,300],alt:'小黑擦掉黑板上的字，关掉就没了',sfx:['唰——',610,70,128,'#17131a'],m:'linear-gradient(250deg,#000,transparent 38%)'},
  {pts:[[0,372],[420,338],[478,700],[0,700]],img:[drawers,40,385,380,300],alt:'小黑踩着凳子往三层抽屉里存东西'},
  {pts:[[442,336],[1000,290],[1000,700],[500,700]],img:[stack,520,335,460,350],alt:'小黑头顶一大摞纸',sfx:['哗啦！',800,560,96,'#e8202c']}]},
 'harness-infra':{no:'第三话',t:'拆开底座看看',tint:'#c5d5f2',h:470,p:[
  {pts:[[0,0],[500,0],[572,470],[0,470]],img:[box,20,20,480,430],alt:'小黑把脏活封进箱子',sfx:['封！',385,30,110,'#e8202c']},
  {pts:[[522,0],[1000,0],[1000,470],[594,470]],img:[tied,585,60,400,350],alt:'小黑反绑双手，只能看不能改',sfx:['只能看',760,372,76,'#17131a']}]},
 'geo-product':{no:'第四话',t:'让人和 AI 都找得到',tint:'#f6d3a8',h:500,p:[
  {pts:[[0,0],[600,0],[530,500],[0,500]],img:[flags,30,20,480,460],alt:'小黑把一堆旗子收进箱子，只留两面'},
  {pts:[[622,0],[1000,0],[1000,500],[552,500]],img:[ship,590,60,400,380],alt:'纸船驶过海面',sfx:['出海！',700,390,100,'#e8202c'],m:'linear-gradient(200deg,#000,transparent 34%)'}]}};
function spread(c){const el=document.createElement('div');el.className='spread';const draw=()=>{const m=mob();let H=c.h,P=c.p;
  if(m){const hh=640,g=26;H=P.length*(hh+g)-g;P=c.p.map((p,i)=>{const y=i*(hh+g),a=i?(i%2?0:46):0,b=i?(i%2?46:0):0,e=i<c.p.length-1?((i+1)%2?0:46):0,f=i<c.p.length-1?((i+1)%2?46:0):0;return{...p,pts:[[0,y+a],[1000,y+b],[1000,y+hh+f],[0,y+hh+e]],img:[p.img[0],60,y+60,880,hh-110],sfx:p.sfx&&[p.sfx[0],i%2?560:50,y+hh-190,p.sfx[3]*1.5,p.sfx[4]]}})}
  el.style.aspectRatio=`1000/${H}`;el.innerHTML=P.map((p,i)=>{const cp=p.pts.map(([x,y])=>`${x/10}% ${y/H*100}%`).join(',');const [src,x,y,w,h]=p.img;const xs=p.pts.map(q=>q[0]),ys=p.pts.map(q=>q[1]),bx=Math.min(...xs),by=Math.min(...ys),bw=Math.max(...xs)-bx,bh=Math.max(...ys)-by;
   return`<div class="pn" style="--dl:${i*.13}s;--dx:${[-9,9,5][i]}%;--dy:${[0,-6,9][i]}%"><div class="cl" style="clip-path:polygon(${cp})">${p.m?`<div class="tone" style="--m:${p.m};left:${bx/10}%;top:${by/H*100}%;width:${bw/10}%;height:${bh/H*100}%"></div>`:''}<img src="${src}" alt="${p.alt}" style="left:${x/10}%;top:${y/H*100}%;width:${w/10}%;height:${h/H*100}%"></div><svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" aria-hidden="true"><polygon points="${p.pts.map(q=>q.join()).join(' ')}"/></svg></div>${p.sfx?`<span class="sfx" aria-hidden="true" style="--dl:${.2+i*.15}s;--c:${p.sfx[4]};left:${p.sfx[1]/10}%;top:${p.sfx[2]/H*100}%;font-size:calc(min(100vw - 2*var(--pad),1320px)*${p.sfx[3]/1000})">${p.sfx[0]}</span>`:''}`}).join('')};
  draw();let last=mob();addEventListener('resize',()=>{if(mob()!==last){last=mob();draw()}});return el}
for(const d of DIRS){const c=CH[d.id],s=document.createElement('section');s.className='ch';s.id=d.id;s.style.setProperty('--tint',c.tint);s.innerHTML=`<div class="in"><div class="hd"><div class="no sm">${c.no}</div><h2>${c.t}</h2><p><b>${d.name}</b>。${d.description}</p></div><ul class="toc">${d.posts.map(p=>`<li><a href="${SITE+p.to}">${p.title}</a></li>`).join('')}</ul></div>`;s.querySelector('.hd').after(spread(c));$('#chs').append(s)}
$('#keyimg').src=key;
$('#bks').innerHTML=[['CraftSail 出海运营手册','全 32 篇',ship,'#8fd0ea','/craftsail-book','流量公式、出海收款、iOS 上架、SEO 落地，把海外增长拆成一道道工程题。'],['Claude Code 源码精读','全 12 章',box,'#ff9a76','/books/claude-code','实战上手 4 章，源码精读 8 章，拆透 1,987 个文件和三层门控机制。']].map(b=>`<a class="bk" href="${SITE+b[4]}"><div class="vol"><div class="bd" style="--cv:${b[3]}"><div class="sp"></div><div class="f"><b>${b[0]}</b><img src="${b[2]}" alt=""><span>${b[1]}</span></div></div></div><div><h3>${b[0]}</h3><p>${b[5]}</p></div></a>`).join('');
$('#pl').innerHTML=XS.filter(x=>x.views).slice(0,6).map((x,i)=>`<li><span class="rk">${i+1}</span><a href="${x.url||'https://x.com/szw666888'}">${x.title}</a><span class="v">${x.views}</span></li>`).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:mob()?.08:.25});document.querySelectorAll('.spread').forEach(e=>io.observe(e));
// ---- combo
$('#foes').innerHTML=PRS.map(p=>`<a href="https://github.com/${p.repo}">${p.name} ${p.merged}</a>`).join('');
const total=PRS.reduce((a,p)=>a+p.merged,0),foe=[...document.querySelectorAll('#foes a')],cnt=$('#cnt'),combo=$('#combo'),rays=$('.rays');let n=0,run=0;
function hit(x,y){n++;cnt.textContent=n;let acc=0;PRS.forEach((p,i)=>{acc+=p.merged;foe[i].classList.toggle('ko',n>=acc)});
 if(reduce)return;const r=combo.getBoundingClientRect(),e=document.createElement('i');e.className='pow';const a=Math.random()*6.28,q=.22+Math.random()*.26;e.style.cssText=`--s:${90+Math.random()*190}px;--c:${['#fff','#ffd51c','#e8202c'][n%3]};left:${x??r.width*(.5+Math.cos(a)*q)}px;top:${y??r.height*(.46+Math.sin(a)*q)}px;rotate:${Math.random()*90}deg`;combo.append(e);setTimeout(()=>e.remove(),400);
 cnt.animate([{transform:`scale(1.13) translate(${Math.random()*16-8}px,${Math.random()*12-6}px)`},{transform:'none'}],{duration:110});rays.style.setProperty('--a',n*37%360+'deg')}
function flurry(){if(run)return;run=1;n=0;if(reduce){n=total-1;hit();run=0;return}const go=()=>{hit();if(n<total)setTimeout(go,n<8?130-n*11:n>total-6?70+(n-total+6)*45:28);else run=0};go()}
$('#ring').addEventListener('click',e=>{const r=combo.getBoundingClientRect();if(run)return;n=0;hit(e.detail?e.clientX-r.left:undefined,e.detail?e.clientY-r.top:undefined);flurry()});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){flurry();o.disconnect()}}),{threshold:.45}).observe(combo);
// ---- cover: halftone face, boiling speed lines, full-colour lens under the pointer
(async()=>{const cv=$('#face'),gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:false});if(!gl)return;const img=new Image();img.src=avatar;await img.decode();
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R,M;uniform float T,D,LR,Z,MB;uniform sampler2D I;
 float h(float n){return fract(sin(n*127.1)*43758.5453);}
 vec2 uvOf(vec2 f){vec2 c=MB>.5?vec2(R.x*.44,R.y*.5):vec2(R.x*.285,R.y*.47);float s=(MB>.5?R.y*1.04:R.y*1.13)*Z;vec2 q=(f-c-(M-R*.5)*.018)/s+.5;return vec2(q.x,1.-q.y*.972);}
 vec4 px(vec2 u){return texture2D(I,clamp(u,0.,1.));}
 float bg(vec2 u,vec3 c){float o=step(u.x,0.)+step(1.-u.y*.075,u.x)+step(u.y,.03)+step(1.,u.y);float g=smoothstep(.0,.05,c.g-c.r);float w=step(u.x,.09)*step(u.y,.43);return clamp(o+g+w,0.,1.);}
 float lum(vec3 c){return dot(c,vec3(.34,.5,.16));}
 void main(){vec2 f=gl_FragCoord.xy;vec2 u=uvOf(f);vec3 c=px(u).rgb;float b=bg(u,c);
  float cell=7.*D;mat2 r=mat2(.7071,-.7071,.7071,.7071);vec2 g=r*f;vec2 id=floor(g/cell)+.5;vec2 ctr=id*cell*r;vec2 uc=uvOf(ctr);float l=lum(px(uc).rgb);
  float rad=sqrt(clamp(1.-(l-.16)/.62,0.,1.))*.74;float dd=length(g/cell-id);float dot1=1.-smoothstep(rad-.09,rad+.09,dd);if(l>.76)dot1=0.;
  vec2 e=vec2(1.6/512.);float gx=lum(px(u+vec2(e.x,0.)).rgb)-lum(px(u-vec2(e.x,0.)).rgb),gy=lum(px(u+vec2(0.,e.y)).rgb)-lum(px(u-vec2(0.,e.y)).rgb);float ed=smoothstep(.11,.2,length(vec2(gx,gy)));
  float solid=1.-smoothstep(.17,.24,lum(c));vec3 ink=vec3(.09,.075,.10),yel=vec3(1.,.835,.11);
  vec3 face=mix(vec3(1.),ink,max(max(dot1,ed),solid));
  vec2 o=(MB>.5?vec2(R.x*.44,R.y*.5):vec2(R.x*.36,R.y*.5));vec2 q=f-o;float a=atan(q.y,q.x)/6.28318*230.;float k=floor(a),tt=floor(T*8.);float w=h(k+tt*17.);float st=R.y*(.40+.34*h(k*3.1+tt*7.));float taper=clamp((length(q)-st)/(R.y*.55),0.,1.);float ln=step(.46,w)*(1.-smoothstep(taper*.5-.06,taper*.5+.02,abs(fract(a)-.5)))*step(.001,taper);
  vec3 back=mix(yel,ink,ln);vec3 col=mix(face,back,b);float eg=(u.x-(1.-u.y*.075))*(MB>.5?R.y*1.04:R.y*1.13)*Z;if(eg>0.&&eg<6.*D)col=ink;else if(eg>=6.*D&&eg<18.*D)col=vec3(1.);else if(eg>=18.*D&&eg<23.*D)col=ink;
  float ang=atan(f.y-M.y,f.x-M.x);float star=LR*(1.+.16*(abs(fract(ang/6.28318*13.+h(tt)*.3)-.5)*2.-.5));float md=length(f-M);
  if(md<star){vec3 full=mix(c*1.04,yel,step(.5,b));col=full;}
  else if(md<star+5.*D)col=ink;else if(md<star+11.*D)col=vec3(1.);
  gl_FragColor=vec4(col,1.);}`));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const U=k=>gl.getUniformLocation(pr,k),L=Object.fromEntries(['R','M','T','D','LR','Z','MB'].map(k=>[k,U(k)]));let d=1,vis=true;const m={x:0,y:0,tx:0,ty:0,r:0,tr:0,seen:0};
 const size=()=>{d=Math.min(devicePixelRatio,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;gl.viewport(0,0,cv.width,cv.height);if(!m.seen){const w=cv.clientWidth,h=cv.clientHeight,s=mob()?h*1.04:h*1.13;m.x=m.tx=w*(mob()?.44:.285)-.085*s;m.y=m.ty=h*(mob()?.5:.53)+.125*s}};size();addEventListener('resize',size);
 $('#cover').addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.tx=e.clientX-r.left;m.ty=e.clientY-r.top;m.seen=1;m.tr=1});$('#cover').addEventListener('pointerleave',()=>m.tr=0);
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);const t0=performance.now();
 const fr=now=>{if(vis){const t=(now-t0)/1000;if(!m.seen)m.tr=t>1&&t<4.2?1:0;m.x+=(m.tx-m.x)*.2;m.y+=(m.ty-m.y)*.2;m.r+=(m.tr-m.r)*.14;const z=reduce?1:1+.5*Math.pow(1-Math.min(1,t/.5),3);
  gl.uniform2f(L.R,cv.width,cv.height);gl.uniform2f(L.M,m.x*d,cv.height-m.y*d);gl.uniform1f(L.T,reduce?0:t);gl.uniform1f(L.D,d);gl.uniform1f(L.LR,m.r*Math.min(cv.clientWidth,900)*.135*d);gl.uniform1f(L.Z,z);gl.uniform1f(L.MB,mob()?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}requestAnimationFrame(fr)};requestAnimationFrame(fr)})();
