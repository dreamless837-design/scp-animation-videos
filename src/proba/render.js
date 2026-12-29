// node render.js out.mp4            — всё видео без звука
// node render.js --frames 1,2.5 dir — отдельные кадры
const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const F=process.env.FONTS;const f64=p=>fs.readFileSync(F+'/'+p).toString('base64');
const face=(n,p,w,r)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${f64(p)}) format('woff2');unicode-range:${r}}`;
const CY='U+0400-04FF,U+2116',LA='U+0000-00FF,U+2000-206F';
const html=`<style>${face('MO','montserrat/files/montserrat-cyrillic-900-normal.woff2',900,CY)}${face('MO','montserrat/files/montserrat-latin-900-normal.woff2',900,LA)}${face('JB','jetbrains-mono/files/jetbrains-mono-cyrillic-700-normal.woff2',700,CY)}${face('JB','jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2',700,LA)}</style><canvas id=c width=1080 height=1920></canvas><script>${fs.readFileSync(__dirname+'/scene.js','utf8')}</script>`;
(async()=>{const b=await chromium.launch();const mk=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.setContent(html);await p.evaluate(()=>Promise.all(['900 40px MO','700 40px JB'].map(f=>document.fonts.load(f,'Ая0A'))));return p};
const shot=(p,t)=>p.evaluate(t=>{render(t);return cv.toDataURL('image/jpeg',.95).split(',')[1]},t).then(s=>Buffer.from(s,'base64'));
if(process.argv[2]=='--frames'){const p=await mk();for(const t of process.argv[3].split(','))fs.writeFileSync(`${process.argv[4]}/f${String(Math.round(t*100)).padStart(5,'0')}.jpg`,await shot(p,+t))}
else{const n=15*30,P=await Promise.all([1,2,3,4].map(mk));const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',process.argv[2]],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<n;i+=4){const r=await Promise.all(P.map((p,j)=>i+j<n?shot(p,(i+j)/30):null));for(const x of r)if(x&&!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})();
