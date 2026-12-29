// ---------- SCP-049, Чумной Доктор. Начало координат — плечи, как у dclass, поэтому позы рук общие ----------
const ROBE='#2f2c3d',ROBS='#1f1d2b',MSK='#e9e1cc',MSKS='#b9ad92',GLV='#4a4358';
function head049(o){const d=o.lx||0,gl=o.glow||0; // lx: куда повёрнут клюв -1..1
  path(()=>{g.moveTo(-150,120);g.bezierCurveTo(-196,-70,-130,-236,0,-240);g.bezierCurveTo(130,-236,196,-70,150,120);g.quadraticCurveTo(0,190,-150,120)},ROBE,12);
  path(()=>{g.moveTo(-112,96);g.bezierCurveTo(-140,-70,-90,-176,0,-178);g.bezierCurveTo(90,-176,140,-70,112,96);g.quadraticCurveTo(0,150,-112,96)},'#100f18',9);
  const m=()=>{g.moveTo(-90,-50);g.bezierCurveTo(-80,-140,80,-140,90,-50);g.bezierCurveTo(98,30,60,92,0,104);g.bezierCurveTo(-60,92,-98,30,-90,-50)};
  path(m,MSK,11);g.save();g.beginPath();m();g.clip();g.fillStyle=MSKS;g.beginPath();g.rect(-200,-250,400,500);g.ellipse(-22,-20,94,122,0,0,7);g.fill('evenodd');g.restore();
  for(const s of[-1,1]){const x=s*46+d*10;path(ell(x,-34,31,31),'#8a7a55',9);path(ell(x,-34,20,20),'#0d0c14',5);
    if(!o.blink){g.globalAlpha=.35+.65*gl;path(ell(x+d*6,-34+(o.ly||0)*7,6+gl*5,6+gl*5),gl>.5?'#ff5a4a':'#e8f6ff',0);g.globalAlpha=1}
    if(gl>.3||o.brow){const b=Math.max(gl,o.brow||0);g.beginPath();g.moveTo(x-s*30,-70+b*14);g.lineTo(x+s*32,-84);g.lineWidth=9;g.strokeStyle='#6b6048';g.stroke()}}
  const bx=d*92,by=172+(o.beak||0)*10;
  path(()=>{g.moveTo(-34+d*8,-8);g.quadraticCurveTo(d*10,-34,34+d*8,-8);g.bezierCurveTo(40+d*40,60,24+bx*.8,120,bx,by);g.bezierCurveTo(-24+bx*.8,120,-40+d*40,60,-34+d*8,-8)},MSK,11);
  path(()=>{g.moveTo(8+d*8,-10);g.quadraticCurveTo(24+d*8,-10,34+d*8,-6);g.bezierCurveTo(38+d*40,60,24+bx*.8,120,bx,by-6);g.bezierCurveTo(8+bx*.7,110,14+d*30,50,8+d*8,-10)},MSKS,0);
  g.beginPath();for(const y of[30,62,94]){const w=24-y*.13,c=d*(16+y*.5);g.moveTo(c-w,y);g.lineTo(c-w*.35,y+5);g.moveTo(c+w*.35,y+5);g.lineTo(c+w,y)}g.lineWidth=5;g.strokeStyle='#7d7053';g.stroke()}
function gloveHand(x,y,r,s){at(x,y,r,[s,1],()=>{for(const[a,b,c,e]of[[-18,-20,-24,-58],[-4,-24,-5,-68],[11,-22,15,-60]])limb([[a,b],[c,e]],13,GLV,7);limb([[16,-2],[36,-24]],14,GLV,7);path(rr(-25,-28,48,54,20),GLV,9)})}
function scp049(o){const br=o.breath||0,sw=o.sway||0;
  if(!o.noshadow)path(ell(0,640,230,30),'rgba(0,0,0,.45)',0);
  const f=o.walk;for(const s of[-1,1]){const l=f===undefined?0:Math.max(0,Math.sin(f+(s>0?Math.PI:0)))*26;path(()=>{g.moveTo(s*20,612-l);g.lineTo(s*96,612-l);g.quadraticCurveTo(s*130,622-l,s*126,644-l);g.lineTo(s*18,644-l);g.closePath()},'#17151f',10)}
  const b=()=>{g.moveTo(-90,6);g.bezierCurveTo(-170,24,-160,140,-150,240);g.bezierCurveTo(-150,400,-190+sw,520,-206+sw,618);
    for(let i=0;i<6;i++){const x=-206+sw+i*69;g.quadraticCurveTo(x+34,640+(i%2?-22:8),x+68.6,618)}
    g.bezierCurveTo(190+sw,520,150,400,150,240);g.bezierCurveTo(160,140,170,24,90,6);g.quadraticCurveTo(0,40-br*4,-90,6)};
  path(b,ROBE,12);g.save();g.beginPath();b();g.clip();path(()=>{g.moveTo(170,0);g.lineTo(96,40);g.bezierCurveTo(80,260,120,460,110,660);g.lineTo(260,660);g.closePath()},ROBS,0);
  g.lineWidth=7;g.strokeStyle='#17151f';for(const x of[-84,-26,40]){g.beginPath();g.moveTo(x*.8,330);g.quadraticCurveTo(x,480,x*1.5+sw,640);g.stroke()}
  path(rr(-200,292,400,34,0),'#5a4632',8);path(rr(-24,284,48,50,8),'#b9974e',8);g.restore();
  const arm=()=>{for(const s of[-1,1]){const a=[s*126,66],h=o.hands(s),e=ik(a,h,150,150,o.adir?o.adir:-s);limb([a,e,[h[0],h[1]]],62,s>0?ROBS:ROBE);gloveHand(h[0],h[1],h[2]||0,s)}};
  path(()=>{g.moveTo(-170,96);g.quadraticCurveTo(-150,-20,-60,-34);g.lineTo(60,-34);g.quadraticCurveTo(150,-20,170,96);g.quadraticCurveTo(90,140,0,190);g.quadraticCurveTo(-90,140,-170,96)},ROBS,11);
  at(o.hx||0,-128+(o.hy||0)-br*4,o.tilt||0,1,()=>head049(o));if(o.item)o.item();arm()}
// Саквояж доктора: ручка в начале координат
function bag(){g.beginPath();g.arc(0,28,40,Math.PI,0);g.lineWidth=26;g.strokeStyle=INK;g.stroke();g.lineWidth=10;g.strokeStyle='#8a5a35';g.stroke();
  path(()=>{g.moveTo(-96,40);g.lineTo(96,40);g.quadraticCurveTo(126,100,118,176);g.lineTo(-118,176);g.quadraticCurveTo(-126,100,-96,40)},'#5b3a26',11);path(rr(-104,30,208,24,8),'#7b5236',8);path(rr(-18,44,36,34,6),'#d6b25a',7)}
