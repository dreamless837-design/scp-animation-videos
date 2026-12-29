# python3 film_sound.py <папка с voiceN.wav> <баннер.wav 48k stereo>
import numpy as np,sys,json,soundfile as sf
sr=48000;o,ban=sys.argv[1:3];TL=json.load(open('timeline.json'));ST=55.4;AD=28.;n=int(ST*sr)
rg=np.random.default_rng(3)
def T(d):return np.arange(int(d*sr))/sr
def bp(x,lo,hi):
    f=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(np.fft.rfft(x)/np.sqrt(1+(lo/np.maximum(f,1))**4)/np.sqrt(1+(f/hi)**4),len(x))
def nz(d,lo,hi):x=bp(rg.standard_normal(int(d*sr)),lo,hi);return x/abs(x).max()
def boom(f=60,d=1.):u=T(d);return np.sin(2*np.pi*(f*.5*u+f*.08*(1-np.exp(-u/.07))))*np.exp(-u*4)+nz(d,60,900)*np.exp(-u*22)*.5
def bell(u):return np.sin(np.pi*np.clip(u/u[-1],0,1))
def clang(d=1.2):u=T(d);return sum(np.sin(2*np.pi*f*u)*np.exp(-u*k) for f,k in((183,4),(311,5),(467,7),(742,9),(1190,12)))/4+boom(70,d)*.8
def cry(d=.6,f=330):
    u=T(d);p=2*np.pi*np.cumsum(f-60*u/d+13*np.sin(2*np.pi*7*u))/sr;return(np.sin(p)+.3*np.sin(2*p)+.1*np.sin(3*p))*bell(u)**2
def howl(d=2.):# мягкий вой вместо крика
    u=T(d);f=250+110*np.sin(np.pi*np.minimum(1,u/d)**.8)+5*np.sin(2*np.pi*5*u);p=2*np.pi*np.cumsum(f)/sr
    return(np.sin(p)+.22*np.sin(2*p)+.06*np.sin(3*p)+nz(d,300,900)*.12)*np.minimum(1,u/.4)*np.minimum(1,(d-u)/.7)
def whoosh(d=.5):u=T(d);return nz(d,500,5000)*bell(u)**3
def step():u=T(.09);return nz(.09,80,1200)*np.exp(-u*45)
def tick():u=T(.05);return np.sin(2*np.pi*1900*u)*np.exp(-u*120)
def ding(f=880,d=1.2):u=T(d);return(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*2.01*u))*np.exp(-u*4)
def rise(d):u=T(d);return nz(d,150,2500)*(u/d)**3
def siren(d):
    u=T(d);p=2*np.pi*np.cumsum(500+150*np.sin(2*np.pi*1.25*u))/sr;return bp(np.tanh(1.5*np.sin(p)),300,1800)*np.minimum(1,u/.2)*np.minimum(1,(d-u)/.4)
def pad(fs,d):u=T(d);return sum(np.sin(2*np.pi*f*u+i)*(1+.3*np.sin(2*np.pi*(.11+.05*i)*u)) for i,f in enumerate(fs))/len(fs)*np.minimum(1,u/1.2)*np.minimum(1,(d-u)/1.2)
for p in range(3):
    fx=np.zeros((n,2));L=TL[p]['lines'];A=lambda i,k=0:L[i]['a']+k
    def add(x,at,v,pan=0):
        i=int(max(0,at)*sr);x=x[:max(0,n-i)];fx[i:i+len(x),0]+=x*v*(1-max(0,pan));fx[i:i+len(x),1]+=x*v*(1+min(0,pan))
    t=np.arange(n)/sr
    add((np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t))*.02+nz(ST,50,350)*.03,0,1)
    def steps(a,b,v=.22,gap=.21):
        while a<b:add(step(),a,v,rg.uniform(-.3,.3));a+=gap
    def cries(a,b,v=.06):
        while a<b:add(cry(rg.uniform(.45,.7),rg.uniform(300,350)),a,v,.15);a+=rg.uniform(.8,1.1)
    if p==0:
        add(pad((110,130.8,164.8),A(9)),0,.05);add(pad((82.4,87.3,123.5),ST-A(9)),A(9),.09)
        a=A(1);
        while a<A(2):add(nz(.45,600,3500)*bell(T(.45)),a,.05,.2);a+=.92
        cries(A(2,1.),A(4)-.3,.08);cries(A(6),A(8),.03)
        add(ding(196,1.2),A(4,1.5),.14);add(whoosh(1.2),A(5,1.1),.1);add(nz(.25,1500,7000)*bell(T(.25)),A(8,1),.12);add(rise(1.6),26.4,.12)
        add(whoosh(.4),A(9),.25);add(boom(55),A(9,.35),.5);add(ding(311,2),A(9,.35),.1);add(ding(329,2),A(9,.35),.1)
        cries(A(11,.9),A(12)-.1,.05);add(howl(2.1),A(13,.55),.13)
        add(siren(ST-A(14)-3),A(14),.05)
        for k in range(4):add(clang(),A(14)-.1+max(0,(L[14]['b']-L[14]['a'])*.52+k*.55),.3 if A(14)+1.3+k*.55<A(15) else 0)
        for k in range(3):add(clang(),A(15)-.1+k*.6,.3)
        add(clang(.4),A(16,1),.12);steps(A(16,1.8),A(18));add(nz(.6,2000,7000)*bell(T(.6)),A(18,.1),.06);add(boom(50,1.4),A(18,1.2),.5)
    if p==1:
        add(pad((82.4,87.3,123.5),A(6)),0,.09);add(siren(A(6)),0,.05);steps(A(0,2.2),A(3)-.1);add(whoosh(.7),A(2,.2),.2);add(whoosh(.7),A(2,1.1),.2,.5)
        w=(L[3]['b']-L[3]['a'])
        for k in(0,.33,.68):add(clang(),A(3,k*w),.42)
        add(nz(.25,900,4000)*np.exp(-T(.25)*9),A(4,.7),.08);add(ding(1200,.25),A(4,1.9),.06)
        steps(A(5)-.1,A(5,.5));add(tick(),A(5,1.7),.25);add(ding(660,.9),A(5,1.8),.1)
        add(rise(1.8)*.6,A(6),.12);add(boom(60),A(6,1.8),.45)
        add(pad((73.4,110,146.8),A(9)-A(7)+.4),A(7)-.2,.09);add(nz(27.8-A(7),40,160)*.5,A(7),.12)
        add(ding(587,1.5),A(7),.08);add(whoosh(1.),A(9,1.5),.4);add(pad((69.3,73.4,103.8),1.6),A(9,1.2),.25)
        add(boom(50,1.6),28.05,.8);add(clang(1.6),28.05,.4);a=28.6
        while a<A(11):add(nz(.1,300,5000)*np.exp(-T(.1)*40),a,.1,rg.uniform(-.5,.5));a+=rg.uniform(.12,.4)
        add(clang(),A(11),.35);add(nz(1.2,700,3000)*bell(T(1.2)),A(11,.4),.07)
        add(pad((61.7,65.4,92.5),A(15)-A(11)),A(11),.14)
        a=A(12)
        while a<A(14):add(boom(48,.25),a,.4);add(boom(44,.25),a+.17,.25);a+=.75
        for k in range(5):add(tick(),A(14,k*.5-.1),.3)
        cries(A(16,1),A(18,2.5),.09);add(pad((130.8,155.6,196),ST-A(15)),A(15),.08);add(ding(523,2),A(18,1.6),.07)
    if p==2:
        add(pad((130.8,155.6,196),A(6)),0,.08);cries(.4,A(2),.07);add(nz(.3,1500,7000)*bell(T(.3)),A(1,.4),.08);add(whoosh(.45),A(3)-.2,.16)
        for k in range(3):add(ding(740+k*110,.5),A(5,[0,.85,1.75][k]),.08)
        add(boom(55,1.4),A(6,2),.6);add(ding(233,2),A(6,2),.1);add(ding(247,2),A(6,2),.1);add(ding(660,.8),A(7,.4),.06);add(pad((98,116.5,138.6),A(9)-A(6)),A(6),.09)
        add(rise(1.2),26.8,.14);add(boom(50),A(8,1.75),.5)
        a=A(9,.2)
        while a<A(9,2.8):add(tick(),a,.07);a+=.085
        add(pad((130.8,164.8,196,246.9),A(15)-A(10)),A(10)-.2,.13)
        for k,f in enumerate((523,659,784,659,587,494,523,392,440,523,659,784)):add(ding(f,1.6),A(10)+k*.95,.045,(k%3-1)*.3)
        add(whoosh(1),A(11,.2),.1);add(pad((65.4,69.3,98),ST-A(15)),A(15),.13)
        a=A(15,.6)
        while a<A(15,1.5):add(tick(),a,.09);a+=.085
        for k in range(12):add(boom(90,.15),A(16)+k*.05-.05,.1)
        add(boom(50,1.5),A(16,1.75),.6)
        for k in range(6):add(ding(180+k*9,.5),A(17,.75+k*.17),.09)
    add(boom(45,1.8),52.45,.6);add(whoosh(.5),52.2,.2)
    f=.45*np.minimum(1,(ST-t)/.6);L0=int(.5*sr);ir=rg.standard_normal((L0,2))*np.exp(-np.arange(L0)/sr*9)[:,None];m=n+L0
    for c in(0,1):fx[:,c]+=np.fft.irfft(np.fft.rfft(fx[:,c],m)*np.fft.rfft(ir[:,c],m),m)[:n]*.006
    fx*=(f/.45)[:,None]
    v,vs=sf.read(f'{o}/voice{p+1}.wav');v=np.interp(t,np.arange(len(v))/vs,v);v=bp(v,70,15000);v+=.12*bp(v,2500,6000)
    act=v[abs(v)>.02];v*=.17/np.sqrt((act**2).mean());en=np.sqrt(np.convolve(v*v,np.ones(1440)/1440,'same'))+1e-4;v*=np.minimum(1,(.17/en)**.35);v*=1.12
    e=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.68*np.clip(e/.05,0,1)
    mix=fx*duck[:,None]*1.35+v[:,None]
    c=int(AD*sr);fd=int(.03*sr);A1=mix[:c].copy();B1=mix[c:].copy();A1[-fd:]*=np.linspace(1,0,fd)[:,None];B1[:fd]*=np.linspace(0,1,fd)[:,None]
    b,_=sf.read(ban);N=int(6.6*sr);b=np.vstack([b,np.zeros((N,2))])[:N];b=b*.9/max(.9,abs(b).max())
    out=np.vstack([A1,b,B1]);out=np.where(abs(out)>.8,np.sign(out)*(.8+.17*np.tanh((abs(out)-.8)/.17)),out)
    sf.write(f'{o}/mix{p+1}.wav',out,sr,subtype='PCM_16')
