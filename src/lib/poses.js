// Общие позы и эффекты поверх кадра.
const cry=(t,o={})=>scp({breath:Math.sin(t*3.2),lift:.12,tilt:wob(t,2.2,.04),hands:cover(t),...o});
const cover=(t)=>(s,hy)=>[s*56,hy+36+Math.sin(t*9+s)*2.5,-s*.13,.1];
const lap=(s,hy)=>[s*150,-60,-s*.1,.7];
const idle=s=>[s*150,330,-s*.1];
const runD=(t,o={})=>dclass({run:t*15,breath:0,wide:.8,brow:.8,mouth:.5,hy:Math.abs(Math.sin(t*15))*-14,sweat:t*1.3,tilt:.05,adir:1,hands:s=>[s*60+Math.sin(t*15+(s>0?0:Math.PI))*150,200-Math.abs(Math.sin(t*15))*40,-.8],...o});
const run096=(t,o={})=>scp({lift:1,rage:.35,look:.4,tilt:.12,kdir:-1,legs:s=>{const a=t*17+(s>0?Math.PI:0);return[Math.sin(a)*230,400-Math.max(0,Math.cos(a))*150]},hands:(s,hy)=>[260+Math.sin(t*17+s)*70,-210+s*70+Math.cos(t*17+s)*50,1.1,.3],elb:(s,ny)=>[s*110+90,ny+190+Math.sin(t*17+s)*30],...o});
const red=(a=.3)=>{tint('#ff4a58',a,'multiply')};
const hold=(py,t=0,j=0)=>({hands:s=>[s*118,py+34+Math.sin(t*38+s)*j,-s*.25]});
const lines096=(t)=>{for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;g.globalAlpha=(1-k)*.35;g.beginPath();g.ellipse(540,880,200+k*380,230+k*420,0,0,7);g.lineWidth=9;g.strokeStyle='#cfe9ff';g.stroke()}g.globalAlpha=1};
const speed=t=>{g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<12;i++){const x=1300-((rnd(i)*1700+t*2600*(1+rnd(i+9)))%1900);g.fillRect(x,260+rnd(i+30)*1050,190+rnd(i)*160,6)}};
