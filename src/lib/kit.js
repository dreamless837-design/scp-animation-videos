// Детерминированная сцена: render(t) рисует кадр для времени t (сек).
const W=1080,H=1920,DUR=15,INK='#12131c';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, out=k=>1-Math.pow(1-k,3);
const back=k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const tw=(t,a,b,x,y,e=ease)=>lerp(x,y,e(seg(t,a,b)));
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const noise=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(rnd(i),rnd(i+1),u)*2-1};
function path(f,fill,lw=11,stroke=INK){g.beginPath();f();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=stroke;g.stroke()}}
const ell=(x,y,a,b,r=0)=>()=>g.ellipse(x,y,a,b,r,0,7);
const rr=(x,y,w,h,r)=>()=>g.roundRect(x,y,w,h,r);
function limb(pts,w,col,lw=11){ // конечность с контуром
  g.lineCap=g.lineJoin='round';
  for(const[ww,c]of[[w+lw*2,INK],[w,col]]){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=ww;g.strokeStyle=c;g.stroke()}}
function ik(a,b,l1,l2,dir){const dx=b[0]-a[0],dy=b[1]-a[1],d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+1,l1+l2-1);
  const A=Math.atan2(dy,dx)+dir*Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a[0]+Math.cos(A)*l1,a[1]+Math.sin(A)*l1]}
function at(x,y,r,s,f){g.save();g.translate(x,y);g.rotate(r);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()}

// ---------- SCP-096 ----------
const BONE='#eceae2',BSH='#c3c2c4';
function longHand(x,y,rot,side,curl=0,s=1){at(x,y,rot,[side*s,s],()=>{
  const F=[[-34,-8,-.42,92],[-17,-26,-.17,122],[2,-30,.03,130],[21,-24,.22,114]];
  for(const[fx,fy,a,l]of F){const L=l*(1-curl*.35),a2=a*(1+curl)+curl*.25;
    const m=[fx+Math.sin(a)*L*.52,fy-Math.cos(a)*L*.52],e=[m[0]+Math.sin(a2)*L*.48,m[1]-Math.cos(a2)*L*.48];
    limb([[fx,fy],m,e],15,BONE,7);path(ell(m[0],m[1],4,3),BSH,0)}
  limb([[30,10],[58,-14],[68,-48]],15,BONE,7);
  path(()=>{g.moveTo(-42,-14);g.quadraticCurveTo(0,-46,36,-18);g.quadraticCurveTo(44,30,20,50);g.lineTo(-20,50);g.quadraticCurveTo(-46,24,-42,-14)},BONE,8);
  g.beginPath();[-16,2,18].forEach(q=>{g.moveTo(q,-14);g.lineTo(q*.7,18)});g.lineWidth=4;g.strokeStyle=BSH;g.stroke()})}
function head096(o){ // open 0..1, rage 0..1
  const op=o.open||0,R=o.rage||0,j=op*105;
  const shape=()=>{g.moveTo(0,-185);g.bezierCurveTo(92,-185,122,-80,112,0);g.bezierCurveTo(106,62,84+op*6,112+j*.7,44,148+j);g.quadraticCurveTo(0,172+j,-44,148+j);g.bezierCurveTo(-84-op*6,112+j*.7,-106,62,-112,0);g.bezierCurveTo(-122,-80,-92,-185,0,-185)};
  path(shape,BONE,12);
  g.save();g.beginPath();shape();g.clip();
  g.fillStyle=BSH;g.beginPath();g.rect(-200,-250,400,600);g.ellipse(-26,-24,112,186+j,0,0,7);g.fill('evenodd');
  g.globalAlpha=.8;path(ell(-40,-125,26,38,.4),'#fffdf6',0);g.globalAlpha=1;g.restore();
  // глазницы
  for(const s of[-1,1]){path(ell(s*48,12,36,27,s*.22),'#9c9aa6',0);
    path(()=>{g.moveTo(s*18,24-R*4);g.quadraticCurveTo(s*44,-20-R*6,s*78,2-R*16);g.quadraticCurveTo(s*64,38,s*18,24-R*4)},'#0b0b12',5);
    if(o.look!==undefined){path(ell(s*46+o.look*8,8,5+R*3,5+R*3),R>.4?'#ff4a4a':'#fff',0)}
    g.beginPath();const sd=(o.sad||0)*16;g.moveTo(s*24,-14-R*2-sd);g.quadraticCurveTo(s*50,-42-R*6,s*84,-22-R*18+sd*.8);g.moveTo(s*60,56);g.quadraticCurveTo(s*72,80,s*60,108+j*.5);g.lineWidth=5;g.strokeStyle='#8f8d99';g.stroke()}
  if(o.tears!==undefined)for(const s of[-1,1]){const k=(o.tears+(s>0?.45:0))%1;g.globalAlpha=1-k*k*k;at(s*52,40+k*95,0,.8,()=>path(()=>{g.moveTo(0,-26);g.bezierCurveTo(22,8,14,24,0,24);g.bezierCurveTo(-14,24,-22,8,0,-26)},'#8fdcff',6));g.globalAlpha=1}
  g.beginPath();g.moveTo(-9,56);g.lineTo(-6,64);g.moveTo(9,56);g.lineTo(6,64);g.lineWidth=6;g.strokeStyle='#5c5a68';g.stroke();
  if(o.soft>.04){path(ell(0,112,15+o.soft*9,8+o.soft*22),'#2a1420',8)}else if(op<.04){g.beginPath();g.moveTo(-32,112);g.quadraticCurveTo(0,96,32,112);g.lineWidth=8;g.strokeStyle=INK;g.stroke()}
  else{const mh=op*88,m=ell(0,112+j*.45,30+op*26,8+mh);path(m,'#3a0912',9);g.save();g.beginPath();m();g.clip();
    path(ell(0,112+j*.45+mh*.75,34,mh*.5),'#8a1f2c',0);
    for(let i=-3;i<=3;i++)for(const s of[-1,1])path(()=>{const x=i*16,yy=112+j*.45+s*(8+mh)*Math.sqrt(Math.max(0,1-Math.pow(x/(32+op*26),2)));g.moveTo(x-9,yy+s*8);g.lineTo(x+9,yy+s*8);g.lineTo(x+1,yy-s*(8+op*18));g.closePath()},'#f3ecd2',3);
    g.restore()}
}
function scp(o){ // начало координат — таз, поза сидя
  const br=o.breath||0,sh=o.lift||0; // lift: 0 сгорблен .. 1 выпрямлен
  const ny=lerp(-285,-350,sh)-br*5, hy=lerp(-385,-535,sh)-br*7;
  if(!o.noshadow)path(ell(0,o.legs?440:170,o.legs?210:330,34),'rgba(0,0,0,.45)',0);
  if(o.legs)for(const s of[-1,1]){const f=o.legs(s),h=[s*40,6],kn=ik(h,f,225,235,-(o.kdir||s));limb([h,kn,f],44,s>0?BONE:BSH);path(ell(kn[0],kn[1],29,29),BONE,9);path(()=>{const q=o.kdir||s;g.moveTo(f[0]-q*26,f[1]-20);g.lineTo(f[0]+q*22,f[1]-20);g.quadraticCurveTo(f[0]+q*84,f[1],f[0]+q*88,f[1]+20);g.lineTo(f[0]-q*30,f[1]+20);g.closePath()},BONE,10)}
  const torso=()=>{g.moveTo(-132,ny+18);g.quadraticCurveTo(0,ny-34,132,ny+18);g.bezierCurveTo(128,ny+150,72,-90,66,20);g.quadraticCurveTo(0,56,-66,20);g.bezierCurveTo(-72,-90,-128,ny+150,-132,ny+18)};
  path(torso,BONE,12);g.save();g.beginPath();torso();g.clip();
  g.fillStyle=BSH;g.beginPath();g.moveTo(140,ny-40);g.bezierCurveTo(60,ny+170,40,-90,30,70);g.lineTo(200,70);g.fill();
  g.lineWidth=6;g.strokeStyle='#96949f';for(let i=0;i<5;i++){const y=ny+72+i*36,w=100-i*9;for(const s of[-1,1]){g.beginPath();g.moveTo(s*12,y);g.quadraticCurveTo(s*w*.6,y-20,s*w,y+16);g.stroke()}}
  g.beginPath();g.moveTo(0,ny+40);g.lineTo(0,ny+230);g.stroke();g.restore();
  if(!o.legs)for(const s of[-1,1]){const hip=[s*46,6],kn=[s*212,-92+br*2],ft=[s*176,150];
    limb([hip,kn],50,BSH);limb([kn,ft],42,BONE);path(ell(kn[0],kn[1],33,33),BONE,10);
    path(()=>{g.moveTo(ft[0]-s*26,132);g.lineTo(ft[0]+s*22,132);g.quadraticCurveTo(ft[0]+s*84,150,ft[0]+s*88,172);g.lineTo(ft[0]-s*30,172);g.closePath()},BONE,10)}
  limb([[0,ny+14],[0,hy+110]],44,BSH);
  const arms=()=>{for(const s of[-1,1]){const a=[s*122,ny+30],h=o.hands(s,hy),e=o.elb?o.elb(s,ny):[s*272,ny+140];
    limb([a,e],40,BONE);const A=h[2],wr=[h[0]-Math.sin(A)*52,h[1]+Math.cos(A)*52];limb([e,wr],34,BONE);path(ell(e[0],e[1],27,27),BONE,9);path(ell(a[0],a[1],32,32),BONE,10);longHand(h[0],h[1],h[2],-s,h[3]||0,1)}};
  at(o.hx||0,hy,o.tilt||0,1,()=>head096(o));arms()}

// ---------- D-2207 (свой персонаж: рыжий, веснушки, большой нос) ----------
// Цвета человека. withLook временно меняет их, чтобы одна фигура давала сотрудника, охранника, учёного и т. д.
let SK='#f0b48c',SKS='#d98f68',OR='#ef7d22',ORS='#c75c12',HAIR='#c5482a',HLT='#e8744a',BROW='#7f2a17',BELT='#7c3a10',FRECK=true,HST='вихры';
function withLook(l,f){const o=[SK,SKS,OR,ORS,HAIR,HLT,BROW,BELT,FRECK,HST];if(l){SK=l.skin??SK;SKS=l.skinShade??SKS;OR=l.suit??OR;ORS=l.suitShade??ORS;HAIR=l.hair??HAIR;HLT=l.hairLight??HLT;BROW=l.brows??BROW;BELT=l.belt??BELT;FRECK=l.freckles??false;HST=l.hairStyle??HST}
  f();[SK,SKS,OR,ORS,HAIR,HLT,BROW,BELT,FRECK,HST]=o}
// Причёски, кроме «вихров»
function hairStyle(q){
  if(HST=='лысый')return;
  if(HST=='шлем'){path(()=>{g.moveTo(-150,-30);g.bezierCurveTo(-170,-260,170,-260,150,-30);g.lineTo(126,-24);g.quadraticCurveTo(0,-84,-126,-24);g.closePath()},HAIR,12);path(rr(-128,-96,256,44,20),HLT,9);return}
  if(HST=='длинные')path(()=>{g.moveTo(-104,-60);g.quadraticCurveTo(-120,60,-112,170);g.quadraticCurveTo(-170,180,-168,60);g.bezierCurveTo(-190,-230,190,-230,168,60);g.quadraticCurveTo(170,180,112,170);g.quadraticCurveTo(120,60,104,-60);g.quadraticCurveTo(20,-60,-20,-118);g.quadraticCurveTo(-50,-70,-104,-60)},HAIR,11);
  else path(()=>{g.moveTo(-132,-26);g.bezierCurveTo(-160,-210,-60,-226,10,-206);g.bezierCurveTo(130,-216,156,-120,132,-26);g.quadraticCurveTo(122,-84,84,-104);g.quadraticCurveTo(0,-84,-70,-112);g.quadraticCurveTo(-116,-86,-132,-26)},HAIR,11);
  const hy=HST=='длинные'?44:0;g.beginPath();g.moveTo(-70,-150+hy);g.quadraticCurveTo(-30,-186+hy,20,-184+hy);g.lineWidth=8;g.strokeStyle=HLT;g.stroke()}
function eyes(o,glow){const b=o.blink||0,w=o.wide||0;for(const s of[-1,1]){const h=(37+w*13)*(1-b*.93);
  path(ell(s*48,-8,34+w*9,h),b>.8?SKS:'#fff',9);if(b<.7){const x=s*48+(o.lx||0)*17,y=-8+(o.ly||0)*18,r=15-w*6;path(ell(x,y,r,r*Math.min(1,h/20)),o.iris||'#17324a',0);path(ell(x-r*.35,y-r*.4,r*.35,r*.35),'#fff',0)}}}
function headD(o){
  for(const s of[-1,1]){path(ell(s*126,10,24,34),SK,10);path(ell(s*128,12,9,16),SKS,0)}
  const sk=()=>{g.moveTo(-122,-60);g.bezierCurveTo(-130,60,-104,150,0,152+(o.mouth||0)*16);g.bezierCurveTo(104,150,130,60,122,-60);g.bezierCurveTo(110,-170,-110,-170,-122,-60)};
  path(sk,SK,12);g.save();g.beginPath();sk();g.clip();g.fillStyle=SKS;g.beginPath();g.rect(-200,-250,400,500);g.ellipse(-28,-20,128,162,0,0,7);g.fill('evenodd');
  if(FRECK)[[-84,52],[-66,64],[-92,70],[70,54],[88,64],[74,74]].forEach(p=>path(ell(p[0],p[1],5,5),'#c9764e',0));g.restore();
  const q=(o.wide||0)*10;
  if(HST!='вихры')hairStyle(q);else{path(()=>{g.moveTo(-134,-30);g.lineTo(-150,-96);g.lineTo(-126,-100);g.lineTo(-140,-166-q);g.lineTo(-86,-152);g.lineTo(-76,-212-q);g.lineTo(-24,-172);g.lineTo(12,-226-q);g.lineTo(40,-172);g.lineTo(98,-200-q);g.lineTo(96,-146);g.lineTo(148,-140);g.lineTo(130,-94);g.lineTo(148,-70);g.lineTo(132,-28);g.quadraticCurveTo(122,-82,92,-98);g.lineTo(60,-78);g.lineTo(36,-106);g.lineTo(-4,-80);g.lineTo(-34,-108);g.lineTo(-72,-76);g.quadraticCurveTo(-120,-84,-134,-30)},HAIR,11);
  g.beginPath();g.moveTo(-84,-140);g.lineTo(-52,-168);g.moveTo(-18,-142);g.lineTo(10,-178);g.moveTo(58,-144);g.lineTo(80,-168);g.lineWidth=8;g.strokeStyle=HLT;g.stroke()}
  eyes(o);
  const br=o.brow||0;for(const s of[-1,1]){g.beginPath();g.moveTo(s*22,-64-br*20);g.quadraticCurveTo(s*50,-80-br*16,s*84,-60-br*4);g.lineWidth=15;g.strokeStyle=BROW;g.stroke()}
  path(()=>{g.moveTo(-12,14);g.quadraticCurveTo(-34,56,-4,60);g.quadraticCurveTo(30,62,20,36)},SK,8);
  const m=o.mouth||0;if(m<.06){g.beginPath();g.moveTo(-28,98);g.quadraticCurveTo(0,98-(o.brow||0)*14,28,98);g.lineWidth=8;g.strokeStyle=INK;g.stroke()}
  else{const f=ell(0,102+m*6,22+m*14,m*34);path(f,'#5a1220',8);g.save();g.beginPath();f();g.clip();path(rr(-26,102-m*34,52,14,3),'#fff',0);path(ell(0,108+m*32,22,m*16),'#d8566a',0);g.restore()}
  if(o.sweat!==undefined){const k=o.sweat%1;g.globalAlpha=1-k*k;at(98,-30+k*110,0,1,()=>path(()=>{g.moveTo(0,-26);g.bezierCurveTo(26,8,14,24,0,24);g.bezierCurveTo(-14,24,-26,8,0,-26)},'#8fdcff',6));g.globalAlpha=1}
}
function handD(x,y,r,s){at(x,y,r,[s,1],()=>{limb([[14,-6],[32,-26]],15,SK,8);path(rr(-24,-26,46,56,20),SK,9);g.beginPath();[-10,4].forEach(q=>{g.moveTo(q,8);g.lineTo(q,24)});g.lineWidth=5;g.strokeStyle=INK;g.stroke()})}
function dclass(o){ // начало координат — плечи
  const br=o.breath||0;
  if(!o.noshadow)path(ell(0,o.sit?500:640,o.sit?260:210,30),'rgba(0,0,0,.45)',0);
  const shoe=(x,y,q,a=0)=>at(x,y,a,[q,1],()=>path(()=>{g.moveTo(-38,-26);g.lineTo(40,-26);g.quadraticCurveTo(84,-4,78,26);g.lineTo(-42,26);g.closePath()},'#2b2b38',11));
  if(o.run!==undefined)for(const s of[1,-1]){const a=o.run+(s>0?Math.PI:0),f=[Math.sin(a)*165,600-Math.max(0,Math.cos(a))*130],h=[s*30,330],kn=ik(h,f,150,155,-1);limb([h,kn,f],76,s>0?ORS:OR);shoe(f[0]+14,f[1]+16,1,Math.max(0,Math.cos(a))*.7)}
  else if(!o.sit)for(const s of[-1,1]){limb([[s*56,330],[s*62,590]],78,s>0?ORS:OR);path(()=>{g.moveTo(s*24,590);g.lineTo(s*102,590);g.quadraticCurveTo(s*146,612,s*140,642);g.lineTo(s*20,642);g.closePath()},'#2b2b38',11)}
  limb([[0,20],[0,-40]],56,SKS);
  const b=()=>{g.moveTo(-84,8-br*4);g.quadraticCurveTo(-140,20,-142,90);g.lineTo(-116,366);g.quadraticCurveTo(0,392,116,366);g.lineTo(142,90);g.quadraticCurveTo(140,20,84,8-br*4);g.quadraticCurveTo(0,40,-84,8-br*4)};
  path(b,OR,12);g.save();g.beginPath();b();g.clip();path(()=>{g.moveTo(150,0);g.lineTo(76,60);g.quadraticCurveTo(100,220,60,400);g.lineTo(160,400);g.closePath()},ORS,0);path(rr(-150,296,300,30,0),BELT,7);g.restore();
  path(()=>{g.moveTo(-72,4);g.lineTo(0,96);g.lineTo(72,4);g.lineTo(40,-2);g.lineTo(0,48);g.lineTo(-40,-2);g.closePath()},ORS,9);
  g.beginPath();g.moveTo(0,96);g.lineTo(0,292);g.lineWidth=6;g.strokeStyle=INK;g.stroke();
  path(rr(24,126,92,42,6),'#f7f3e6',6);const BS=Math.min(20,126/(o.no||'D-2207').length);if(o.flip)at(70,148,0,[-1,1],()=>txt(o.no||'D-2207',0,0,BS,INK,'JB'));else txt(o.no||'D-2207',70,148,BS,INK,'JB');
  const arm=()=>{for(const s of[-1,1]){const a=[s*128,62],h=o.hands(s),e=ik(a,h,150,150,o.adir?o.adir:-s);limb([a,e,[h[0],h[1]]],54,s>0?ORS:OR);handD(h[0],h[1],h[2]||0,s)}};
  if(o.sit)for(const s of[-1,1]){const kn=[s*165,300],f=[s*150,455];limb([[s*56,340],kn,f],76,s>0?ORS:OR);shoe(f[0],f[1]+18,s)}
  at(o.hx||0,-150+(o.hy||0)-br*4,o.tilt||0,1,()=>headD(o));if(o.item)o.item();arm()}

// ---------- Текст и интерфейс ----------
function txt(s,x,y,size,col,font='MO',al='center'){g.font=`${font=='MO'?900:700} ${size}px ${font}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
const Y='#ffd23f',R='#ff4d5a',C='#62e3ff',N='#ffffff';
function header(label,k){g.font='900 34px MO';const w=g.measureText(label).width+76;path(rr(540-w/2,128,w,88,14),'rgba(8,9,15,.92)',4,'#d63a48');txt(label,540,164,34,'#fff');path(rr(540-w/2+28,192,w-56,7,3),'#3a3d4c',0);path(rr(540-w/2+28,192,Math.max(7,(w-56)*k),7,3),R,0)}
function rec(t,no='04'){g.lineWidth=5;g.strokeStyle='rgba(255,255,255,.7)';for(const[x,y,a,b]of[[60,280,1,1],[1020,280,-1,1],[60,1760,1,-1],[1020,1760,-1,-1]]){g.beginPath();g.moveTo(x+a*64,y);g.lineTo(x,y);g.lineTo(x,y+b*64);g.stroke()}
  if(t%1<.6)path(ell(100,330,12,12),'#ff3040',0);txt('КАМ. '+no,126,331,30,'#fff','JB','left');const f=Math.floor(t*30);txt('02:47:'+String(10+Math.floor(f/30)).padStart(2,'0')+':'+String(f%30).padStart(2,'0'),982,331,30,'#fff','JB','right')}

// ---------- Фон ----------
function room(o){
  let q=g.createLinearGradient(0,-200,0,1400);q.addColorStop(0,'#2a3044');q.addColorStop(1,'#4a5268');g.fillStyle=q;g.fillRect(-900,-600,2900,2000);
  g.lineWidth=7;g.strokeStyle='#20253a';for(let y=-300;y<1300;y+=290){g.beginPath();g.moveTo(-900,y);g.lineTo(2000,y);g.stroke();for(let x=-840+((y/290|0)%2?170:0);x<2000;x+=360){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+290);g.stroke();
     g.fillStyle='#626b84';for(const[a,b]of[[24,24],[24,266],[-24,24],[-24,266]]){g.beginPath();g.arc(x+a,y+b,6,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.035)';g.fillRect(x+8,y+7,344,12)}}
  limb([[-900,190],[2000,190]],24,'#59627b',8);limb([[-900,232],[2000,232]],12,'#465069',7);for(let x=-700;x<2000;x+=420)path(rr(x,168,34,84,6),'#6d7690',7);
  if(o.door){path(rr(790,560,420,800,16),'#39415a',13);path(rr(826,600,350,760,8),'#6a748e',11);path(rr(866,680,270,110,8),'#e9e5d6',8);txt(o.no||'04',1000,738,70,INK,'JB');path(ell(858,980,17,54),'#2b3148',8);
    g.save();g.beginPath();g.rect(832,1150,338,60);g.clip();for(let i=0;i<14;i++)path(()=>{const x=800+i*56;g.moveTo(x,1210);g.lineTo(x+28,1210);g.lineTo(x+58,1150);g.lineTo(x+30,1150)},'#ffc533',0);g.restore();
    path(rr(930,490,140,40,8),o.red?'#ff3344':'#4dff9a',8)}
  if(o.win){path(rr(-260,470,560,330,18),'#39415a',13);path(rr(-230,500,500,270,8),'#1d5664',9);g.save();g.beginPath();g.rect(-226,504,492,262);g.clip();g.fillStyle='rgba(160,240,255,.16)';g.beginPath();g.moveTo(-60,500);g.lineTo(60,500);g.lineTo(-80,780);g.lineTo(-200,780);g.fill();g.beginPath();g.moveTo(100,500);g.lineTo(130,500);g.lineTo(-10,780);g.lineTo(-40,780);g.fill();g.restore()}
  q=g.createLinearGradient(0,1340,0,2200);q.addColorStop(0,'#343a50');q.addColorStop(1,'#12141f');g.fillStyle=q;g.fillRect(-900,1340,2900,1300);
  g.fillStyle='#232840';g.fillRect(-900,1316,2900,34);g.fillStyle=INK;g.fillRect(-900,1346,2900,9);
  g.lineWidth=5;g.strokeStyle='rgba(10,12,22,.55)';for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(540+i*170,1355);g.lineTo(540+i*420,2600);g.stroke()}for(const y of[1450,1600,1830]){g.beginPath();g.moveTo(-900,y);g.lineTo(2000,y);g.stroke()}
  if(o.lamp!==0){path(rr(380,30,320,46,12),o.red?'#ff8088':'#f2fbff',11);g.globalAlpha=(o.lamp??1);q=g.createLinearGradient(0,70,0,1450);const c=o.red?'255,60,70':'190,225,255';q.addColorStop(0,`rgba(${c},.38)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.moveTo(400,76);g.lineTo(680,76);g.lineTo(1060,1500);g.lineTo(20,1500);g.fill();
    path(ell(540,1500,520,90),`rgba(${c},.12)`,0);g.globalAlpha=1}}
function cam(x,y,z,sh,t,f){g.save();g.translate(540+noise(t*21)*sh,960+noise(t*23+50)*sh);g.rotate(noise(t*17+9)*sh*.0009);g.scale(z,z);g.translate(-x,-y);f();g.restore()}
function tint(c,a,mode='source-over'){g.save();g.globalCompositeOperation=mode;g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()}
function alarm(t){const p=.5+.5*Math.sin((t-6.2)*Math.PI*2*1.25);tint('#ff3046',.28+.3*p,'multiply');tint('#ff1030',.05+.1*p);
  g.save();g.globalCompositeOperation='screen';for(const s of[0,Math.PI]){const a=t*4+s;g.save();g.translate(540,-60);g.rotate(Math.sin(a)*1.1);const q=g.createLinearGradient(0,0,0,1900);q.addColorStop(0,'rgba(255,50,60,.4)');q.addColorStop(1,'rgba(255,50,60,0)');g.fillStyle=q;g.beginPath();g.moveTo(-20,0);g.lineTo(20,0);g.lineTo(260,2000);g.lineTo(-260,2000);g.fill();g.restore()}g.restore()}
const blinkAt=(t,...ts)=>Math.max(0,...ts.map(a=>1-Math.abs(t-a)/.09));
function dust(t){for(let i=0;i<26;i++){const x=(rnd(i)*1080+Math.sin(t*.6+i)*40),y=1500-((rnd(i+90)*1300+t*(14+20*rnd(i+7)))%1300);g.globalAlpha=.12+.25*rnd(i+3);path(ell(x,y,3+rnd(i)*3,3+rnd(i)*3),'#dcefff',0)}g.globalAlpha=1}

