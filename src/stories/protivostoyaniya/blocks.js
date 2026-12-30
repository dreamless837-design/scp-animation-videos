// Блоки для «противостояний»: пульт, схема камеры, экран «кто против кого», приказ, шов, ящер SCP-682.
ACTORS['Лёня']=man('ЛЁНЯ',{suit:'#eef2f6',suitShade:'#cdd6e0',belt:'#b4bfcc',hair:'#d98a3a',hairLight:'#f3b46a',brows:'#9a5a1e',skin:'#f3c9a8',skinShade:'#d79f78'});
// ---------- SCP-682: ящер, стоит боком, голова справа. Начало координат — пол под грудью ----------
const LZ='#5f6f4a',LZS='#42502f',LZB='#a9a878';
ACTORS['SCP-682']={y:1400,kind:'ящер',draw:o=>{const T=o.t0||0,br=o.breath||0,low=o.low||0,jaw=o.jaw||0,Y0=low*150;
  path(ell(-60,14,520,40),'rgba(0,0,0,.5)',0);
  const leg=(x,f,c)=>{const h=[x,-250+Y0];limb([h,[x+(low?90:44),-130+Y0*.6],[x+(low?150:0)+f,-26]],92,c,12);const X=x+(low?150:0)+f;path(rr(X-54,-50,130,56,24),c,11);for(let i=0;i<3;i++)path(()=>{g.moveTo(X+20+i*24,-14);g.lineTo(X+50+i*24,14);g.lineTo(X+8+i*24,10);g.closePath()},'#efe6cd',5)};
  leg(120,30,LZS);leg(-300,20,LZS);
  // хвост
  path(()=>{const w=wob(T,2.4,40);g.moveTo(-330,-420+Y0);g.bezierCurveTo(-560,-380+Y0,-640,-160,-820,-200+w);g.bezierCurveTo(-680,-90,-520,-120+Y0*.4,-330,-200+Y0)},LZ,13);
  const b=()=>{g.moveTo(-390,-330+Y0);g.bezierCurveTo(-330,-520+Y0-br*8,100,-600+Y0-br*8,260,-450+Y0);g.bezierCurveTo(330,-330+Y0,240,-190+Y0,80,-180+Y0+br*5);g.bezierCurveTo(-120,-150+Y0,-360,-160+Y0,-390,-330+Y0)};
  for(let i=0;i<8;i++){const k=i/7,x=lerp(-350,220,k),y=Y0-br*8*Math.sin(k*3)-(345+170*Math.sin(.35+k*2.3));path(()=>{g.moveTo(x-40,y+50);g.lineTo(x-12,y-64);g.lineTo(x+42,y+46);g.closePath()},LZS,11)}
  path(b,LZ,14);g.save();g.beginPath();b();g.clip();path(ell(-40,-170+Y0,330,70),LZB,0);for(let i=0;i<14;i++)path(ell(-330+rnd(i)*540,-440+rnd(i+20)*200+Y0,18+rnd(i)*12,12),LZS,0);
  for(const[x,y]of[[-180,-360],[40,-420]]){g.beginPath();g.moveTo(x,y+Y0);g.lineTo(x+110,y+70+Y0);for(let i=0;i<4;i++){g.moveTo(x+18+i*26,y-10+i*18+Y0);g.lineTo(x+4+i*26,y+34+i*18+Y0)}g.lineWidth=8;g.strokeStyle='#7d3a34';g.stroke()}g.restore();
  leg(200,0,LZ);leg(-220,-10,LZ);
  // голова
  at(250+(o.hx||0),-430+Y0*1.45+(o.hy||0),(o.tilt||0),o.hs||1,()=>{
   path(()=>{g.moveTo(-120,-60);g.quadraticCurveTo(-30,-130,50,-110);g.lineTo(60,110);g.quadraticCurveTo(-60,130,-130,110);g.closePath()},LZ,12);
   at(20,56,jaw*.62,1,()=>{path(()=>{g.moveTo(-60,-10);g.lineTo(330,-10);g.quadraticCurveTo(370,20,310,50);g.lineTo(20,72);g.quadraticCurveTo(-50,60,-60,-10)},LZS,12);if(jaw>.1){path(()=>{g.moveTo(0,-6);g.lineTo(300,-6);g.quadraticCurveTo(200,34,20,28)},'#8a1f2c',0);for(let i=0;i<8;i++)path(()=>{g.moveTo(60+i*32,-6);g.lineTo(74+i*32,-44);g.lineTo(90+i*32,-6)},'#f3ecd2',5)}});
   at(0,0,-jaw*.16,1,()=>{path(()=>{g.moveTo(-70,50);g.lineTo(-60,-90);g.quadraticCurveTo(20,-160,110,-100);g.quadraticCurveTo(250,-70,350,-50);g.quadraticCurveTo(392,-10,366,46);g.closePath()},LZ,13);
    path(ell(336,-26,12,9),INK,0);for(let i=0;i<9;i++)path(()=>{g.moveTo(70+i*32,44);g.lineTo(86+i*32,(jaw>.1?88:74));g.lineTo(100+i*32,44)},'#f3ecd2',5);
    if(o.happy||o.shut){g.beginPath();o.happy?g.arc(70,-54,34,Math.PI+.2,-.2):g.arc(70,-74,34,.3,Math.PI-.3);g.lineWidth=13;g.strokeStyle=INK;g.stroke()}
    else{path(ell(70,-64,38,o.soft1?34:28),o.soft1?'#ffe9a8':'#ff5a3c',10);path(ell(76+(o.lx||0)*12,-62,9,23),'#160d18',0);if(!o.soft1){g.beginPath();g.moveTo(16,-112);g.lineTo(122,-76);g.lineWidth=18;g.strokeStyle=LZS;g.stroke()}}
    for(let i=0;i<3;i++)path(()=>{g.moveTo(-56+i*36,-92-i*8);g.lineTo(-84+i*36,-160-i*6);g.lineTo(-16+i*36,-106-i*8);g.closePath()},LZS,10)})})}};
POSES['ящер']={'стоит':t=>({t0:t,breath:wob(t,2)}),'рычит':t=>({t0:t,breath:wob(t,9),jaw:.85+wob(t,23,.08),hx:wob(t,40,5),tilt:-.12}),'смеётся':t=>({t0:t,breath:wob(t,12),jaw:.4+.3*Math.abs(Math.sin(t*9)),hy:wob(t,18,14),tilt:-.22}),'лежит':t=>({t0:t,low:1,breath:wob(t,1.5)}),'крадётся':t=>({t0:t,low:.4,breath:wob(t,3),hx:wob(t,3,16),hy:wob(t,6,8)})};
MOODS['ящер']={'спокоен':t=>({}),'злится':t=>({}),'радуется':t=>({happy:1}),'спит':t=>({shut:1}),'добрый':t=>({soft1:1})};
// ---------- пульт: монитор с датчиками. text, color, flat, wave ('пол' или 'звук'), title, live ----------
function monitor(c,p){path(rr(110,316,860,530,24),'#3a4a5c',14);path(rr(138,344,804,474,10),'#0a1c26',8);
  txt(p.title||'ДАТЧИКИ ПОЛА',540,392,36,'#9fd6e8');g.lineWidth=4;g.strokeStyle='#1d3f4e';for(let i=0;i<5;i++){g.beginPath();g.moveTo(160,570+i*56);g.lineTo(920,570+i*56);g.stroke()}
  g.save();g.beginPath();g.rect(150,545,780,260);g.clip();g.beginPath();const f=p.flatOn===undefined?(p.flat?-99:99):on(c,p.flatOn);
  for(let i=0;i<=190;i++){const x=160+i*4,z=c.u-(190-i)*.012,A=z<f?1:.03,y=672+A*(p.wave=='звук'?78*noise(z*24)*Math.abs(Math.sin(z*3.1)):70*Math.pow(Math.max(0,Math.sin(z*5.2)),6)*Math.sin(z*70));i?g.lineTo(x,y):g.moveTo(x,y)}
  g.lineWidth=8;g.lineJoin='round';g.strokeStyle=p.hot?R:GR;g.stroke();g.restore();
  const s=list(p.text).map(q=>typeof q=='string'?{t:q}:q).filter(q=>c.u>=on(c,q.on)).at(-1);if(s){const col=COLORS[s.color||'зелёный'];path(rr(180,436,720,92,10),'rgba(255,255,255,.05)',5,col);txt(s.t,540,484,Math.min(58,58*18/s.t.length),col)}}
PLACES['пульт']={draw:(c,p)=>{let q=g.createLinearGradient(0,-200,0,1500);q.addColorStop(0,'#16222f');q.addColorStop(1,'#24364a');g.fillStyle=q;g.fillRect(-900,-600,2900,3400);for(let i=-3;i<6;i++){path(rr(-120+i*420,230,370,1000,14),'rgba(255,255,255,.025)',6,'#101a24')}
   if(p.screen!==false)monitor(c,p)},
 front:(c,p)=>{if(p.desk===false)return;path(rr(-900,1330,2900,900,10),'#2c394f',14);path(rr(-900,1330,2900,46,6),'#4b5d7c',9);for(let i=0;i<16;i++)path(ell(-300+i*110,1420,20,20),rnd(i+Math.floor(c.t*2)*3)>.4?[R,Y,GR,C][i%4]:'#1a2433',8)}};
// ---------- вид сверху: расстояние между объектами. a,b — подписи; d — список {on,m}; beam — взгляд ----------
CARDS['схема']=(c,p)=>{path(rr(80,420,920,760,22),'#22384a',14);path(rr(104,444,872,712,8),'#0a1c26',8);txt('КАМЕРА  •  ВИД СВЕРХУ',540,494,40,'#9fd6e8');path(rr(150,550,780,430,6),'#0f2a36',10,'#5b8296');g.lineWidth=3;g.strokeStyle='#1d3f4e';for(let i=1;i<9;i++){g.beginPath();g.moveTo(150+i*86,556);g.lineTo(150+i*86,974);g.stroke()}
  let m=null;for(const s of list(p.d)){const T=on(c,s.on);if(c.u<T&&m!==null)break;m=m===null?s.m:lerp(m,s.m,ease(seg(c.u,T,T+(s.dur||.5))))}
  const px=x=>x*100,mv=p.move||'b',A=mv=='a'?800-px(m)-100:250,B=mv=='a'?800:250+px(m)+100,y=740;
  if(p.beam!==undefined&&c.u>=on(c,p.beam)){g.globalAlpha=.3+.1*wob(c.t,5);const X=p.beamFrom=='b'?B:A,Z=p.beamFrom=='b'?A:B;path(()=>{g.moveTo(X,y);g.lineTo(Z,y-110);g.lineTo(Z,y+110);g.closePath()},GR,0);g.globalAlpha=1}
  for(const[x,n,col]of[[A,p.a,Y],[B,p.b,C]]){path(ell(x,y,48,48),col,11);txt(n,x,y-(x==A?88:88),40,col)}
  const l=Math.max(0,B-A-100);g.lineWidth=7;g.strokeStyle=N;g.beginPath();g.moveTo(A+50,860);g.lineTo(B-50,860);for(const x of[A+50,B-50]){g.moveTo(x,840);g.lineTo(x,880)}g.stroke();txt(m.toFixed(1).replace('.',',')+' М',540,1064,110,m<1.6?R:N)};
// ---------- экран «кто против кого». on у стороны: когда она загорается ----------
const DUEL={'SCP-173':[0,300,1.05],'SCP-096':[0,560,1.0],'SCP-049':[0,300,1.05],'SCP-106':[0,300,1.05],'SCP-682':[-190,760,.92],'SCP-999':[0,330,1.35]};
CARDS['против']=(c,p)=>{const k=out(seg(c.u,0,.4)),v=p.vsOn!==undefined&&c.u>=on(c,p.vsOn);[p.a,p.b].forEach((s,i)=>{g.save();g.beginPath();if(!i){g.moveTo(-40,-40);g.lineTo(1120,-40);g.lineTo(1120,790);g.lineTo(-40,1010)}else{g.moveTo(-40,1010);g.lineTo(1120,790);g.lineTo(1120,1960);g.lineTo(-40,1960)}g.closePath();g.clip();
   const q=g.createLinearGradient(0,i?900:0,0,i?1900:900);q.addColorStop(0,i?'#12384a':'#5a1a2a');q.addColorStop(1,i?'#0a1620':'#1e0c16');g.fillStyle=q;g.fillRect(-50,-50,1200,2100);g.fillStyle='rgba(255,255,255,.05)';for(let j=0;j<9;j++){g.beginPath();const x=((j*220+c.t*60)%1980)-400;g.moveTo(x,2000);g.lineTo(x+90,2000);g.lineTo(x+690,-60);g.lineTo(x+600,-60);g.fill()}
   const D=DUEL[s.who],lit=s.on===undefined||c.u>=on(c,s.on),A=ACTORS[s.who],o=actorOpts({who:s.who,pose:s.pose,mood:s.mood},c);o.noshadow=1;const x=(i?690:390)+D[0]+(i?1:-1)*(1-k)*700,y=(i?1010:180)+D[1]*(i?.95:1)+(o.dy||0);
   at(x,y,0,D[2]*(1+.05*c.k),()=>A.draw(o,A.look));g.restore();
   if(!lit){g.save();g.beginPath();if(!i){g.moveTo(-40,-40);g.lineTo(1120,-40);g.lineTo(1120,790);g.lineTo(-40,1010)}else{g.moveTo(-40,1010);g.lineTo(1120,790);g.lineTo(1120,1960);g.lineTo(-40,1960)}g.clip();g.fillStyle='rgba(4,5,10,.72)';g.fillRect(-50,-50,1200,2100);g.restore()}
   if(lit)big(s.who,i?300:790,i?1130:640,72,i?C:Y,seg(c.u,on(c,s.on),on(c,s.on)+.25))});
  limb([[-60,1012],[1140,788]],14,N,9);if(v)big('×',540,900,300,R,seg(c.u,on(c,p.vsOn),on(c,p.vsOn)+.25))};
// ---------- приказ: четыре строки, клякса, прожжённая дыра, рука ----------
PLACES['стол']={draw:()=>{g.fillStyle='#4a2f22';g.fillRect(-900,-600,2900,3400);for(let y=-600;y<2700;y+=230){path(rr(-900,y,2900,224,0),y%460?'#53362a':'#4a2f22',8,'#2a1912');g.lineWidth=5;g.strokeStyle='rgba(20,10,6,.35)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(-900,y+40+i*46);g.bezierCurveTo(0,y+20+i*50,700,y+70+i*40,2000,y+36+i*46);g.stroke()}}}};
CARDS['приказ']=(c,p)=>{const z=p.zoom?lerp(...p.zoom,ease(c.k)):1;g.save();g.translate(540,p.zoom?980:800);g.scale(z,z);g.translate(-540,p.zoom?-980:-800);
  at(540,800,-.03,1,()=>{path(rr(-400,-470,800,960,10),'#efe6cd',13);path(ell(0,-385,44,44),null,9,'#8c2233');path(ell(0,-385,14,14),'#8c2233',0);txt('ПРИКАЗ',0,-290,72,'#8c2233');g.fillStyle='#8c2233';g.fillRect(-330,-236,660,6);
   (p.rows||[]).forEach((r,i)=>{const y=-160+i*110,T=on(c,r.on);if(c.u<T)return;const k=r.on===undefined?1:seg(c.u,T,T+.7);txt(r.text.slice(0,Math.ceil(k*r.text.length)),-340,y,44,r.red?'#c0182c':INK,'JB','left')});
   if(p.blot!==undefined&&c.u>=on(c,p.blot)){const u=c.u-on(c,p.blot),k=(p.old?1:back(seg(u,0,.4)))*(1+(p.burn!==undefined?1.5*(p.old==2?1:ease(seg(c.u,on(c,p.burn),on(c,p.burn)+1.6))):0));at(170,170,0,k,()=>{const B=(R0,col,lw)=>path(()=>{for(let i=0;i<=40;i++){const a=i/40*6.283,r=R0*(1+.14*Math.sin(a*5+1)+.08*Math.sin(a*9+c.t*1.6));i?g.lineTo(Math.cos(a)*r*1.25,Math.sin(a)*r):g.moveTo(Math.cos(a)*r*1.25,Math.sin(a)*r)}g.closePath()},col,lw,'#6b3a1c');if(p.burn!==undefined)B(122,'#7a4420',6);B(100,'#0b090c',8);path(ell(-34,-34,26,12,-.4),'rgba(255,255,255,.22)',0);
     if(p.hand!==undefined){const h=ease(seg(c.u,on(c,p.hand),on(c,p.hand)+1));if(h>0)at(0,40-h*70,wob(c.t,2,.06),h*.9,()=>{limb([[0,90],[0,10]],58,'#2a2723',8);for(let i=0;i<4;i++)limb([[-32+i*21,0],[-46+i*30,-60],[-40+i*28+wob(c.t*3+i,2,5),-112]],16,'#5a544a',7);limb([[34,20],[72,-14]],17,'#5a544a',7);path(ell(0,6,44,36),'#5a544a',8)})}})}});g.restore()};
// ---------- шов на груди Старика, вид крупно ----------
CARDS['шов']=(c,p)=>{g.fillStyle='#2a2723';g.fillRect(0,0,1080,1920);path(()=>{g.moveTo(140,-20);g.bezierCurveTo(60,500,120,1200,240,1940);g.lineTo(880,1940);g.bezierCurveTo(1010,1200,1000,500,930,-20)},'#5a544a',14);const w=ease(seg(c.u,on(c,p.on),on(c,p.on)+.9));
  g.beginPath();g.moveTo(340,520);g.bezierCurveTo(480,700,560,860,730,1130);g.lineWidth=26;g.strokeStyle='#2f2a24';g.stroke();for(let i=0;i<9;i++){const k=(i+.5)/9,x=lerp(350,720,k)+20*Math.sin(k*3),y=lerp(535,1115,k);at(x,y,-.62,1,()=>{limb([[-56,0],[56,0]],13,'#e8ddc0',6);for(const s of[-1,1])path(ell(s*60,0,10,10),'#1a1714',0)})}
  for(let i=0;i<9;i++){const x=60+i*125,y=-60+w*(2100+rnd(i)*500);path(rr(x-70,y,150,1900,70),'#0d0b0a',0);path(rr(x-70,-200,150,(420+rnd(i)*160)*(1-w*.75)+(1-w)*1300,70),'#0d0b0a',0)}};
