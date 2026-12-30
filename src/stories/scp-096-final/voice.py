# python3 voice.py <папка моделей> <папка вывода> <часть 0-2>. Как src/voice2.py, но без паузы под баннер.
import sys,os,json,difflib,soundfile as sf
H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,os.path.join(H0,'..','..')]
from tts_lib import *
root,o,p=sys.argv[1],sys.argv[2],int(sys.argv[3])
src=open(os.path.join(H0,'..','..','voice2.py'),encoding='utf8').read()
tts,asr=load(root,1);L=lines()[p];SR=44100;sid=6 # низкий серьёзный диктор
exec(src[src.index("N={'D-2207'"):src.index('wav=np.zeros')]) # chunk_times, up, best
UP=.94;TONE,LIVE=80,2.2 # тон и живость нового диктора
A,B=.3,58.4
for sp in(1.0,1.05,1.12,1.2):
    W=[best(t,sp) for _,t in L];tot=sum(len(w[1]) for w in W)/SR;gap=(B-A-tot)/(len(W)-1)
    if gap>=.26:break
print(f'часть {p+4}: скорость {sp}, речь {tot:.1f} с, паузы {gap:.2f} с');t=A
wav=np.zeros(int(SR*62),np.float32);out=[]
for (cap,text),(sc,x,e,h) in zip(L,W):
    if e:print('  ошибок',e,'|',text,'|',h)
    i=int(t*SR);y=x*(.1/np.sqrt((x[abs(x)>.02*abs(x).max()]**2).mean()));f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f*3:]*=np.linspace(1,0,f*3)
    wav[i:i+len(y)]+=y;out.append(dict(a=round(t,3),b=round(t+len(x)/SR-.05,3),cap=cap,say=text,ct=[round(t+c,3) for c in chunk_times(x,cap)]));t+=len(x)/SR+gap
sf.write(f'{o}/voice{p+4}.wav',wav,SR);json.dump(dict(title=PARTS[p][0],lines=out),open(f'{o}/tl{p+3}.json','w'),ensure_ascii=False)
