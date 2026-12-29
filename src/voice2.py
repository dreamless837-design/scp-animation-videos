# python3 voice2.py <папка моделей> <папка вывода> <часть 0-2> [голос]
import sys,json,difflib,soundfile as sf
from tts_lib import *
root,o,p=sys.argv[1],sys.argv[2],int(sys.argv[3]);sid=int(sys.argv[4]) if len(sys.argv)>4 else 7
tts,asr=load(root,1);L=lines()[p];k=L.index('BANNER');SR=44100
N={'D-2207':'дэ двадцать два ноль семь','SCP-096':'эс си пи ноль девяносто шесть','1987 год':'тысяча девятьсот восемьдесят седьмой год'}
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
def up(x): # тон чуть выше без артефактов: пишем медленнее, играем быстрее
    n=int(len(x)/UP);return (np.fft.irfft(np.fft.rfft(x)[:n//2+1],n)*n/len(x)).astype(np.float32)
def best(text,sp):
    B=None
    for i,(ds,st) in enumerate(((0,16),(.03,14),(-.03,18),(.05,20),(.02,12),(-.02,24))):
        x,sr=gen(tts,text,sid,(sp+ds)/UP,st);x=up(x);assert sr==SR;h=hear(asr,x,sr);e=dist(norm(text),norm(h));F=f0(x,sr);live=(12*np.log2(F/np.median(F))).std() if len(F) else 0
        sc=-e*2-abs(live-LIVE)*.7-(abs(12*np.log2(np.median(F)/TONE))*.4 if len(F) else 3)
        if B is None or sc>B[0]:B=(sc,x,e,h)
    return B
wav=np.zeros(int(SR*56),np.float32);out=[]
for half,a,b in((L[:k],.3,27.75),(L[k+1:],28.2,52.)):
    for sp in(1.05,1.12,1.2):
        W=[best(t,sp) for _,t in half];tot=sum(len(w[1]) for w in W)/SR;gap=(b-a-tot)/(len(W)-1)
        if gap>=.24:break
    print(f'часть {p+1}: скорость {sp}, речь {tot:.1f} с, паузы {gap:.2f} с');t=a
    for (cap,text),(sc,x,e,h) in zip(half,W):
        if e:print('  ошибок',e,'|',text,'|',h)
        i=int(t*SR);y=x*(.1/np.sqrt((x[abs(x)>.02*abs(x).max()]**2).mean()));f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f*3:]*=np.linspace(1,0,f*3)
        wav[i:i+len(y)]+=y;out.append(dict(a=round(t,3),b=round(t+len(x)/SR-.05,3),cap=cap,say=text,ct=[round(t+c,3) for c in chunk_times(x,cap)]));t+=len(x)/SR+gap
sf.write(f'{o}/voice{p+1}.wav',wav,SR);json.dump(dict(title=PARTS[p][0],lines=out),open(f'{o}/tl{p}.json','w'),ensure_ascii=False)
