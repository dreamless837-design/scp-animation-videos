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
    g.beginPath();g.moveTo(s*24,-14-R*2);g.quadraticCurveTo(s*50,-42-R*6,s*84,-22-R*18);g.moveTo(s*60,56);g.quadraticCurveTo(s*72,80,s*60,108+j*.5);g.lineWidth=5;g.strokeStyle='#8f8d99';g.stroke()}
  g.beginPath();g.moveTo(-9,56);g.lineTo(-6,64);g.moveTo(9,56);g.lineTo(6,64);g.lineWidth=6;g.strokeStyle='#5c5a68';g.stroke();
  if(op<.04){g.beginPath();g.moveTo(-32,112);g.quadraticCurveTo(0,96,32,112);g.lineWidth=8;g.strokeStyle=INK;g.stroke()}
  else{const mh=op*88,m=ell(0,112+j*.45,30+op*26,8+mh);path(m,'#3a0912',9);g.save();g.beginPath();m();g.clip();
    path(ell(0,112+j*.45+mh*.75,34,mh*.5),'#8a1f2c',0);
    for(let i=-3;i<=3;i++)for(const s of[-1,1])path(()=>{const x=i*16,yy=112+j*.45+s*(8+mh)*Math.sqrt(Math.max(0,1-Math.pow(x/(32+op*26),2)));g.moveTo(x-9,yy+s*8);g.lineTo(x+9,yy+s*8);g.lineTo(x+1,yy-s*(8+op*18));g.closePath()},'#f3ecd2',3);
    g.restore()}
}
function scp(o){ // начало координат — таз, поза сидя
  const br=o.breath||0,sh=o.lift||0; // lift: 0 сгорблен .. 1 выпрямлен
  const ny=lerp(-285,-350,sh)-br*5, hy=lerp(-385,-535,sh)-br*7;
  path(ell(0,170,330,34),'rgba(0,0,0,.45)',0);
  const torso=()=>{g.moveTo(-132,ny+18);g.quadraticCurveTo(0,ny-34,132,ny+18);g.bezierCurveTo(128,ny+150,72,-90,66,20);g.quadraticCurveTo(0,56,-66,20);g.bezierCurveTo(-72,-90,-128,ny+150,-132,ny+18)};
  path(torso,BONE,12);g.save();g.beginPath();torso();g.clip();
  g.fillStyle=BSH;g.beginPath();g.moveTo(140,ny-40);g.bezierCurveTo(60,ny+170,40,-90,30,70);g.lineTo(200,70);g.fill();
  g.lineWidth=6;g.strokeStyle='#96949f';for(let i=0;i<5;i++){const y=ny+72+i*36,w=100-i*9;for(const s of[-1,1]){g.beginPath();g.moveTo(s*12,y);g.quadraticCurveTo(s*w*.6,y-20,s*w,y+16);g.stroke()}}
  g.beginPath();g.moveTo(0,ny+40);g.lineTo(0,ny+230);g.stroke();g.restore();
  for(const s of[-1,1]){const hip=[s*46,6],kn=[s*212,-92+br*2],ft=[s*176,150];
    limb([hip,kn],50,BSH);limb([kn,ft],42,BONE);path(ell(kn[0],kn[1],33,33),BONE,10);
    path(()=>{g.moveTo(ft[0]-s*26,132);g.lineTo(ft[0]+s*22,132);g.quadraticCurveTo(ft[0]+s*84,150,ft[0]+s*88,172);g.lineTo(ft[0]-s*30,172);g.closePath()},BONE,10)}
  limb([[0,ny+14],[0,hy+110]],44,BSH);
  const arms=()=>{for(const s of[-1,1]){const a=[s*122,ny+30],h=o.hands(s,hy),e=[s*(272+(o.open||0)*36),ny+140-(o.open||0)*10];
    limb([a,e],40,BONE);const A=h[2],wr=[h[0]-Math.sin(A)*52,h[1]+Math.cos(A)*52];limb([e,wr],34,BONE);path(ell(e[0],e[1],27,27),BONE,9);path(ell(a[0],a[1],32,32),BONE,10);longHand(h[0],h[1],h[2],-s,h[3]||0,1)}};
  at(o.hx||0,hy,o.tilt||0,1,()=>head096(o));arms()}

// ---------- D-2207 (свой персонаж: рыжий, веснушки, большой нос) ----------
const SK='#f0b48c',SKS='#d98f68',OR='#ef7d22',ORS='#c75c12',HAIR='#c5482a';
function eyes(o,glow){const b=o.blink||0,w=o.wide||0;for(const s of[-1,1]){const h=(37+w*13)*(1-b*.93);
  path(ell(s*48,-8,34+w*9,h),b>.8?SKS:'#fff',9);if(b<.7){const x=s*48+(o.lx||0)*17,y=-8+(o.ly||0)*18,r=15-w*6;path(ell(x,y,r,r*Math.min(1,h/20)),'#17324a',0);path(ell(x-r*.35,y-r*.4,r*.35,r*.35),'#fff',0)}}}
function headD(o){
  for(const s of[-1,1]){path(ell(s*126,10,24,34),SK,10);path(ell(s*128,12,9,16),SKS,0)}
  const sk=()=>{g.moveTo(-122,-60);g.bezierCurveTo(-130,60,-104,150,0,152+(o.mouth||0)*16);g.bezierCurveTo(104,150,130,60,122,-60);g.bezierCurveTo(110,-170,-110,-170,-122,-60)};
  path(sk,SK,12);g.save();g.beginPath();sk();g.clip();g.fillStyle=SKS;g.beginPath();g.rect(-200,-250,400,500);g.ellipse(-28,-20,128,162,0,0,7);g.fill('evenodd');
  [[-84,52],[-66,64],[-92,70],[70,54],[88,64],[74,74]].forEach(p=>path(ell(p[0],p[1],5,5),'#c9764e',0));g.restore();
  const q=(o.wide||0)*10;
  path(()=>{g.moveTo(-134,-30);g.lineTo(-150,-96);g.lineTo(-126,-100);g.lineTo(-140,-166-q);g.lineTo(-86,-152);g.lineTo(-76,-212-q);g.lineTo(-24,-172);g.lineTo(12,-226-q);g.lineTo(40,-172);g.lineTo(98,-200-q);g.lineTo(96,-146);g.lineTo(148,-140);g.lineTo(130,-94);g.lineTo(148,-70);g.lineTo(132,-28);g.quadraticCurveTo(122,-82,92,-98);g.lineTo(60,-78);g.lineTo(36,-106);g.lineTo(-4,-80);g.lineTo(-34,-108);g.lineTo(-72,-76);g.quadraticCurveTo(-120,-84,-134,-30)},HAIR,11);
  g.beginPath();g.moveTo(-84,-140);g.lineTo(-52,-168);g.moveTo(-18,-142);g.lineTo(10,-178);g.moveTo(58,-144);g.lineTo(80,-168);g.lineWidth=8;g.strokeStyle='#e8744a';g.stroke();
  eyes(o);
  const br=o.brow||0;for(const s of[-1,1]){g.beginPath();g.moveTo(s*22,-64-br*20);g.quadraticCurveTo(s*50,-80-br*16,s*84,-60-br*4);g.lineWidth=15;g.strokeStyle='#7f2a17';g.stroke()}
  path(()=>{g.moveTo(-12,14);g.quadraticCurveTo(-34,56,-4,60);g.quadraticCurveTo(30,62,20,36)},SK,8);
  const m=o.mouth||0;if(m<.06){g.beginPath();g.moveTo(-28,98);g.quadraticCurveTo(0,98-(o.brow||0)*14,28,98);g.lineWidth=8;g.strokeStyle=INK;g.stroke()}
  else{const f=ell(0,102+m*6,22+m*14,m*34);path(f,'#5a1220',8);g.save();g.beginPath();f();g.clip();path(rr(-26,102-m*34,52,14,3),'#fff',0);path(ell(0,108+m*32,22,m*16),'#d8566a',0);g.restore()}
  if(o.sweat!==undefined){const k=o.sweat%1;g.globalAlpha=1-k*k;at(98,-30+k*110,0,1,()=>path(()=>{g.moveTo(0,-26);g.bezierCurveTo(26,8,14,24,0,24);g.bezierCurveTo(-14,24,-26,8,0,-26)},'#8fdcff',6));g.globalAlpha=1}
}
function handD(x,y,r,s){at(x,y,r,[s,1],()=>{limb([[14,-6],[32,-26]],15,SK,8);path(rr(-24,-26,46,56,20),SK,9);g.beginPath();[-10,4].forEach(q=>{g.moveTo(q,8);g.lineTo(q,24)});g.lineWidth=5;g.strokeStyle=INK;g.stroke()})}
function dclass(o){ // начало координат — плечи
  const br=o.breath||0;
  path(ell(0,640,210,30),'rgba(0,0,0,.45)',0);
  for(const s of[-1,1]){limb([[s*56,330],[s*62,590]],78,s>0?ORS:OR);path(()=>{g.moveTo(s*24,590);g.lineTo(s*102,590);g.quadraticCurveTo(s*146,612,s*140,642);g.lineTo(s*20,642);g.closePath()},'#2b2b38',11)}
  limb([[0,20],[0,-40]],56,SKS);
  const b=()=>{g.moveTo(-84,8-br*4);g.quadraticCurveTo(-140,20,-142,90);g.lineTo(-116,366);g.quadraticCurveTo(0,392,116,366);g.lineTo(142,90);g.quadraticCurveTo(140,20,84,8-br*4);g.quadraticCurveTo(0,40,-84,8-br*4)};
  path(b,OR,12);g.save();g.beginPath();b();g.clip();path(()=>{g.moveTo(150,0);g.lineTo(76,60);g.quadraticCurveTo(100,220,60,400);g.lineTo(160,400);g.closePath()},ORS,0);path(rr(-150,296,300,30,0),'#7c3a10',7);g.restore();
  path(()=>{g.moveTo(-72,4);g.lineTo(0,96);g.lineTo(72,4);g.lineTo(40,-2);g.lineTo(0,48);g.lineTo(-40,-2);g.closePath()},ORS,9);
  g.beginPath();g.moveTo(0,96);g.lineTo(0,292);g.lineWidth=6;g.strokeStyle=INK;g.stroke();
  path(rr(24,126,92,42,6),'#f7f3e6',6);txt('D-2207',70,148,20,INK,'JB');
  const arm=()=>{for(const s of[-1,1]){const a=[s*128,62],h=o.hands(s),e=ik(a,h,150,150,-s);limb([a,e,[h[0],h[1]]],54,s>0?ORS:OR);handD(h[0],h[1],h[2]||0,s)}};
  at(o.hx||0,-150+(o.hy||0)-br*4,o.tilt||0,1,()=>headD(o));if(o.item)o.item();arm()}

// ---------- Текст и интерфейс ----------
function txt(s,x,y,size,col,font='MO',al='center'){g.font=`${font=='MO'?900:700} ${size}px ${font}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
const Y='#ffd23f',R='#ff4d5a',C='#62e3ff',N='#ffffff';
const CAPS=[[.35,1.55,[['SCP-096',C]]],[1.55,3.15,[['СИДЕЛ',N],['В СВОЕЙ',N],['КАМЕРЕ.',Y]]],[3.45,4.55,[['НО КТО-ТО',N]]],[4.55,6.1,[['УВИДЕЛ',N],['ЕГО',N],['ЛИЦО.',R]]],
 [6.4,7.7,[['ОН',N],['МЕДЛЕННО',Y]]],[7.7,9.05,[['ПОДНЯЛ',N],['ГОЛОВУ',Y]]],[9.2,11.05,[['И',N],['ЗАКРИЧАЛ.',R]]],[11.35,12.45,[['БЕЖАТЬ',Y],['БЫЛО',N]]],[12.45,13.7,[['УЖЕ',N],['ПОЗДНО.',R]]]];
function captions(t){for(const[a,b,w]of CAPS){if(t<a||t>=b)continue;const s=.72+.28*back(seg(t,a,a+.2));const z=86;g.font=`900 ${z}px MO`;
  const lines=[[]];let W0=0;for(const p of w){const pw=g.measureText(p[0]+' ').width;if(W0+pw>860&&lines.at(-1).length){lines.push([]);W0=0}lines.at(-1).push(p);W0+=pw}
  at(540,1500,0,s,()=>lines.forEach((L,i)=>{const full=L.map(p=>p[0]).join(' ');g.font=`900 ${z}px MO`;let x=-g.measureText(full).width/2;const y=(i-(lines.length-1)/2)*98;
    g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#07080d';g.strokeText(full,x,y+5);
    for(const p of L){g.fillStyle=p[1];g.fillText(p[0],x,y);x+=g.measureText(p[0]+' ').width}}))}}
function header(label,k){g.font='900 34px MO';const w=g.measureText(label).width+76;path(rr(540-w/2,128,w,88,14),'rgba(8,9,15,.92)',4,'#d63a48');txt(label,540,164,34,'#fff');path(rr(540-w/2+28,192,w-56,7,3),'#3a3d4c',0);path(rr(540-w/2+28,192,Math.max(7,(w-56)*k),7,3),R,0)}
function rec(t){g.lineWidth=5;g.strokeStyle='rgba(255,255,255,.7)';for(const[x,y,a,b]of[[60,280,1,1],[1020,280,-1,1],[60,1760,1,-1],[1020,1760,-1,-1]]){g.beginPath();g.moveTo(x+a*64,y);g.lineTo(x,y);g.lineTo(x,y+b*64);g.stroke()}
  if(t%1<.6)path(ell(100,330,12,12),'#ff3040',0);txt('КАМ. 04',126,331,30,'#fff','JB','left');const f=Math.floor(t*30);txt('02:47:'+String(10+Math.floor(f/30)).padStart(2,'0')+':'+String(f%30).padStart(2,'0'),982,331,30,'#fff','JB','right')}

// ---------- Фон ----------
function room(o){
  let q=g.createLinearGradient(0,-200,0,1400);q.addColorStop(0,'#2a3044');q.addColorStop(1,'#4a5268');g.fillStyle=q;g.fillRect(-900,-600,2900,2000);
  g.lineWidth=7;g.strokeStyle='#20253a';for(let y=-300;y<1300;y+=290){g.beginPath();g.moveTo(-900,y);g.lineTo(2000,y);g.stroke();for(let x=-840+((y/290|0)%2?170:0);x<2000;x+=360){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+290);g.stroke();
     g.fillStyle='#626b84';for(const[a,b]of[[24,24],[24,266],[-24,24],[-24,266]]){g.beginPath();g.arc(x+a,y+b,6,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.035)';g.fillRect(x+8,y+7,344,12)}}
  limb([[-900,190],[2000,190]],24,'#59627b',8);limb([[-900,232],[2000,232]],12,'#465069',7);for(let x=-700;x<2000;x+=420)path(rr(x,168,34,84,6),'#6d7690',7);
  if(o.door){path(rr(790,560,420,800,16),'#39415a',13);path(rr(826,600,350,760,8),'#6a748e',11);path(rr(866,680,270,110,8),'#e9e5d6',8);txt('04',1000,738,70,INK,'JB');path(ell(858,980,17,54),'#2b3148',8);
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

// ---------- Кадры ----------
const cover=(t)=>(s,hy)=>[s*56,hy+36+Math.sin(t*9+s)*2.5,-s*.13,.1];
const S=[
[0,3.2,t=>{cam(540,lerp(900,1010,ease(seg(t,0,3.2))),tw(t,0,3.2,1,1.28),0,t,()=>{room({door:1,win:1});dust(t);
   at(540+Math.sin(t*2.2)*9,1330,Math.sin(t*2.2)*.022,.98,()=>scp({breath:Math.sin(t*3.2),lift:.12,tilt:Math.sin(t*2.2+.5)*.05,hands:cover(t)}))});tint('#5a78b8',.16,'multiply');rec(t)}],
[3.2,6.2,t=>{const u=t-3.2,k=ease(seg(u,1.35,1.6)),sh=k*4;cam(540,lerp(985,900,ease(seg(u,1.3,2.2))),lerp(1.12,1.18,seg(u,0,1.3))+.62*ease(seg(u,1.3,2.1)),sh,t,()=>{room({win:1,door:1});
   const py=tw(u,.15,.75,560,205,x=>back(x));
   at(540,960,0,1,()=>dclass({breath:Math.sin(t*(3+k*6)),wide:k,brow:k,mouth:k*.75,lx:0,ly:lerp(tw(u,.2,.7,0,1),.15,k),hy:-k*12+Math.sin(t*40)*k*1.6,tilt:lerp(.05,-.02,k),blink:blinkAt(u,.95,1.22),sweat:k>.5?u*.8:undefined,
     hands:s=>[s*118,py+34+Math.sin(t*38+s)*k*2.5,-s*.25],
     item:()=>at(0,py,.02+Math.sin(t*36)*k*.012,1,()=>{path(rr(-120,-105,240,250,8),'#efe9d8',10);path(rr(-100,-86,200,160,4),'#d9d2bd',0);txt('ФОТО 096',0,110,28,'#8c2233','JB')})}))});
   if(k>0){g.globalAlpha=k*.9;const z=tw(u,1.35,1.75,1.8,1,out);at(540,775,u*.12,z,()=>{for(const r of[250,215]){g.beginPath();g.arc(0,0,r,0,7);g.lineWidth=r>220?6:2;g.strokeStyle=R;g.stroke()}g.lineWidth=6;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-290);g.lineTo(0,-190);g.stroke()}});g.globalAlpha=1;tint('#ff2040',.14*k)}}],
[6.2,9.1,t=>{const u=t-6.2,l=ease(seg(u,.75,2.35)),hd=ease(seg(u,.9,2.0));cam(540,lerp(1000,850,l),tw(u,0,2.9,1.35,1.95),2+l*4,t,()=>{room({door:1,win:1,red:1});
   at(540,1330,0,.98,()=>scp({breath:Math.sin(t*5),lift:.12+l*.6,rage:ease(seg(u,2.1,2.5)),look:u>1.7?Math.sin(t*30)*.12:undefined,open:0,tilt:lerp(.13,0,l)+(rnd(Math.floor(t*15))-.5)*.05*seg(u,1.6,2),
     hands:(s,hy)=>[lerp(s*56,s*150,hd),lerp(hy+36,-60,hd)+Math.sin(t*22+s)*3,lerp(-s*.13,-s*.1,hd),.1+hd*.7]}))});alarm(t)}],
[9.1,11.2,t=>{const u=t-9.1,o=back(seg(u,.02,.22)),b=Math.exp(-u*1.2);cam(540,800,1.75+.35*out(seg(u,0,.3))+u*.07,16+22*b,t,()=>{room({door:1,win:1,red:1});
   at(540,1330,0,.98,()=>scp({breath:Math.sin(t*30),lift:1,rage:1,look:0,open:clamp(o,0,1.1)*(.93+.07*Math.sin(t*50)),tilt:noise(t*14)*.07,bend:1,
     hands:(s,hy)=>[s*(245+noise(t*9+s)*8),hy+110+noise(t*11+s)*8,s*.35,.55]}))});alarm(t);
   for(let i=0;i<4;i++){const k=(u*1.7+i/4)%1;g.globalAlpha=(1-k)*.5;g.beginPath();g.ellipse(540,900,140+k*900,170+k*1050,0,0,7);g.lineWidth=16*(1-k)+3;g.strokeStyle='#ffe3e3';g.stroke()}g.globalAlpha=1;
   g.fillStyle='rgba(255,240,240,.55)';for(let i=0;i<30;i++){const a=i/30*6.283+rnd(i+Math.floor(t*15)*31)*.15,r=640+rnd(i*3+Math.floor(t*15))*260;at(540,900,a,1,()=>{g.beginPath();g.moveTo(r,0);g.lineTo(1500,-13);g.lineTo(1500,13);g.fill()})}
   if(u<.12)tint('#fff',.8*(1-u/.12))}],
[11.2,15,t=>{const u=t-11.2,sh=ease(seg(u,.3,1.5)),arm=out(seg(u,1.35,1.95)),lk=ease(seg(u,1.95,2.15)),dark=u>2.5,fl=!dark&&(rnd(Math.floor(t*13))>.8||u>2.3&&rnd(Math.floor(t*22))>.5);
   const z=tw(u,0,2.5,1.15,1.42),D={breath:Math.sin(t*9),wide:1,brow:1,mouth:lerp(.5,.15,lk),lx:lk*.95,ly:lk*.35,hy:Math.sin(t*42)*2,sweat:u*.9,blink:0,hands:s=>[s*74,245+Math.sin(t*40+s)*3,-s*.5]};
   if(!dark){cam(540,lerp(1010,930,ease(seg(u,0,2.5))),z,3,t,()=>{room({win:1,red:1});
     g.save();g.globalAlpha=.62*sh;shadow(t,sh);g.restore();
     at(540,1000,0,1,()=>dclass(D));
     if(arm>0){const hx=lerp(1150,672,arm),hy=lerp(860,1012,arm);limb([[1250,640],[lerp(1300,940,arm),770],[hx+42,hy-46]],36,BONE);path(ell(lerp(1300,940,arm),770,28,28),BONE,9);longHand(hx,hy,-2.25+Math.sin(t*12)*.02,1,.5,1.05)}});alarm(t);if(fl)tint('#05060c',.7)}
   else{tint('#04050a',1);const e=u-2.5;if(e<.95)cam(540,930,1.42,2,t,()=>at(540,850+D.hy,0,1,()=>eyes({wide:1,lx:.95,ly:.35,blink:blinkAt(e,.4,.62)})));
     if(e>.55&&e<.95||e>1.02&&e<1.12){const k=e>1?1.7:out(seg(e,.55,.7));for(const s of[-1,1])at(e>1?540+s*110:850+s*44,e>1?800:560,0,k,()=>{g.shadowColor='#f22';g.shadowBlur=40;path(ell(0,0,13,10),'#ff4a4a',0);g.shadowBlur=0})}}}]];
function shadow(t,k){// тень монстра на стене
  at(690,1230-k*150,Math.sin(t*2)*.02,[1.2*k+.01,1.2*k+.01],()=>{g.fillStyle='#05060d';g.strokeStyle='#05060d';g.lineCap='round';g.lineJoin='round';
   g.beginPath();g.ellipse(0,-420,112,180,0,0,7);g.fill();g.beginPath();g.moveTo(-150,-240);g.quadraticCurveTo(0,-290,150,-240);g.lineTo(80,160);g.lineTo(-80,160);g.fill();
   for(const s of[-1,1]){g.lineWidth=44;g.beginPath();g.moveTo(s*140,-220);g.lineTo(s*270,-330);g.lineTo(s*235,-520);g.stroke();g.lineWidth=17;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(s*235,-530);g.lineTo(s*235+i*30,-630+Math.abs(i)*14);g.lineTo(s*225+i*34,-690+Math.abs(i)*26);g.stroke()}}})}
const HD=[[0,'ОБЪЕКТ  •  SCP-096',0,3.2],[3.2,'НАРУШЕНИЕ ПРОТОКОЛА',3.2,6.2],[6.2,'ТРЕВОГА  •  КАМЕРА 04',6.2,11.2],[11.2,'СОТРУДНИК  •  D-2207',11.2,13.7]];
function wipe(t){for(const a of[3.2,6.2,11.2]){const k=(t-a+.13)/.3;if(k>0&&k<1){const x=lerp(-500,1500,k);g.fillStyle='#0a0b12';g.beginPath();g.moveTo(x-420,H);g.lineTo(x+140,H);g.lineTo(x+480,0);g.lineTo(x-80,0);g.fill();g.fillStyle=R;g.beginPath();g.moveTo(x+140,H);g.lineTo(x+180,H);g.lineTo(x+520,0);g.lineTo(x+480,0);g.fill()}}}
const vg=g.createRadialGradient(540,900,500,540,960,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.72)');
function render(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#04050a';g.fillRect(0,0,W,H);const s=S.find(s=>t>=s[0]&&t<s[1])||S.at(-1);g.save();s[2](t);g.restore();
  g.fillStyle=vg;g.fillRect(0,0,W,H);wipe(t);const h=HD.find(h=>t>=h[2]&&t<h[3]);if(h)header(h[1],(t-h[2])/(h[3]-h[2]));captions(t);if(t<.25)tint('#000',1-t/.25)}
