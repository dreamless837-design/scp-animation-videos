# SCP-049, Чумной Доктор: 3 части по 62 секунды

Готовые ролики: `scp-049/chast-1.mp4`, `chast-2.mp4`, `chast-3.mp4` в корне репозитория, без рекламной вставки.
История описана в `story.json`, новые блоки (окошко камеры, записка, кофе, пульс, статуя, Лебедева в полный рост) лежат в `shots.js`.
Для сборки нужна библиотека из PR 1. Из папки `src`:

    python3 make.py stories/scp-049 check voice --models work/models
    python3 stories/scp-049/retime.py
    python3 make.py stories/scp-049 sound video

По мотивам SCP-049, авторы Gabriel Jade и djkaktus, SCP Foundation, лицензия CC BY-SA 3.0.
