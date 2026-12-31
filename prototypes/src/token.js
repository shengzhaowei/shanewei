import * as THREE from 'three';
import { DIRS, PRS, XS, SITE } from './data.js';
import { CORPUS } from './corpus.js';
import avatar from './avatar.jpg';
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=()=>innerWidth<=820;
// ---- DOM from real site data
let pid=0;const H2={agent:'AI Agents<br>工程落地与安全','memory-rag':'记忆系统、RAG<br>与企业知识库','harness-infra':'AI Infra、Harness<br>机制与源码拆解','geo-product':'SEO / GEO、AIGC<br>与产品复盘'};
$('#dirs').outerHTML=DIRS.map(d=>`<section id="${d.id}"><div class="w"><h2>${H2[d.id]}</h2><p class="d">${d.description}</p><ul class="posts">${d.posts.map(p=>`<li><a data-post="${pid++}" href="${SITE+p.to}"><span>${p.title}</span><span>${p.date.slice(5)}</span></a></li>`).join('')}</ul></div></section>`).join('');
$('#prs').innerHTML=PRS.map(p=>`<li><a href="https://github.com/${p.repo}"><span>${p.name}</span><b>${p.merged}</b></a></li>`).join('');
$('#xs').innerHTML=XS.filter(x=>x.views).slice(0,4).map(x=>`<li><a href="${x.url||'https://x.com/szw666888'}"><span>${x.title}</span><span>${x.views}</span></a></li>`).join('');
$('header nav a').href='#'+DIRS[0].id;

const G=mobile()?108:150,N=G*G,NP=CORPUS.length;
const rnd=(s=>()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296))(7);
// ---- glyph atlas
const freq={};for(const t of CORPUS)for(const c of t)freq[c]=(freq[c]||0)+1;
const glyphs=Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).slice(0,1024);const gi=Object.fromEntries(glyphs.map((c,i)=>[c,i]));
const per=N/NP,text=new Float32Array(N),post=new Float32Array(N);
for(let i=0;i<N;i++){const p=Math.min(NP-1,Math.floor(i/per)),t=CORPUS[p];let k=Math.floor(i-p*per)%t.length;while(!(t[k] in gi))k=(k+1)%t.length;text[i]=gi[t[k]];post[i]=p}
function atlas(){const S=2048,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='600 50px "Noto Sans SC P"';glyphs.forEach((g,i)=>x.fillText(g,(i%32)*64+32,Math.floor(i/32)*64+35));
  const t=new THREE.CanvasTexture(c);t.flipY=false;t.anisotropy=8;return t}
// ---- target shapes, each [x,y,z,light]
const mk=f=>{const a=new Float32Array(N*4);for(let i=0;i<N;i++)a.set(f(i,i/N),i*4);return a};
const TAU=Math.PI*2;
function sampleImage(img){const c=document.createElement('canvas');c.width=c.height=G;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,14,512,498,0,0,G,G);const d=x.getImageData(0,0,G,G).data;
  return mk(i=>{const u=(i%G)/G,v=Math.floor(i/G)/G,r=d[i*4],g=d[i*4+1],b=d[i*4+2];let l=(r*.35+g*.45+b*.2)/255;
    const bg=g>r||(u<.1&&v<.42);
    l=Math.pow(Math.max(0,(l-.12)/.86),1.55);
    const e=Math.min(1,Math.min(u,1-u,v+.05,1-v)*9+(rnd()-.5)*.5);l*=Math.max(0,e);
    return[(u-.5)*3.75,(.5-v)*3.75,bg?0:l*.4,bg?0:(.07+l*.93)*Math.min(1,Math.max(0,e))]})}
function sampleText(str,font,w,h){const c=document.createElement('canvas');c.width=900;c.height=420;const x=c.getContext('2d',{willReadFrequently:true});x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillText(str,450,215,880);const d=x.getImageData(0,0,900,420).data,pts=[];
  for(let j=0;j<420;j+=2)for(let i=0;i<900;i+=2)if(d[(j*900+i)*4+3]>128)pts.push([i/900-.5,.5-j/420]);
  return mk((i,t)=>{const p=pts[Math.floor(t*pts.length)];return[p[0]*w+(rnd()-.5)*.012,p[1]*h+(rnd()-.5)*.012,(rnd()-.5)*.34,.45+rnd()*.55]})}
const sea=mk(i=>{const u=(i%G)/G,v=Math.floor(i/G)/G;return[(u-.5)*9,-.55,(v-.62)*7,.25+.6*v]});
const torus=mk((i,t)=>{const a=t*TAU,b=rnd()*TAU,r=.36+.1*Math.sin(a*3);return[Math.cos(a)*(1.25+r*Math.cos(b)),Math.sin(a)*(1.25+r*Math.cos(b)),r*Math.sin(b),.35+.65*rnd()]});
const layers=mk((i,t)=>{const L=[.07,.24,.55,1],k=L.findIndex(x=>t<x),w=[.55,.95,1.35,1.75][k],y=[1.3,.55,-.3,-1.2][k],lo=L[k-1]||0,q=Math.ceil(Math.sqrt(N*(L[k]-lo))),j=Math.floor((t-lo)*N);return[((j%q)/q-.5)*w*1.4,y,(Math.floor(j/q)/q-.5)*w*1.4,[1,.8,.55,.36][k]]});
const lattice=mk((i,t)=>{if(t<.28){const a=Math.acos(1-2*rnd()),b=rnd()*TAU,r=.46;return[r*Math.sin(a)*Math.cos(b),r*Math.cos(a),r*Math.sin(a)*Math.sin(b),1]}
  const ax=Math.floor(rnd()*3),g=[-1,-.333,.333,1],p=[0,0,0];p[ax]=rnd()*2-1;p[(ax+1)%3]=g[Math.floor(rnd()*4)];p[(ax+2)%3]=g[Math.floor(rnd()*4)];return[p[0]*1.05,p[1]*1.05,p[2]*1.05,.3+.35*rnd()]});
// rough land masses as [lon,lat,rx,ry] in degrees, enough to read as Earth
const LAND=[[-100,50,28,18],[-112,64,34,9],[-95,36,18,10],[-102,22,9,9],[-85,13,6,5],[-60,-8,17,15],[-64,-30,9,20],[-42,72,14,10],[20,8,20,12],[8,20,24,12],[24,-15,13,20],[12,49,16,9],[30,60,26,9],[95,60,62,13],[95,42,42,14],[78,22,10,13],[103,20,11,10],[118,34,10,10],[112,-2,16,6],[134,-25,19,11],[45,28,12,12],[138,37,4,7],[0,-84,180,8]];
const land=(lo,la)=>LAND.some(([x,y,a,b])=>((lo-x)/a)**2+((la-y)/b)**2<1);
const rings=[];{const K=G>120?62:46;let sum=0;for(let k=0;k<K;k++)sum+=Math.cos(((k+.5)/K-.5)*Math.PI);for(let k=0;k<K;k++){const la=((k+.5)/K-.5)*Math.PI,n=Math.round(N*Math.cos(la)/sum);for(let q=0;q<n;q++)rings.push([la,q/n*TAU])}}
const globe=mk(i=>{const[la,lo]=rings[Math.min(i,rings.length-1)],r=1.5,l=land(((lo*180/Math.PI+180)%360)-180,la*180/Math.PI);const R=r*(l?1.025:1);return[Math.cos(la)*Math.sin(lo)*R,Math.sin(la)*R,Math.cos(la)*Math.cos(lo)*R,l?1:.17]});
const book=mk((i,t)=>{const s=t<.5?-1:1,h=(t*2)%1,u=rnd(),ln=Math.floor(h*30),short=ln%7===6?.55:1,edge=rnd()<.13;const x=edge?(rnd()<.5?1:u):.1+u*.8*short,v=edge?(x===1?rnd():(rnd()<.5?0:1)):(ln+.9)/31.5;return[s*(.03+x*1.32),(.5-v)*2.1,.4*Math.sin(x*Math.PI*.7),edge?.55:.95]});
const blocks=[];PRS.forEach((p,c)=>{for(let r=0;r<p.merged;r++)blocks.push([c,r])});
const bars=mk((i,t)=>{const b=blocks[Math.floor(t*blocks.length)],s=.13,f=Math.floor(rnd()*3),q=[rnd()-.5,rnd()-.5,rnd()-.5];q[f]=q[f]>0?.5:-.5;return[(b[0]-4.5)*.34+q[0]*.24,-1.5+b[1]*.115+q[1]*s*.72,q[2]*.24,f===1?1:f===0?.7:.42]});
const WC=Math.round(G*1.5),wall=mk(i=>{const u=(i%WC)/WC,v=Math.floor(i/WC)/(N/WC),x=(u-.5)*5.6,y=(.5-v)*2.5,row=Math.floor((y+5)/.25),fx=((x+10+(row%2)*.35)/.7)%1,fy=((y+5)/.25)%1;return[x,y,0,(fx<.045||fy<.13)?0:.8]});

let S=[];const ORDER=['hero','about',...DIRS.map(d=>d.id),'books','pr','x','wall'];
//        desktop offset x,y,z          tilt x,y      spin  mobile y,scale
const V={hero:[1.42,-.02,0,0,0,0,.74,.74],about:[0,-.95,-.6,.12,0,0,.1,1],agent:[1.35,0,-.5,-.62,.32,0,.72,.62],'memory-rag':[1.4,0,-.7,.36,.7,.08,.72,.6],'harness-infra':[1.35,0,-.9,.42,.6,.16,.72,.6],'geo-product':[1.4,0,-.5,.3,0,.18,.72,.62],books:[1.4,-.05,-.5,-.62,-.3,0,.72,.62],pr:[1.35,.1,-.8,.28,-.55,0,.72,.62],x:[1.3,.1,-.8,0,-.4,0,.8,.52],wall:[0,.42,0,0,0,0,.42,.62]};
const cv=$('#c'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'high-performance'});
const cam=new THREE.PerspectiveCamera(40,1,.1,40);cam.position.z=5;
const scene=new THREE.Scene(),geo=new THREE.BufferGeometry();
const U={uTex:{value:null},uMix:{value:0},uTime:{value:0},uIntro:{value:reduce?1:0},uFocus:{value:-1},uFocusK:{value:0},uPx:{value:1},uAsp:{value:1},uA:{value:0},uB:{value:0},uRA:{value:new THREE.Matrix3()},uRB:{value:new THREE.Matrix3()},uOA:{value:new THREE.Vector4()},uOB:{value:new THREE.Vector4()},uPtr:{value:new THREE.Vector2(9,9)},uHit:{value:new THREE.Vector2()},uBreak:{value:0},uSA:{value:1},uSB:{value:1},uDim:{value:1}};
const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,vertexShader:`
attribute vec4 aA,aB;attribute float aG,aP;attribute vec3 aR;
uniform float uSA,uSB,uMix,uTime,uIntro,uFocus,uFocusK,uPx,uAsp,uA,uB,uBreak,uSize,uDim;uniform mat3 uRA,uRB;uniform vec4 uOA,uOB;uniform vec2 uPtr,uHit;
varying float vL,vHot,vG;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 anim(vec3 p,float id){
  if(id==1.){p.y+=sin(p.x*1.25+uTime*.7)*.2+sin(p.z*1.9-uTime*.55+p.x*.5)*.17;}
  if(id==9.&&uBreak>0.){float row=floor((p.y+5.)/.25);float o=mod(row,2.)*.35;float col=floor((p.x+10.+o)/.7);vec2 c=vec2((col+.5)*.7-10.-o,(row+.5)*.25-5.);
    vec2 d=c-uHit;float f=exp(-dot(d,d)*.42);vec3 r=vec3(h1(vec2(col,row)),h1(vec2(row,col+3.)),h1(vec2(col+7.,row)));float a=(r.x-.5)*7.*uBreak*f;vec2 q=p.xy-c;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
    vec2 dr=normalize(d+.001);dr.y=abs(dr.y)*.8+.22;p.xy=c+q+dr*(.7+r.y)*vec2(2.1,1.5)*uBreak*f;p.z+=(r.z*3.2+.3)*uBreak*f;}
  return p;}
void main(){
  float k=clamp(uMix*1.55-aR.x*.55,0.,1.);k=k*k*(3.-2.*k);
  vec3 a=uRA*(anim(aA.xyz,uA)*uOA.w)+uOA.xyz;vec3 b=uRB*(anim(aB.xyz,uB)*uOB.w)+uOB.xyz;
  vec3 p=mix(a,b,k);float mid=sin(k*3.14159);
  p+=vec3(sin(p.y*2.3+aR.y*6.28+uTime*.3),cos(p.x*2.1+aR.z*6.28),sin(p.x*1.7+aR.x*6.28))*mid*(.35+aR.y*.6);
  float it=clamp(uIntro*1.7-aR.y*.7,0.,1.);it=1.-pow(1.-it,3.);
  p=mix(vec3((aR.x-.5)*11.,(aR.y-.5)*8.,(aR.z-.5)*7.-1.),p,it);
  vL=mix(aA.w,aB.w,k)*mix(.25,1.,it);
  vec4 mv=modelViewMatrix*vec4(p,1.);vec4 c=projectionMatrix*mv;
  vec2 n=c.xy/c.w;vec2 d=(n-uPtr)*vec2(uAsp,1.);float r=length(d),RL=.36,q=min(1.,r/RL),mg=r<RL?3.4/(1.+2.4*q):1.;float att=r<RL?smoothstep(1.,.72,q*mg):0.;
  c.xy=(uPtr+d*mg/vec2(uAsp,1.))*c.w;
  float foc=uFocusK*step(abs(aP-uFocus),.5);
  vHot=max(att,foc);
  vL=mix(vL,vL*.38,uFocusK*(1.-foc))*uDim;vL=max(vL,max(att*.8*step(.03,vL),foc*.95));
  gl_Position=c;gl_PointSize=mix(uSA,uSB,k)*uPx/-mv.z*mix(.55+.5*vL,1.,att)*mix(1.,mg*.92,att)*(1.+foc*.45);vG=aG;}`,
fragmentShader:`
uniform sampler2D uTex;varying float vL,vHot,vG;
void main(){vec2 g=vec2(mod(vG,32.),floor(vG/32.));float a=texture2D(uTex,(g+gl_PointCoord*.96+.02)/32.).a;a=smoothstep(.12,.62,a);
 vec3 col=mix(vec3(.42,.40,1.),vec3(.965,.957,1.),smoothstep(.1,.75,vL));col=mix(col,vec3(1.,.69,.34),clamp(vHot*1.25,0.,1.));
 float o=a*clamp(vL*1.25,0.,1.);if(o<.01)discard;gl_FragColor=vec4(col,o);}`});
const rA=new Float32Array(N*3);for(let i=0;i<N*3;i++)rA[i]=rnd();
geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));
geo.setAttribute('aG',new THREE.BufferAttribute(text,1));geo.setAttribute('aP',new THREE.BufferAttribute(post,1));geo.setAttribute('aR',new THREE.BufferAttribute(rA,3));
const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;scene.add(pts);

let centers=[];
function resize(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();U.uAsp.value=w/h;
  U.uPx.value=R.getPixelRatio()*h/(2*Math.tan(20*Math.PI/180));measure()}
function measure(){centers=ORDER.map((id,i)=>{const e=document.getElementById(id);return i?e.offsetTop+e.offsetHeight/2:innerHeight/2})}
const ptr={x:0,y:0,tx:9,ty:9};
addEventListener('pointermove',e=>{ptr.tx=e.clientX/innerWidth*2-1;ptr.ty=1-e.clientY/innerHeight*2;ptr.x=ptr.tx;ptr.y=ptr.ty});
document.documentElement.addEventListener('pointerleave',()=>{ptr.tx=ptr.ty=9});
document.querySelectorAll('[data-post]').forEach(a=>{const on=()=>{U.uFocus.value=+a.dataset.post;fk=1},off=()=>fk=0;a.addEventListener('pointerenter',on);a.addEventListener('focus',on);a.addEventListener('pointerleave',off);a.addEventListener('blur',off)});
let fk=0,hitAt=-9;const blocksEl=document.querySelectorAll('main .w');const psize=id=>(id==='hero'||id==='wall'?.0285:.037)*off(id)[3];
$('#hit').addEventListener('click',e=>{const v=viewSize();const o=off('wall');const cx=e.detail?e.clientX:innerWidth/2,cy=e.detail?e.clientY:innerHeight*.35;U.uHit.value.set(((cx/innerWidth-.5)*v.w-o[0])/o[3],((.5-cy/innerHeight)*v.h-o[1])/o[3]);hitAt=performance.now()/1000});
const viewSize=()=>{const h=2*5*Math.tan(20*Math.PI/180);return{h,w:h*innerWidth/innerHeight}};
const off=id=>{const v=V[id];return mobile()?[id==='hero'?.12:0,v[6],v[2],v[7]]:[v[0]*Math.min(1.15,innerWidth/innerHeight/1.6),v[1],v[2],1]};
const E=new THREE.Euler(),M4=new THREE.Matrix4();
let sm={x:0,y:0},cur=[-1,-1],t0=performance.now(),last=t0;
function rot(m,id,t){const v=V[id];E.set(v[3]-sm.y*.1,v[4]+(reduce?0:t*v[5])+sm.x*.16,id==='agent'&&!reduce?t*.22:0);m.setFromMatrix4(M4.makeRotationFromEuler(E))}
function frame(now){const t=now/1000,dt=Math.min(.05,(now-last)/1000);last=now;
  const y=scrollY+innerHeight/2;let i=0;while(i<centers.length-2&&y>=centers[i+1])i++;
  const f=Math.min(1,Math.max(0,(y-centers[i])/(centers[i+1]-centers[i]))),m=Math.min(1,Math.max(0,(f-.24)/.5));
  if(cur[0]!==i){geo.setAttribute('aA',S[i]);geo.setAttribute('aB',S[i+1]);cur=[i,i+1];U.uA.value=i;U.uB.value=i+1}
  U.uMix.value=m;U.uTime.value=reduce?0:t;if(!reduce)U.uIntro.value=Math.min(1,(now-t0)/2600);
  sm.x+=(ptr.x-sm.x)*dt*4;sm.y+=(ptr.y-sm.y)*dt*4;
  U.uPtr.value.x+=(ptr.tx-U.uPtr.value.x)*Math.min(1,dt*14);U.uPtr.value.y+=(ptr.ty-U.uPtr.value.y)*Math.min(1,dt*14);
  U.uFocusK.value+=(fk-U.uFocusK.value)*dt*8;
  const h=t-hitAt;U.uBreak.value=h<4?(h<.9?1-Math.pow(1-h/.9,4):h<2.4?1:1-Math.pow(Math.min(1,(h-2.4)/1.5),2)*(3-2*Math.min(1,(h-2.4)/1.5))):0;
  rot(U.uRA.value,ORDER[i],t);rot(U.uRB.value,ORDER[i+1],t);U.uOA.value.set(...off(ORDER[i]));U.uOB.value.set(...off(ORDER[i+1]));
  U.uSA.value=psize(ORDER[i]);U.uSB.value=psize(ORDER[i+1]);let cov=0;if(mobile())for(const w of blocksEl){const r=w.getBoundingClientRect(),h=innerHeight*.56;cov=Math.max(cov,Math.min(1,Math.max(0,Math.min(h,r.bottom)-Math.max(0,r.top))/(h*.55)))}U.uDim.value=1-.8*cov;
  R.render(scene,cam);requestAnimationFrame(frame)}
(async()=>{const img=new Image();img.src=avatar;await Promise.all([img.decode(),document.fonts.load('600 50px "Noto Sans SC P"','的'),document.fonts.load('800 50px "Archivo P"','5')]);
  U.uTex.value=atlas();
  S=[sampleImage(img),sea,torus,layers,lattice,globe,book,bars,sampleText('50.2万','900 270px "Noto Sans SC P"',3.6,1.68),wall].map(a=>new THREE.BufferAttribute(a,4));
  resize();addEventListener('resize',resize);new ResizeObserver(measure).observe(document.body);t0=last=performance.now();requestAnimationFrame(frame)})();
