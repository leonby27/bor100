# Растущий дом

[Главная страница](https://leonby27.github.io/bor100/) использует конструктор, планировки и схему участка из [первой версии](https://leonby27.github.io/bor100/grow/). Обложка, график, производство и анимация сборки общие с [мастерской](https://leonby27.github.io/bor100/atelier/). Команда `npm run build -- --landing` обновляет все три страницы без пересборки отдельного 3D-проекта. Для локального просмотра запустите `node webgpu/serve.mjs` и откройте [главную](http://127.0.0.1:8431/).

Параметр `stage` выбирает центральный модуль (`36`), вариант с левым или правым крылом (`left`, `right`) либо весь дом (`108`). Конструктор, план, ссылки на комнаты и расчёт используют один выбор. Three.js загружается один раз при приближении к первой видимой модели. Без WebGL доступны плоские планы.

## Смета тёплого контура

В `prices.json` перенесены суммы из проектного примера `Bor-108-Calculator.html` для 01В, Минск, 29.12.2026. По каждой планировке первая запись относится к варианту без лёгких перегородок, вторая — с ними. Поле `base` содержит шесть сумм в порядке строк из `estimate.js`. Работа бригады суммируется по всем 33 строкам для `all`. При `some` владелец выполняет работы с индексами 18–29. При `none` учитываются только исходные шесть сумм. Резерв применяется ко всему выбранному объёму. Это пример строительства за один этап, без расчёта последующих пристроек. График с инженерией и отделкой иллюстрирует сроки отдельно.

Проверки главной страницы — `node --test grow/estimate.test.js` и `node grow/home.verify.cjs http://127.0.0.1:8431/`.

## Первая версия на /grow/

Контуры стен, проёмы, размеры и меблировка поступают из четырёх вариантов проекта 01В. Объёмный макет иллюстрирует выбор модулей. Рабочие узлы и последовательность монтажа требуют отдельного проекта.

В первом блоке используется `dist/grow/starter.webp`, созданный встроенным ImageGen по образцу `dist/atelier/assets/bor108-morning.webp`. Финал использует готовый вечерний вид из основной версии. В остальных разделах графика строится из геометрии проекта и SVG.

Проверка в Chrome с установленным playwright-core — `node grow/verify.cjs http://127.0.0.1:8431/grow/`. Чтобы указать модуль Playwright вне проекта, задайте `PLAYWRIGHT_MODULE`.

## Запрос для первого экрана

Architectural photography for a full-bleed ultrawide landscape 2:1 masthead. The reference shows a timber home at its final 18m length. Photograph its first SMALL single square module, only 6 × 6 metres, with its own complete roof, in the same beautiful pine forest. It must look convincingly small, a warm inviting one-room cabin, no wings. Keep the honey larch vertical slats and anthracite standing seam low pitched gable roof, slim black chimney, one blank timber gable end with no openings on the left. On the front garden eaves side a full width low timber terrace 5.65 m wide by 3 m deep under a slender matching canopy with three timber posts. A dark framed full-height glazed door at the left of the front and one wide floor-to-ceiling picture window at the right showing warm interior lights and a linen sofa. Low terrace steps, a chair and potted grass.
Art direction: quiet and tactile Scandinavian architectural magazine cover, candid realistic twilight at the end of golden hour, hazy peach sunlight filtering through tall pines from the right, dark forest greens, silver mist, wild grass and ferns, soft light grazing real wood, crisp details. Eye level looking toward the front from slightly left, gentle perspective. Essential composition: place the entire small cabin in the RIGHT HALF, centered at x=72%, occupying about 43 percent of frame width and 46 percent of frame height. Its roof peak is about 28% down the image. Dark pines and shadowed glade fill the LEFT 45 percent as clean negative space for later overlay. Forest across the top. Deep shadow grass foreground at the bottom. No text, graphics, people, vehicles, buildings in background or watermarks.

## Сравнение и подготовка запроса

Главная показывает все четыре планировки в разделе `#compare`. Цены миниатюр, подробного плана и сравнения этапов вычисляет один калькулятор. В ссылке на смету сохраняются только `stage`, `partitions`, `crew` и `reserve`. Кнопка возврата из проекта передаёт эти параметры на главную. Время строительства с инженерией и отделкой не меняет цены контура.

Раздел `#expansion` сравнивает два стартовых бюджета. Для полноценной оценки поэтапной стройки пока нет сметы повторного выезда и примыканий. Дополнительные расходы посетитель вводит сам. Они входят в скачанный текст, но не в адрес страницы. Раздел `#brief` формирует локальный черновик и не отправляет данные.

После правок главной запустите `node grow/build.mjs`, после изменений шаблона проекта — `npm run build -- --project`. Тесты смет и ссылок — `node --test grow/*.test.js`.
