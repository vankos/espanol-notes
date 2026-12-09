# Как оформить новый урок

Все страницы используют один стиль `assets/style.css` и (на странице урока)
необязательный скрипт `assets/toc.js`, который подсвечивает текущий раздел в
оглавлении. Внешних шрифтов, счётчиков и библиотек нет — не добавляйте их.

## Порядок действий

1. Скопируйте `templates/lesson-template.html` в
   `lessons/YYYY-MM-DD-<тема>.html` и удалите из копии `<meta name="robots" content="noindex">`
   и служебные комментарии.
2. Замените всё в `[квадратных скобках]`. Разделы, которых нет в уроке, удалите
   вместе с их пунктом в оглавлении.
3. Добавьте карточку в `index.html` **первой** в `<ol class="lesson-list">`
   (уроки идут от новых к старым). Образец — ниже.
4. Шаблон (`templates/`) в список уроков не добавляется.
5. Проверьте страницу на ширине 390 px: горизонтальной прокрутки быть не должно.

## Каркас страницы урока

```
body
├─ a.skip-link            → #content
├─ header.site-bar        бренд + «← Все уроки»
├─ main#content.container.container--wide
│  └─ article.lesson-layout
│     ├─ header.lesson-hero      eyebrow с <time>, h1#lesson-title, ul.badges, p.lesson-facts
│     ├─ nav.toc                 h2.toc-title + ol (подпункты — ol.toc-sub)
│     └─ div.lesson-main
│        ├─ section.summary.lesson-section#kratko
│        ├─ section.lesson-section#slova      → section.subsection#slova-* → ul.vocab
│        ├─ section.lesson-section#grammatika → section.topic#gram-*
│        ├─ section.lesson-section#frazy      → ul.phrases
│        ├─ section.lesson-section#shutki     → ul.jokes (необязательно)
│        └─ section.lesson-section#dz         → div.homework
└─ footer.site-footer
```

На телефоне оглавление — липкая лента разделов сверху, на экранах от 1024 px —
боковая колонка. `href` в оглавлении должны совпадать с `id` разделов.

Заголовки идут строго по порядку: `h1` (урок) → `h2` (раздел) → `h3`
(подгруппа слов, тема грамматики, карточка в ДЗ).

## Компоненты

| Что | Разметка |
| --- | --- |
| Испанское слово в русском тексте | `<i lang="es">me lavo la cara</i>` |
| Испанский пример с переводом | `<span class="ex-es" lang="es">…</span><span class="sep"> — </span><span class="ex-ru">…</span>` |
| Бейджи | `ul.badges > li.badge` + `badge--level` (A1), `badge--book`, `badge--topic` |
| Слово словаря | `li.entry` > `p.entry-head` (`span.entry-word[lang=es]` + `span.entry-tr`), `p.entry-ru`, `p.entry-ex` |
| Тема грамматики | `section.topic` > `h3` (`span.topic-num` + `span.topic-title`), `div.rule.prose` с `p.block-label` «Правило» |
| Примеры | `ul.examples > li` (пара `ex-es`/`ex-ru`); комментарий — `li.examples-note` |
| Чередование корня | `div.patterns > p.pattern` с `<strong lang="es">e → ie</strong>` |
| Порядковые/списки слов | `ol.ordinals[lang=es] > li` (номер ставится сам) |
| Таблица | `div.table-wrap > table.table` с `caption`, `th scope="col"` в шапке и `th scope="row"` в строках; испанские формы — `tbody lang="es"`; изменённая часть формы — `<mark>` |
| Таблица с длинным текстом | добавить `table--stack` и `data-label="…"` каждой `td`: на телефоне строка станет карточкой |
| Ошибки | `aside.callout.callout--mistake` > `p.callout-title` + `ul.mistakes > li` с `span.wrong` → `span.right` и `span.hint` |
| Пометки | `aside.callout` + `callout--tip` (дополнительно), `callout--important` (важно), `callout--note` (служебное) |
| Фразы | `ul.phrases > li` (пара `ex-es`/`ex-ru`) |
| Шутки и истории профессора (необязательно) | `section.lesson-section#shutki` → `ul.jokes > li.joke` (`p.joke-quote` с `span.ex-es`, `p.joke-ru`); только дословные цитаты |
| Домашнее задание | `div.homework` > `div.card` (`h3` + текст или `ul.checklist`) |

`span.sep` с тире визуально скрыт, но остаётся при копировании текста и для
скринридеров.

## Карточка урока в index.html

```html
<li class="lesson-card">
  <p class="lesson-card-meta"><time datetime="2026-11-30">30 ноября 2026</time><span>≈ 12 мин чтения</span></p>
  <h3><a href="lessons/2026-11-30-reflexivos-casa.html">Заголовок урока</a></h3>
  <ul class="badges" aria-label="Темы">
    <li class="badge badge--topic">Тема</li>
  </ul>
  <p class="lesson-card-summary">Одно предложение о содержании.</p>
  <p class="lesson-card-more" aria-hidden="true">Читать конспект →</p>
</li>
```

Время чтения — примерно число слов на странице / 180, с округлением. Если в
списке нет ни одного `li`, автоматически показывается блок `.empty-state`.

## Шутки и истории профессора

Раздел `#shutki` необязателен. Включайте его, только если в записи урока
действительно прозвучала шутка, анекдот или история из жизни преподавателя,
а не объяснение материала и не бытовая реплика. Цитата — дословно из
расшифровки, в `p.joke-quote`; перевод и короткое пояснение — в `p.joke-ru`.
Пересказывать и дополнять нельзя, неразборчивое место не включайте. Нет
материала — нет раздела и его пункта в оглавлении, пустую заглушку не
оставляйте.

## Цвета и тёмная тема

Цвета задаются только переменными из `:root` в `style.css` (крем, чернила,
терракота, олива, шафран); тёмная тема и печать переопределяют те же
переменные. Не пишите цвета прямо в разметке.
