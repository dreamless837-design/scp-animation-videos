# Исходники

- `story.py`: сценарий трёх частей
- `voice2.py`, `tts_lib.py`: озвучка и проверка дикции
- `kit.js`: персонажи и рисование; `film.js`: все сцены и субтитры
- `film_sound.py`: звуки и сведение; `render_film.js`: рендер кадров; `build.sh`: баннер и сборка
- `timeline.json`: тайминги фраз
- `audio/`: готовый голос и готовый звук каждой части (в mix уже есть звук баннера)
- `proba/`: первая пробная сцена

## Как собрать заново

Нужны Node.js с Playwright, Python с numpy и soundfile, ffmpeg. Команды запускать из папки `src`.

    mkdir -p work
    npm install --prefix work @fontsource/montserrat @fontsource/jetbrains-mono
    export FONTS=work/node_modules/@fontsource
    for p in 1 2 3; do node render_film.js $p work/raw$p.mp4 2; ffmpeg -i audio/mix$p.flac work/mix$p.wav; done
    bash build.sh work banner.mp4

`banner.mp4` (рекламный баннер) в репозиторий не положен, его надо добавить самому.

Для новой озвучки нужны `sherpa-onnx==1.13.8` и две модели из релизов k2-fsa/sherpa-onnx, распакованные в `work/super` и `work/giga`:
`sherpa-onnx-supertonic-3-tts-int8-2026-05-11` и `sherpa-onnx-nemo-transducer-giga-am-v3-russian-2025-12-16`.

    ffmpeg -i banner.mp4 -ar 48000 -ac 2 work/ban.wav
    for p in 0 1 2; do python3 voice2.py work work $p; done
    python3 -c "import json;json.dump([json.load(open(f'work/tl{p}.json')) for p in range(3)],open('timeline.json','w'),ensure_ascii=False)"
    python3 film_sound.py work work/ban.wav

После этого повторить рендер и сборку, но без строки с `audio/mix`.
