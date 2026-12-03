const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
let D=1,W=0,H=0;
function resize(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
addEventListener('resize',resize);resize();

/* ---------- 트랙 ---------- */
const LAPS=3,HW=104,TL=.72;
let CP;
const WB={x:-700,y:-1170,w:2440,h:1330};
function spline(P,per){const n=P.length,o=[];for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];
 for(let k=0;k<per;k++){const t=k/per,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(-a[j]+3*b[j]-3*c[j]+d[j])*t3)))}}return o}
let T=[],N=1,SP=1,BP,BT,BA,BN,RA,RB,bake,decor=[];
const tan=i=>{const a=T[(i+1)%N],b=T[(i-1+N)%N],x=a[0]-b[0],y=a[1]-b[1],l=Math.hypot(x,y);return[x/l,y/l]};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R;
const ell=(g,x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};

const OL='#6a4a58';let LW=2.2;
const B=(x,y,rx,ry,c,sh)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=sh;ctx.fill();ctx.lineWidth=LW;ctx.strokeStyle=OL;ctx.lineJoin='round';ctx.stroke();
 ctx.beginPath();ctx.ellipse(x-rx*.1,y-ry*.12,rx*.86,ry*.84,0,0,7);ctx.fillStyle=c;ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(x-rx*.35,y-ry*.45,rx*.22,ry*.14,-.5,0,7);ctx.fill()};
const RR=(x,y,w,h,r,c)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=LW;ctx.strokeStyle=OL;ctx.lineJoin='round';ctx.stroke()};
const DOT=(x,y,rx,ry,c)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=c;ctx.fill()};

/* ---------- 바닥(잔디/길/개울/돌다리) ---------- */
/* ---------- 맵 만들기 (TRACKS는 maps.js) ---------- */
function buildTrack(def){
 CP=def.cp;T=spline(CP,24);N=T.length;
 let per=0;for(let i=0;i<N;i++)per+=Math.hypot(T[(i+1)%N][0]-T[i][0],T[(i+1)%N][1]-T[i][1]);SP=per/N;
 let BI=0,bd=1e9;T.forEach((p,i)=>{const d=Math.hypot(p[0]-def.bridge[0],p[1]-def.bridge[1]);if(d<bd){bd=d;BI=i}});
 BP=T[BI];BT=tan(BI);BA=Math.atan2(BT[1],BT[0]);BN=[-BT[1],BT[0]];
 RA=[BP[0]-BN[0]*340,BP[1]-BN[1]*340];RB=[BP[0]+BN[0]*340,BP[1]+BN[1]*340];
 R=rng(def.seed);
bake=(()=>{const c=document.createElement('canvas');c.width=WB.w;c.height=WB.h;const g=c.getContext('2d');g.translate(-WB.x,-WB.y);
 g.fillStyle='#a9e070';g.fillRect(WB.x,WB.y,WB.w,WB.h);
 const gc=['#b4e67c','#9fd666','#bdeb88','#a3da6b'];
 for(let i=0;i<240;i++){g.fillStyle=gc[i%4];ell(g,WB.x+R()*WB.w,WB.y+R()*WB.h,40+R()*90,25+R()*55)}
 g.strokeStyle='#86c557';g.lineWidth=2.5;g.lineCap='round';
 for(let i=0;i<700;i++){const x=WB.x+R()*WB.w,y=WB.y+R()*WB.h;g.beginPath();g.moveTo(x-5,y);g.lineTo(x-2,y-8);g.moveTo(x,y);g.lineTo(x,y-10);g.moveTo(x+5,y);g.lineTo(x+2,y-8);g.stroke()}
 const fc=['#ffd1e0','#fff4a8','#ffffff','#e2d2ff'];
 for(let i=0;i<260;i++){const x=WB.x+R()*WB.w,y=WB.y+R()*WB.h;g.fillStyle=fc[i%4];g.strokeStyle='#8a6a70';g.lineWidth=1.5;g.beginPath();g.arc(x,y,5,0,7);g.fill();g.stroke();g.fillStyle='#ffcf5a';g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}
 for(const[w,col]of[[134,'#5f9fc2'],[118,'#8fd6f0'],[92,'#b3e8f8']]){g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(...RA);g.lineTo(...RB);g.stroke()}
 g.strokeStyle='#ffffffcc';g.lineWidth=3;for(let i=0;i<9;i++){const u=.1+i*.1,x=RA[0]+(RB[0]-RA[0])*u,y=RA[1]+(RB[1]-RA[1])*u;g.beginPath();g.arc(x+(i%2?18:-18),y,10,0,3.14);g.stroke()}
 g.lineCap='butt';g.lineJoin='round';
 const path=()=>{g.beginPath();T.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()};
 path();g.lineWidth=HW*2+26;g.strokeStyle='#7a5a52';g.stroke();
 path();g.lineWidth=HW*2+16;g.strokeStyle='#fff';g.stroke();
 g.setLineDash([26,26]);g.strokeStyle='#ff9bb5';g.stroke();g.setLineDash([]);
 path();g.lineWidth=HW*2;g.strokeStyle='#f3d79c';g.stroke();
 path();g.lineWidth=HW*2-16;g.strokeStyle='#fff3cf';g.stroke();
 path();g.lineWidth=5;g.setLineDash([22,28]);g.strokeStyle='#ffe3a3';g.stroke();g.setLineDash([]);
 // 돌다리
 g.save();g.translate(BP[0],BP[1]);g.rotate(BA);g.lineJoin='round';
 g.lineWidth=4;g.strokeStyle=OL;g.fillStyle='#d9d0e2';g.beginPath();g.roundRect(-84,-HW-12,168,HW*2+24,8);g.fill();g.stroke();
 g.strokeStyle='#b3a7be';g.lineWidth=2;for(let x=-63;x<84;x+=21){g.beginPath();g.moveTo(x,-HW-10);g.lineTo(x,HW+10);g.stroke()}
 for(const y of[-HW-14,HW+4]){g.fillStyle='#cdc3d8';g.strokeStyle=OL;g.lineWidth=3.5;g.beginPath();g.roundRect(-92,y,184,11,5);g.fill();g.stroke()}
 for(const x of[-92,92])for(const y of[-HW-9,HW+9]){g.fillStyle='#b8adc4';g.beginPath();g.arc(x,y,9,0,7);g.fill();g.stroke()}
 g.restore();
 // 출발선
 const t0=tan(0);g.save();g.translate(T[0][0],T[0][1]);g.rotate(Math.atan2(t0[1],t0[0]));
 for(let y=-HW,r=0;y<HW;y+=12,r++)for(let q=0;q<2;q++){g.fillStyle=(r+q)%2?'#6a4a58':'#fff';g.fillRect(-12+q*12,y,12,12)}
 g.restore();
 return c})();

/* ---------- 마을 소품 ---------- */
decor=[];
const dTrack=(x,y)=>{let m=1e9;for(let i=0;i<N;i+=2)m=Math.min(m,Math.hypot(x-T[i][0],y-T[i][1]));return m};
const dRiver=(x,y)=>{const vx=RB[0]-RA[0],vy=RB[1]-RA[1];let t=((x-RA[0])*vx+(y-RA[1])*vy)/(vx*vx+vy*vy);t=Math.max(0,Math.min(1,t));return Math.hypot(x-RA[0]-vx*t,y-RA[1]-vy*t)};
def.s.forEach(([x,y])=>{if(dTrack(x,y)>HW+90)decor.push({x,y,k:'s'})});
def.h.forEach(([x,y,c])=>{if(dTrack(x,y)>HW+90)decor.push({x,y,k:'h',c})});
for(let i=0;i<600&&decor.length<175;i++){const x=WB.x+50+R()*(WB.w-100),y=WB.y+60+R()*(WB.h-110);
 if(dTrack(x,y)<HW+75||dRiver(x,y)<115)continue;const mu=decor.length%4===0;
 if(decor.some(d=>Math.hypot(d.x-x,d.y-y)<(d.k==='s'||d.k==='h'?160:mu?50:62)))continue;
 decor.push({x,y,k:mu?'m':'t',c:Math.floor(R()*4),s:.85+R()*.4})}
}
let curMap='forest';buildTrack(TRACKS.forest);
function loadMap(id){if(curMap!==id){buildTrack(TRACKS[id]||TRACKS.forest);curMap=id}}
const TREEC=[['#8fdc8a','#5fb866'],['#a8e68a','#76c46a'],['#7fd9b0','#4fb58a'],['#c4eb7e','#8cc857']];
const CAPC=[['#c9b3ff','#9a82e0'],['#ff9bb5','#e0698a'],['#9be8d0','#64c4a8']];
function drawDecor(d,sx,sy,Z){
 const sc=Z*(d.s||1)*(d.k==='t'?1.35:1.25);
 ctx.setTransform(D,0,0,D,0,0);ctx.translate(sx,sy);ctx.scale(sc,sc);LW=2.2/sc;
 ctx.fillStyle='rgba(70,40,60,.18)';ctx.beginPath();ctx.ellipse(0,0,d.k==='s'?40:d.k==='h'?34:d.k==='m'?24:24,10,0,0,7);ctx.fill();
 if(d.k==='t'){const c=TREEC[d.c];RR(-5,-30,10,30,3,'#d9a98a');B(-17,-38,19,17,c[0],c[1]);B(17,-38,19,17,c[0],c[1]);B(0,-56,26,24,c[0],c[1])}
 else if(d.k==='m'){const c=CAPC[d.c%3];for(const[x,q]of[[-8,1],[16,.7]]){ctx.save();ctx.translate(x,0);ctx.scale(q,q);RR(-5,-14,10,14,4,'#fff3e0');B(0,-18,17,12,c[0],c[1]);DOT(-5,-21,3,2.4,'#fff');DOT(6,-17,2.5,2,'#fff');ctx.restore()}}
 else if(d.k==='h'){const c=CAPC[d.c];RR(-24,-54,48,54,12,'#fff3e0');RR(-7,-28,14,28,7,'#d9a07c');B(14,-38,6,6,'#ffe9a0','#f2c14e');
  B(0,-62,60,36,c[0],c[1]);[[-26,-68,7],[8,-86,8],[32,-62,6],[-4,-58,5]].forEach(([x,y,r])=>DOT(x,y,r,r*.8,'#fff'))}
 else{RR(-32,-50,64,50,10,'#fff0dc');RR(-8,-28,16,28,8,'#e89aa8');B(18,-34,7,7,'#ffe9a0','#f2c14e');
  B(0,-66,50,40,'#ff6f8a','#d9435f');[[-26,-62],[-10,-80],[12,-78],[28,-60],[0,-62],[-16,-50],[18,-48]].forEach(([x,y])=>DOT(x,y,3,2.2,'#ffe9a8'));
  B(-13,-100,11,6,'#7fd98c','#4fb866');B(13,-100,11,6,'#7fd98c','#4fb866');B(0,-104,10,7,'#8fe39a','#4fb866')}
}

/* ---------- 카트 (윗면+옆면이 보이는 스프라이트) ---------- */
const PCOL=['#ff8fab','#7ec8e3','#ffd166','#9be3a0','#c3a6ff','#ffb08a'],ICON={acorn:'🌰',strawberry:'🍓',teacup:'🍵',mushroom:'🍄',lemon:'🍋',blueberry:'🫐'};
function sup(rx,ry,n,tp){const o=[];for(let i=0;i<28;i++){const t=i/28*6.2832,c=Math.cos(t),s=Math.sin(t);let x=rx*Math.sign(c)*Math.abs(c)**(2/n),y=ry*Math.sign(s)*Math.abs(s)**(2/n);if(tp&&x>0)y*=1-tp*x/rx;o.push([x,y])}return o}
const KD={acorn:{sh:sup(27,19,2.4,.15),c:'#e8b878',sd:'#b98a54'},strawberry:{sh:sup(27,20,2.2,.35),c:'#ff6b86',sd:'#c93a58'},
 teacup:{sh:sup(22,22,2,0),c:'#fffaf5',sd:'#b7cde6'},mushroom:{sh:sup(27,22,2.6,0),c:'#c9b3ff',sd:'#8e76d6'},
 lemon:{sh:sup(30,17,1.7,0),c:'#ffe35a',sd:'#d9ae2a'},blueberry:{sh:sup(23,23,2,0),c:'#6f86e8',sd:'#3f55b3'}};
Object.values(KD).forEach(d=>{d.rx=Math.max(...d.sh.map(p=>p[0]));d.ry=Math.max(...d.sh.map(p=>p[1]))});
const HAT={acorn:['#b0764f','#8a5638',1,'#6e4128'],strawberry:['#ff6b86','#c93a58',1,'#5fb866'],teacup:['#fffaf5','#b7cde6',1,'#8fb7e8'],
 mushroom:['#c9b3ff','#8e76d6',1.45,'#fff'],lemon:['#ffe35a','#d9ae2a',1,'#6cc070'],blueberry:['#6f86e8','#3f55b3',1,'#ffe08a']};
function drawKart(k,sx,sy,S){
 const sk=KD[k.skin]?k.skin:'acorn',d=KD[sk],c=Math.cos(k.a),s=Math.sin(k.a),HK=11,Ls=[0,2.2,4.4,6.6,8.8,11];
 const M=z=>ctx.setTransform(D*S*c,D*S*TL*s,-D*S*s,D*S*TL*c,D*sx,D*(sy-z*S));
 const P=()=>{ctx.beginPath();d.sh.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()};
 const E=(x,y,rx,ry,col,st)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=col;ctx.fill();if(st){ctx.lineWidth=1.5;ctx.strokeStyle=st;ctx.stroke()}};
 ctx.lineJoin='round';
 M(0);ctx.fillStyle='rgba(70,40,60,.22)';ctx.beginPath();ctx.ellipse(4,5,d.rx+4,d.ry+4,0,0,7);ctx.fill();
 M(3);for(const x of[-15,15])for(const y of[-1,1]){ctx.beginPath();ctx.ellipse(x,y*(d.ry-1),7.5,4.8,0,0,7);ctx.fillStyle='#5b4a63';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=OL;ctx.stroke()}
 for(const z of Ls){M(z);P();ctx.lineWidth=5;ctx.strokeStyle=OL;ctx.stroke()}
 for(let i=0;i<5;i++){M(Ls[i]);P();ctx.fillStyle=d.sd;ctx.fill()}
 if(sk==='teacup'){M(6);ctx.beginPath();ctx.arc(-d.rx-2,0,6.5,Math.PI/2,Math.PI*1.5);ctx.lineCap='round';ctx.lineWidth=9;ctx.strokeStyle=OL;ctx.stroke();ctx.lineWidth=4.5;ctx.strokeStyle='#fffaf5';ctx.stroke();ctx.lineCap='butt'}
 M(HK);P();ctx.fillStyle=d.c;ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle=d.sd;ctx.stroke();
 if(sk==='acorn'){E(-4,0,17,17,'#b0764f','#7a4a2e');E(-4,0,3.6,3.6,'#7a4a2e')}
 else if(sk==='strawberry'){[[-12,-11],[-12,11],[0,-13],[0,13],[11,-9],[11,9],[-20,0]].forEach(([x,y])=>E(x,y,2.3,1.6,'#ffe9a8'));
  for(let i=0;i<5;i++){ctx.save();ctx.translate(-6,0);ctx.rotate(i*1.2566);E(8,0,8,3.6,'#7fd98c','#3f9a56');ctx.restore()}}
 else if(sk==='teacup'){E(0,0,15,15,'#e0a46f','#a9c8e8');E(-3,-3,7,5,'#f0c595')}
 else if(sk==='mushroom'){[[-10,-8,5],[5,-12,4],[10,6,5.5],[-9,10,3.5],[-1,0,3]].forEach(([x,y,r])=>E(x,y,r,r*.8,'#fff'))}
 else if(sk==='lemon'){E(d.rx-1,0,3.5,3,'#d9ae2a','#a98318');E(-d.rx+1,0,3.5,3,'#d9ae2a','#a98318');
  [[-8,-5],[4,6],[10,-4],[-16,4],[-2,-8]].forEach(([x,y])=>E(x,y,1.6,1.2,'#f2c335'));ctx.save();ctx.translate(-4,0);ctx.rotate(-.6);E(7,0,9,4,'#7fd98c','#3f9a56');ctx.restore()}
 else{ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?3:7,a=i*.6283-1.57;i?ctx.lineTo(4+Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(4+Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fillStyle='#2f3f95';ctx.fill()}
 E(-6,-7,8,3.5,'rgba(255,255,255,.35)');
 for(const y of[-1,1])E(d.rx-5,y*6.5,2.8,2.4,'#fff6b0',OL);
 // 몸(작게) + 머리(크게)
 ctx.setTransform(D,0,0,D,0,0);LW=1.6+S*1.1;
 const bx=sx-3*c*S,by=sy-HK*S-3*s*S*TL,hr=13*S,hy=by-19*S,face=s>-.35;
 B(bx,by-5*S,7.5*S,7*S,PCOL[k.ci%6],'#8a6b86');
 B(bx,hy,hr,hr,face?'#ffe3cc':'#7a5646',face?'#f0bf9f':'#5a3f33');
 if(face){const fx=bx+c*hr*.42,fy=hy+hr*.12+Math.max(0,s)*hr*.1;
  for(const e of[-1,1]){DOT(fx+e*hr*.32,fy,hr*.13,hr*.2,'#3b2a35');DOT(fx+e*hr*.32+hr*.04,fy-hr*.07,hr*.04,hr*.05,'#fff');DOT(fx+e*hr*.62,fy+hr*.3,hr*.17,hr*.1,'rgba(255,120,150,.5)')}}
 const h=HAT[sk];B(bx,hy-hr*.62,hr*h[2]*1.05,hr*.5,h[0],h[1]);B(bx,hy-hr*1.1,hr*.2,hr*.2,h[3],h[1]);
 return hy-hr*1.3;
}
function tag(k,sx,top){
 ctx.setTransform(D,0,0,D,0,0);ctx.font='bold 14px Jua,sans-serif';ctx.textAlign='center';
 const w=ctx.measureText(k.name).width+16,y=top-10;
 ctx.fillStyle=PCOL[k.ci%6];ctx.beginPath();ctx.roundRect(sx-w/2,y-11,w,21,10);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=OL;ctx.stroke();
 ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.strokeText(k.name,sx,y+4);ctx.fillStyle='#fff';ctx.fillText(k.name,sx,y+4);
 if(k===me){ctx.beginPath();ctx.moveTo(sx-6,y+10);ctx.lineTo(sx+6,y+10);ctx.lineTo(sx,y+17);ctx.closePath();ctx.fillStyle=PCOL[k.ci%6];ctx.fill();ctx.stroke()}
}

/* ---------- 상태 ---------- */
let fins=[],over=false,ws,closed=false,myId=0,room={players:[],host:0,code:''},me=null,remotes=new Map(),racing=false,goTime=0,keys={},ps=[],lastSend=0,last=0,lastC=null,DT=.016,cam={x:0,y:0};
let assist=1;try{const v=localStorage.getItem('assist');if(v!==null)assist=+v}catch{}
const ALAB=['꺼짐','보통','강함'];
function cycleAssist(){assist=(assist+1)%3;try{localStorage.setItem('assist',assist)}catch{}toast('🎮 조작 도우미: '+ALAB[assist]);$('abtn').textContent='🎮 조작 도우미: '+ALAB[assist]}
const tx=o=>ws&&ws.readyState===1&&ws.send(JSON.stringify(o));
const show=n=>{['home','lobby'].forEach(s=>$(s).classList.toggle('hide',s!==n));$('hud').classList.toggle('hide',n!=='game')};
const fmt=ms=>{const s=ms/1000;return Math.floor(s/60)+':'+(s%60).toFixed(2).padStart(5,'0')};
function big(txt,ms){const e=$('big');e.textContent=txt;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');clearTimeout(big.t);if(ms)big.t=setTimeout(()=>e.textContent='',ms)}
function toast(m){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2500)}

function mk(pl,s){const back=70+(s>>1)*80,n=Math.round(back/SP),i=(N-n)%N,t=tan(i),side=(s&1?1:-1)*34,a=Math.atan2(t[1],t[0]);
 const x=T[i][0]-t[1]*side,y=T[i][1]+t[0]*side;
 return{id:pl.id,name:pl.name,skin:pl.skin,ci:room.players.findIndex(q=>q.id===pl.id),x,y,a,vx:0,vy:0,p:-n,idx:i,dist:0,drift:0,gauge:0,boost:0,tx:x,ty:y,ta:a,tp:-n,dl:0,bo:0,fin:0,time:0}}

/* ---------- 입력 ---------- */
const KM={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'shift',ShiftRight:'shift',Space:'space'};
addEventListener('keydown',e=>{if(e.code==='KeyH'&&racing&&!e.repeat)cycleAssist();
 if(e.code==='F2'&&!e.repeat){e.preventDefault();COL.debug=!COL.debug;toast('충돌 모양 보기: '+(COL.debug?'켜짐':'꺼짐'))}const k=KM[e.code];if(k){keys[k]=1;if(racing)e.preventDefault()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});
addEventListener('blur',()=>keys={});

/* ---------- 카트 충돌 (캡슐 판정 + 질량/반발/마찰/회전) ---------- */
// 카트 하나 = 앞뒤로 긴 캡슐(가운데 선분 + 둥근 반지름). 원 판정과 달리 앞코/옆구리/뒤꽁무니가 구분돼서
// '앞을 막기', '옆구리 들이받기' 같은 규칙을 얹기 좋습니다.
// 확장 지점: COL.mass(k)  → 무게 보정(부스터·아이템·방어막 등)
//           COL.onHit   → 충돌 이벤트를 받는 함수 목록. 예) COL.onHit.push(h=>{ if(h.part==='front'&&h.speed>300) ... })
//           h = {k:내카트, other:상대, part/otherPart:'front'|'side'|'rear', j:충격량, speed:부딪힌 속도, nx,ny:상대→나 방향, px,py:접촉점, net:상대가 알려준 충돌인지}
const KS=1.6; // 카트 그림 배율 (그리기와 충돌 크기가 같이 따라감)
const COL={
 e:.55,        // 반발 (0=붙음, 1=통통 튐)
 mu:.35,       // 옆으로 긁힐 때 마찰 (높을수록 서로 끌림)
 spin:.6,      // 중심을 벗어나 맞았을 때 차체가 도는 세기
 maxSpin:5,    // 회전 속도 상한 (rad/s)
 knock:.35,    // 세게 맞으면 이 시간(초) 동안 옆 접지가 약해져 미끄러짐
 knockMin:140, // 이 속도 이상으로 부딪혀야 미끄러짐/별가루
 netWin:300,   // 같은 충돌을 양쪽이 각자 계산했을 때 중복 적용을 막는 시간(ms)
 debug:false,  // F2 키로 충돌 모양 보기
 onHit:[],
 base:{acorn:1,strawberry:1,teacup:1,mushroom:1,lemon:1,blueberry:1}, // 카트별 기본 무게 (지금은 모두 같음)
 mass(k){return(this.base[k.skin]||1)*(k.boost>0||k.bo?1.5:1)*(k.heavy||1)} // 부스터 중엔 1.5배 → 들이받으면 유리
};
// 카트별 캡슐 크기 (그림보다 살짝 작게, 출발 그리드에서 서로 겹치지 않도록 상한)
Object.values(KD).forEach(d=>{d.cr=Math.min(d.ry*KS*.9,31);d.hl=Math.max(0,Math.min(d.rx*KS*.95-d.cr,38-d.cr));
 const L=2*(d.hl+d.cr),Wd=2*d.cr;d.in=(L*L+Wd*Wd)/12}); // in: 회전 관성(무게 1 기준)
const capOf=k=>{const d=KD[k.skin]||KD.acorn,c=Math.cos(k.a),s=Math.sin(k.a);return{ax:k.x-c*d.hl,ay:k.y-s*d.hl,bx:k.x+c*d.hl,by:k.y+s*d.hl,r:d.cr,I:d.in}};
// 두 선분 사이 가장 가까운 두 점
function segSeg(a,b){const d1x=a.bx-a.ax,d1y=a.by-a.ay,d2x=b.bx-b.ax,d2y=b.by-b.ay,rx=a.ax-b.ax,ry=a.ay-b.ay;
 const A=d1x*d1x+d1y*d1y,E=d2x*d2x+d2y*d2y,F=d2x*rx+d2y*ry,cl=v=>v<0?0:v>1?1:v;let s=0,t=0;
 if(A<1e-6&&E<1e-6){}else if(A<1e-6)t=cl(F/E);else{const C=d1x*rx+d1y*ry;
  if(E<1e-6)s=cl(-C/A);else{const Bv=d1x*d2x+d1y*d2y,den=A*E-Bv*Bv;s=den>1e-6?cl((Bv*F-C*E)/den):0;t=(Bv*s+F)/E;
   if(t<0){t=0;s=cl(-C/A)}else if(t>1){t=1;s=cl((Bv-C)/A)}}}
 return[a.ax+d1x*s,a.ay+d1y*s,b.ax+d2x*t,b.ay+d2y*t]}
// 접촉 정보: n = 상대→나 방향, pen = 겹친 깊이, (px,py) = 접촉점
function contact(k,o){const A=capOf(k),Bc=capOf(o),[x1,y1,x2,y2]=segSeg(A,Bc);let dx=x1-x2,dy=y1-y2,d=Math.hypot(dx,dy);
 const rr=A.r+Bc.r;if(d>=rr)return null;
 if(d<.01){dx=k.x-o.x;dy=k.y-o.y;d=Math.hypot(dx,dy);if(d<.01){dx=1;dy=0;d=1}}
 const nx=dx/d,ny=dy/d;return{nx,ny,pen:rr-Math.max(d,0),px:x2+nx*Bc.r,py:y2+ny*Bc.r,I1:A.I,I2:Bc.I}}
const partOf=(k,dx,dy)=>{const f=dx*Math.cos(k.a)+dy*Math.sin(k.a);return f>.6?'front':f<-.6?'rear':'side'}; // (dx,dy)=상대가 있는 방향
// 충격량(Jx,Jy)을 (px,py) 지점에 가함 → 속도 + 회전 + 미끄러짐
function kick(k,Jx,Jy,px,py,speed,I){const m=COL.mass(k);k.vx+=Jx/m;k.vy+=Jy/m;
 const av=(k.av||0)+COL.spin*((px-k.x)*Jy-(py-k.y)*Jx)/(m*I);k.av=Math.max(-COL.maxSpin,Math.min(COL.maxSpin,av));
 if(speed>COL.knockMin)k.knockT=COL.knock;k.hitFx=.3}
function hitParticles(k,nx,ny,speed){
 for(let q=0;q<5;q++)ps.push({ty:'d',x:k.x-nx*20,y:k.y-ny*20,z:6,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*90,vz:20,g:0,l:.4,ml:.4});
 if(speed>COL.knockMin)for(let q=0;q<5;q++)ps.push({ty:'s',x:k.x-nx*20,y:k.y-ny*20,z:10,vx:(Math.random()-.5)*160,vy:(Math.random()-.5)*160,vz:60+Math.random()*60,g:260,l:.4,ml:.4,c:SC[q%4],ph:q})}
// 내 카트(k)와 상대(o) 충돌 처리. 각 클라이언트는 자기 카트만 움직이고, 상대 몫의 충격량은 서버로 보내 줌.
function hitKart(k,o,t){const c=contact(k,o);if(!c)return;
 const m1=COL.mass(k),m2=COL.mass(o);
 k.x+=c.nx*c.pen*m2/(m1+m2);k.y+=c.ny*c.pen*m2/(m1+m2); // 겹친 만큼 무게 비율로 밀어내기 (상대도 자기 쪽에서 똑같이 함)
 const r1x=c.px-k.x,r1y=c.py-k.y,r2x=c.px-o.x,r2y=c.py-o.y,w1=k.av||0,w2=o.av||0;
 const rvx=(k.vx-w1*r1y)-((o.vx||0)-w2*r2y),rvy=(k.vy+w1*r1x)-((o.vy||0)+w2*r2x),vn=rvx*c.nx+rvy*c.ny;
 if(vn>=0)return; // 이미 멀어지는 중
 const cn1=r1x*c.ny-r1y*c.nx,cn2=r2x*c.ny-r2y*c.nx,kn=1/m1+1/m2+COL.spin*(cn1*cn1/(m1*c.I1)+cn2*cn2/(m2*c.I2));
 const j=-(1+COL.e)*vn/kn,qx=-c.ny,qy=c.nx,vt=rvx*qx+rvy*qy;
 const ct1=r1x*qy-r1y*qx,ct2=r2x*qy-r2y*qx,kt=1/m1+1/m2+COL.spin*(ct1*ct1/(m1*c.I1)+ct2*ct2/(m2*c.I2));
 const jt=Math.max(-COL.mu*j,Math.min(COL.mu*j,-vt/kt)),Jx=c.nx*j+qx*jt,Jy=c.ny*j+qy*jt,speed=-vn;
 kick(k,Jx,Jy,c.px,c.py,speed,c.I1);o.hitFx=.3;o.lastHit=t;
 if(t-(o.hitT||0)>120){o.hitT=t;hitParticles(k,c.nx,c.ny,speed);
  tx({t:'h',to:o.id,jx:Math.round(-Jx),jy:Math.round(-Jy),px:Math.round(c.px),py:Math.round(c.py),s:Math.round(speed)})}
 const h={k,other:o,part:partOf(k,-c.nx,-c.ny),otherPart:partOf(o,c.nx,c.ny),j,speed,nx:c.nx,ny:c.ny,px:c.px,py:c.py,net:false};
 COL.onHit.forEach(f=>f(h))}
// 상대가 '너랑 부딪혔어'라고 알려 온 충돌 (내 화면에선 아직 안 닿았을 수 있음 — 지연 보정)
function netHit(m,t){const o=remotes.get(m.from);if(!me||!o||!racing||t<goTime)return;
 if(t-(o.lastHit||0)<COL.netWin)return; // 내가 이미 같은 충돌을 계산함
 o.lastHit=t;o.hitFx=.3;const d=KD[me.skin]||KD.acorn,J=Math.hypot(m.jx,m.jy)||1;
 kick(me,m.jx,m.jy,m.px,m.py,m.s,d.in);hitParticles(me,m.jx/J,m.jy/J,m.s);
 const nx=m.jx/J,ny=m.jy/J,h={k:me,other:o,part:partOf(me,-nx,-ny),otherPart:partOf(o,nx,ny),j:J,speed:m.s,nx,ny,px:m.px,py:m.py,net:true};
 COL.onHit.forEach(f=>f(h))}
function drawCol(Z,ox,oy){ctx.setTransform(D*Z,0,0,D*Z*TL,D*ox,D*oy);ctx.lineCap='round';
 [me,...remotes.values()].forEach(k=>{const c=capOf(k);ctx.beginPath();ctx.moveTo(c.ax,c.ay);ctx.lineTo(c.bx,c.by);
  ctx.lineWidth=c.r*2;ctx.strokeStyle=k===me?'rgba(255,60,90,.35)':'rgba(60,120,255,.35)';ctx.stroke();
  ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.beginPath();ctx.moveTo(k.x,k.y);ctx.lineTo(k.x+Math.cos(k.a)*40,k.y+Math.sin(k.a)*40);ctx.stroke()});
 ctx.lineCap='butt'}

/* ---------- 주행 물리 ---------- */
function locate(k){let best=1e18,bi=k.idx;
 for(let d=-12;d<=12;d++){const i=(k.idx+d+N)%N,dx=k.x-T[i][0],dy=k.y-T[i][1],dd=dx*dx+dy*dy;if(dd<best){best=dd;bi=i}}
 let dl=bi-k.idx;if(dl>N/2)dl-=N;if(dl<-N/2)dl+=N;k.p+=dl;k.idx=bi;k.dist=Math.sqrt(best)}
function step(dt,t){
 const k=me,ctl=t>=goTime;
 const up=ctl&&keys.up,dn=ctl&&keys.down,st=ctl?(keys.right?1:0)-(keys.left?1:0):0;
 const f0=k.vx*Math.cos(k.a)+k.vy*Math.sin(k.a),sp=Math.abs(f0);
 if(ctl&&keys.shift&&st&&sp>120&&!k.drift)k.drift=st;
 if(!ctl||!keys.shift||sp<80)k.drift=0;
 const dtg=st-(k.steer||0);k.steer=assist?(k.steer||0)+Math.sign(dtg)*Math.min(Math.abs(dtg),(st?6:9)*dt):st;
 let rate=2.7*k.steer*Math.max(-1,Math.min(1,f0/90))*(1-.1*Math.min(1,sp/680));
 if(k.drift){rate=2.2*(k.drift+.55*k.steer)*(1-.2*Math.min(1,sp/680));k.gauge=Math.min(1,k.gauge+dt/1.0)}
 k.a+=(rate+(k.av||0))*dt;k.av=(k.av||0)*Math.exp(-5*dt);if(k.knockT>0)k.knockT-=dt;
 const c=Math.cos(k.a),s=Math.sin(k.a);
 let vf=k.vx*c+k.vy*s,vl=-k.vx*s+k.vy*c;
 const grass=k.dist>HW+6,max=(k.boost>0?560:360)*(grass?.8:1);
 if(k.boost>0){k.boost-=dt;vf+=1100*dt}
 if(up)vf+=600*dt;
 if(dn)vf-=(vf>0?1000:350)*dt;
 if(!up&&k.boost<=0)vf*=Math.exp(-.9*dt);
 if(grass)vf*=Math.exp(-.5*dt);
 if(vf>max)vf+=(max-vf)*Math.min(1,6*dt);
 vf=Math.max(vf,-160);
 vl*=Math.exp(-(k.drift?3.2:k.knockT>0?2.5:12)*dt); // 세게 맞은 직후엔 옆으로 미끄러짐
 if(ctl&&keys.space&&k.gauge>=1&&k.boost<=0){k.boost=2.0;k.gauge=0}
 k.vx=c*vf-s*vl;k.vy=s*vf+c*vl;
 // 이동 + 충돌을 잘게 나눠 계산 (빠르게 마주 달려도 서로 뚫고 지나가지 않도록)
 const ns=Math.max(1,Math.ceil(dt*120)),h=dt/ns;
 for(let q=0;q<ns;q++){k.x+=k.vx*h;k.y+=k.vy*h;if(ctl)remotes.forEach(r=>hitKart(k,r,t))}
 k.x=Math.max(WB.x+40,Math.min(WB.x+WB.w-40,k.x));k.y=Math.max(WB.y+40,Math.min(WB.y+WB.h-40,k.y));
 locate(k);
 if(ctl){const tt=tan(k.idx);let da=Math.atan2(tt[1],tt[0])-k.a;da=Math.atan2(Math.sin(da),Math.cos(da));
  if(k.dist>HW*.8)k.a+=da*1.2*dt;
  else if(assist&&!k.drift&&Math.abs(da)<1.2&&!(k.steer*da<0))k.a+=da*(assist>1?1.6:.8)*(Math.abs(k.steer)>.1?.6:1)*dt}
 k.dl=k.drift?(k.gauge>=1?2:1):0;k.bo=k.boost>0?1:0;
 if(!k.fin&&!k.sent&&k.p>=LAPS*N){k.sent=1;tx({t:'fin'})}
}
const SC=['#fff3a0','#ffd1e8','#ffffff','#ffe08a'];
function emit(k){const c=Math.cos(k.a),s=Math.sin(k.a);
 if(k.dl&&Math.random()<.5)for(const sd of[-1,1])ps.push({ty:'d',x:k.x-c*18-s*sd*20,y:k.y-s*18+c*sd*20,z:3,vx:-c*25+(Math.random()-.5)*40,vy:-s*25+(Math.random()-.5)*40,vz:14+Math.random()*16,g:0,l:.55,ml:.55});
 if(k.bo&&!k.pbo)for(let i=0;i<14;i++){const an=Math.random()*6.283,v=70+Math.random()*130;ps.push({ty:'s',x:k.x,y:k.y,z:12,vx:Math.cos(an)*v,vy:Math.sin(an)*v*.7,vz:60+Math.random()*110,g:260,l:.5+Math.random()*.2,ml:.65,c:SC[i%4],ph:Math.random()*6})}
 if(k.bo&&Math.random()<.7)ps.push({ty:'s',x:k.x-c*26,y:k.y-s*26,z:8,vx:-c*90+(Math.random()-.5)*50,vy:-s*90+(Math.random()-.5)*50,vz:30+Math.random()*50,g:200,l:.3,ml:.3,c:SC[(Math.random()*4)|0],ph:Math.random()*6});
 k.pbo=k.bo}

/* ---------- 그리기 ---------- */
function draw(t){
 const FX0=-690,FX1=1730,FY0=-1150,FY1=140;
 const Z=Math.min(W/(FX1-FX0),H*.96/((FY1-FY0)*TL)),ox=W/2-(FX0+FX1)/2*Z,oy=H/2-(FY0+FY1)/2*Z*TL+H*.03;
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#a9e070';ctx.fillRect(0,0,cv.width,cv.height);
 ctx.setTransform(D*Z,0,0,D*Z*TL,D*ox,D*oy);ctx.drawImage(bake,WB.x,WB.y);
 const items=[];
 decor.forEach(d=>{const sx=d.x*Z+ox,sy=d.y*Z*TL+oy;if(sx<-160||sx>W+160||sy<-220||sy>H+160)return;items.push([d.y,()=>drawDecor(d,sx,sy,Z)])});
 [me,...remotes.values()].forEach(k=>items.push([k.y,()=>{const wb=k.hitFx>0?Math.sin(t*.06)*k.hitFx*14*Z:0,sx=k.x*Z+ox+wb,sy=k.y*Z*TL+oy;tag(k,sx,drawKart(k,sx,sy,KS*Z))}]));
 items.sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());
 if(COL.debug)drawCol(Z,ox,oy);
 ctx.setTransform(D,0,0,D,0,0);
 ps.forEach(p=>{const x=p.x*Z+ox,y=p.y*Z*TL+oy-Math.max(0,p.z)*Z,a=p.l/p.ml;
  if(p.ty==='d'){ctx.globalAlpha=Math.min(1,a*1.4)*.85;ctx.beginPath();ctx.arc(x,y,(3+10*(1-a))*Z*1.5,0,7);ctx.fillStyle='#fffaf0';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle='rgba(170,135,120,.55)';ctx.stroke()}
  else{ctx.globalAlpha=Math.min(1,a*2);const r=(5+4*a)*Z*1.6,ph=p.ph+p.l*9;ctx.beginPath();
   for(let i=0;i<10;i++){const rr=i%2?r*.45:r,an=ph+i*.6283,px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}
   ctx.closePath();ctx.fillStyle=p.c;ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle='#c99a4a';ctx.stroke()}});
 ctx.globalAlpha=1}
function rankOf(){const all=[me,...remotes.values()];if(me.fin)return me.fin;let r=all.filter(k=>k.fin).length+1;all.forEach(k=>{if(k!==me&&!k.fin&&k.p>me.p)r++});return r}
function hud(t){
 const lap=Math.min(LAPS,Math.max(1,Math.floor(me.p/N)+1));
 $('hLap').textContent='🏁 '+lap+' / '+LAPS;$('hPos').textContent=rankOf()+'등 / '+(remotes.size+1);
 $('hTime').textContent=me.fin?fmt(me.time):fmt(Math.max(0,t-goTime));
 $('gFill').style.width=me.gauge*100+'%';$('gauge').classList.toggle('full',me.gauge>=1);
 $('gTxt').textContent=me.boost>0?'🔥 부스터!':me.gauge>=1?'SPACE 부스터!':'Shift 드리프트로 채우기';
 const rem=goTime-t,c=rem>3000?'준비!':rem>0?String(Math.ceil(rem/1000)):rem>-800?'GO!':'';
 if(c!==lastC){lastC=c;if(c)big(c,c==='GO!'?800:0)}
}
function frame(t){
 requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;DT=dt;
 if(!racing||!me)return;
 step(dt,t);
 remotes.forEach(r=>{r.tx+=(r.vx||0)*dt;r.ty+=(r.vy||0)*dt;r.ta+=(r.av||0)*dt;const f=Math.min(1,dt*12);r.x+=(r.tx-r.x)*f;r.y+=(r.ty-r.y)*f;let da=r.ta-r.a;da=Math.atan2(Math.sin(da),Math.cos(da));r.a+=da*f;r.p=r.tp;emit(r)});
 emit(me);
 [me,...remotes.values()].forEach(k=>{if(k.hitFx>0)k.hitFx-=dt});
 ps.forEach(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=p.g*dt});ps=ps.filter(p=>p.l>0);
 if(t-lastSend>50){lastSend=t;const r=v=>Math.round(v*10)/10;tx({t:'s',x:r(me.x),y:r(me.y),a:Math.round(me.a*100)/100,p:me.p,d:me.dl,b:me.bo,vx:Math.round(me.vx),vy:Math.round(me.vy),av:Math.round((me.av||0)*100)/100})}
 draw(t);hud(t);
}
requestAnimationFrame(frame);

/* ---------- 로비/네트워크 ---------- */
const previews={};
function preview(id){if(previews[id])return previews[id];
 const pts=spline(TRACKS[id].cp,12),c=document.createElement('canvas');c.width=236;c.height=100;const g=c.getContext('2d');
 g.fillStyle='#bfe98a';g.fillRect(0,0,236,100);
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sc=Math.min(210/(x1-x0),80/(y1-y0));
 const mx=p=>118+(p[0]-(x0+x1)/2)*sc,my=p=>50+(p[1]-(y0+y1)/2)*sc;
 g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(mx(p),my(p)):g.moveTo(mx(p),my(p)));g.closePath();
 g.lineWidth=13;g.strokeStyle='#7a5a52';g.stroke();g.lineWidth=9;g.strokeStyle='#fff3cf';g.stroke();
 g.fillStyle='#ff7b93';g.beginPath();g.arc(mx(pts[0]),my(pts[0]),5,0,7);g.fill();
 return previews[id]=c}
function renderMaps(){const box=$('maps');box.textContent='';const my=(room.players.find(p=>p.id===myId)||{}).vote;
 Object.keys(TRACKS).forEach(id=>{const n=room.players.filter(p=>p.vote===id).length,d=document.createElement('div');d.className='mc'+(my===id?' me':'');
  const t=document.createElement('div'),v=document.createElement('div');t.textContent=TRACKS[id].icon+' '+TRACKS[id].name;v.textContent='🗳️ '+n+'표';
  d.append(preview(id),t,v);d.onclick=()=>tx({t:'vote',map:id});box.append(d)})}
function renderLobby(){renderMaps();
 $('code').textContent=room.code;$('link').value=location.origin+'/?room='+room.code;
 $('cnt').textContent=room.players.length+' / 6명'+(/^(localhost|127\.|192\.168\.)/.test(location.hostname)?'  ⚠️ 지금 주소는 친구가 열 수 없어요. 터널 주소(trycloudflare.com)로 다시 접속해 주세요':'');
 const ul=$('plist');ul.textContent='';
 room.players.forEach((p,i)=>{const li=document.createElement('li');li.style.borderColor=PCOL[i%6];
  li.textContent=ICON[p.skin]+' '+p.name+(p.id===room.host?' 👑':'')+(p.id===myId?' (나)':'');ul.append(li)});
 const h=room.host===myId;$('start').classList.toggle('hide',!h);$('wait').classList.toggle('hide',h)
}
const medal=n=>['🥇','🥈','🥉'][n-1]||n+'등';
function renderBoard(){
 const ol=$('blist');ol.textContent='';$('board').classList.toggle('hide',!fins.length);
 fins.slice().sort((a,b)=>a.place-b.place).forEach(f=>{const li=document.createElement('li');li.textContent=medal(f.place)+' '+f.name+(f.id===myId?' (나)':'')+'  '+fmt(f.time);ol.append(li)});
 if(over)room.players.forEach(p=>{if(!fins.some(f=>f.id===p.id)){const li=document.createElement('li');li.textContent='… '+p.name+' (아직 달리는 중)';ol.append(li)}});
 const host=room.host===myId;$('bagain').classList.toggle('hide',!host);$('bwait').classList.toggle('hide',host||!over)}
function onMsg(m){
 switch(m.t){
 case 'hi':myId=m.id;break;
 case 'err':closed=true;ws.close();alert(m.msg);location.href=location.pathname;break;
 case 'room':room=m;if(m.phase==='lobby'){fins=[];over=false;racing=false;big('',0);show('lobby');renderLobby()}break;
 case 'start':
  loadMap(m.map);if(m.tally)toast('🗺️ '+(TRACKS[m.map]||TRACKS.forest).name+' — '+(m.tally[m.map]||0)+'표로 결정!');
  remotes.clear();ps=[];lastC=null;fins=[];over=false;renderBoard();
  room.players.forEach(pl=>{const k=mk(pl,m.slots[pl.id]);if(pl.id===myId)me=k;else remotes.set(pl.id,k)});
  goTime=performance.now()+m.in;racing=true;show('game');document.activeElement&&document.activeElement.blur();cam.x=me.x;cam.y=me.y;break;
 case 's':{const r=remotes.get(m.id);if(r){r.tx=m.x;r.ty=m.y;r.ta=m.a;r.tp=m.p;r.dl=m.d;r.bo=m.b;r.vx=m.vx;r.vy=m.vy;r.av=m.av||0}break}
 case 'fin':{const k=m.id===myId?me:remotes.get(m.id);if(k){k.fin=m.place;k.time=m.time}
  fins.push({id:m.id,name:k?k.name:'?',place:m.place,time:m.time});renderBoard();
  if(m.id===myId){big(m.place<=3?medal(m.place)+' '+m.place+'등!':m.place+'등으로 완주!',3200);toast('계속 달릴 수 있어요 🏎️')}
  else toast((k?k.name:'친구')+' 님이 '+medal(m.place)+(m.place<=3?' '+m.place+'등':'')+' 완주!');break}
 case 'left':{const r=remotes.get(m.id);if(r)toast(r.name+' 님이 나갔어요');remotes.delete(m.id);break}
 case 'results':over=true;renderBoard();break;
 case 'h':netHit(m,performance.now());break
 }
}
const inv=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
if(inv){$('hint').textContent='친구가 초대했어요! 방 코드: '+inv;$('go').textContent='입장하기'}
const setHint=(m,bad)=>{$('hint').textContent=m;$('hint').style.color=bad?'#e0506f':''};
if(location.protocol==='file:'){setHint('⚠️ 파일을 직접 열면 안 돼요! 터미널에서 npm start 실행 후 브라우저 주소창에 http://localhost:3000 을 입력해 주세요.',1);$('go').disabled=true}
$('go').onclick=()=>{const name=$('nick').value.trim();
 if(!name){setHint('닉네임을 먼저 입력해 주세요!',1);$('nick').focus();return}
 $('go').disabled=true;setHint('서버에 연결하는 중… (무료 서버는 처음에 1분 가까이 걸릴 수 있어요)');
 let opened=false;
 const fail=m=>{if(closed)return;closed=true;try{ws.close()}catch{}setHint(m,1);$('go').disabled=false;closed=false};
 try{ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host)}catch(e){return fail('연결 주소가 올바르지 않아요.')}
 const to=setTimeout(()=>{if(!opened)fail('서버에 연결할 수 없어요. 서버가 켜져 있는지, 주소가 맞는지 확인해 주세요.')},70000);
 ws.onopen=()=>{opened=true;clearTimeout(to);tx(inv?{t:'join',room:inv,name}:{t:'create',name})};
 ws.onmessage=e=>onMsg(JSON.parse(e.data));
 ws.onerror=()=>{if(!opened){clearTimeout(to);fail('서버에 연결할 수 없어요. npm start 로 서버를 켠 뒤 http://localhost:3000 으로 접속했는지 확인해 주세요.')}};
 ws.onclose=()=>{if(opened&&!closed){alert('서버와 연결이 끊어졌어요');location.href=location.pathname}}};
$('nick').onkeydown=e=>{if(e.key==='Enter')$('go').click()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('link').value)}catch{$('link').select();document.execCommand('copy')}toast('초대 링크를 복사했어요!')};
$('link').onclick=e=>e.target.select();
$('start').onclick=()=>tx({t:'start'});
$('abtn').textContent='🎮 조작 도우미: '+ALAB[assist];$('abtn').onclick=cycleAssist;
$('bagain').onclick=()=>{if(over||confirm('아직 경주 중이에요. 모두 대기실로 돌아갈까요?'))tx({t:'reset'});document.activeElement&&document.activeElement.blur()};
$('btitle').onclick=()=>$('blist').classList.toggle('hide');
