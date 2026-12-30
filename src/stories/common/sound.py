# Дополнительные звуки историй недели; подключается как sound.py
import json,os,numpy as np,sfx
from sfx import T,nz,bell,ding,boom,ONE
H=os.path.dirname(os.path.abspath(__file__))
def scrape():u=T(.9);return nz(.9,150,1500)*(.55+.45*np.sign(np.sin(2*np.pi*27*u)))*bell(u)
def plop():u=T(.32);return np.sin(2*np.pi*np.cumsum(170+420*(u/.32)**2)/48000)*np.exp(-u*9)
def giggle():
    x=np.zeros(int(48000*1.3))
    for k,f in enumerate((784,988,1175,988,1319,1175)):
        d=ding(f,.4);i=int(k*.13*48000);x[i:i+len(d)]+=d[:len(x)-i]
    return x
def zap():u=T(.7);return nz(.7,1500,9000)*(np.sin(2*np.pi*50*u)>0)*np.exp(-u*4)
def low():u=T(1.8);return np.tanh(2*np.sin(2*np.pi*np.cumsum(62-14*u)/48000))*bell(u)*(.7+.3*np.sin(2*np.pi*19*u))
def laugh(): # низкий хохот ящера
    x=np.zeros(int(48000*1.7))
    for k in range(7):
        u=T(.17);d=np.tanh(2*np.sin(2*np.pi*np.cumsum(118-9*k-70*u)/48000))*bell(u)+nz(.17,200,900)*bell(u)*.3;i=int(k*.22*48000);x[i:i+len(d)]+=d[:len(x)-i]
    return x
ONE.update({'хохот':(laugh,.13),'скрежет':(scrape,.22),'хлюп':(plop,.22),'смешинки':(giggle,.07),'искры':(zap,.2),'рёв':(low,.2)})
def cues(p,S):
    st=json.load(open(f'{H}/story.json'));e=sfx.check(st)
    if e:raise SystemExit('\n'.join(e))
    sfx.cues(S,st['parts'][p]['lines'])
