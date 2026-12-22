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
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases.','клиентов.')+'</span>',count:1,slug:'golden-palace',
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
          lead={t('Native mobile app.','Нативное приложение.')} accent={t('The app players never close.','Игроки его не закрывают.')}
          body={t('The performance of a native app and the capabilities of a full sportsbook platform keep your brand at hand whenever players decide to bet.','Скорость нативного приложения и все возможности спортсбук-платформы: ваш бренд под рукой, когда игрок решает сделать ставку.')}
          tags={[{label:'iOS',glyph:'apple'},{label:'Android',glyph:'android'}]}
          ctas={[DEMO]}
          scene="mobile"
          code={CODE}
          proof={[
            {icon:DRAFT('fully-branded-interface'),text:t('Fully branded interface','Полностью ваш брендинг')},
            {icon:DRAFT('configurable-sportsbook-content'),text:t('Configurable sportsbook content','Настраиваемый контент спортсбука')},
            {icon:DRAFT('targeted-push-notifications'),text:t('Targeted push notifications','Таргетированные пуш-уведомления')},
          ]}
        />

        <BrandBento
          id="brand" eyebrow={t('Flexible platform','Гибкая платформа')} lead={t('Your brand.','Ваш бренд.')} accent={t('Your mobile sportsbook.','Ваш мобильный спортсбук.')}
          body={t('Your mobile application should give players another reason to recognise and choose your sportsbook. Customisation capabilities allow the app to be shaped around your brand identity, target audience and regional priorities.','Приложение должно давать игроку ещё один повод узнать и выбрать ваш спортсбук. Его можно настроить под фирменный стиль, аудиторию и приоритеты региона.')}
          tiles={[
            {title:t('Brand-specific design and visual styling','Фирменный дизайн и стиль'),body:t('Colours, fonts and visual style follow your brand guidelines on every screen.','Цвета, шрифты и визуальный стиль следуют вашему брендбуку на каждом экране.'),visual:'design',wide:true},
            {title:t('Customisable layouts and content priorities','Свои макеты и приоритеты контента'),body:t('Adapt layouts, content placement and promotional elements around your target audience and regional priorities, for a recognisable experience that reflects your positioning.','Раскладка, расположение контента и промо-элементов — под вашу аудиторию и приоритеты региона, чтобы приложение узнавалось и отражало позиционирование бренда.'),visual:'layout'},
            {title:t('Multilingual content','Многоязычный контент'),body:t('Offer the app in the languages your markets need.','Приложение на языках ваших рынков.'),visual:'languages'},
            {title:t('Market-relevant sportsbook configuration','Спортсбук под рынок'),body:t('Prioritise the sports, markets and features that matter in each region, in line with local preferences and your commercial objectives.','Вперёд выходят виды спорта, рынки и функции, важные в каждом регионе, — с учётом местных предпочтений и ваших коммерческих целей.'),visual:'markets',wide:true},
          ]}
        />

        <IntegrationBento
          id="integration" eyebrow={t('Integration','Интеграция')} lead={t('Fits your stack.','Работает в вашем стеке.')} accent={t('Or runs on ours.','Или в нашем.')}
          body={t('Get more value from the technology you already run. The app connects to your existing systems or launches as part of a full Altenar sportsbook deployment.','Получите больше от технологий, которые у вас уже есть. Приложение подключается к вашим системам или запускается в составе полного спортсбука Altenar.')}
          tiles={[
            {size:'wide',kind:'connect',visual:<Connect/>,title:t('Flexible API connections','Гибкие API-подключения'),body:t('Flexible API connections link the app to your existing PAM, sportsbook, casino and payment providers. Player accounts stay consistent across the app and your other digital channels.','Гибкие API-подключения связывают приложение с вашими PAM, спортсбуком, казино и платёжными провайдерами. Аккаунты игроков едины в приложении и в других цифровых каналах.')},
            {size:'tall',kind:'standalone',visual:<Standalone/>,title:t('Standalone or with the full platform','Отдельно или с платформой'),body:t('The app can operate as a focused mobile product or as part of a broader Altenar sportsbook deployment.','Приложение работает как самостоятельный мобильный продукт или как часть спортсбука Altenar.')},
            {size:'small',kind:'journey',visual:<Journey/>,title:t('One player journey across retail, mobile and web','Один путь игрока в рознице, вебе и приложении'),body:t('Shared player accounts and back office connect the app with your web sportsbook and retail outlets. Continuity between channels is maintained, and centralised control keeps sportsbook management coordinated.','Общие аккаунты игроков и бэк-офис связывают приложение с веб-спортсбуком и розничными точками. Путь игрока не рвётся между каналами, а централизованное управление делает работу спортсбука согласованной.')},
          ]}
          closing={t('Add Altenar’s web sportsbook and retail when you need them.','Подключите веб-спортсбук и ритейл Altenar, когда они понадобятся.')}
          chips={[
            {label:t('Web sportsbook','Веб-спортсбук'),icon:WEB_ICON},
            {label:t('Retail','Розница'),icon:symbol('building.2.fill')},
          ]}
        />

        <Tools
          pin id="player-experience" eyebrow={t('Player experience','Опыт игрока')} lead={t('Every market.','Любой рынок.')} accent={t('One tap away.','В одно касание.')} artFit="phone" screenSwitch="inner"
          items={[
            {nav:t('Mobile optimised','Под мобильные'),title:t('Quick to find. Quick to bet.','Быстро найти. Быстро поставить.'),body:t('The app is fast and responsive, so players discover events, explore markets and place their selections with ease.','Приложение работает быстро и отзывчиво: игрок легко находит события, изучает рынки и делает ставку.'),screen:<ScreenBrowse/>},
            {nav:t('Pre-match and live','Прематч и лайв'),title:t('Pre-match to live. One app.','От прематча до лайва. В одном приложении.'),body:t('Pre-match markets, live betting, bet placement and account management sit in one app, so players never switch channels.','Прематч, лайв, оформление ставки и управление аккаунтом в одном приложении — без переходов между каналами.'),screen:<ScreenLive/>},
            {nav:t('Push notifications','Пуш-уведомления'),title:t('Bring players back','Возвращайте игроков'),body:t('Targeted push notifications highlight events, live betting opportunities, personalised content and promotions. You stay in touch with players and rely less on them returning to your website on their own.','Таргетированные пуши напоминают о событиях, лайв-ставках, персональном контенте и акциях. Вы остаётесь на связи с игроками и меньше зависите от того, вернутся ли они на сайт сами.'),screen:<ScreenPush/>},
          ]}
        />

        <Benefits
          id="launch" eyebrow={t('Launch and compliance','Запуск и комплаенс')} lead={t('Ready for the stores.','Готово к сторам.')} accent={t('Ready for regulators.','Готово к регуляторам.')}
          body={t('Launching a native application involves more than developing the product. Operators also need to navigate distribution requirements, application updates and ongoing maintenance.','Запустить нативное приложение — это больше, чем разработать его. Нужно пройти требования сторов, выпускать обновления и поддерживать продукт.')}
          items={[
            {icon:DRAFT('secure-by-design'),title:t('Secure by design','Безопасность по умолчанию'),body:t('Passcodes, fingerprint recognition and Face ID keep player accounts secure without slowing players down. A smooth, safe sign-in helps your brand build trust and keep players coming back.','Код-пароль, отпечаток пальца и Face ID защищают аккаунт и не замедляют игрока. Быстрый и безопасный вход укрепляет доверие к бренду и помогает удерживать игроков.')},
            {icon:DRAFT('licensed-markets'),title:t('Licensed markets','Лицензированные рынки'),body:t('Set geo-restriction and responsible gaming information for each licensed market. The app supports the requirements of different licensed markets and is ready when your brand expands into new ones.','Геоограничения и информация об ответственной игре настраиваются для каждого лицензированного рынка. Приложение поддерживает требования разных рынков и готово к выходу бренда на новые.')},
            {icon:DRAFT('app-store-and-google-play'),title:t('App Store and Google Play','App Store и Google Play'),body:t('Altenar supports the technical and product requirements for publishing a betting app on the App Store and Google Play.','Altenar помогает выполнить технические и продуктовые требования для публикации беттинг-приложения в App Store и Google Play.')},
            {icon:DRAFT('updates'),title:t('Updates','Обновления'),body:t('Version notifications tell players when a new version is available, so more of them use the latest features and improvements.','Уведомления о версиях сообщают игроку, что вышло обновление, — и больше игроков пользуются новыми функциями и улучшениями.')},
            {icon:DRAFT('integration-and-launch'),title:t('Integration and launch','Интеграция и запуск'),body:t('Altenar’s product and technical teams support integration, configuration and launch around your existing infrastructure.','Продуктовая и техническая команды Altenar помогают с интеграцией, настройкой и запуском на вашей инфраструктуре.')},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview.','функций.')} shell="light"
          groups={[
            {label:t('Betting','Ставки'),items:[
              {icon:DRAFT('pre-match-markets'),title:t('Pre-match markets','Прематч'),text:t('Markets across sports and competitions before kick-off, prioritised for each region.','Рынки по видам спорта и турнирам до начала матча — с приоритетами под каждый регион.')},
              {icon:DRAFT('live-betting'),title:t('Live betting','Лайв'),text:t('Bet in play as the action unfolds, in the same app as pre-match.','Ставки по ходу матча — в том же приложении, что и прематч.')},
              {icon:DRAFT('quick-bet-placement'),title:t('Quick bet placement','Быстрая ставка'),text:t('Place selections in a few taps, with flows optimised for a mobile screen.','Ставка в несколько касаний — сценарии оптимизированы под мобильный экран.')},
              {icon:DRAFT('fast-navigation'),title:t('Fast navigation','Удобная навигация'),text:t('Fast, responsive navigation helps players find events and markets quickly on a small screen.','Быстрая отзывчивая навигация помогает быстро найти события и рынки на маленьком экране.')},
              {icon:DRAFT('local-priorities'),title:t('Local priorities','Местные приоритеты'),text:t('Put the sports, markets and features each region follows first, in line with your commercial goals.','Виды спорта, рынки и функции, важные для региона, — первыми, в соответствии с вашими коммерческими целями.')},
            ]},
            {label:t('Push notifications','Пуш-уведомления'),items:[
              {icon:DRAFT('upcoming-and-live-events'),title:t('Upcoming and live events','Ближайшие и лайв-события'),text:t('Remind players about upcoming and live matches they follow, and bring them back in time to bet.','Напоминайте о предстоящих и идущих матчах, за которыми следит игрок, — и он вернётся вовремя, чтобы поставить.')},
              {icon:DRAFT('betting-opportunities'),title:t('Betting opportunities','Возможности для ставок'),text:t('Point players to relevant markets and live betting opportunities on the events they care about.','Подсказывайте игроку подходящие рынки и лайв-ставки на интересные ему события.')},
              {icon:DRAFT('personalised-content'),title:t('Personalised content','Персональный контент'),text:t('Send sportsbook content based on each player’s interests instead of one message for everyone.','Персональный контент спортсбука по интересам игрока вместо одного сообщения для всех.')},
              {icon:ICON('rewards'),title:t('Promotions and offers','Акции и предложения'),text:t('Deliver promotional campaigns and offers straight to the lock screen.','Акции и предложения приходят прямо на экран блокировки.')},
              {icon:DRAFT('account-information'),title:t('Account information','Информация по аккаунту'),text:t('Keep players informed about important account information without waiting for their next visit.','Важная информация об аккаунте доходит до игрока, не дожидаясь его следующего визита.')},
              {icon:DRAFT('app-updates'),title:t('App updates','Обновления приложения'),text:t('Tell players about new features and app versions as soon as they are released.','Сообщайте о новых функциях и версиях приложения сразу после выхода.')},
            ]},
            {label:t('Account and security','Аккаунт и безопасность'),items:[
              {icon:DRAFT('player-account-access'),title:t('Player account access','Доступ к аккаунту'),text:t('Balance, bets and account settings are available inside the app, without switching to the website.','Баланс, ставки и настройки аккаунта — прямо в приложении, без перехода на сайт.')},
              {icon:DRAFT('passcode-login'),title:t('Passcode login','Вход по код-паролю'),text:t('Players sign in quickly and securely with a passcode instead of typing a password each time.','Быстрый и безопасный вход по код-паролю — без ввода пароля каждый раз.')},
              {icon:DRAFT('fingerprint-and-face-id'),title:t('Fingerprint and Face ID','Отпечаток и Face ID'),text:t('Biometric login with fingerprint recognition or Face ID on supported devices.','Биометрический вход по отпечатку пальца или Face ID на поддерживаемых устройствах.')},
              {icon:DRAFT('geo-restriction'),title:t('Geo-restriction','Геоограничения'),text:t('Limit access by location to support the requirements of each licensed market.','Ограничение доступа по геолокации под требования каждого лицензированного рынка.')},
              {icon:DRAFT('responsible-gaming'),title:t('Responsible gaming','Ответственная игра'),text:t('Show responsible gaming information set up for each market you operate in.','Информация об ответственной игре настраивается для каждого рынка.')},
              {icon:DRAFT('pam-integration'),title:t('PAM integration','Интеграция с PAM'),text:t('Connect the app to your existing PAM, payment and account systems.','Приложение подключается к вашим PAM, платёжным системам и системам аккаунтов.')},
            ]},
            {label:t('Branding','Брендинг'),items:[
              {icon:DRAFT('visual-styling'),title:t('Visual styling','Визуальный стиль'),text:t('Your colours, fonts and visual style on every screen of the app.','Ваши цвета, шрифты и визуальный стиль на каждом экране приложения.')},
              {icon:ICON('management'),title:t('Custom layouts','Свои макеты'),text:t('Arrange layouts and screens around your target audience and regional priorities.','Раскладка и экраны под вашу аудиторию и приоритеты регионов.')},
              {icon:DRAFT('content-placement'),title:t('Content placement','Расстановка контента'),text:t('Decide which sports, events and promotions players see first.','Решайте, какие виды спорта, события и акции игрок видит первыми.')},
              {icon:DRAFT('promotional-elements'),title:t('Promotional elements','Промо-элементы'),text:t('Place promotional elements and offers in the app where players will notice them.','Промо-элементы и предложения — там, где игрок их заметит.')},
              {icon:DRAFT('multilingual-content'),title:t('Multilingual content','Многоязычность'),text:t('Offer the interface and content in the languages your markets need.','Интерфейс и контент на языках ваших рынков.')},
              {icon:DRAFT('casino-and-payments'),title:t('Casino and payments','Казино и платежи'),text:t('Integrate your existing casino and payment products into the app.','Подключите к приложению ваши продукты казино и платежей.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы?')} accent={t('Answers.','Ответы.')} items={[
        {q:t('How do players get updates?','Как игроки получают обновления?'),a:t('Through the App Store and Google Play. Version notifications tell players when a new version is available.','Через App Store и Google Play. Уведомления о версиях сообщают, что вышло обновление.')},
        {q:t('What can push notifications be used for?','Для чего можно использовать пуш-уведомления?'),a:t('Upcoming and live events, relevant markets, personalised content, promotions, account information and app updates.','Ближайшие и лайв-события, подходящие рынки, персональный контент, акции, информация по аккаунту и обновления приложения.')},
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
