#!/usr/bin/env python3
"""Сборка истории: python3 make.py <папка истории> [шаги] [--models папка] [--banner файл.mp4] [--work папка]
Шаги: check voice sound video (по умолчанию все; voice пропускается, если озвучка готова и текст не менялся)."""
import argparse,json,os,subprocess as sp,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/lib')
a=argparse.ArgumentParser(usage=__doc__);a.add_argument('story');a.add_argument('steps',nargs='*');a.add_argument('--models');a.add_argument('--banner');a.add_argument('--work')
a=a.parse_args();d=a.story.rstrip('/');w=a.work or f'{H}/work/{os.path.basename(d)}';os.makedirs(w,exist_ok=True)
steps=a.steps or['check','voice','sound','video'];bad=set(steps)-{'check','voice','sound','video'}
if bad:sys.exit(f'Незнакомый шаг: {", ".join(bad)}')
story=json.load(open(f'{d}/story.json'));n=len(story['parts']);tl=f'{d}/timeline.json';env={**os.environ,'FONTS':os.environ.get('FONTS',f'{H}/work/node_modules/@fontsource')}
def par(cmds): # все команды сразу, упасть при первой ошибке
    P=[sp.Popen(c,env=env) for c in cmds]
    if any([p.wait() for p in P]):sys.exit('Сборка остановлена: ошибка выше')
def ff(*c):par([['ffmpeg','-v','error','-y',*c]])
def texts(p):return[l['cap'] for l in p['lines'] if l!='BANNER']
fresh=os.path.exists(tl) and[texts(p) for p in json.load(open(tl))]==[texts(p) for p in story['parts']]
if 'check' in steps:
    import sfx
    e=[] if os.path.exists(f'{d}/sound.py') else sfx.check(story)
    r=sp.run(['node',f'{H}/render.js','--check',d],env=env)
    if e:print('\n'.join(e),file=sys.stderr)
    if e or r.returncode:sys.exit('В story.json есть ошибки, сборка не запущена')
    print('Проверка пройдена')
if 'voice' in steps and('voice' in a.steps or not fresh):
    if not a.models:sys.exit('Для озвучки нужен --models: папка с моделями super и giga')
    par([[sys.executable,f'{H}/voice.py',d,a.models,str(p+1),w] for p in range(n)])
    T=[json.load(open(f'{w}/tl{p+1}.json')) for p in range(n)];open(tl,'w').write(json.dumps(T,ensure_ascii=False,indent=1)+'\n');fresh=True
if('sound' in steps or 'video' in steps) and not fresh:sys.exit('Текст не совпадает с озвучкой: запустите шаг voice')
if fresh:T=json.load(open(tl))
ban=any(t.get('ad') is not None for t in T) if fresh else False
if ban and('sound' in steps or 'video' in steps) and not a.banner:sys.exit('В истории есть рекламная вставка: укажите --banner файл.mp4')
if 'sound' in steps:
    if ban:ff('-i',a.banner,'-ar','48000','-ac','2',f'{w}/ban.wav')
    par([[sys.executable,f'{H}/sound.py',d,w,*([f'{w}/ban.wav'] if ban else [])]])
if 'video' in steps:
    par([['node',f'{H}/render.js',d,str(p+1),f'{w}/raw{p+1}.mp4','2'] for p in range(n)])
    enc=['-c:v','libx264','-preset','faster','-crf','20','-maxrate','12M','-bufsize','24M','-c:a','aac','-b:a','192k','-movflags','+faststart']
    for p,t in enumerate(T):
        o=f'{w}/chast-{p+1}.mp4';i=['-i',f'{w}/raw{p+1}.mp4']
        if t.get('ad') is None:ff(*i,'-i',f'{w}/mix{p+1}.wav','-map','0:v','-map','1:a',*enc,o)
        else:ff(*i,'-i',a.banner,'-i',f'{w}/mix{p+1}.wav','-loop','1','-framerate','30','-t','6.6','-i',f'{H}/lib/banner_mask.pgm','-filter_complex',f"[1:v]crop=1800:1012:60:34:exact=1,format=yuv444p[c];[3:v]format=gray[m];[c][m]alphamerge,scale=1060:596,format=yuva420p,setpts=PTS-STARTPTS+{t['ad']}/TB[b];[0:v][b]overlay=10:245:eof_action=pass,format=yuv420p[v]",'-map','[v]','-map','2:a',*enc,o)
        print('Готово:',o)
