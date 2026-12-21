// Retail Sportsbook (solution), built for Figma ALTENAR.COM · Redesign › Retail (9911:9276, RU 9912:13244) and the rules of
// 18 December: the approved EN and RU copy (16 December) with the expanded texts, on the shared product blocks.
//   hero        → Hero artFit="square" as on /Sportsbook/: one tile, the self-service terminals (Boris 21.12, instead of the
//                 six trays from Home), under the CTA with the strip over its lower part; no code lines unless ?code
//   platform    → variant A (default): Accordion stack as /Sportsbook/'s «Engage players» (Boris 21.12): the five components
//                 as a list beside a stack of five trays, docked, collapsed at rest and spread on hover. The trays stand in for
//                 now («для наглядности»), from Home's Retail tile; Central control has no SSBT link in this block.
//                 variant B (?variant=b): a compact bento of the same five with their objects. Boris 17.12: «нужно самим варианты накидать»
//   local       → TabSteps: one card, mono tabs, the tab's lead on the left and three points with icons on the right (Figma 10265:76645, 21.12)
//   behind      → Bento: four tiles with objects, wide + normal, normal + wide, as Mobile App «Your brand» (Boris 21.12)
//   features    → Features in light glass, four tabs; payment items waiting for product data stay off the page
// Client cases (Belgium, Colombia), FAQ, Contact with Retail / Land-based chosen; menu and footer are shared.
// English and Russian (?lang=ru): Contact, menu and footer stay English.
import '../shared/font-trial';
import {useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {ssbtMonitoringUrl} from '../shared/routes';
import {Hero,Accordion,Cards,Bento,TabSteps,Features,Faq} from '../product/blocks';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
// Solar Icon Set (Bold) by 480 Design, CC BY 4.0 — the icons of the Figma UI kit (Home page › ui-kit__icons-solid).
const SOLAR=(name:string)=>`/shared/solar/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/retail/${name}.svg`;
// Platform objects: standalone, no tray or people (round 1, 2.2; Figma wip-illustrations 10172:16805–16808, 10173:16806).
const OBJECT=(name:string)=>`/retail/platform-${name}.webp`;
const query=new URLSearchParams(location.search);
const VARIANT_B=query.get('variant')==='b';
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// The five components of the retail platform (copy.js «Retail platform»), each with its own standalone object.
const SSBT_LINK={label:t('SSBT Monitoring Software →','Мониторинг SSBT →'),href:ssbtMonitoringUrl};
const COMPONENTS=[
  {title:t('Self-service betting terminals','Терминалы самообслуживания'),body:t('Touchscreen kiosks let players browse markets, place bets, print betslips and track their bets independently. Configurable hardware fits casinos, betting shops and other retail venues.','На сенсорном киоске игрок сам выбирает рынки, делает ставки, печатает купоны и следит за ставками. Конфигурация железа подходит для казино, букмекерских точек и других площадок.'),art:OBJECT('terminal')},
  {title:t('Reporting and visibility','Отчёты и прозрачность'),body:t('Integrated transaction records and reporting across every outlet give you a clear view of retail activity.','Учёт транзакций и отчёты по всем точкам дают полную картину розничного бизнеса.'),art:OBJECT('reporting')},
  {title:t('Cashier solutions','Кассовые решения'),body:t('Speed up bet placement and player registration at counter-led outlets with an integrated cashier system.','Интегрированная касса ускоряет приём ставок и регистрацию игроков в точках с кассиром.'),art:OBJECT('cashier')},
  {title:t('Agent networks','Агентские сети'),body:t('Structure your retail network with business hierarchies and role-based permissions, and extend account services through agents.','Иерархия и права доступа по ролям выстраивают структуру сети, а агенты обслуживают счета игроков.'),art:OBJECT('agents')},
  {title:t('Central control','Управление из центра'),body:t('Update, monitor and configure terminals remotely, and manage promotional content and operating parameters without an on-site visit for every change.','Обновляйте, отслеживайте и настраивайте терминалы удалённо, управляйте промо-контентом и параметрами работы — без выезда на точку ради каждого изменения.'),art:OBJECT('control'),link:SSBT_LINK},
];
// The same five as a stack (variant A): a tray each, in the list's order, with its outline for docking (px of the 1400 render:
// left and right edge, the top of the side and the bottom at the front corner).
const TRAY=(name:string)=>`/retail/stack-${name}.webp`;
const STACK:{art:string;tray:[number,number,number,number]}[]=[
  {art:TRAY('terminals'),tray:[55,1363,1093,1209]},
  {art:TRAY('payments'),tray:[59,1368,1123,1230]},
  {art:TRAY('cashier'),tray:[60,1359,1028,1199]},
  {art:TRAY('agents'),tray:[55,1364,1092,1209]},
  {art:TRAY('control'),tray:[55,1363,1093,1209]},
];
const PLATFORM_HEAD={eyebrow:t('Retail platform','Розничная платформа'),lead:t('One sportsbook.','Один спортсбук.'),accent:t('Every point of sale.','Каждая точка продаж.'),
  body:t('Run terminals, counters and agent networks from one platform, and see every outlet in one back office.','Терминалы, кассы и агентские сети работают на одной платформе, а все точки видны в одном бэк-офисе.')};

// Mono lines, off by default on this solution page (brief): shown with ?code for Boris to compare.
const CODE=query.has('code')?[
  ['SHOP_018   OPEN','SHOP_022   OPEN','SHOP_031   CLOSED'],
  ['[TERMINAL] BETSLIP  PRINTED','[CASHIER]  WAGER    CONFIRMED'],
  ['agent.network("north")','  .outlets()'],
  ['OTA  UPDATE  APPLIED ✔'],
  ['code.lookup("7XK2")','→ selections: ready'],
  ['report.outlets("today")'],
]:undefined;

function Page(){
  useLayoutEffect(()=>{
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases.','клиентов.')+'</span>',count:1,slug:'golden-palace'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="retail">
        <Hero
          eyebrow={t('Solution','Решение')}
          lead={t('Retail sportsbook.','Розничный спортсбук.')} accent={t('For connected operations.','Офлайн и онлайн вместе.')}
          body={t('Bring self-service terminals, cashier betting and your digital sportsbook together on one platform, with a consistent experience at every touchpoint. Designed for retail-only and omnichannel operations.','Терминалы самообслуживания, кассы и онлайн-спортсбук на одной платформе — с единым опытом игрока в каждой точке контакта. Подходит и для чистой розницы, и для омниканала.')}
          ctas={[DEMO]}
          art="/retail/hero-terminals.webp" artFit="square"
          code={CODE}
          proof={[
            {icon:DRAFT('terminals-and-cashier-solutions'),text:t('Self-service terminals and cashier solutions','Терминалы самообслуживания и кассы')},
            {icon:DRAFT('central-control-across-every-venue'),text:t('Central control across every venue','Управление всеми точками из центра')},
            {icon:DRAFT('monitoring-and-support'),text:t('24/7 monitoring and support','Мониторинг и поддержка 24/7')},
          ]}
        />

        {VARIANT_B
          ?<Cards id="platform" {...PLATFORM_HEAD} rows={[
              [{...COMPONENTS[0],span:2},COMPONENTS[1]],
              [COMPONENTS[2],COMPONENTS[3],COMPONENTS[4]],
            ]}/>
          :<Accordion id="platform" stack {...PLATFORM_HEAD}
              items={COMPONENTS.map(({title,body},i)=>({title,body,...STACK[i]}))}/>}

        <TabSteps
          id="local" eyebrow={t('Local market','Локальный рынок')} lead={t('Connected retail betting.','Розничные ставки.')} accent={t('Built for every market.','Под любой рынок.')}
          body={t('No two retail markets are the same. Venue types, betting habits and regulation all shape how your business runs.','Розничные рынки не похожи друг на друга. Тип площадок, привычки игроков и регуляторика определяют, как работает ваш бизнес.')}
          tabs={[
            {label:t('Player journey','Путь игрока'),title:t('One player journey across channels','Один путь игрока во всех каналах'),
              body:t('Digital convenience combines with in-store service. Players get a simple, frictionless way to place their bets, from the first selection to the official betslip.','Удобство онлайна и сервис в точке вместе. Игрок проходит путь от первого выбора до официального купона просто и без лишних шагов.'),
              items:[
                {icon:SOLAR('wallet-money'),title:t('Device or self-service terminal','Телефон или терминал'),body:t('Players prepare their selections on their own device or at a self-service terminal.','Игрок собирает ставку на своём телефоне или на терминале самообслуживания.')},
                {icon:SOLAR('link'),title:t('Cashier confirms','Кассир подтверждает'),body:t('The cashier retrieves the selections by short code or barcode and confirms the wager.','Кассир находит ставку по короткому коду или штрихкоду и подтверждает её.')},
                {icon:SOLAR('users-group-rounded'),title:t('Betslip issued','Купон выдан'),body:t('The official betslip is printed and handed to the player.','Официальный купон печатается и выдаётся игроку.')},
              ]},
            {label:t('Local set-up','Настройка под рынок'),title:t('Set up for local demand','Под местный спрос'),
              body:t('Our team adapts the technology to regional demand and keeps every location in line with local regulation.','Наша команда адаптирует технологию под региональный спрос и следит, чтобы каждая точка соответствовала местным правилам.'),
              items:[
                {icon:SOLAR('map-point'),title:t('Venue type','Тип площадки'),body:t('Casinos, betting shops and other venues each get the terminal and cashier set-up that suits them.','Казино, букмекерские точки и другие площадки получают подходящую конфигурацию терминалов и касс.')},
                {icon:SOLAR('global'),title:t('Local habits','Местные привычки'),body:t('Adjust languages, printouts and operating hours to the habits and preferred betting formats of each location.','Языки, печать купонов и часы работы — под привычки и любимые форматы ставок на каждой точке.')},
                {icon:SOLAR('shield-check'),title:t('Local rules','Местные правила'),body:t('Set limits and terminal settings per location to stay in line with regulation.','Лимиты и настройки терминалов задаются по точкам в соответствии с регуляторикой.')},
              ]},
            {label:t('Operating model','Модель работы'),title:t('Retail-only or omnichannel','Только розница или омниканал'),
              body:t('Choose the model that fits today, with a partner ready for the next stage of your growth.','Выберите модель, которая подходит сейчас, — с партнёром, готовым к следующему этапу роста.'),
              items:[
                {icon:SOLAR('shop'),title:t('Retail only','Только розница'),body:t('Terminals and cashier betting on Altenar’s sportsbook, managed from one back office.','Терминалы и кассы на спортсбуке Altenar с управлением из одного бэк-офиса.')},
                {icon:SOLAR('monitor-smartphone'),title:t('Omnichannel','Омниканал'),body:t('Retail, web and mobile share player accounts and back office.','Розница, веб и приложение используют общие аккаунты игроков и бэк-офис.')},
                {icon:SOLAR('widget-add'),title:t('Add channels later','Каналы потом'),body:t('Start with one model and connect more channels as you grow.','Начните с одной модели и подключайте новые каналы по мере роста.')},
              ]},
          ]}
        />

        <Bento
          id="behind" eyebrow={t('Behind the terminal','За терминалом')} lead={t('More than a terminal.','Больше, чем терминал.')} accent={t('A full sportsbook.','Полноценный спортсбук.')}
          body={t('Terminals and counters run on the full depth of a digital sportsbook, so your brand brings more to the shop floor than the hardware players see.','Терминалы и кассы работают на полной глубине онлайн-спортсбука — ваш бренд приносит в зал больше, чем железо, которое видит игрок.')}
          tiles={[
            {wide:true,title:t('Official data','Официальные данные'),body:t('Every terminal and counter offers markets powered by official data, with the depth of content players expect from a digital sportsbook.','Каждый терминал и касса предлагают рынки на официальных данных — с той глубиной линии, которую игрок ждёт от онлайн-спортсбука.'),art:'/retail/object-data.webp'},
            {title:t('Expert trading and risk','Трейдинг и риск-менеджмент'),body:t('Trading teams price markets and manage risk across every outlet, while you set trading limits centrally for the whole network.','Трейдеры формируют коэффициенты и управляют рисками по всем точкам, а лимиты трейдинга вы задаёте централизованно для всей сети.'),art:'/retail/object-trading.webp'},
            {title:t('24/7 operational support','Поддержка 24/7'),body:t('Terminals are monitored 24/7, and operational support teams are available around the clock for every location in your network.','Терминалы под мониторингом 24/7, а операционная поддержка работает круглосуточно для каждой точки сети.'),art:'/retail/object-support.webp'},
            {wide:true,title:t('Local expertise','Знание рынков'),body:t('Experience in regulated retail markets helps you set up each location for its venue type, local betting habits and regulation.','Опыт на регулируемых розничных рынках помогает настроить каждую точку под тип площадки, местные привычки и регуляторику.'),art:'/retail/object-expertise.webp'},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview.','функций.')} shell="light"
          groups={[
            {label:t('Terminals','Терминалы'),items:[
              {icon:DRAFT('flexible-deployment'),title:t('Flexible deployment','Гибкое размещение'),text:t('Install terminals in casinos, betting shops and other retail venues.','Терминалы ставятся в казино, букмекерских точках и на других площадках.')},
              {icon:DRAFT('over-the-air-updates'),title:t('Over-the-air updates','Обновления по воздуху'),text:t('Push software and content updates to every terminal remotely.','Обновления софта и контента доставляются на все терминалы удалённо.')},
              {icon:DRAFT('configurable-hardware'),title:t('Configurable hardware','Настраиваемое железо'),text:t('Choose the terminal set-up that suits each venue.','Конфигурация терминала под каждую площадку.')},
              {icon:DRAFT('multilingual-interface'),title:t('Multilingual interface','Многоязычный интерфейс'),text:t('Offer several languages on screen and on printed betslips.','Несколько языков на экране и на печатных купонах.')},
              {icon:ICON('tracker'),title:t('Bet tracking','Отслеживание ставок'),text:t('Let players check the status of their bets at the terminal.','Игрок проверяет статус ставки прямо на терминале.')},
              {icon:DRAFT('operating-hours'),title:t('Operating hours','Часы работы'),text:t('Set opening hours and terminal settings for each location.','Часы работы и настройки терминала задаются для каждой точки.')},
            ]},
            {label:t('Cashier','Касса'),items:[
              {icon:DRAFT('fast-bet-placement'),title:t('Fast bet placement','Быстрый приём ставок'),text:t('Speed up bet placement at the counter.','Ставка на кассе оформляется быстрее.')},
              {icon:DRAFT('player-registration'),title:t('Player registration','Регистрация игроков'),text:t('Register new players at the counter.','Новые игроки регистрируются прямо на кассе.')},
              {icon:DRAFT('code-and-barcode-lookup'),title:t('Code and barcode lookup','Поиск по коду'),text:t('Retrieve selections prepared on a phone or terminal.','Ставка, собранная на телефоне или терминале, находится по коду или штрихкоду.')},
              {icon:DRAFT('official-betslips'),title:t('Official betslips','Официальные купоны'),text:t('Print the betslip once the wager is confirmed.','Купон печатается сразу после подтверждения ставки.')},
              {icon:DRAFT('role-based-access'),title:t('Role-based access','Доступ по ролям'),text:t('Give cashiers and managers the rights their role needs.','Кассиры и менеджеры получают права под свою роль.')},
              {icon:DRAFT('counter-reporting'),title:t('Counter reporting','Отчёты по кассе'),text:t('See transactions and reports for each counter.','Транзакции и отчёты по каждой кассе.')},
            ]},
            {label:t('Network management','Управление сетью'),items:[
              {icon:DRAFT('business-hierarchies'),title:t('Business hierarchies','Иерархия бизнеса'),text:t('Structure the network by region, outlet and team.','Структура сети по регионам, точкам и командам.')},
              {icon:DRAFT('agent-networks'),title:t('Agent networks','Агентские сети'),text:t('Extend account services through agents.','Агенты обслуживают счета игроков.')},
              {icon:DRAFT('transaction-records'),title:t('Transaction records','Учёт транзакций'),text:t('Track every transaction across the network.','Каждая транзакция в сети под контролем.')},
              {icon:DRAFT('network-reporting'),title:t('Network reporting','Отчёты по сети'),text:t('Report on activity across all outlets.','Отчёты по активности всех точек.')},
              {icon:DRAFT('central-promotions'),title:t('Central promotions','Промо из центра'),text:t('Manage promotional content on terminals from one place.','Промо-контент на терминалах управляется из одного места.')},
              {icon:ICON('trading'),title:t('Trading limits','Лимиты'),text:t('Set trading limits centrally for every outlet.','Лимиты ставок задаются централизованно для всех точек.')},
            ]},
            {label:t('Payments','Платежи'),items:[
              {icon:DRAFT('terminal-deposits'),title:t('Terminal deposits','Пополнение на терминале'),text:t('Players deposit funds directly at the terminal.','Игрок пополняет счёт прямо на терминале.')},
              {icon:DRAFT('secure-payment-modules'),title:t('Secure payment modules','Платёжные модули'),text:t('Integrated payment modules for fast transactions.','Встроенные защищённые модули для быстрых транзакций.')},
              {icon:DRAFT('financial-oversight'),title:t('Financial oversight','Финансовый контроль'),text:t('Follow financial movements across every outlet.','Движение денег по всем точкам на виду.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы?')} accent={t('Answers.','Ответы.')} items={[
        {q:t('Do terminal updates need an on-site visit?','Нужен ли выезд на точку для обновления терминалов?'),a:t('No. Terminals are updated over the air and monitored remotely, so most changes need no visit.','Нет. Терминалы обновляются по воздуху и отслеживаются удалённо — для большинства изменений выезд не нужен.')},
        {q:t('Can we start with retail and add online later?','Можно начать с розницы, а онлайн добавить позже?'),a:t('Yes. Start retail-only and connect web and mobile on the same platform when you’re ready.','Да. Начните только с розницы и подключите веб и приложение на той же платформе, когда будете готовы.')},
        {q:t('What support do retail operators get?','Какую поддержку получает розничный оператор?'),a:t('24/7 monitoring and support for terminals, with trading and operational teams behind the sportsbook.','Мониторинг и поддержку терминалов 24/7, а за спортсбуком — трейдинговые и операционные команды.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Retail / Land-based"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
