// Предметы, надписи и доктор за столом. Размер и место задаёт вызывающий код.
const GR='#66ffa6';
const rad=(a,b)=>{const q=g.createRadialGradient(540,820,60,540,900,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-200,-200,1500,2400)};
const dk=()=>rad('#1b2c49','#070a14');
const wob=(t,f=3,a=1)=>Math.sin(t*f)*a;
function big(s,x,y,z,c,k=1){at(x,y,0,back(clamp(k)),()=>{g.font=`900 ${z}px MO`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.3;g.strokeStyle='#07080d';g.strokeText(s,0,4);g.fillStyle=c;g.fillText(s,0,0)})}
function tag(s,x,y,c,k=1,z=44){if(k<=0)return;at(x,y,0,back(clamp(k)),()=>{g.font=`900 ${z}px MO`;const w=g.measureText(s).width+56;path(rr(-w/2,-z*.85,w,z*1.7,12),'rgba(8,10,18,.94)',5,c);txt(s,0,3,z,c)})}
function back0(w=420,name,k=1){path(rr(-w/2,-w*.6,w,w*1.2,10),'#eee7d3',11);path(rr(-w/2+22,-w*.6+22,w-44,w*1.2-44,4),'#e2d9c0',0);
  path(()=>{g.moveTo(w/2,w*.6-70);g.lineTo(w/2-70,w*.6);g.lineTo(w/2,w*.6)},'#cfc4a6',6);
  if(name){g.save();g.beginPath();g.rect(-w/2,-w*.3,w*k,w*.6);g.clip();g.rotate(-.07);txt(name,0,0,w*.2,'#9c1f30');g.lineWidth=7;g.strokeStyle='#9c1f30';g.beginPath();g.moveTo(-w*.38,w*.14);g.quadraticCurveTo(0,w*.19,w*.38,w*.12);g.stroke();g.restore()}}
function frame(w,h,f,sep){path(rr(-w/2,-h/2,w,h,8),sep?'#efdfb4':'#f3efe2',11);const W=w-56,HH=h-150;g.save();g.beginPath();g.rect(-W/2,-h/2+28,W,HH);g.clip();g.translate(0,-h/2+28+HH/2);f(W,HH);if(sep){g.globalCompositeOperation='color';g.fillStyle='#a8763a';g.fillRect(-W,-HH,W*2,HH*2);g.globalCompositeOperation='multiply';g.fillStyle='#e8cf9c';g.fillRect(-W,-HH,W*2,HH*2)}g.restore();path(rr(-W/2,-h/2+28,W,HH,2),null,7)}
function photo1(w=520){frame(w,w*1.25,(W,HH)=>{g.fillStyle='#26324c';g.fillRect(-W,-HH,2*W,2*HH);at(0,W*.1,0,W/330,()=>{limb([[0,130],[0,260]],50,BSH);path(ell(0,300,190,90),BONE,11);head096({sad:.6,look:0})})});txt('SCP-096',0,w*.625-62,w*.11,'#8c2233')}
const stand=s=>[s*52,420];
function photo2(w=620,o={}){frame(w,w*1.2,(W,HH)=>{g.save();g.scale(W/900,W/900);g.translate(-540,-900);room({door:1,lamp:.5});
   at(340,1090,0,.92,()=>scp({legs:stand,sad:.5,lift:1,look:0,hands:(s,hy)=>[s*215,70,Math.PI+s*.2,.3],elb:(s,ny)=>[s*205,ny+190]}));
   if(!o.solo)at(760,930,0,.88,()=>dclass({brow:-.4,hands:s=>[s*150,330,-s*.1]}));g.restore()},1);txt(o.date?'1987 год':'',0,w*.6-60,w*.1,'#8c2233','JB')}
function mop(x,y,a){at(x,y,a,1,()=>{limb([[0,-470],[0,120]],20,'#b98a55',9);path(()=>{g.moveTo(-70,110);g.lineTo(70,110);g.lineTo(100,215);g.lineTo(-100,215);g.closePath()},'#d9e3ea',10);g.beginPath();for(let i=-2;i<3;i++){g.moveTo(i*24,125);g.lineTo(i*36,208)}g.lineWidth=6;g.strokeStyle='#8fa3b3';g.stroke()})}
function clock(x,y,r,a){path(ell(x,y,r,r),'#f0ead6',14);for(let i=0;i<12;i++)at(x,y,i*Math.PI/6,1,()=>path(rr(-4,-r+18,8,i%3?18:34,2),INK,0));for(const[l,w,q]of[[.5,14,a/12],[.72,8,a]])at(x,y,q,1,()=>path(rr(-w/2,-r*l,w,r*l,5),l>.6?R:INK,0));path(ell(x,y,14,14),INK,0)}
// ---- доктор Лебедева ----
function doc(o){const sk=o.pale?'#dfe3dc':'#f3c6a5',ss=o.pale?'#b9c2bd':'#d99d7c';
  path(()=>{g.moveTo(-150,-240);g.bezierCurveTo(-190,-420,190,-420,150,-240);g.bezierCurveTo(200,-120,190,-20,160,30);g.lineTo(-160,30);g.bezierCurveTo(-190,-20,-200,-120,-150,-240)},'#2c2438',12);
  limb([[0,0],[0,-70]],58,ss);
  path(()=>{g.moveTo(-100,-10);g.quadraticCurveTo(-210,10,-220,130);g.lineTo(-230,520);g.lineTo(230,520);g.lineTo(220,130);g.quadraticCurveTo(210,10,100,-10);g.quadraticCurveTo(0,40,-100,-10)},'#eef2f6',12);
  path(()=>{g.moveTo(-62,2);g.lineTo(0,190);g.lineTo(62,2);g.quadraticCurveTo(0,40,-62,2)},'#2f7f86',9);path(()=>{g.moveTo(-100,-10);g.lineTo(-62,2);g.lineTo(0,190);g.lineTo(-70,110)},'#d6dde6',9);path(()=>{g.moveTo(100,-10);g.lineTo(62,2);g.lineTo(0,190);g.lineTo(70,110)},'#d6dde6',9);
  path(rr(80,180,110,64,8),'#fff',7);txt(o.name||'ЛЕБЕДЕВА',135,212,17,INK,'JB');
  at(0,-180,o.tilt||0,1,()=>{path(()=>{g.moveTo(-118,-60);g.bezierCurveTo(-124,70,-80,140,0,142+(o.mouth||0)*10);g.bezierCurveTo(80,140,124,70,118,-60);g.bezierCurveTo(100,-160,-100,-160,-118,-60)},sk,12);
    eyes({...o,iris:'#3b6b4a'});for(const s of[-1,1])path(rr(s*48-46,-52,92,88,30),null,9,'#c9415a');path(rr(-4,-12,8,8,2),'#c9415a',0);
    for(const s of[-1,1]){g.beginPath();g.moveTo(s*24,-74-(o.brow||0)*18);g.quadraticCurveTo(s*52,-88-(o.brow||0)*14,s*86,-72);g.lineWidth=11;g.strokeStyle='#2c2438';g.stroke()}
    g.beginPath();g.moveTo(-4,30);g.quadraticCurveTo(14,52,-6,54);g.lineWidth=7;g.strokeStyle=ss;g.stroke();
    const m=o.mouth||0;path(ell(0,92,20+m*8,4+m*24),m>.1?'#6a1626':'#c25a62',7);
    path(()=>{g.moveTo(-134,20);g.bezierCurveTo(-160,-190,-40,-200,30,-176);g.bezierCurveTo(150,-190,150,-60,134,20);g.quadraticCurveTo(122,-70,60,-112);g.quadraticCurveTo(-20,-70,-108,-66);g.quadraticCurveTo(-120,-40,-134,20)},'#2c2438',11)});
  if(o.front)o.front()}
// Строка, которая печатается по буквам: k от 0 до 1
const typed=(s,y,k,c=INK,z=46)=>txt(s.slice(0,Math.ceil(s.length*clamp(k))),190,y,z,c,'JB','left');
