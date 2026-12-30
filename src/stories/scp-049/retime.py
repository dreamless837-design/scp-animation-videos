# python3 retime.py [секунд] : растягивает паузы между фразами, чтобы каждая часть длилась ровно столько (по умолчанию 62 с).
# Запускать после шага voice и до шагов sound и video.
import json,os,sys,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));need=float(sys.argv[1]) if len(sys.argv)>1 else 62.;f=f'{H}/timeline.json';T=json.load(open(f))
for p,t in enumerate(T):
    a=f'{H}/audio/voice{p+1}.flac';v,sr=sf.read(a);L=t['lines'];tail=t['story']-t['end'];add=(need-t['story'])/(len(L)-1);out=np.zeros(int((need+.1)*sr))
    for i,l in enumerate(L):
        s,e=int((l['a']-.02)*sr),int((l['b']+.12)*sr);d=add*i;x=v[max(0,s):e];k=max(0,s)+int(d*sr);out[k:k+len(x)]+=x
        l['a']=round(l['a']+d,3);l['b']=round(l['b']+d,3);l['ct']=[round(c+d,3) for c in l['ct']]
    t['story']=need;t['end']=round(need-tail,3);sf.write(a,out,sr);print(f'часть {p+1}: паузы {L[1]["a"]-L[0]["b"]:.2f} с')
json.dump(T,open(f,'w'),ensure_ascii=False,indent=1)
