// node render.js <папка истории> <часть> <out.mp4> [страниц] | --shots <папка истории> <куда> | --check <папка истории> | --list
const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),F=process.env.FONTS;
const rd=f=>fs.readFileSync(f,'utf8'),LIB=['kit','places','props','poses','scp049','blocks','player'].map(f=>`${__dirname}/lib/${f}.js`),mode=process.argv[2];
const f64=p=>fs.readFileSync(F+'/'+p).toString('base64'),face=(n,p,w,r)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${f64(p)}) format('woff2');unicode-range:${r}}`,CY='U+0400-04FF,U+2116',LA='U+0000-00FF,U+2000-206F';
const fonts=()=>`<style>${face('MO','montserrat/files/montserrat-cyrillic-900-normal.woff2',900,CY)}${face('MO','montserrat/files/montserrat-latin-900-normal.woff2',900,LA)}${face('JB','jetbrains-mono/files/jetbrains-mono-cyrillic-700-normal.woff2',700,CY)}${face('JB','jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2',700,LA)}</style>`;
const page=(d,css,start)=>`${css}<canvas id=c width=1080 height=1920></canvas><script>${LIB.map(rd).join('\n')}\n${['shots.js','blocks.js'].map(f=>d&&fs.existsSync(d+'/'+f)?rd(d+'/'+f):'').join('\n')}\n${start}</script>`;
const FPS=30,ADN=198; // баннер 6,6 с = 198 кадров, история на паузе
(async()=>{const b=await chromium.launch(),mk=async h=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.setContent(h);return p};
if(mode=='--list'){const p=await mk(page(null,'',''));console.log(await p.evaluate(()=>catalogText()));return b.close()}
if(mode=='--check'){const d=process.argv[3],p=await mk(page(d,'','')),E=await p.evaluate(s=>SH.length?[]:checkStory(s),JSON.parse(rd(d+'/story.json')));await b.close();if(E.length){console.error(E.join('\n'));process.exit(1)}return}
const d=mode=='--shots'?process.argv[3]:mode,html=page(d,fonts(),`prep(${rd(d+'/timeline.json')},${rd(d+'/story.json')})`);
const mkf=async()=>{const p=await mk(html);await p.evaluate(()=>Promise.all(['900 40px MO','700 40px JB'].map(f=>document.fonts.load(f,'Ая0A№'))));return p};
const shot=(p,...a)=>p.evaluate(a=>{render(...a);return cv.toDataURL('image/jpeg',.93).split(',')[1]},a).then(s=>Buffer.from(s,'base64'));
if(mode=='--shots'){const pg=await mkf(),o=process.argv[4];for(const[p,t,n]of await pg.evaluate(()=>TL.flatMap((_,p)=>SH[p].flatMap((s,i)=>{const a=st(p,i),b=i+1<SH[p].length?st(p,i+1):endOf(p);return[.35,.85].map(k=>[p,a+(b-a)*k])}).concat([[p,storyOf(p)-.8]]).map((x,i)=>[...x,i]))))fs.writeFileSync(`${o}/p${p+1}_${String(n).padStart(2,'0')}.jpg`,await shot(pg,p,t))}
else{const pt=+process.argv[3]-1,K=+process.argv[5]||2,P=await Promise.all([...Array(K)].map(mkf)),{story,ad}=await P[0].evaluate(p=>({story:storyOf(p),ad:TL[p].ad}),pt),AF=ad==null?Infinity:ad*FPS,N=Math.round(story*FPS)+(ad==null?0:ADN);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',''+FPS,'-i','-','-c:v','libx264','-crf','14','-preset','ultrafast','-pix_fmt','yuv420p',process.argv[4]],{stdio:['pipe','inherit','inherit']});
let adF=null;const one=(p,i)=>i<AF?shot(p,pt,i/FPS):i<AF+ADN?(adF??=shot(p,pt,ad,true)):shot(p,pt,(i-ADN)/FPS);
for(let i=0;i<N;i+=K)for(const x of await Promise.all(P.map((p,j)=>i+j<N?one(p,i+j):null)))if(x&&!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})();
