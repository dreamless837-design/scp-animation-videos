# Финал истории про SCP-096: части 4, 5 и 6

Готовые ролики лежат в корне: `chast-4.mp4`, `chast-5.mp4`, `chast-6.mp4`, каждый 62 секунды, без рекламной вставки.

- `story.py`: сценарий; `timeline.json`: тайминги фраз
- `scenes.js`: сцены финала и новые блоки (зал с капсулами, старик, охранник, дверь с ладонями, зимний лес, Чумной Доктор)
- `voice.py`, `sound.py`, `render.js`: озвучка, звук, рендер
- `audio/`: готовый голос и готовый звук

Скрипты берут `kit.js`, `film.js`, `film_sound.py`, `voice2.py` и `tts_lib.py` из `src`. Из папки `src`, после подготовки шрифтов и моделей по `src/README.md`:

    for p in 0 1 2; do python3 stories/scp-096-final/voice.py work work $p; done
    python3 -c "import json;json.dump([json.load(open(f'work/tl{p}.json')) for p in(3,4,5)],open('stories/scp-096-final/timeline.json','w'),ensure_ascii=False,indent=1)"
    python3 stories/scp-096-final/sound.py work
    export FONTS=$PWD/work/node_modules/@fontsource
    for p in 4 5 6; do node stories/scp-096-final/render.js $p work/raw$p.mp4 2
      ffmpeg -i work/raw$p.mp4 -i work/mix$p.wav -map 0:v -map 1:a -c:v libx264 -crf 20 -maxrate 12M -bufsize 24M -c:a aac -b:a 192k -movflags +faststart ../chast-$p.mp4; done

По мотивам SCP-096, SCP Foundation, лицензия CC BY-SA 3.0.
