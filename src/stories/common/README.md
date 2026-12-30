# Общие блоки для SCP-173, 087, 106 и 999

- `blocks.js`: герои, позы, места и предметы. В папке истории на него ведёт ссылка `shots.js`.
- `sound.py`: дополнительные звуки. В папке истории на него ведёт ссылка `sound.py`.
- `retime.py <папка истории> [секунды]`: растягивает паузы, чтобы часть длилась ровно 61 секунду. Запускать один раз после озвучки.

Для сборки нужна библиотека `src/lib` и `src/make.py` из PR 1.

    python3 make.py stories/scp-173 voice --models work/models
    python3 stories/common/retime.py stories/scp-173
    python3 make.py stories/scp-173 check sound video
