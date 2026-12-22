// Native Mobile App, rebuilt for Boris's comments of 18 December on Figma ALTENAR.COM · Redesign › Boris › Product
// Mobile (10112:64168): the approved EN and RU copy (16 December) with the expanded texts, blocks in the Figma order.
//   hero               → Hero: phones (28% smaller) with themed objects behind them, mono lines on the sides, the sub line
//   brand              → BrandBento (brand.tsx): four tiles, Apple-style bento (Boris 18.12); no frame, tiles span the side field (21.12)
//   integration        → IntegrationBento as on AGP (Boris 21.12): three tiles with live visuals (integration.tsx), the summary as the lead
//   player-experience  → Tools with the phone: an HTML app screen per step (17.12; phone-player.webp has generated text)
//   launch             → Benefits: five rows that slide in with the scroll, as AGP (2052961456)
//   features           → Features in light glass, four tabs (2052977568, 2052961705)
// Experience: the phone fades up and stays; only the interface inside it changes with the scroll (screens.tsx and screens.css,
// Tools with screenSwitch="inner"; experience.css fades the phone up; Boris 18.12 cancelled the flight).
// Client cases (two, the carousel as on AGP: 2052962089), FAQ («Questions? Answers.»), Contact with Mobile App chosen;
// menu and footer are shared. English and Russian (?lang=ru). Items that wait for product data stay off the page.
import '../shared/font-trial';
import {useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {mountMobileScene} from './hero-scene';
import {Hero,IntegrationBento,Tools,Benefits,Features,Faq,symbol,WEB_ICON} from '../product/blocks';
import {Connect,Standalone,Journey} from './integration';
import {BrandBento} from './brand';
import {ScreenBrowse,ScreenLive,ScreenPush} from './screens';
import './experience.css';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

// Icons: the accepted ones (lab/features) and, until Boris picks, the lab's candidate for the tile.
const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/mobile/${name}.svg`;
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// Mono lines on the hero's sides: neutral demo lines (refs.md), no endpoints, intervals or figures.
const CODE=[
  ['$ app build --target ios,android','BUILD ........ OK'],
  ['theme.accent = brand.primary','theme.font   = brand.typeface'],
  ['push.send({','  segment: "live_fans",','  topic: "kick_off"','})'],
  ['auth: FACE_ID   ✔','auth: PASSCODE  ✔'],
  ['geo.check(licence) → ALLOWED'],
  ['locale: "pt-BR" ✔','locale: "es-ES" ✔'],
  ['release → App Store · Google Play'],
];

function Page(){
  useLayoutEffect(()=>{
    mountMobileScene(); // the hero scene from Boris's prototype (21.12), before the page wiring
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'golden-palace',
        tags:{'golden-palace':[t('Case','Кейс'),t('Localised UX','Локализованный UX')]}},
      languages:true,
    });
    // Experience: the phone fades up once as the section comes in and then stays (the stage is pinned); only its screens change.
    const phone=document.querySelector<HTMLElement>('#player-experience .rd-art');
    if(phone)new IntersectionObserver((entries,io)=>{if(entries.some(e=>e.isIntersecting)){phone.dataset.in='';io.disconnect();}},{threshold:.2}).observe(phone);
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="mobile-app">
        <Hero
          eyebrow={t('Product','Продукт')}
          lead={t('Native mobile app.','Нативное приложение.')} accent={t('The app players never close.','Которое не закрывают.')}
          body={t('The performance of a native app and the capabilities of a full sportsbook platform keep your brand at hand whenever players decide to bet.','Нативное приложение работает быстро и даёт все возможности спортсбука. Ваш бренд всегда под рукой, когда игрок решает поставить.')}
          tags={[{label:'iOS',glyph:'apple'},{label:'Android',glyph:'android'}]}
          ctas={[DEMO]}
          scene="mobile"
          code={CODE}
          proof={[
            {icon:DRAFT('fully-branded-interface'),text:t('Fully branded interface','Интерфейс под ваш бренд')},
            {icon:DRAFT('configurable-sportsbook-content'),text:t('Configurable sportsbook content','Гибкая настройка контента')},
            {icon:DRAFT('targeted-push-notifications'),text:t('Targeted push notifications','Таргетированные пуш-уведомления')},
          ]}
        />

        <BrandBento
          id="brand" eyebrow={t('Flexible platform','Гибкая платформа')} lead={t('Your brand.','Ваш бренд.')} accent={t('Your mobile sportsbook.','Ваш мобильный спортсбук.')}
          body={t('Your mobile application should give players another reason to recognise and choose your sportsbook. Customisation capabilities allow the app to be shaped around your brand identity, target audience and regional priorities.','Приложение должно выделять ваш спортсбук и давать игроку ещё один повод выбрать именно его. Настройте его под фирменный стиль, аудиторию и приоритеты региона.')}
          tiles={[
            {title:t('Brand-specific design and visual styling','Фирменный дизайн и стиль'),body:t('Colours, fonts and visual style follow your brand guidelines on every screen.','Цвета, шрифты и визуальный стиль на каждом экране соответствуют вашему брендбуку.'),visual:'design',wide:true},
            {title:t('Customisable layouts and content priorities','Компоновка и приоритеты контента'),body:t('Adapt layouts, content placement and promotional elements around your target audience and regional priorities, for a recognisable experience that reflects your positioning.','Расставьте блоки, контент и промо под свою аудиторию и регион. Приложение останется узнаваемым и покажет, чем ваш бренд отличается от других.'),visual:'layout'},
            {title:t('Multilingual content','Многоязычный контент'),body:t('Offer the app in the languages your markets need.','Приложение на тех языках, которые нужны вашим рынкам.'),visual:'languages'},
            {title:t('Market-relevant sportsbook configuration','Настройка под рынок'),body:t('Prioritise the sports, markets and features that matter in each region, in line with local preferences and your commercial objectives.','В каждом регионе на первый план выходят свои виды спорта, ставки и функции. Настройте их под местные предпочтения и свои коммерческие цели.'),visual:'markets',wide:true},
          ]}
        />

        <IntegrationBento
          id="integration" eyebrow={t('Integration','Интеграция')} lead={t('Fits your stack.','Встроится в ваш стек.')} accent={t('Or runs on ours.','Или запустится на нашем.')}
          body={t('Get more value from the technology you already run. The app connects to your existing systems or launches as part of a full Altenar sportsbook deployment.','Сохраните то, что уже работает: приложение подключается к вашим системам. Или запустите его вместе с полным спортсбуком Altenar.')}
          tiles={[
            {size:'wide',kind:'connect',visual:<Connect/>,title:t('Flexible API connections','Подключение по API'),body:t('Flexible API connections link the app to your existing PAM, sportsbook, casino and payment providers. Player accounts stay consistent across the app and your other digital channels.','Приложение подключается по API к вашим PAM, спортсбуку, казино и платёжным провайдерам. Аккаунт игрока остаётся единым в приложении и других цифровых каналах.')},
            {size:'tall',kind:'standalone',visual:<Standalone/>,title:t('Standalone or with the full platform','Отдельно или вместе с платформой'),body:t('The app can operate as a focused mobile product or as part of a broader Altenar sportsbook deployment.','Приложение можно запустить как самостоятельный мобильный продукт или как часть спортсбука Altenar.')},
            {size:'small',kind:'journey',visual:<Journey/>,title:t('One player journey across retail, mobile and web','Один аккаунт в рознице, вебе и приложении'),body:t('Shared player accounts and back office connect the app with your web sportsbook and retail outlets. Continuity between channels is maintained, and centralised control keeps sportsbook management coordinated.','Общие аккаунты и бэк-офис связывают приложение с веб-спортсбуком и розничными точками. Игрок свободно переходит между каналами, а вы управляете всем спортсбуком централизованно.')},
          ]}
          closing={t('Add Altenar’s web sportsbook and retail when you need them.','Веб-спортсбук и розницу Altenar можно подключить позже, когда они понадобятся.')}
          chips={[
            {label:t('Web sportsbook','Веб-спортсбук'),icon:WEB_ICON},
            {label:t('Retail','Розница'),icon:symbol('building.2.fill')},
          ]}
        />

        <Tools
          pin id="player-experience" eyebrow={t('Player experience','Для игрока')} lead={t('Every market.','Вся линия.')} accent={t('One tap away.','В одно касание.')} artFit="phone" screenSwitch="inner"
          items={[
            {nav:t('Mobile optimised','Сделано для смартфона'),title:t('Quick to find. Quick to bet.','Быстро нашёл. Быстро поставил.'),body:t('The app is fast and responsive, so players discover events, explore markets and place their selections with ease.','Приложение быстро откликается, поэтому игрок легко находит матчи, смотрит роспись и собирает ставку.'),screen:<ScreenBrowse/>},
            {nav:t('Pre-match and live','Прематч и лайв'),title:t('Pre-match to live. One app.','Прематч и лайв в одном приложении.'),body:t('Pre-match markets, live betting, bet placement and account management sit in one app, so players never switch channels.','Прематч, лайв, оформление ставок и управление аккаунтом собраны в одном приложении. Переключаться между каналами не приходится.'),screen:<ScreenLive/>},
            {nav:t('Push notifications','Пуш-уведомления'),title:t('Bring players back','Возвращайте игроков'),body:t('Targeted push notifications highlight events, live betting opportunities, personalised content and promotions. You stay in touch with players and rely less on them returning to your website on their own.','Таргетированные пуши напоминают о матчах, лайв-ставках, персональных подборках и акциях. Вы сами возвращаете игроков и меньше зависите от того, вспомнят ли они о сайте.'),screen:<ScreenPush/>},
          ]}
        />

        <Benefits
          id="launch" eyebrow={t('Launch and compliance','Запуск и комплаенс')} lead={t('Ready for the stores.','Готово для сторов.')} accent={t('Ready for regulators.','И для регуляторов.')}
          body={t('Launching a native application involves more than developing the product. Operators also need to navigate distribution requirements, application updates and ongoing maintenance.','Разработать нативное приложение мало. Нужно выполнить требования сторов, выпускать обновления и постоянно поддерживать продукт.')}
          items={[
            {icon:DRAFT('secure-by-design'),title:t('Secure by design','Безопасность по умолчанию'),body:t('Passcodes, fingerprint recognition and Face ID keep player accounts secure without slowing players down. A smooth, safe sign-in helps your brand build trust and keep players coming back.','Код-пароль, отпечаток пальца и Face ID защищают аккаунт и не отнимают времени. Быстрый и безопасный вход укрепляет доверие к бренду, и игроки возвращаются.')},
            {icon:DRAFT('licensed-markets'),title:t('Licensed markets','Лицензированные рынки'),body:t('Set geo-restriction and responsible gaming information for each licensed market. The app supports the requirements of different licensed markets and is ready when your brand expands into new ones.','Для каждого лицензированного рынка настраиваются геоограничения и информация об ответственной игре. Приложение учитывает требования разных юрисдикций и готово к выходу на новые рынки.')},
            {icon:DRAFT('app-store-and-google-play'),title:t('App Store and Google Play','App Store и Google Play'),body:t('Altenar supports the technical and product requirements for publishing a betting app on the App Store and Google Play.','Altenar помогает выполнить технические и продуктовые требования App Store и Google Play к приложениям для ставок.')},
            {icon:DRAFT('updates'),title:t('Updates','Обновления'),body:t('Version notifications tell players when a new version is available, so more of them use the latest features and improvements.','Когда выходит новая версия, игрок получает уведомление. Так больше людей пользуются свежими функциями и улучшениями.')},
            {icon:DRAFT('integration-and-launch'),title:t('Integration and launch','Интеграция и запуск'),body:t('Altenar’s product and technical teams support integration, configuration and launch around your existing infrastructure.','Продуктовая и техническая команды Altenar помогают с интеграцией, настройкой и запуском с учётом вашей инфраструктуры.')},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Betting','Ставки'),items:[
              {icon:DRAFT('pre-match-markets'),title:t('Pre-match markets','Прематч'),text:t('Markets across sports and competitions before kick-off, prioritised for each region.','Роспись по видам спорта и турнирам до начала матча, с приоритетами для каждого региона.')},
              {icon:DRAFT('live-betting'),title:t('Live betting','Лайв'),text:t('Bet in play as the action unfolds, in the same app as pre-match.','Ставки по ходу матча в том же приложении, что и прематч.')},
              {icon:DRAFT('quick-bet-placement'),title:t('Quick bet placement','Быстрая ставка'),text:t('Place selections in a few taps, with flows optimised for a mobile screen.','Ставка оформляется в несколько касаний, всё продумано для мобильного экрана.')},
              {icon:DRAFT('fast-navigation'),title:t('Fast navigation','Удобная навигация'),text:t('Fast, responsive navigation helps players find events and markets quickly on a small screen.','Навигация быстро откликается и помогает найти нужный матч или рынок даже на небольшом экране.')},
              {icon:DRAFT('local-priorities'),title:t('Local priorities','Местные приоритеты'),text:t('Put the sports, markets and features each region follows first, in line with your commercial goals.','Поднимайте наверх виды спорта, рынки и функции, которые популярны в регионе и важны для ваших коммерческих целей.')},
            ]},
            {label:t('Push notifications','Пуш-уведомления'),items:[
              {icon:DRAFT('upcoming-and-live-events'),title:t('Upcoming and live events','Предстоящие и лайв-матчи'),text:t('Remind players about upcoming and live matches they follow, and bring them back in time to bet.','Напоминайте о предстоящих и идущих матчах, за которыми следит игрок, чтобы он успел поставить.')},
              {icon:DRAFT('betting-opportunities'),title:t('Betting opportunities','Идеи для ставок'),text:t('Point players to relevant markets and live betting opportunities on the events they care about.','Подсказывайте рынки и лайв-ставки на события, которые интересны игроку.')},
              {icon:DRAFT('personalised-content'),title:t('Personalised content','Персональный контент'),text:t('Send sportsbook content based on each player’s interests instead of one message for everyone.','Отправляйте подборки по интересам игрока вместо одной рассылки на всех.')},
              {icon:ICON('rewards'),title:t('Promotions and offers','Акции и предложения'),text:t('Deliver promotional campaigns and offers straight to the lock screen.','Акции и предложения приходят прямо на экран блокировки.')},
              {icon:DRAFT('account-information'),title:t('Account information','Уведомления об аккаунте'),text:t('Keep players informed about important account information without waiting for their next visit.','Сообщайте важное об аккаунте сразу, не дожидаясь, пока игрок зайдёт сам.')},
              {icon:DRAFT('app-updates'),title:t('App updates','Обновления приложения'),text:t('Tell players about new features and app versions as soon as they are released.','Рассказывайте о новых функциях и версиях приложения сразу после выхода.')},
            ]},
            {label:t('Account and security','Аккаунт и безопасность'),items:[
              {icon:DRAFT('player-account-access'),title:t('Player account access','Доступ к аккаунту'),text:t('Balance, bets and account settings are available inside the app, without switching to the website.','Баланс, ставки и настройки аккаунта доступны прямо в приложении, без перехода на сайт.')},
              {icon:DRAFT('passcode-login'),title:t('Passcode login','Вход по код-паролю'),text:t('Players sign in quickly and securely with a passcode instead of typing a password each time.','Игрок входит быстро и безопасно и не вводит пароль каждый раз.')},
              {icon:DRAFT('fingerprint-and-face-id'),title:t('Fingerprint and Face ID','Отпечаток и Face ID'),text:t('Biometric login with fingerprint recognition or Face ID on supported devices.','Вход по отпечатку пальца или Face ID на устройствах с поддержкой биометрии.')},
              {icon:DRAFT('geo-restriction'),title:t('Geo-restriction','Геоограничения'),text:t('Limit access by location to support the requirements of each licensed market.','Ограничивайте доступ по геолокации в соответствии с требованиями каждого лицензированного рынка.')},
              {icon:DRAFT('responsible-gaming'),title:t('Responsible gaming','Ответственная игра'),text:t('Show responsible gaming information set up for each market you operate in.','Показывайте информацию об ответственной игре, настроенную под каждый ваш рынок.')},
              {icon:DRAFT('pam-integration'),title:t('PAM integration','Интеграция с PAM'),text:t('Connect the app to your existing PAM, payment and account systems.','Подключите приложение к своему PAM, платёжной системе и системе аккаунтов.')},
            ]},
            {label:t('Branding','Брендинг'),items:[
              {icon:DRAFT('visual-styling'),title:t('Visual styling','Визуальный стиль'),text:t('Your colours, fonts and visual style on every screen of the app.','Ваши цвета, шрифты и визуальный стиль на каждом экране.')},
              {icon:ICON('management'),title:t('Custom layouts','Компоновка экранов'),text:t('Arrange layouts and screens around your target audience and regional priorities.','Располагайте блоки и экраны под свою аудиторию и приоритеты региона.')},
              {icon:DRAFT('content-placement'),title:t('Content placement','Размещение контента'),text:t('Decide which sports, events and promotions players see first.','Решайте, какие виды спорта, события и акции игрок видит первыми.')},
              {icon:DRAFT('promotional-elements'),title:t('Promotional elements','Промоблоки'),text:t('Place promotional elements and offers in the app where players will notice them.','Размещайте акции и предложения там, где игрок их заметит.')},
              {icon:DRAFT('multilingual-content'),title:t('Multilingual content','Многоязычный контент'),text:t('Offer the interface and content in the languages your markets need.','Интерфейс и контент на тех языках, которые нужны вашим рынкам.')},
              {icon:DRAFT('casino-and-payments'),title:t('Casino and payments','Казино и платежи'),text:t('Integrate your existing casino and payment products into the app.','Подключите к приложению своё казино и платёжные сервисы.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} items={[
        {q:t('How do players get updates?','Как игроки получают обновления?'),a:t('Through the App Store and Google Play. Version notifications tell players when a new version is available.','Через App Store и Google Play. Когда выходит новая версия, игрок получает уведомление.')},
        {q:t('What can push notifications be used for?','О чём можно сообщать в пушах?'),a:t('Upcoming and live events, relevant markets, personalised content, promotions, account information and app updates.','О предстоящих и лайв-матчах, подходящих рынках, персональных подборках, акциях, изменениях в аккаунте и обновлениях приложения.')},
        {q:t('Which login methods are supported?','Какие способы входа поддерживаются?'),a:t('Passcodes, fingerprint recognition and Face ID.','Код-пароль, отпечаток пальца и Face ID.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Mobile App"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
