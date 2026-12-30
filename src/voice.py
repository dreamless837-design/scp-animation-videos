# python3 voice.py <папка истории> <папка моделей> <часть 1..N> <куда положить tlN.json> : озвучка одной части
import sys,os,json,difflib,soundfile as sf;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'lib'))
from tts_lib import *
d,root,p,o=sys.argv[1],sys.argv[2],int(sys.argv[3])-1,sys.argv[4]
story=json.load(open(f'{d}/story.json'));P=story['parts'][p];sid=story.get('voice',7);N=story.get('spoken',{})
tts,asr=load(root,max(1,(os.cpu_count() or 1)//len(story['parts'])));L=lines(story)[p];META=[l for l in P['lines'] if l!='BANNER'];VO=story.get('voices',{});ad='BANNER' in L;k=L.index('BANNER') if ad else len(L);SR=44100
def chunk_times(x,cap):
    s=asr.create_stream();s.accept_waveform(SR,np.concatenate([np.zeros(SR//4),x,np.zeros(SR//4)]).astype(np.float32));asr.decode_stream(s);r=s.result
    H='';ht=[]
    for tok,t in zip(r.tokens,r.timestamps):
        for c in norm(tok):H+=c;ht.append(t-.25)
    for a,b in N.items():cap=cap.replace(a,b)
    ch=[norm(re.sub('[*~!]','',c)) for c in cap.split('/')];X=''.join(ch);m={}
    for i,j,n in difflib.SequenceMatcher(None,X,H,autojunk=False).get_matching_blocks():
        for q in range(n):m[i+q]=ht[j+q]
    out=[];c=0
    for h in ch:
        g=next((m[i] for i in range(c,c+len(h)) if i in m),None);out.append(g);c+=len(h)
    D=len(x)/SR;tot=len(X);c=0
    for i,h in enumerate(ch):
        if out[i] is None:out[i]=D*c/tot
        c+=len(h)
    out[0]=0.
    for i in range(1,len(out)):out[i]=max(out[i]-.06,out[i-1]+.15)
    return[round(float(v),3) for v in out]
UP=1.09;TONE,LIVE=114,3.9 # цель: тон и живость как у ролика-образца
def up(x,UP=UP): # тон чуть выше без артефактов: пишем медленнее, играем быстрее
    n=int(len(x)/UP);return (np.fft.irfft(np.fft.rfft(x)[:n//2+1],n)*n/len(x)).astype(np.float32)
def best(text,sp,who=None):
    # у героя из story['voices'] свой голос: sid, tone (средний тон), live (живость), up (сдвиг тона, меньше 1 = ниже); голос рассказчика задаёт 'диктор'
    q=VO.get(who or 'диктор',{});s,LIVE,TONE,UP=q.get('sid',sid),q.get('live',globals()['LIVE']),q.get('tone',globals()['TONE']),q.get('up',globals()['UP']);B=None
    for i,(ds,st) in enumerate(((0,16),(.03,14),(-.03,18),(.05,20),(.02,12),(-.02,24))):
        x,sr=gen(tts,text,s,(sp+ds)/UP,st);x=up(x,UP);assert sr==SR;h=hear(asr,x,sr);e=dist(norm(text),norm(h));F=f0(x,sr);live=(12*np.log2(F/np.median(F))).std() if len(F) else 0
        sc=-e*2-abs(live-LIVE)*.7-(abs(12*np.log2(np.median(F)/TONE))*.4 if len(F) else 3)
        if B is None or sc>B[0]:B=(sc,x,e,h)
    return B
# С рекламой: 28 с до вставки и до 52 с после. Без рекламы фразы идут подряд, длина по голосу.
wav=np.zeros(int(SR*(56 if ad else 240)),np.float32);out=[]
for half,M,a,b in((L[:k],META[:k],.3,27.75),(L[k+1:],META[k:],28.2,52.)) if ad else ((L,META,.3,None),):
    for sp in(1.05,1.12,1.2) if ad else (1.1,):
        W=[best(t,sp,M[i].get('by')) for i,(_,t) in enumerate(half)];tot=sum(len(w[1]) for w in W)/SR;gap=(b-a-tot)/max(1,len(W)-1) if ad else .4
        if gap>=.24:break
    if gap<.1:sys.exit(f'Часть {p+1}: текст не помещается в отведённое время, сократите фразы (от {a} до {b} с)')
    print(f'часть {p+1}: скорость {sp}, речь {tot:.1f} с, паузы {gap:.2f} с');t=a
    for (cap,text),(sc,x,e,h),me in zip(half,W,M):
        if e:print('  ошибок',e,'|',text,'|',h)
        i=int(t*SR);y=x*(.1/np.sqrt((x[abs(x)>.02*abs(x).max()]**2).mean()));f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f*3:]*=np.linspace(1,0,f*3)
        wav[i:i+len(y)]+=y;out.append(dict(a=round(t,3),b=round(t+len(x)/SR-.05,3),cap=cap,say=text,ct=[round(t+c,3) for c in chunk_times(x,cap)]));t+=len(x)/SR+gap+me.get('pause',0)
end=52.3 if ad else round(out[-1]['b']+.7,3);tail=4.2 if P.get('credits') else 3.1 if P.get('next') else .3;ST=round(end+tail,3)
os.makedirs(f'{d}/audio',exist_ok=True);sf.write(f'{d}/audio/voice{p+1}.flac',wav[:int(SR*(ST+.1))],SR)
json.dump(dict(title=P['title'],next=P.get('next'),end=end,story=ST,ad=28 if ad else None,lines=out),open(f'{o}/tl{p+1}.json','w'),ensure_ascii=False)
