# python3 sound.py <папка истории> <рабочая папка> [баннер.wav 48k stereo] : звук всех частей в <рабочая папка>/mixN.wav
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'lib'))
import sfx
d,o=sys.argv[1:3];ban=sys.argv[3] if len(sys.argv)>3 else None
story=json.load(open(f'{d}/story.json'));TL=json.load(open(f'{d}/timeline.json'));own=None
if os.path.exists(f'{d}/sound.py'): # у истории есть свои звуки
    import importlib.util as iu;s=iu.spec_from_file_location('own',f'{d}/sound.py');own=iu.module_from_spec(s);s.loader.exec_module(own)
if any(t.get('ad') is not None for t in TL) and not ban:sys.exit('В истории есть рекламная вставка: нужен файл баннера')
for p,t in enumerate(TL):
    S=sfx.Track(t);own.cues(p,S) if own else sfx.cues(S,[l for l in story['parts'][p]['lines'] if l!='BANNER'])
    S.finish(f'{d}/audio/voice{p+1}.flac',ban,f'{o}/mix{p+1}.wav')
