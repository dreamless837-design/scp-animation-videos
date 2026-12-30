// ---------- Блоки: имена, из которых собирается кадр в story.json ----------
// Кадр: {bg, actors, props, cam, fx, label, big, wipe, ...}. Всё, что имеет "on": N, включается с N-го показа субтитра (с нуля).

// Кто бывает в кадре. y — где стоит начало координат фигуры, чтобы ноги были на полу.
const HUMAN={draw:(o,l)=>withLook(l,()=>dclass(o)),y:950,kind:'человек'};
const ACTORS={
 'сотрудник':{...HUMAN},
 'охранник':{...HUMAN,no:'ОХРАНА',look:{suit:'#3d4a63',suitShade:'#2b364c',belt:'#191d29',hair:'#27303f',hairLight:'#7fb4d6',brows:'#3a2a20',hairStyle:'шлем'}},
 'учёный':{...HUMAN,no:'НАУКА',look:{suit:'#eef2f6',suitShade:'#cdd6e0',belt:'#b4bfcc',hair:'#4a3a30',hairLight:'#7b6250',brows:'#33261e',hairStyle:'короткие'}},
 'учёная':{...HUMAN,no:'НАУКА',look:{suit:'#eef2f6',suitShade:'#cdd6e0',belt:'#b4bfcc',hair:'#2c2438',hairLight:'#5a4c70',brows:'#2c2438',hairStyle:'длинные'}},
 'больной':{...HUMAN,no:'ПАЦИЕНТ',look:{skin:'#a9c29a',skinShade:'#7f9c74',suit:'#8fa3b3',suitShade:'#6b8092',belt:'#566878',hair:'#4a5548',hairLight:'#6d7a69',brows:'#3a463a',hairStyle:'короткие'}},
 'SCP-096':{draw:o=>scp(o),y:1180,kind:'SCP-096'},
 'SCP-049':{draw:o=>scp049(o),y:950,kind:'SCP-049'},
 'доктор за столом':{draw:o=>doc(o),y:960,s:1.12,kind:'доктор за столом'},
};
// Поза: (t, u) => параметры фигуры. t — время ролика, u — время с начала кадра.
const swing=(t,f)=>s=>[s*150+Math.sin(t*f+(s>0?0:Math.PI))*40,300-Math.abs(Math.sin(t*f))*20,-s*.1];
const HPOSE={
 'стоит':t=>({breath:wob(t),hands:idle}),
 'идёт':t=>({run:t*7,hy:Math.abs(Math.sin(t*7))*-8,adir:1,hands:swing(t,7)}),
 'бежит':t=>({run:t*15,hy:Math.abs(Math.sin(t*15))*-14,tilt:.05,adir:1,hands:s=>[s*60+Math.sin(t*15+(s>0?0:Math.PI))*150,200-Math.abs(Math.sin(t*15))*40,-.8]}),
 'сидит':t=>({sit:1,breath:wob(t),hands:s=>[s*120,250,-s*.2]}),
 'держит':t=>({breath:wob(t),ly:.8,...hold(300)}),
 'показывает':t=>({breath:wob(t),hands:s=>s>0?[285,20+wob(t,3,5),1.35]:idle(s)}),
 'тянется':t=>({breath:wob(t),tilt:.05,hands:s=>s>0?[290,90+wob(t,3,6),1.3]:[-40,210,.4]}),
 'закрывается':t=>({hy:wob(t,40,2),tilt:-.05,hands:s=>[s*92,-20+wob(t,40,3),-s*.35]}),
 'руки вверх':t=>({breath:wob(t,6),hands:s=>[s*215,-130+wob(t,9+s,5),s*.25]}),
 'разводит руками':t=>({breath:wob(t),tilt:wob(t,2.4,.04),hands:s=>[s*245,150+wob(t,2.4,14),s*1.1]}),
 'за голову':t=>({hy:wob(t,30,2),hands:s=>[s*138,-140,-s*.5]}),
 'лежит':t=>({breath:wob(t,2),noshadow:1,rot:-Math.PI/2,dy:480,hands:s=>[s*165,300,0]}),
 'бредёт':t=>({run:t*4,tilt:.16+wob(t,2,.05),adir:1,hands:s=>[210+s*40,60+wob(t,3+s*.4,18),1.2]}),
};
const POSES={
 'человек':HPOSE,
 'SCP-049':{...HPOSE,
  'стоит':t=>({breath:wob(t),sway:wob(t,1.6,5),hands:idle}),
  'идёт':t=>({walk:t*6,sway:wob(t,6,14),hy:Math.abs(Math.sin(t*6))*-8,hands:swing(t,6)}),
  'кланяется':(t,u)=>{const k=Math.sin(Math.PI*seg(u,.1,1.5));return{tilt:.22*k,hy:60*k,ly:k,hands:s=>s>0?[lerp(150,30,k),lerp(330,150,k),-.6*k]:idle(s)}},
  'сидит':undefined,'бежит':undefined,'бредёт':undefined},
 'SCP-096':{
  'стоит':t=>({breath:wob(t),lift:1,legs:stand,hands:(s,hy)=>[s*215,70,Math.PI+s*.2,.3],elb:(s,ny)=>[s*205,ny+190]}),
  'сидит':t=>({breath:wob(t),lift:.6,dy:150,hands:lap}),
  'закрыл лицо':t=>({breath:Math.sin(t*3.2),lift:.12,dy:150,tilt:wob(t,2.2,.04),hands:cover(t)}),
  'бежит':t=>({lift:1,tilt:.12,kdir:-1,legs:s=>{const a=t*17+(s>0?Math.PI:0);return[Math.sin(a)*230,400-Math.max(0,Math.cos(a))*150]},hands:(s,hy)=>[260+Math.sin(t*17+s)*70,-210+s*70+Math.cos(t*17+s)*50,1.1,.3],elb:(s,ny)=>[s*110+90,ny+190+Math.sin(t*17+s)*30]}),
  'тянется':t=>({lift:1,legs:stand,tilt:.1,hands:(s,hy)=>s>0?[330,-230+wob(t,3,8),1.3,.2]:[-215,70,Math.PI-.2,.3],elb:(s,ny)=>s>0?[210,ny+160]:[-205,ny+190]}),
 },
 'доктор за столом':{
  'стоит':t=>({}),
  'говорит по рации':t=>({tilt:wob(t,5,.02),front:()=>{limb([[210,140],[300,300],[150,0]],70,'#eef2f6',11);path(rr(74,-110,70,150,12),'#23283a',10);limb([[128,-110],[128,-190]],8,'#23283a',6);path(ell(109,-70,16,16),R,5);at(128,20,-.4,1.1,()=>handD(0,0,0,1))}}),
  'читает папку':t=>({ly:.9,front:()=>{for(const s of[-1,1])limb([[s*210,140],[s*290,320],[s*150,330]],70,'#eef2f6',11);path(()=>{g.moveTo(-190,230);g.lineTo(0,270);g.lineTo(190,230);g.lineTo(210,420);g.lineTo(0,460);g.lineTo(-210,420);g.closePath()},'#c79a4e',11);g.beginPath();g.moveTo(0,270);g.lineTo(0,460);g.lineWidth=8;g.strokeStyle=INK;g.stroke();for(const s of[-1,1])at(s*200,330,0,1.2,()=>handD(0,0,0,s))}}),
 },
};
// Настроение: лицо фигуры
const talk=t=>Math.abs(Math.sin(t*11))*.55*(.6+.4*Math.sin(t*3.7));
const HMOOD={
 'спокоен':t=>({blink:blinkAt(t%3.1,1.4)}),
 'говорит':t=>({blink:blinkAt(t%2.7,1.1),mouth:.06+talk(t)}),
 'насторожен':t=>({wide:.3,brow:.4,lx:wob(t,1.7,.7),blink:blinkAt(t%2.9,1.6)}),
 'удивлён':t=>({wide:.7,brow:.9,mouth:.3}),
 'испуган':t=>({wide:.8,brow:.8,mouth:.5,sweat:t*1.3}),
 'в ужасе':t=>({wide:1,brow:1,mouth:.9,sweat:t*1.6}),
 'грустит':t=>({brow:.5,ly:.6,mouth:.02,blink:.25+.75*blinkAt(t%3.3,1.5)}),
 'злится':t=>({brow:-1,wide:.15,mouth:.05}),
 'закрыл глаза':t=>({blink:1,brow:.7,mouth:.03}),
 'пустой взгляд':t=>({wide:.4,brow:-.2,lx:0,ly:-.2,mouth:.35}),
};
const MOODS={'человек':HMOOD,'доктор за столом':HMOOD,
 'SCP-049':{'спокоен':t=>({blink:t%3.4>3.25?1:0}),'говорит':t=>({beak:talk(t)*2,ly:wob(t,3,.4),hx:wob(t,3.3,4)}),'насторожен':t=>({lx:wob(t,1.7,.8),brow:.4}),'злится':t=>({glow:1,brow:1})},
 'SCP-096':{'спокоен':t=>({sad:.4,look:0}),'грустит':t=>({sad:1,look:0}),'плачет':t=>({sad:1,look:0,tears:t*.8}),'воет':t=>({sad:1,look:0,soft:.85+.15*wob(t,9)}),'злится':t=>({rage:.8,look:0})}};
const LOOK={'влево':{lx:-.8},'вправо':{lx:.8},'вверх':{ly:-1},'вниз':{ly:1},'прямо':{lx:0,ly:0}};

// Предметы: ({t,u,k}, сам предмет из данных) — рисуются вокруг (0,0), место задаёт story.json
const PROPS={
 'швабра':()=>mop(0,0,0),
 'листок':(c,p)=>back0(420,p.text,1),
 'фото':(c,p)=>frame(520,650,(W,HH)=>{g.fillStyle='#26324c';g.fillRect(-W,-HH,2*W,2*HH);const A=ACTORS[p.of||'сотрудник'];
   if(A.kind=='SCP-096')at(0,40,0,1.25,()=>head096({sad:.6,look:0}));else if(A.kind=='SCP-049')at(0,30,0,1.2,()=>head049({}));else withLook(A.look,()=>at(0,40,0,1.2,()=>{path(ell(0,240,170,110),OR,11);headD({})}))}),
 'часы':(c)=>clock(0,0,330,Math.floor(c.u*2)*Math.PI/6+.08*Math.exp(-(c.u%.5)*18)),
 'саквояж':()=>bag(),
 'кровать':()=>{for(const x of[-300,300])limb([[x,0],[x,150]],22,'#7a859f',9);path(rr(-350,-50,700,70,18),'#dfe7ee',11);path(rr(-350,10,700,34,8),'#8fa3b3',9);path(rr(-335,-100,170,64,26),'#fff',10)},
};
const CARDS={ // вставки на весь кадр, лучше всего на фоне "темнота"
 'документ':(c,p)=>paperCard(c,p),
 'запрет':(c,p)=>{const w=on(c,p.crossOn??p.on);if(p.of)at(540,800,0,1.5*back(seg(c.u,0,.35)),()=>ACTORS[p.of].kind=='SCP-049'?head049({}):ACTORS[p.of].kind=='SCP-096'?head096({}):withLook(ACTORS[p.of].look,()=>headD({})));
   if(c.u>=w)at(540,800,0,back(seg(c.u,w,w+.3)),()=>{g.strokeStyle=INK;g.lineWidth=44;g.beginPath();g.arc(0,0,370,0,7);g.moveTo(-262,-262);g.lineTo(262,262);g.stroke();g.lineWidth=28;g.strokeStyle=R;g.stroke()})},
 'глаза в темноте':(c,p)=>{const e=c.u-on(c,p.on);[[540,820,1.5],[230,560,.7],[850,620,.8],[300,1060,.85],[800,1090,.7],[560,480,.55]].slice(0,p.count||6).forEach(([x,y,z],i)=>{const a=e-i*.17;if(a>0)at(x,y,0,z,()=>eyes({iris:'#c0182c',wide:.6,blink:Math.max(1-seg(a,0,.15),blinkAt(a,1.3+i*.1))}))})},
};
function paperCard(c,p){const T=on(c,p.on);path(rr(130,330,820,960,8),'#efe6cd',12);path(rr(170,370,190,230,4),'#cdbf9b',8);
  g.save();g.beginPath();g.rect(174,374,182,222);g.clip();const A=ACTORS[p.of||'сотрудник'];at(265,500,0,.62,()=>A.kind=='SCP-049'?head049({}):A.kind=='SCP-096'?head096({}):withLook(A.look,()=>headD({brow:-.3})));g.restore();
  txt(p.title||'ДЕЛО',640,420,p.title?.length>11?44:56,'#8c2233');txt('SCP FOUNDATION',640,490,32,'#5a5140','JB');for(let i=0;i<2;i++)path(rr(400,535+i*36,i?300:480,14,4),'#b8a985',0);
  (p.rows||[]).forEach((r,i)=>{const s=typeof r=='string'?{text:r}:r,a=s.on!==undefined?on(c,s.on):T+.2+i*.6;typed(s.text,700+i*100,seg(c.u,a,a+.8),s.red?'#c0182c':INK,s.text.length>26?46*26/s.text.length:46)});
  if(p.stamp)at(720,1200,-.14,1,()=>{g.font='900 50px MO';const w=g.measureText(p.stamp).width+60;path(rr(-w/2,-52,w,104,10),null,9,'#b23a48');txt(p.stamp,0,3,50,'#b23a48')})}

// Места. red — горит ли тревога; front рисуется поверх персонажей
const PLACES={
 'коридор':{draw:(c,p)=>corridor((p.start??480)+c.u*(p.speed??(c.running?1500:0)),{red:c.red,first:+c.room||4})},
 'камера':{draw:(c,p)=>cell({red:c.red,no:c.room,win:p.window===false?0:1})},
 'дверь камеры':{draw:(c,p)=>{corridor(0,{red:c.red});const w=on(c,p.hitsOn),q=c.u-w,hit=p.hitsOn!==undefined&&q>0;const b=hit?Math.exp(-(q%.55)*9):0;sdoor({no:c.room,dent:hit?Math.min(1,(Math.floor(q/.55)+1)*.22):0,sh:b*8})}},
 'лифт':{draw:(c,p)=>lift({red:c.red,floor:p.floor===undefined?undefined:p.floor+Math.floor(c.u*(p.speed||0)),hole:p.hole})},
 'лаборатория':{draw:c=>lab(c.t,c.red),front:(c,p)=>p.desk===false?0:desk()},
 'шахта':{draw:(c,p)=>shaft(c.t,p.speed??-3400)},
 'темнота':{draw:()=>dk()},
};
// Крупность и движение камеры
const SIZES={'общий':[.95,940],'средний':[1.12,950],'по пояс':[1.4,900],'крупно':[1.8,850]};
const MOVES={'стоп':k=>1,'наезд':k=>lerp(1,1.16,ease(k)),'отъезд':k=>lerp(1.16,1,ease(k)),'рывок':(k,u)=>lerp(1,1.22,out(seg(u,0,.35)))};
// Эффекты: under — под персонажами, over — поверх кадра
const FX={
 'тревога':{over:c=>alarm(c.t)},
 'скорость':{over:c=>speed(c.t)},
 'дрожь':{shake:5},
 'удары':{shake:(c,v)=>26*Math.exp(-((c.u-v)%.6)*8)},
 'вспышка':{over:(c,v)=>{const q=c.u-v;if(q<.3)tint('#fff',.8*(1-q/.3))}},
 'пыль':{over:c=>dust(c.t)},
 'запись камеры':{over:c=>rec(c.t,c.room)},
 'звуковые волны':{over:c=>lines096(c.t)},
 'мигает свет':{over:c=>{if(rnd(Math.floor(c.t*9))>.62)tint('#05060c',.55)}},
 'темнеет':{over:(c,v)=>tint('#05060c',.75*seg(c.u,v,v+.8))},
 'затемнить фон':{under:()=>tint('#0a1020',.45)},
 'холодный свет':{over:()=>tint('#3a5aa8',.28,'multiply')},
 'тёплый свет':{over:()=>tint('#ffd890',.18,'multiply')},
 'красный свет':{over:()=>red(.25)},
 'зелёный свет':{over:()=>tint('#7fd08a',.3,'multiply')},
 'старая плёнка':{over:()=>{tint('#a8763a',.75,'color');tint('#e8cf9c',.55,'multiply')}},
};
const COLORS={'белый':N,'жёлтый':Y,'красный':R,'голубой':C,'зелёный':GR,'розовый':'#ff9ecb'};

// ---------- Сборка кадра ----------
const on=(c,n)=>n===undefined?0:c.w(n);
const list=x=>x===undefined?[]:Array.isArray(x)?x:[x];
const named=x=>typeof x=='string'?{name:x}:x;
const SOFT=new Set(['wide','brow','mouth','blink','tilt','hx','hy','lx','ly','breath','sway','glow','beak','rot','dy','lift','sad','rage','soft']);
// Плавный переход между двумя наборами параметров, включая функции рук и ног
function blend(a,b,k){if(k>=1)return b;if(k<=0)return a;const r={};for(const q of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[q],y=b[q];
  if(typeof x=='function'&&typeof y=='function'&&q!='item'&&q!='front')r[q]=(...v)=>{const m=x(...v),n=y(...v);return n.map((z,i)=>lerp(m[i]??z,z,k))};
  else if(SOFT.has(q))r[q]=lerp(x||0,y||0,k);else{const z=k<.5?x:y;if(z!==undefined)r[q]=z}}return r}
function actorOpts(a,c){const A=ACTORS[a.who],K=A.kind,P=POSES[K][a.pose||'стоит'],M=MOODS[K][a.mood||'спокоен'];
  const o={...M(c.t,c.u)};const p=P(c.t,c.u);for(const q in p)o[q]=q=='tilt'||q=='hy'?(o[q]||0)+p[q]:p[q];if(a.look)Object.assign(o,LOOK[a.look]);
  if(a.pose=='держит'&&a.holds){const h=named(a.holds);o.item=()=>at(0,300,h.rot||0,h.scale||.5,()=>PROPS[h.name](c,h))}
  else if(a.holds){const h=named(a.holds),H=o.hands;o.item=()=>{const v=H(1);at(v[0],v[1],h.rot||0,h.scale||.6,()=>PROPS[h.name](c,h))}}
  if(a.badge||A.no)o.no=a.badge||A.no;if(a.name)o.name=a.name;
  o.X=a.x??540;o.Y=(a.y??A.y)+(o.dy||0);o.S=(a.scale||1)*(A.s||.92);if(a.flip)o.flip=1;return o}
// then: [{on, dur, ...что поменялось}] — персонаж меняет позу, настроение или место посреди фразы
function drawActor(a,c){const A=ACTORS[a.who];let cur={...a,then:undefined},o=actorOpts(cur,c);
  for(const n of list(a.then)){const T=on(c,n.on)+(n.dt||0);if(c.u<T)break;cur={...cur,...n};const k=ease(seg(c.u,T,T+(n.dur||.35))),q=actorOpts(cur,c),X=lerp(o.X,q.X,k),Yy=lerp(o.Y,q.Y,k),S=lerp(o.S,q.S,k);o={...blend(o,q,k),X,Y:Yy,S}}
  at(o.X,o.Y,o.rot||0,cur.flip?[-o.S,o.S]:o.S,()=>A.draw(o,A.look))}
function drawScene(s,c){const bg=named(s.bg||'темнота'),B=PLACES[bg.name],F=list(s.fx).map(named).filter(f=>c.u>=on(c,f.on)),act=list(s.actors);
  c.red=F.some(f=>f.name=='тревога')||!!bg.red;c.running=act.some(a=>a.pose=='бежит');
  const cm=typeof s.cam=='string'?{size:s.cam}:s.cam||{},[z,y]=SIZES[cm.size||'средний'];let sh=cm.shake||0;for(const f of F){const v=FX[f.name].shake;if(v)sh=Math.max(sh,typeof v=='function'?v(c,on(c,f.on)):v)}
  const Z=z*MOVES[cm.move||'наезд'](c.k,c.u);
  cam(cm.x??540,cm.y??y,Z,sh,c.t,()=>{B.draw(c,bg);for(const f of F)FX[f.name].under?.(c);
    const P=list(s.props).map(named).filter(p=>c.u>=on(c,p.on)),dp=p=>{const pop=p.on===undefined?1:back(seg(c.u,on(c,p.on),on(c,p.on)+.3));at(p.x??540,p.y??900,p.rot||0,(p.scale||1)*Math.max(.01,pop),()=>PROPS[p.name](c,p))};
    P.filter(p=>!p.front).forEach(dp);act.forEach(a=>{if(c.u>=on(c,a.on))drawActor(a,c)});B.front?.(c,bg);P.filter(p=>p.front).forEach(dp)});
  for(const p of list(s.card).map(named))CARDS[p.name](c,p);
  for(const f of F)FX[f.name].over?.(c,on(c,f.on));
  for(const l of list(s.label).map(x=>typeof x=='string'?{text:x}:x)){const T=on(c,l.on);if(c.u>=T)tag(l.text,540,l.y||420,COLORS[l.color||'голубой'],seg(c.u,T,T+.25),l.size||50)}
  for(const l of list(s.big).map(x=>typeof x=='string'?{text:x}:x)){const T=on(c,l.on);if(c.u>=T)big(l.text,l.x??540,l.y??540,l.size||220,COLORS[l.color||'красный'],seg(c.u,T,T+.25))}}
// Кадры из данных. Фраза без "scene" продолжает предыдущий кадр.
function buildShots(story){return story.parts.map(p=>{const r=[];p.lines.filter(l=>l!='BANNER').forEach((l,i)=>{if(l.scene)r.push([i,(u,k,t,w)=>drawScene(l.scene,{u,k,t,w,room:l.scene.room||story.room||'04'}),l.scene.wipe])});return r})}

// ---------- Проверка истории до рендера: список понятных ошибок ----------
const SCENE_KEYS=['bg','actors','props','card','cam','fx','label','big','wipe','room'];
function checkStory(story){const E=[];story.parts.forEach((p,pi)=>{let i=0;p.lines.forEach(l=>{if(l=='BANNER')return;i++;const W=`Часть ${pi+1}, фраза ${i} («${l.cap.replace(/[*~!\/]/g,'').replace(/\s+/g,' ').slice(0,40)}»)`,n=l.cap.split('/').length;
  const has=(M,x,what)=>{if(!Object.hasOwn(M,x)||M[x]===undefined){E.push(`${W}: нет такого блока «${x}» (${what}). Есть: ${Object.keys(M).filter(q=>M[q]!==undefined).join(', ')}`);return false}return true};
  const ons=(x,what)=>{for(const q of['on','crossOn','hitsOn'])if(x?.[q]!==undefined&&!(Number.isInteger(x[q])&&x[q]>=0&&x[q]<n))E.push(`${W}: «${what}» включается на показе ${x[q]}, а у субтитра показы от 0 до ${n-1}`)};
  const s=l.scene;if(!s){if(i==1)E.push(`${W}: у первой фразы части должен быть кадр scene`);return}
  for(const q in s)if(!SCENE_KEYS.includes(q))E.push(`${W}: незнакомое поле кадра «${q}». Есть: ${SCENE_KEYS.join(', ')}`);
  const bg=named(s.bg||'темнота');has(PLACES,bg.name,'место');ons(bg,bg.name);
  for(const a of list(s.actors)){if(!has(ACTORS,a.who,'персонаж'))continue;const K=ACTORS[a.who].kind;ons(a,a.who);for(const q of[a,...list(a.then)]){ons(q,a.who);if(q.pose)has(POSES[K],q.pose,'поза, '+a.who);if(q.mood)has(MOODS[K],q.mood,'настроение, '+a.who);if(q.look)has(LOOK,q.look,'взгляд');if(q.holds)has(PROPS,named(q.holds).name,'предмет в руках')}}
  for(const q of list(s.props).map(named)){has(PROPS,q.name,'предмет');ons(q,q.name);if(q.of)has(ACTORS,q.of,'персонаж')}
  for(const q of list(s.card).map(named)){has(CARDS,q.name,'вставка');ons(q,q.name);if(q.of)has(ACTORS,q.of,'персонаж');list(q.rows).forEach(r=>ons(r,'строка документа'))}
  for(const q of list(s.fx).map(named)){has(FX,q.name,'эффект');ons(q,q.name)}
  for(const q of[...list(s.label),...list(s.big)]){ons(q,q.text);if(q.color)has(COLORS,q.color,'цвет')}
  const cm=typeof s.cam=='string'?{size:s.cam}:s.cam||{};if(cm.size)has(SIZES,cm.size,'крупность');if(cm.move)has(MOVES,cm.move,'движение камеры')})});return E}
const catalog=()=>({'Места (bg)':PLACES,'Персонажи (who)':ACTORS,...Object.fromEntries(Object.entries(POSES).map(([k,v])=>['Позы: '+k,v])),...Object.fromEntries(Object.entries(MOODS).map(([k,v])=>['Настроения: '+k,v])),'Взгляд (look)':LOOK,'Предметы (props, holds)':PROPS,'Вставки (card)':CARDS,'Эффекты (fx)':FX,'Крупность (cam.size)':SIZES,'Движение (cam.move)':MOVES,'Цвета':COLORS});
const catalogText=()=>Object.entries(catalog()).map(([k,v])=>`- ${k}: ${Object.keys(v).filter(q=>v[q]!==undefined).join(', ')}`).join('\n');
