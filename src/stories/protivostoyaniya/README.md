# Противостояния: 3 серии, в каждой своя пара SCP

1. SCP-173 × SCP-096, 2. SCP-049 × SCP-106, 3. SCP-682 × SCP-999. Готовые ролики: `protivostoyaniya/chast-N.mp4` в корне репозитория.
Новые блоки (пульт, схема, против, приказ, шов, ящер SCP-682, Лёня) лежат в `blocks.js`, он загружается после `shots.js`.

    python3 make.py stories/protivostoyaniya --models work/models

Нужны `src/lib` из PR 1 и `stories/common` из PR 2. Новое в формате `story.json`:

- `voices`: голос (`sid`), средний тон (`tone`), живость (`live`), сдвиг (`up`, меньше 1 = ниже) и цвет субтитров для героя; у фразы `"by": "Лёня"` включает этот голос и плашку с именем; `диктор` задаёт голос рассказчика
- `pause` у фразы: лишняя тишина после неё, в секундах
- `credits` у части: авторы статей в концовке, `next` показывает следующую пару

Авторы статей SCP Foundation (CC BY-SA 3.0): SCP-173 Moto42, SCP-096 Dr Dan, SCP-049 Gabriel Jade и djkaktus, SCP-106 Dr Gears, SCP-682 Dr Gears и Epic Phail Spy, SCP-999 ProfSnider.
