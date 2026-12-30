import re,numpy as np,sherpa_onnx as so
def load(root,thr=4):
    m=root+'/super/';mc=so.OfflineTtsModelConfig(num_threads=thr)
    mc.supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=m+'duration_predictor.int8.onnx',text_encoder=m+'text_encoder.int8.onnx',vector_estimator=m+'vector_estimator.int8.onnx',vocoder=m+'vocoder.int8.onnx',tts_json=m+'tts.json',unicode_indexer=m+'unicode_indexer.bin',voice_style=m+'voice.bin')
    g=root+'/giga/'
    import glob;f=lambda k:glob.glob(g+f'*{k}*.onnx')[0]
    asr=so.OfflineRecognizer.from_transducer(encoder=f('encoder'),decoder=f('decoder'),joiner=f('joiner'),tokens=g+'tokens.txt',num_threads=thr,model_type='nemo_transducer')
    return so.OfflineTts(so.OfflineTtsConfig(model=mc)),asr
def gen(tts,text,sid,speed=1.,steps=16):
    c=so.GenerationConfig();c.sid=sid;c.speed=speed;c.num_steps=steps;c.silence_scale=.2;c.extra={'lang':'ru'}
    a=tts.generate(text,c);x=np.array(a.samples,dtype=np.float32);th=.02*abs(x).max();i=np.where(abs(x)>th)[0];sr=a.sample_rate
    return x[max(0,i[0]-int(.03*sr)):i[-1]+int(.09*sr)],sr
def hear(asr,x,sr):
    s=asr.create_stream();s.accept_waveform(sr,np.concatenate([np.zeros(sr//4),x,np.zeros(sr//4)]).astype(np.float32));asr.decode_stream(s);return s.result.text
norm=lambda s:re.sub(r'[^а-яa-z0-9]','',s.lower().replace('ё','е'))
def dist(a,b):
    p=list(range(len(b)+1))
    for i,c in enumerate(a,1):
        q=[i]
        for j,d in enumerate(b,1):q.append(min(p[j]+1,q[-1]+1,p[j-1]+(c!=d)))
        p=q
    return p[-1]
clean=lambda s:re.sub(r'\s+',' ',re.sub(r'[*/~!]','',s)).strip()
def spoken(cap,sp): # субтитр -> как читать вслух
    for a,b in sp.items():cap=cap.replace(a,b)
    return clean(cap)
def lines(story):return[[l if l=='BANNER' else (l['cap'],l.get('say') or spoken(l['cap'],story.get('spoken',{}))) for l in p['lines']] for p in story['parts']]
def f0(x,sr):
    r=[];w=int(.04*sr)
    for i in range(0,len(x)-w,w):
        y=x[i:i+w]
        if (y**2).mean()<.002*(abs(x).max()**2)*4:continue
        a=np.correlate(y,y,'full')[w-1:];lo,hi=int(sr/350),int(sr/65);k=lo+a[lo:hi].argmax()
        if a[k]>.45*a[0]:r.append(sr/k)
    return np.array(r)
