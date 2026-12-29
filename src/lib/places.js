// Места: каждая функция рисует фон целиком.
function lab(t,red){let q=g.createLinearGradient(0,0,0,1900);q.addColorStop(0,'#1d3340');q.addColorStop(1,'#101a26');g.fillStyle=q;g.fillRect(-300,-300,1700,2500);
  for(let i=0;i<3;i++){const x=30+i*350;path(rr(x,330,320,250,14),'#3a4a5c',11);path(rr(x+20,350,280,196,6),red?'#4a1420':'#0d3038',7);g.beginPath();for(let k=0;k<=26;k++){const a=x+28+k*10,b=448+Math.sin(k*.9+t*6+i)*24*Math.exp(-Math.pow((k-13)/7,2))*(i+1);k?g.lineTo(a,b):g.moveTo(a,b)}g.lineWidth=6;g.strokeStyle=red?R:GR;g.stroke()}}
function desk(){path(rr(-100,1370,1300,700,10),'#33415a',13);path(rr(-100,1370,1300,40,6),'#4b5d7c',9)}
function corridor(off,o={}){let q=g.createLinearGradient(0,-200,0,1400);q.addColorStop(0,'#28304a');q.addColorStop(1,'#4c5670');g.fillStyle=q;g.fillRect(-900,-600,2900,2000);const P=1440,b=-((off%P)+P)%P;
  for(let n=-1;n<3;n++){const X=b+n*P;for(let i=0;i<4;i++){const x=X+i*360;g.lineWidth=8;g.strokeStyle='#20253a';g.beginPath();g.moveTo(x,-300);g.lineTo(x,1330);g.stroke();g.fillStyle='rgba(255,255,255,.04)';g.fillRect(x+10,300,60,1030)}
    path(rr(X+120,60,360,44,10),o.red?'#ff8088':'#f2fbff',10);g.globalAlpha=.16;path(()=>{g.moveTo(X+140,104);g.lineTo(X+460,104);g.lineTo(X+760,1400);g.lineTo(X-160,1400)},o.red?'#ff4050':'#cfeaff',0);g.globalAlpha=1;
    path(rr(X+780,520,400,810,14),'#39415a',12);path(rr(X+812,556,336,774,8),'#6a748e',10);path(rr(X+860,640,240,100,8),'#e9e5d6',8);txt(String((o.first??4)+((Math.floor(off/P)+n+90)%9)).padStart(2,'0'),X+980,694,66,INK,'JB');path(ell(X+850,960,16,50),'#2b3148',8)}
  limb([[-900,190],[2000,190]],24,'#59627b',8);limb([[-900,900],[2000,900]],16,'#d9a62e',7);
  q=g.createLinearGradient(0,1340,0,2200);q.addColorStop(0,'#343a50');q.addColorStop(1,'#12141f');g.fillStyle=q;g.fillRect(-900,1340,2900,1300);g.fillStyle='#232840';g.fillRect(-900,1316,2900,34);g.fillStyle=INK;g.fillRect(-900,1346,2900,9);
  g.lineWidth=5;g.strokeStyle='rgba(10,12,22,.5)';for(let i=-4;i<9;i++){const x=i*360-(off%360);g.beginPath();g.moveTo(x,1355);g.lineTo(x+(x-540)*.9,2300);g.stroke()}}
function lift(o={}){let q=g.createLinearGradient(0,0,0,1400);q.addColorStop(0,'#5a4f48');q.addColorStop(1,'#80705f');g.fillStyle=q;g.fillRect(-600,-600,2300,2100);
  for(let x=-560;x<1700;x+=200){path(rr(x,150,180,1190,8),'rgba(255,240,210,.07)',7,'#3a322e')}
  limb([[-600,960],[1700,960]],26,'#cbb68c',9);path(rr(-600,40,2300,90,0),'#3a3431',11);path(rr(300,60,480,46,12),o.red?'#ff7a80':'#fff3d0',9);
  g.globalAlpha=.2;path(()=>{g.moveTo(310,106);g.lineTo(770,106);g.lineTo(1150,1450);g.lineTo(-70,1450)},o.red?'#ff4050':'#ffe9b0',0);g.globalAlpha=1;
  if(o.floor!==undefined){path(rr(430,385,220,120,14),'#15131a',10);txt('-'+o.floor,540,447,78,o.red?R:Y,'JB')}
  path(rr(-600,1340,2300,1300,0),'#3b332f',11);g.lineWidth=6;g.strokeStyle='rgba(15,10,10,.5)';for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(540+i*150,1345);g.lineTo(540+i*360,2500);g.stroke()}
  if(o.hole)path(()=>{g.moveTo(620,40);g.lineTo(690,150);g.lineTo(745,95);g.lineTo(800,170);g.lineTo(850,100);g.lineTo(930,140);g.lineTo(940,40);g.lineTo(880,-40);g.lineTo(660,-30);g.closePath()},'#07060a',12)}
function shaft(t,sp){g.fillStyle='#151a28';g.fillRect(-300,-300,1700,2600);const o=(t*sp)%300;for(let y=-600;y<2300;y+=300){path(rr(-300,y-o,1700,34,0),'#2f3850',10);for(const x of[60,960])path(rr(x,y-o+34,60,266,0),'#222a3d',8)}for(const x of[470,610])limb([[x,-300],[x,2300]],10,'#59627b',6)}
function sdoor(o){const d=o.dent||0,sh=o.sh||0;path(rr(110,300,860,1130,20),'#2f364d',14);at(540+sh,860,0,1+d*.03,()=>{path(rr(-370,-500,740,1060,14),'#6a748e',13);for(const y of[-460,-120,220])path(rr(-330,y,660,300,10),'#7a859f',9);path(rr(-160,-420,320,140,10),'#e9e5d6',10);txt(o.no||'04',0,-346,110,INK,'JB');
   for(let i=0;i<4;i++){const k=clamp(d*4.6-i);if(!k)continue;const[x,y]=[[-120,-20],[150,120],[-60,300],[190,-160]][i];at(x,y,i,k,()=>{path(ell(0,0,120,95),'#9aa5bd',9);path(ell(-16,-14,72,54),'#c3ccdd',0);g.beginPath();for(let j=0;j<6;j++){const a=j*1.05;g.moveTo(Math.cos(a)*92,Math.sin(a)*72);g.lineTo(Math.cos(a+.15)*170,Math.sin(a+.15)*140)}g.lineWidth=8;g.strokeStyle=INK;g.stroke()})}})}
const cell=o=>room({door:1,win:1,...o});
