// Плеер: субтитры, шторки, шапка, концовка. render(p,t) рисует кадр части p в момент t.
// ---- субтитры ----
let TL=[],SH=[],SPOKEN={}; // тайминги, кадры, произношение
const wt=s=>{for(const a in SPOKEN)s=s.replaceAll(a,SPOKEN[a]);return s.replace(/[*~!]/g,'').trim().length+2};
// tl: timeline.json, story: story.json. Если у истории нет своих кадров (shots.js), кадры собираются из данных.
function prep(tl,story){TL=tl;SPOKEN=story.spoken||{};if(!SH.length)SH=buildShots(story);for(const p of TL)for(const l of p.lines){const c=l.cap.split('/').map(s=>s.trim()),T=c.reduce((a,s)=>a+wt(s),0);let x=l.a;l.ch=c.map(s=>{const a=x;x+=(l.b-l.a)*wt(s)/T;let m=null;const ws=s.split(/\s+/).map(q=>{let col=m;const f=q[0];if('*~!'.includes(f)){m=col=f}const z=q.slice(1).search(/[*~!]/);const r=q.replace(/[*~!]/g,'');if(z>=0)m=null;return[r,{'*':Y,'!':R,'~':C}[col]||N]});return{a,ws}});if(l.ct)l.ch.forEach((c,i)=>c.a=l.ct[i]);l.ch.forEach((c,i)=>c.b=i+1<l.ch.length?l.ch[i+1].a:l.b+.3)}}
function caption(p,t){for(const l of TL[p].lines)for(const c of l.ch){if(t<c.a||t>=c.b)continue;let z=84;const lines=[[]];g.font=`900 ${z}px MO`;let q=0;const words=c.ws.map(w=>[w[0].toUpperCase(),w[1]]);for(const w of words){const pw=g.measureText(w[0]+' ').width;if(q+pw>830&&lines.at(-1).length){lines.push([]);q=0}lines.at(-1).push(w);q+=pw}
  at(540,1410,0,.75+.25*back(seg(t,c.a,c.a+.16)),()=>lines.forEach((L,i)=>{const s=L.map(w=>w[0]).join(' ');g.font=`900 ${z}px MO`;let x=-g.measureText(s).width/2;const y=(i-(lines.length-1)/2)*96;g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#07080d';g.strokeText(s,x,y+5);for(const w of L){g.fillStyle=w[1];g.fillText(w[0],x,y);x+=g.measureText(w[0]+' ').width}}));return}}
const vg=g.createRadialGradient(540,900,560,540,960,1280);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.66)');
const endOf=p=>TL[p].end??52.3,storyOf=p=>TL[p].story??55.4;
const st=(p,i)=>i?TL[p].lines[SH[p][i][0]].a-.1:0;
function render(p,t,ad){const END=endOf(p),STORY=storyOf(p);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#04050a';g.fillRect(0,0,W,H);const A=SH[p],tt=Math.min(t,END);let i=A.length-1;while(i&&st(p,i)>tt)i--;const a=st(p,i),b=i+1<A.length?st(p,i+1):END,l=TL[p].lines[A[i][0]];
  g.save();A[i][1](tt-a,(tt-a)/(b-a),tt,n=>l.ch[n].a-a);g.restore();g.fillStyle=vg;g.fillRect(0,0,W,H);
  for(let j=1;j<A.length;j++)if(A[j][2]){const k=(t-st(p,j)+.13)/.3;if(k>0&&k<1){const x=lerp(-500,1500,k);path(()=>{g.moveTo(x-420,H);g.lineTo(x+140,H);g.lineTo(x+480,0);g.lineTo(x-80,0)},'#0a0b12',0);path(()=>{g.moveTo(x+140,H);g.lineTo(x+180,H);g.lineTo(x+520,0);g.lineTo(x+480,0)},R,0)}}
  if(ad){tint('#05060c',.72);txt('РЕКЛАМА  •  18+',540,196,40,'#cfd4e2');return}
  if(TL[p].next&&t>END-.05){const e=t-END;tint('#05060c',.8*seg(e,0,.35));big('ПРОДОЛЖЕНИЕ',540,790,104,N,seg(e,.15,.45));big('СЛЕДУЕТ...',540,920,104,Y,seg(e,.4,.7));if(e>.9)tag(TL[p].next,540,1090,R,seg(e,.9,1.2),46)}
  else{header(TL[p].title,t/STORY);caption(p,t)}
  if(t<.2)tint('#000',1-t/.2);if(t>STORY-.25)tint('#000',seg(t,STORY-.25,STORY-.03))}
