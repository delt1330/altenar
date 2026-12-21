# Дизайн-система Altenar.com

Восемь страниц: Home (`/`) и семь продуктовых (`/Sportsbook/`, `/Retail/`, `/Mobile-app/`, `/Gaming-platform/`, `/Widgets-library/`, `/SSBT-monitoring/`, `/Front-end-API/`). Однотипные блоки на них — экземпляры одного компонента; страница передаёт только контент и явные опции.

## Как менять (Борис, 21.12)

1. Каждый тип блока живёт в одном месте (таблица ниже). Страница его не переопределяет: различие оформляется опцией компонента или `data-*`-вариантом.
2. Правка блока делается в общем компоненте или общем стиле. Пока Борис её не подтвердил, она может касаться одной страницы.
3. Когда Борис подтверждает изменение блока, оно переносится на все страницы, где этот блок есть. Каждую такую страницу проверяю на 1440.
4. Новое единое правило записывается сюда и в «Единые правила блоков» в `AGENTS.md`.

## Основы

| Что | Правило | Где |
| --- | --- | --- |
| Заголовки | Две ступени. Крупный только заголовок hero: 71px на 1440, той же толщины, что заголовки секций (Inter Regular; Medium на таком кегле выглядел жирным, Борис 21.12). Все остальные заголовки секций (шаги, Tools, Features, Client cases, FAQ, Contact, секции Home) — один размер, как «One sportsbook. Every point of sale.»: 59px на 1440 (`clamp(48px, 4.1vw, 66px)`), Inter Regular, межстрочный 1.12, трекинг −2%. Своих размеров заголовков у блоков нет | `src/shared/typography.css`: `--ui-type-hero`, `--ui-type-section`, одно правило на все заголовки секций |
| Главная кнопка | На внутренних страницах все кнопки, ведущие к форме, — Book a demo (RU: «Записаться на демо»), включая плашку внизу: в ней копия главной кнопки hero, скошенная со стрелкой. В меню — Contact us | Данные страниц: `DEMO` в `src/<страница>/main.tsx` |
| Текст на синих кнопках | Чёрный на всех страницах (Борис, 21.12): кнопки со скосом (hero, плашка внизу, шаги формы, See solution, View all cases), Contact us в меню, чипсы формы — выбранные и при наведении. При наведении остаётся чёрным. Карточки кейсов со стеклянной подложкой — белый | Токен `--ui-on-accent` в `src/shared/typography.css`; правила в `controls.css`, Contact us — `navigation.css` |
| Подзаголовки в блоках | Заголовок карточки, плитки, строки, шага, пункта аккордеона, вопроса FAQ, кейса — Inter Medium на всех страницах (Борис, 21.12), как названия в полосе под hero. Текст под ними — Regular. UI в иллюстрациях держит свои веса | `src/shared/typography.css`: правило «Item titles», роль `data-ui-type="title"` для новых блоков |
| Остальные роли текста | Надпись над заголовком, лид, текст, подписи, кнопки — токены `--ui-type-*` и роли `data-ui-type` | `src/shared/typography.css` |
| Боковые поля | Одно поле на всех страницах: `max(5.55vw, (100vw − 1200px) / 2)` | Home — `--page-gutter` (`src/premium/theme.css`); продуктовые — `--pp-field` / `--pp-gutter` (`src/product/kit.css`) |
| UI-иллюстрации кодом | Тема Figma 9914:13592: почти чёрные панели, обводка 1px, радиус 24, синий только у активного | Токены `--ui-*` в `src/product/kit.css` |
| Шрифты | Пробный Aeonik со свитчером в подвале | `src/shared/font-trial.ts` |

## Блоки

| Блок | Компонент и стили | Страницы |
| --- | --- | --- |
| Меню и выпадающие панели | `SiteNavbar` (`src/Design.tsx`), `src/shared/navigation.ts`, `navigation.css` | Все |
| Подвал, свитчеры шрифта и языка под копирайтом | `SiteFooter`, `src/shared/footer.ts`, `footer.css`; `src/shared/font-trial.ts`; `src/product/lang.ts`, `lang.css` | Все; язык — только страницы с переводом (Mobile, AGP, Widgets, SSBT, API) |
| Кнопка со скосом | `src/shared/split-button.ts`, `controls.css`; на продуктовых `CtaButton` / `CtaRow` | Все |
| Hero с полосой иконок `.tp-proof` | `Hero` (`src/product/blocks.tsx`); анимированные сцены — опция `scene`, `src/product/hero-scene.*` и `src/<страница>/hero-scene.*` | Продуктовые; у Home свой hero (`src/premium`) |
| Заголовок секции | `SectionHead` (`blocks.tsx`) | Продуктовые |
| Блок с шагами (список слева, панели справа, без рамки и без закрепления) | `PlatformSteps` (`blocks.tsx`), `mountPlatformSteps` (`src/product/kit.ts`) | Sportsbook, AGP, Widgets, SSBT, API |
| Tools с телефоном (без закрепления) | `Tools` (`blocks.tsx`), `mountScrollSteps`, `fitPhoneStage` (`kit.ts`) | Mobile |
| Аккордеон с картинкой | `Accordion` (`blocks.tsx`) | Sportsbook, Retail |
| Вкладки с пунктами | `TabSteps` (`blocks.tsx`), стили в `kit.css`. Figma 10265:76645 (Борис, 21.12): одна карточка во всю ширину поля, моно-табы сверху, слева заголовок и лид таба, справа три пункта с иконкой Solar (`public/shared/solar/`, из UI-кита Figma). Высота карточки — по самому высокому табу; при переключении пункты поднимаются на место | Retail |
| Бенто интеграций (блок Integration) | `IntegrationBento`, `Hub`, `useTicker` (`blocks.tsx`, `src/product/integration-bento.css`); иллюстрации каждой страницы — `src/<страница>/integration.tsx` и `.css`. Прототип AGP (Борис, 21.12; на все Integration-блоки — 21.12): три колонки на поле 1200, ряды 276 и 324 (растут под текст), зазор 12; стеклянные плитки `--pp-glass-*`, радиус 24, поля 40. Высокая плитка слева (`size:'tall'`); при трёх плитках — широкая справа сверху (`wide`) и обычная под ней, при четырёх — три обычные (`small`); в последней ячейке лид (итог блока) с чипсами. Иллюстрации живые и тематические, в теме `--ui-*`, без свечения; анимация идёт, только пока блок на экране, при reduced motion стоит. Сменил «Стопку интеграций» (`IntegrationStack` удалён) | API, AGP, Mobile, Widgets |
| Преимущества | `Benefits` (`blocks.tsx`) | API, AGP, Mobile, SSBT, Widgets |
| Features overview | `Features` (`blocks.tsx`) | Все продуктовые |
| Бенто | `Bento` (`blocks.tsx`, `src/product/bento.css`). Как Your brand (Борис, 21.12): три колонки, широкая + обычная, обычная + широкая (`wide`), зазор 20; плитки без общей рамки, на поле; в плитке заголовок, текст и под ними визуал — живая иллюстрация страницы (`visual`, стили у страницы: `src/mobile-app/brand.css`) или объект-рендер (`art`, 264 px по центру) | Mobile (Your brand), Retail (More than a terminal) |
| Карточки | `Cards` (`blocks.tsx`) | SSBT; Retail — только `?variant=b` |
| Local market с глобусом | `Local` (`blocks.tsx`); глобус `public/shared/globe.js`, `globe.css` | Sportsbook; глобус также на Home |
| Client cases | `SectionCases` (`src/Design.tsx`), `setupCases` (`src/sections.ts`), `src/shared/cases.css` | Home — карусель всех кейсов; продуктовые — один кейс по центру. На всех страницах за логотипом собственное фото кейса из `cases.json` (абстрактный живой спортивный кадр, Борис 21.12; на Home с того же дня), не рендер продукта: `setupCases({picture:'photo'})`; продуктовые выбирают кейс через `cases: {slug}` |
| FAQ (без надписи над заголовком) | `Faq` (`blocks.tsx`), `src/shared/faq.ts`, `faq.css` | Все |
| Contact: форма в три шага и благодарность, плашка Contact us внизу | `src/shared/contact.ts`, `contact.css`; `mountContactDock`. Шаг 1 — продукт, регион, лицензия; шаг 2 — имя, компания, должность, канал связи и контакт; шаг 3 — есть ли спортсбук, откуда узнали, сообщение (поля формы altenar.com, выбор — чипами). Шаги лежат в одной ячейке, высота формы и место кнопки не меняются. Отправки на сервер пока нет | Все |
| UI-панели в иллюстрациях | `Ui*` (`blocks.tsx`) | Продуктовые |

Блоки Home, которых нет на других страницах (Solutions, Partnership, Awards, News, Statement), живут в `src/premium` и `src/Design.tsx`. Если такой блок появится на второй странице, его выносят в общий компонент.
