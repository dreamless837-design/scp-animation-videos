# python3 sound.py <рабочая папка с voice4-6.wav>. Звуки берёт из src/film_sound.py, сводит без баннера.
import sys,os,json,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));o=sys.argv[1];sr=48000;ST=62.;n=int(ST*sr);rg=np.random.default_rng(5)
s=open(os.path.join(H,'..','..','film_sound.py'),encoding='utf8').read();exec(s[s.index('def T(d)'):s.index('for p in range(3):')])
TL=json.load(open(os.path.join(H,'timeline.json'),encoding='utf8'));t=np.arange(n)/sr
MINOR=(82.4,87.3,123.5);LOW=(61.7,65.4,92.5);WARM=(130.8,164.8,196,246.9);SAD=(130.8,155.6,196);COLD=(110,130.8,164.8)
for p in range(3):
    fx=np.zeros((n,2));L=TL[p]['lines']
    A=lambda i,k=0:L[i]['a']+k          # начало фразы i плюс k секунд
    C=lambda i,c,k=0:L[i]['ct'][c]+k    # начало куска c фразы i
    def add(x,at,v,pan=0):
        i=int(max(0,at)*sr);x=x[:max(0,n-i)];fx[i:i+len(x),0]+=x*v*(1-max(0,pan));fx[i:i+len(x),1]+=x*v*(1+min(0,pan))
    def bed(fs,a,b,v):add(pad(fs,b-a+.6),a-.3,v)
    def steps(a,b,v=.22,gap=.21):
        while a<b:add(step(),a,v,rg.uniform(-.3,.3));a+=gap
    def cries(a,b,v=.06):
        while a<b:add(cry(rg.uniform(.45,.7),rg.uniform(300,350)),a,v,.15);a+=rg.uniform(.8,1.1)
    def ticks(a,b,v=.07,gap=.085):
        while a<b:add(tick(),a,v);a+=gap
    def hiss(a,d,v,lo=1500,hi=7000):add(nz(d,lo,hi)*bell(T(d)),a,v)
    def melody(a,b,v=.045):
        for k,f in enumerate((523,659,784,659,587,494,523,392,440,523,659,784)*2):
            if a+k*.95<b:add(ding(f,1.6),a+k*.95,v,(k%3-1)*.3)
    add((np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t))*.02+nz(ST,50,350)*.03,0,1)
    if p==0:
        bed(MINOR,0,A(4),.09);add(boom(50,1.4),C(0,1),.45);add(clang(1),C(0,1),.15);add(ding(660,.9),C(0,2),.08)
        add(whoosh(.9),A(1),.2);[add(ding(180+k*14,.6),C(1,1,k*.3),.09) for k in range(3)]
        for k in range(3):add(boom(55,.8),C(2,k),.4)
        a=A(3)
        while a<C(3,1):add(boom(48,.25),a,.35);add(boom(44,.25),a+.17,.22);a+=.7
        add(tick(),A(4,.35),.4);add(clang(.8),A(4,.35),.2);bed(COLD,A(4),A(12),.09);add(rise(.8),A(5,-.6),.1);add(boom(55,1.4),C(5,2),.5)
        for k in range(3):add(ding(740+k*110,.5),C(6,k),.07)
        add(whoosh(1.6),A(7,.2),.16);[add(tick(),A(7,.3+k*.14),.12) for k in range(12)];melody(A(8),A(9),.05)
        hiss(A(9),.6,.07);add(boom(50,1.4),C(9,1),.45);add(boom(45,1.6),C(10,1),.65);add(ding(233,2),C(10,1),.1);add(ding(247,2),C(10,1),.1)
        add(nz(.4,900,4000)*np.exp(-T(.4)*7),A(11),.1);add(ding(1200,.25),A(11,.4),.06)
        add(tick(),C(12,1,-.2),.3);add(nz(1.,1200,8000)*bell(T(1.)),C(12,1),.09);ticks(A(13),A(17),.025,.12);bed(WARM,A(13),A(15),.11);melody(A(13,.4),A(15))
        add(boom(50,1.4),C(15,2),.5);bed(SAD,A(15),A(17),.1);cries(A(16),A(17)-.4,.08)
        add(whoosh(.4),A(17,.3),.2);add(ding(196,1.),A(17,.5),.1);bed(LOW,A(17,.6),A(19),.14);[add(step(),C(17,1,k*.5),.25) for k in range(3)]
        add(boom(45,1.6),C(19,2),.6);bed(MINOR,A(19),ST-1,.09);add(ding(311,2),C(20,1),.08)
    if p==1:
        bed(COLD,0,A(3),.09);[add(tick(),A(1,.1+k*.09),.14,rg.uniform(-.4,.4)) for k in range(17)];cries(A(2),C(2,1)-.2,.06);melody(C(2,1),A(3))
        bed(MINOR,A(3),A(6),.09);[add(ding(392+k*50,.5),C(3,1,-.1+k*.16),.07) for k in range(5)];[hiss(A(4,k*.75),.6,.05,600,3500) for k in range(3)]
        add(ding(880,1),C(5,1),.06);hiss(C(5,2),.8,.09);add(clang(.5),C(5,2,.4),.12)
        bed(LOW,A(6),A(10),.12);add(boom(52,1.4),C(7,1),.55);hiss(A(8),.3,.09);add(boom(70,.7),C(8,1),.7);add(rise(1.2),A(9),.08);steps(A(9,.3),C(9,2,.5),.14)
        add(nz(1.2,60,500)*bell(T(1.2)),C(10,1,-.3),.35);add(ding(784,1.4),C(10,2),.08);bed(SAD,A(10),A(13),.09)
        [add(ding(330+k*30,.7),C(11,1,k*.05),.035) for k in range(13)];[add(tick(),A(12,.1+k*.09),.18) for k in range(12)];add(ding(262,1),C(12,2),.09)
        add(clang(.8),A(13,.55),.35);hiss(C(13,1),2.,.13,400,5000);bed(WARM,A(13),A(18),.1);add(rise(.9),C(14,2,-.8),.1);add(ding(659,1.4),C(14,2),.08)
        steps(A(15),C(15,1),.16,.16);[add(ding(440+k*36,.6),C(15,1,k*.085),.05) for k in range(12)];add(ding(988,1.8),C(16,1,.35),.12);add(boom(55,1.2),C(16,1,.35),.4)
        add(boom(42,1.8),A(17),.75);add(clang(1.5),A(17),.3);add(nz(2.4,300,1800)*bell(T(2.4)),C(17,1),.13)
        add(siren(ST-A(18)-3),A(18),.05);bed(MINOR,A(18),ST-1,.11);add(nz(1.6,60,260)*bell(T(1.6)),A(18),.3);add(ding(660,.8),A(18,1.3),.08);add(whoosh(.6),A(19,-.1),.25);steps(A(19,.4),A(20),.25,.17)
        add(tick(),C(20,1),.4);add(boom(45,1.8),C(20,2),.7);add(rise(1),C(20,2,-1),.14)
    if p==2:
        bed(MINOR,0,A(5),.11);add(boom(50,1.2),0,.5);add(howl(3.4),C(0,1,.2),.15)
        for k in range(5):add(nz(.35,2500,9000)*np.exp(-T(.35)*12),A(1,k*.32),.2,rg.uniform(-.6,.6));add(boom(80,.3),A(1,k*.32),.25)
        add(siren(A(5)-A(2)),A(2),.045);steps(A(2),A(3),.24,.13);add(howl(2.),A(2,.8),.09);add(whoosh(.6),A(3),.25);add(boom(55,1.2),C(3,1),.45);steps(A(4),A(5),.26,.12);add(rise(2.),A(4),.2)
        a=A(5)
        while a<A(6):add(boom(48,.25),a,.4);add(boom(44,.25),a+.17,.25);a+=.6
        add(whoosh(.5),C(5,1),.22);add(howl(1.9),A(5,.3),.08);add(whoosh(.7),A(6),.35);add(boom(50,1.4),C(6,1),.45);add(howl(1.),A(7,-.5),.12)
        hiss(A(9),1.4,.05,300,1400);hiss(A(9,1.7),1.4,.05,300,1400);bed(SAD,A(9),A(13),.08);melody(A(10),A(11,1))
        [add(step(),A(11,.3+k*.35),.22) for k in range(3)];add(tick(),C(11,2),.2);[add(tick(),A(12,k*.5),.16) for k in range(5)]
        add(nz(A(16)-A(13)+1,250,1300)*bell(T(A(16)-A(13)+1)),A(13)-.3,.09);bed(WARM,A(13),A(16),.14);melody(A(13),A(16)-.3,.055);steps(A(13),A(14),.1,.3)
        ticks(A(16,.3),A(16,1.),.08);ticks(C(16,1),C(16,1,1.4),.08);add(boom(70,.7),C(16,2),.65);bed(COLD,A(16),A(19),.07)
        add(nz(2.6,200,2600)*bell(T(2.6)),C(17,1,-.3),.16);[add(nz(.05,1500,6000)*np.exp(-T(.05)*60),C(17,1,rg.uniform(0,1.8)),.2) for _ in range(22)];add(ding(196,1.4),C(18,1),.08)
        bed(LOW,A(19),ST-1,.14);[add(boom(110,.3),C(19,1,k*.32),.8) for k in range(3)];add(boom(45,1.8),C(20,1),.6);add(ding(233,2.4),C(20,1),.1);add(ding(220,2.4),C(20,1),.1)
    add(boom(45,1.8),58.95,.6);add(whoosh(.5),58.7,.2)
    f=np.minimum(1,(ST-t)/.6);L0=int(.5*sr);ir=rg.standard_normal((L0,2))*np.exp(-np.arange(L0)/sr*9)[:,None];m=n+L0
    for c in(0,1):fx[:,c]+=np.fft.irfft(np.fft.rfft(fx[:,c],m)*np.fft.rfft(ir[:,c],m),m)[:n]*.006
    if p==2:q=(t>C(7,1)+.1)&(t<A(8)-.1);fx*=(1-.97*np.convolve(q,np.ones(4800)/4800,'same'))[:,None] # тишина после воя
    fx*=f[:,None]
    v,vs=sf.read(f'{o}/voice{p+4}.wav');v=np.interp(t,np.arange(len(v))/vs,v);v=bp(v,70,15000);v+=.12*bp(v,2500,6000)
    act=v[abs(v)>.02];v*=.17/np.sqrt((act**2).mean());en=np.sqrt(np.convolve(v*v,np.ones(1440)/1440,'same'))+1e-4;v*=np.minimum(1,(.17/en)**.35);v*=1.12
    e=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.68*np.clip(e/.05,0,1)
    out=fx*duck[:,None]*1.35+v[:,None];out=np.where(abs(out)>.8,np.sign(out)*(.8+.17*np.tanh((abs(out)-.8)/.17)),out)
    sf.write(f'{o}/mix{p+4}.wav',out,sr,subtype='PCM_16')
