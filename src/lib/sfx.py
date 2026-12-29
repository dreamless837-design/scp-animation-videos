# Звуки и сведение. Все звуки синтезируются, готовых записей нет.
import numpy as np,soundfile as sf
sr=48000;BAN=6.6 # длина рекламной вставки, с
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
class Track:
    """Звуковая дорожка одной части. add кладёт звук в момент at (сек, без учёта рекламы)."""
    def __init__(s,tl):
        s.L=tl['lines'];s.ST=tl.get('story',55.4);s.END=tl.get('end',52.3);s.AD=tl.get('ad');s.card=bool(tl.get('next'));s.n=int(s.ST*sr);s.fx=np.zeros((s.n,2));s.t=np.arange(s.n)/sr
        s.add((np.sin(2*np.pi*50*s.t)+.4*np.sin(2*np.pi*100*s.t))*.02+nz(s.ST,50,350)*.03,0,1)
    def A(s,i,k=0):return s.L[i]['a']+k
    def add(s,x,at,v,pan=0):
        i=int(max(0,at)*sr);x=x[:max(0,s.n-i)];s.fx[i:i+len(x),0]+=x*v*(1-max(0,pan));s.fx[i:i+len(x),1]+=x*v*(1+min(0,pan))
    def steps(s,a,b,v=.22,gap=.21):
        while a<b:s.add(step(),a,v,rg.uniform(-.3,.3));a+=gap
    def cries(s,a,b,v=.06):
        while a<b:s.add(cry(rg.uniform(.45,.7),rg.uniform(300,350)),a,v,.15);a+=rg.uniform(.8,1.1)
    def finish(s,voice,ban,out):
        """Голос, приглушение фона под речь, рекламная вставка, запись."""
        fx,ST,n,t=s.fx,s.ST,s.n,s.t
        if s.card:s.add(boom(45,1.8),round(s.END+.15,3),.6);s.add(whoosh(.5),round(s.END-.1,3),.2)
        f=.45*np.minimum(1,(ST-t)/.6);L0=int(.5*sr);ir=rg.standard_normal((L0,2))*np.exp(-np.arange(L0)/sr*9)[:,None];m=n+L0
        for c in(0,1):fx[:,c]+=np.fft.irfft(np.fft.rfft(fx[:,c],m)*np.fft.rfft(ir[:,c],m),m)[:n]*.006
        fx*=(f/.45)[:,None]
        v,vs=sf.read(voice);v=np.interp(t,np.arange(len(v))/vs,v);v=bp(v,70,15000);v+=.12*bp(v,2500,6000)
        act=v[abs(v)>.02];v*=.17/np.sqrt((act**2).mean());en=np.sqrt(np.convolve(v*v,np.ones(1440)/1440,'same'))+1e-4;v*=np.minimum(1,(.17/en)**.35);v*=1.12
        e=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.68*np.clip(e/.05,0,1)
        mix=fx*duck[:,None]*1.35+v[:,None]
        if s.AD is not None:
            c=int(s.AD*sr);fd=int(.03*sr);A1=mix[:c].copy();B1=mix[c:].copy();A1[-fd:]*=np.linspace(1,0,fd)[:,None];B1[:fd]*=np.linspace(0,1,fd)[:,None]
            b,_=sf.read(ban);N=int(BAN*sr);b=np.vstack([b,np.zeros((N,2))])[:N];b=b*.9/max(.9,abs(b).max());mix=np.vstack([A1,b,B1])
        mix=np.where(abs(mix)>.8,np.sign(mix)*(.8+.17*np.tanh((abs(mix)-.8)/.17)),mix)
        sf.write(out,mix,sr,subtype='PCM_16')

# ---------- Звуки по именам для story.json ----------
# Разовый звук: имя -> (функция, громкость). Длящийся: имя -> функция(дорожка, начало, конец, громкость).
def crackle(S,a,b,v):
    while a<b:S.add(nz(.1,300,5000)*np.exp(-T(.1)*40),a,.1*v,rg.uniform(-.5,.5));a+=rg.uniform(.12,.4)
def heart(S,a,b,v):
    while a<b:S.add(boom(48,.25),a,.4*v);S.add(boom(44,.25),a+.17,.25*v);a+=.75
def ticks(gap,vol):
    def f(S,a,b,v):
        while a<b:S.add(tick(),a,vol*v);a+=gap
    return f
def hits(S,a,b,v):
    while a<b:S.add(clang(),a,.32*v);a+=.6
def over(f):
    def g(S,a,b,v):
        if b-a>.6:S.add(f(b-a),a,v)
    return g
ONE={
 'удар':(lambda:boom(55,1.2),.5),'лязг':(clang,.32),'свист':(lambda:whoosh(.5),.22),'вой':(lambda:howl(2.),.13),'колокол':(lambda:ding(196,1.6),.14),
 'звон':(lambda:ding(660,.9),.09),'сигнал':(lambda:ding(1200,.25),.07),'щелчок':(tick,.25),'бумага':(lambda:nz(.3,1500,7000)*bell(T(.3)),.1),
 'рация':(lambda:nz(.25,900,4000)*np.exp(-T(.25)*9),.08),'нарастание':(lambda:rise(1.5),.13),'жуткий аккорд':(lambda:ding(233,2)+ding(247,2),.1),
 'всхлип':(cry,.08),'вздох':(lambda:nz(1.1,400,1800)*bell(T(1.1)),.07),'шорох ткани':(lambda:nz(.5,250,1600)*bell(T(.5)),.09)}
LONG={
 'шаги':lambda S,a,b,v:S.steps(a,b,.2*v,.46),'бег':lambda S,a,b,v:S.steps(a,b,.22*v),'плач':lambda S,a,b,v:S.cries(a,b,.07*v),
 'сирена':over(lambda d:siren(d)*.05),'сердце':heart,'треск':crackle,'часы':ticks(.5,.3),'печать на машинке':ticks(.085,.08),'удары в дверь':hits,
 'гул лифта':over(lambda d:nz(d,40,160)*.06*np.minimum(1,T(d)/.3)),'швабра':lambda S,a,b,v:[S.add(nz(.45,600,3500)*bell(T(.45)),x,.05*v,.2) for x in np.arange(a,b,.92)]}
MUSIC={'печаль':((110,130.8,164.8),.06),'тревога':((82.4,87.3,123.5),.09),'пустота':((73.4,110,146.8),.09),'ужас':((61.7,65.4,92.5),.14),'тайна':((98,116.5,138.6),.09),'тепло':((130.8,164.8,196,246.9),.1),'тишина':None}
def _l(x):return [] if x is None else x if isinstance(x,list) else [x]
def check(story):
    """Ошибки в звуках истории понятным текстом."""
    E=[]
    for p,P in enumerate(story['parts'],1):
        for i,l in enumerate([l for l in P['lines'] if l!='BANNER'],1):
            W=f'Часть {p}, фраза {i}';n=len(l['cap'].split('/'))
            if l.get('music') is not None and l['music'] not in MUSIC:E.append(f"{W}: нет музыки «{l['music']}». Есть: {', '.join(MUSIC)}")
            for q in _l(l.get('sfx')):
                q=q if isinstance(q,dict) else {'name':q}
                if q.get('name') not in ONE and q.get('name') not in LONG:E.append(f"{W}: нет звука «{q.get('name')}». Разовые: {', '.join(ONE)}. Длящиеся: {', '.join(LONG)}")
                for k in('on','until'):
                    if k in q and not(isinstance(q[k],int) and 0<=q[k]<n):E.append(f"{W}: звук «{q.get('name')}», {k}={q[k]}, а у субтитра показы от 0 до {n-1}")
    return E
def cues(S,lines):
    """Звуки из данных: sfx у фразы и music, которая играет до следующей смены."""
    end=lambda i:S.L[i+1]['a'] if i+1<len(S.L) else S.END
    mus=[(i,l['music']) for i,l in enumerate(lines) if l.get('music')]
    for j,(i,m) in enumerate(mus):
        if not MUSIC[m]:continue
        a=0 if i==0 else S.A(i)-.2;b=S.A(mus[j+1][0])+.6 if j+1<len(mus) else S.ST;f,v=MUSIC[m];S.add(pad(f,max(2.6,b-a)),a,v)
    for i,l in enumerate(lines):
        ct=S.L[i]['ct']
        for q in _l(l.get('sfx')):
            q=q if isinstance(q,dict) else {'name':q}
            a=ct[q.get('on',0)]+q.get('dt',0);v=q.get('vol',1)
            if q['name'] in ONE:f,g=ONE[q['name']];S.add(f(),a,g*v)
            else:LONG[q['name']](S,a,ct[q['until']] if 'until' in q else end(i)-.1,v)
