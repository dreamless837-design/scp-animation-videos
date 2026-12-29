# Синтез звука: python3 sound.py out.wav
import numpy as np,sys,wave
sr=48000;D=15;n=sr*D;t=np.arange(n)/sr;rg=np.random.default_rng(7);mix=np.zeros((n,2))
def bp(x,lo,hi):
    f=np.fft.rfftfreq(len(x),1/sr);X=np.fft.rfft(x);return np.fft.irfft(X/(1+(np.maximum(lo,1e-9)/np.maximum(f,1))**4)**.5/(1+(f/hi)**4)**.5,len(x))
def add(x,at,v=1,pan=0):
    i=int(at*sr);x=x[:max(0,n-i)];mix[i:i+len(x),0]+=x*v*(1-max(0,pan));mix[i:i+len(x),1]+=x*v*(1+min(0,pan))
def T(d):return np.arange(int(d*sr))/sr
def nz(d,lo,hi):
    x=bp(rg.standard_normal(int(d*sr)),lo,hi);return x/abs(x).max()
def env(u,a,r):return np.minimum(1,u/a)*np.minimum(1,np.maximum(0,(u[-1]-u)/r))
def boom(f=70,d=1.1):
    u=T(d);return np.sin(2*np.pi*(f*.5*u+f*1.2*.07*(1-np.exp(-u/.07))))*np.exp(-u*3.6)+nz(d,60,900)*np.exp(-u*22)*.6
# гул камеры до выключения света
hum=(np.sin(2*np.pi*50*t)+.5*np.sin(2*np.pi*100*t+.4)+.25*np.sin(2*np.pi*151*t))*.05+nz(D,40,400)*.07
add(.5*hum*np.clip(t/.4,0,1)*(t<13.7),0)
# тихий плач
for a in(.5,1.25,2.05,2.6):
    u=T(.55);f=340-70*u/.55+14*np.sin(2*np.pi*7*u);ph=2*np.pi*np.cumsum(f)/sr
    add((np.sin(ph)+.35*np.sin(2*ph)+.15*np.sin(3*ph))*np.sin(np.pi*u/.55)**2+nz(.55,700,2500)*.12*np.sin(np.pi*u/.55),a,.085,.2)
# переходы и субтитры
for a in(3.2,6.2,11.2):
    u=T(.5);add(nz(.5,500,5000)*np.sin(np.pi*u/.5)**3,a-.27,.28)
for a in(.35,1.55,3.45,4.55,6.4,7.7,11.35,12.45):
    u=T(.07);add(np.sin(2*np.pi*(700*u-2500*u*u))*np.exp(-u*60),a,.13)
u=T(.4);add(nz(.4,1500,7000)*np.sin(np.pi*u/.4)**4,3.38,.16) # бумага
# испуг
u=T(1.6);st=sum(np.sin(2*np.pi*f*u+3*np.sin(2*np.pi*6*u)*.1) for f in(622,659,932,988,1397))/5;add(st*np.exp(-u*2.2),4.55,.38);add(boom(60),4.55,.6)
# сердце
b=4.9
while b<9:
    for o,v in((0,.55),(.16,.36)):
        u=T(.22);add(np.sin(2*np.pi*(48*u+2.2*(1-np.exp(-u/.02))))*np.exp(-u*17),b+o,v)
    b+=.72-.3*(b-4.9)/4.1
# сирена в такт красному свету
u=T(7.5);f=520+190*np.sin(2*np.pi*1.25*u);ph=2*np.pi*np.cumsum(f)/sr
al=np.tanh(2*np.sin(ph))*env(u,.15,.02);al=bp(al,350,2400);add(al*np.where((u>2.85)&(u<5),.5,1),6.2,.15)
# нарастание
u=T(1.5);add(nz(1.5,150,3000)*(u/1.5)**3,7.6,.4);add(np.sin(2*np.pi*(60*u+70*u*u))*(u/1.5)**2,7.6,.25)
# крик
u=T(2.15);x=np.zeros_like(u);jit=np.convolve(rg.standard_normal(len(u)),np.ones(900)/900,'same')
for k,(f0,v) in enumerate(((410,1),(437,.8),(655,.6))):
    f=f0*(1+.75*np.minimum(1,u/.18)-.16*u)*(1+.035*np.sin(2*np.pi*(8.5+k)*u)+1.3*jit);ph=np.cumsum(f)/sr;x+=v*(2*(ph%1)-1)
x=bp(x,900,1700)*1.3+bp(x,2400,3800)*1.4+nz(2.15,1200,6500)*.9;x*=1+.35*np.sin(2*np.pi*47*u)
x=np.tanh(1.6*x)*env(u,.03,.3);add(x,9.1,.62);add(np.roll(x,700),9.1,.2,.8);add(boom(55,1.6),9.1,.85)
# тень и рука
u=T(1.6);add(sum(np.sin(2*np.pi*f*u) for f in(55,58.3,82,87))/4*env(u,1,.2),11.5,.4)
u=T(.5);add(nz(.5,300,2500)*(u/.5)**2,12.55,.22,.7);add(boom(80,.7),13.05,.55)
for a in(13.12,13.2,13.3):
    u=T(.03);add(nz(.03,900,5000)*np.exp(-u*150),a,.3,.5)
# темнота
u=T(.25);add(boom(45,.9),13.7,.7);add(nz(.05,1500,6000)*np.exp(-T(.05)*90),13.7,.4)
for a in(14.1,14.32):u=T(.04);add(np.sin(2*np.pi*1100*u)*np.exp(-u*110),a,.16)
u=T(.4);add((np.sin(2*np.pi*98*u)+np.sin(2*np.pi*104*u))*np.exp(-u*5),14.25,.2)
add(x[6000:6000+int(.11*sr)]*env(T(.11),.004,.01),14.72,.45);add(boom(50,.3),14.72,.5)
# отзвук
L=int(.9*sr);ir=rg.standard_normal((L,2))*np.exp(-np.arange(L)/sr*6)[:,None];m=n+L
for c in(0,1):mix[:,c]+=np.fft.irfft(np.fft.rfft(mix[:,c],m)*np.fft.rfft(ir[:,c],m),m)[:n]*.006
mix=np.tanh(mix*1.15);mix*=.89/abs(mix).max();mix[-960:]*=np.linspace(1,0,960)[:,None]
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype('<i2').tobytes())
