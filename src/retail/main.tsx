// Retail Sportsbook (solution), built for Figma ALTENAR.COM · Redesign › Retail (9911:9276, RU 9912:13244) and the rules of
// 18 December: the approved EN and RU copy (16 December) with the expanded texts, on the shared product blocks.
//   hero        → Hero artFit="square" as on /Sportsbook/: one tile, the self-service terminals (Boris 21.12, instead of the
//                 six trays from Home), under the CTA with the strip over its lower part; no code lines unless ?code
//   platform    → variant A (default): Accordion stack as /Sportsbook/'s «Engage players» (Boris 21.12): the five components
//                 as a list beside a stack of five trays, docked, collapsed at rest and spread on hover. The trays stand in for
//                 now («для наглядности»), from Home's Retail tile; Central control has no SSBT link in this block.
//                 variant B (?variant=b): a compact bento of the same five with their objects. Boris 17.12: «нужно самим варианты накидать»
//   local       → LeadCards: three cards one under another, the topic's lead on the left and three tiles on the right (the logic of Figma
//                 10333:61435, Boris 22.12; no tabs, so their labels are gone), over the interactive globe as on Sportsbook
//   behind      → Bento: four tiles, a live panel each (card-visuals.tsx; Boris 22.12, one to one with his «Bento blocks», Dark)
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
import {Hero,Accordion,Cards,Bento,LeadCards,Features,Faq} from '../product/blocks';
import {Feed,Limit,Support,Venues} from '../product/card-visuals';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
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
  {title:t('Self-service betting terminals','Терминалы самообслуживания'),body:t('Touchscreen kiosks let players browse markets, place bets, print betslips and track their bets independently. Configurable hardware fits casinos, betting shops and other retail venues.','Игрок сам выбирает матч, ставит, забирает купон и проверяет, сыграла ли ставка. Терминал комплектуется под казино, букмекерский клуб или другую точку.'),art:OBJECT('terminal')},
  {title:t('Reporting and visibility','Учёт и отчётность'),body:t('Integrated transaction records and reporting across every outlet give you a clear view of retail activity.','Все операции и отчёты по точкам собраны в одной системе. Видно, как работает вся сеть.'),art:OBJECT('reporting')},
  {title:t('Cashier solutions','Кассовая система'),body:t('Speed up bet placement and player registration at counter-led outlets with an integrated cashier system.','Кассир быстрее принимает ставки и регистрирует новых игроков прямо на точке.'),art:OBJECT('cashier')},
  {title:t('Agent networks','Агентские сети'),body:t('Structure your retail network with business hierarchies and role-based permissions, and extend account services through agents.','Постройте сеть из агентов: решите, кто кому подчиняется и что кому доступно. Счета игроков могут вести сами агенты.'),art:OBJECT('agents')},
  {title:t('Central control','Централизованное управление'),body:t('Update, monitor and configure terminals remotely, and manage promotional content and operating parameters without an on-site visit for every change.','Обновляйте терминалы, следите за ними и меняйте настройки удалённо. Акции тоже запускаются без выезда на точку.'),art:OBJECT('control'),link:SSBT_LINK},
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
const PLATFORM_HEAD={eyebrow:t('Retail platform','Платформа для розницы'),lead:t('One sportsbook.','Один спортсбук.'),accent:t('Every point of sale.','На всю сеть.'),
  body:t('Run terminals, counters and agent networks from one platform, and see every outlet in one back office.','Терминалы, кассы и агенты работают на одной платформе, а все точки видны в одном бэк-офисе.')};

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
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'golden-palace'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="retail">
        <Hero
          eyebrow={t('Solution','Решение')}
          lead={t('Retail sportsbook.','Спортсбук для розницы.')} accent={t('For connected operations.','Офлайн и онлайн вместе.')}
          body={t('Bring self-service terminals, cashier betting and your digital sportsbook together on one platform, with a consistent experience at every touchpoint. Designed for retail-only and omnichannel operations.','Терминалы, кассы и онлайн-ставки работают на одной платформе, и игроку везде одинаково удобно. Подходит и тем, у кого только точки, и тем, кто работает ещё и онлайн.')}
          ctas={[DEMO]}
          art="/retail/hero-terminals.webp" artFit="square"
          code={CODE}
          proof={[
            {icon:DRAFT('terminals-and-cashier-solutions'),text:t('Self-service terminals and cashier solutions','Терминалы самообслуживания и кассы')},
            {icon:DRAFT('central-control-across-every-venue'),text:t('Central control across every venue','Централизованное управление точками')},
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

        <LeadCards
          id="local" globe eyebrow={t('Local market','Местный рынок')} lead={t('Connected retail betting.','Ставки в рознице.')} accent={t('Built for every market.','На любом рынке.')}
          body={t('No two retail markets are the same. Venue types, betting habits and regulation all shape how your business runs.','В каждой стране всё по-своему: где принимают ставки, на что ставят и чего требует регулятор. От этого зависит, как устроена ваша сеть.')}
          cards={[
            {title:t('One player journey across channels','Ставка от телефона до кассы'),
              body:t('Digital convenience combines with in-store service. Players get a simple, frictionless way to place their bets, from the first selection to the official betslip.','Игрок сам выбирает ставку, а кассир принимает её и печатает купон. Так же удобно, как онлайн, но с сервисом на точке.'),
              items:[
                {icon:SOLAR('wallet-money'),title:t('Device or self-service terminal','Телефон или терминал'),body:t('Players prepare their selections on their own device or at a self-service terminal.','Игрок выбирает ставку в своём телефоне или на терминале самообслуживания.')},
                {icon:SOLAR('link'),title:t('Cashier confirms','Кассир подтверждает'),body:t('The cashier retrieves the selections by short code or barcode and confirms the wager.','Кассир находит ставку по короткому коду или штрихкоду и принимает её.')},
                {icon:SOLAR('users-group-rounded'),title:t('Betslip issued','Купон выдан'),body:t('The official betslip is printed and handed to the player.','Кассир печатает официальный купон и отдаёт его игроку.')},
              ]},
            {title:t('Set up for local demand','Настройка под местных игроков'),
              body:t('Our team adapts the technology to regional demand and keeps every location in line with local regulation.','Наша команда настраивает терминалы и кассы под местных игроков и следит, чтобы каждая точка соблюдала местные правила.'),
              items:[
                {icon:SOLAR('map-point'),title:t('Venue type','Тип точки'),body:t('Casinos, betting shops and other venues each get the terminal and cashier set-up that suits them.','Казино, букмекерский клуб или другая точка получает те терминалы и кассы, которые ей подходят.')},
                {icon:SOLAR('global'),title:t('Local habits','Местные привычки'),body:t('Adjust languages, printouts and operating hours to the habits and preferred betting formats of each location.','Язык, вид купона и часы работы настраиваются для каждой точки.')},
                {icon:SOLAR('shield-check'),title:t('Local rules','Местные правила'),body:t('Set limits and terminal settings per location to stay in line with regulation.','Лимиты и настройки терминалов задаются для каждой точки, как требует регулятор.')},
              ]},
            {title:t('Retail-only or omnichannel','Только точки или точки и онлайн'),
              body:t('Choose the model that fits today, with a partner ready for the next stage of your growth.','Начните с того, что нужно сейчас. Когда бизнес вырастет, мы поможем со следующим шагом.'),
              items:[
                {icon:SOLAR('shop'),title:t('Retail only','Только точки'),body:t('Terminals and cashier betting on Altenar’s sportsbook, managed from one back office.','Терминалы и кассы работают на спортсбуке Altenar и управляются из одного бэк-офиса.')},
                {icon:SOLAR('monitor-smartphone'),title:t('Omnichannel','Точки и онлайн'),body:t('Retail, web and mobile share player accounts and back office.','У точек, сайта и приложения общие аккаунты игроков и один бэк-офис.')},
                {icon:SOLAR('widget-add'),title:t('Add channels later','Подключить позже'),body:t('Start with one model and connect more channels as you grow.','Начните с чего-то одного и добавляйте остальное по мере роста.')},
              ]},
          ]}
        />

        <Bento
          id="behind" eyebrow={t('Behind the terminal','Что внутри')} lead={t('More than a terminal.','Больше, чем терминал.')} accent={t('A full sportsbook.','Полноценный спортсбук.')}
          body={t('Terminals and counters run on the full depth of a digital sportsbook, so your brand brings more to the shop floor than the hardware players see.','В зале доступны те же матчи и те же ставки, что и на сайте. Терминалы и кассы работают на том же онлайн-спортсбуке.')}
          tiles={[
            {wide:true,title:t('Official data','Официальные данные'),body:t('Every terminal and counter offers markets powered by official data, with the depth of content players expect from a digital sportsbook.','Матчи и коэффициенты на терминалах и кассах приходят из официальных источников. Выбор ставок такой же, как онлайн.'),visual:<Feed turn={0}/>},
            {title:t('Expert trading and risk','Трейдинг и риск-менеджмент'),body:t('Trading teams price markets and manage risk across every outlet, while you set trading limits centrally for the whole network.','Трейдеры выставляют коэффициенты и следят за рисками на всех точках. Лимиты для всей сети вы задаёте сами.'),visual:<Limit turn={1}/>},
            {title:t('24/7 operational support','Поддержка 24/7'),body:t('Terminals are monitored 24/7, and operational support teams are available around the clock for every location in your network.','Мы круглосуточно следим за терминалами и всегда на связи с каждой точкой сети.'),visual:<Support turn={2}/>},
            {wide:true,title:t('Local expertise','Опыт в разных странах'),body:t('Experience in regulated retail markets helps you set up each location for its venue type, local betting habits and regulation.','Мы знаем, как работают точки там, где ставки регулируются. Поможем настроить каждую под её формат, игроков и местные правила.'),visual:<Venues turn={3}/>},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Terminals','Терминалы'),items:[
              {icon:DRAFT('flexible-deployment'),title:t('Flexible deployment','Подходит для любой точки'),text:t('Install terminals in casinos, betting shops and other retail venues.','Терминал можно поставить в казино, букмекерском клубе или другой розничной точке.')},
              {icon:DRAFT('over-the-air-updates'),title:t('Over-the-air updates','Удалённые обновления'),text:t('Push software and content updates to every terminal remotely.','Программа и контент на всех терминалах обновляются удалённо.')},
              {icon:DRAFT('configurable-hardware'),title:t('Configurable hardware','Комплектация терминала'),text:t('Choose the terminal set-up that suits each venue.','Выберите оборудование, которое подходит конкретной точке.')},
              {icon:DRAFT('multilingual-interface'),title:t('Multilingual interface','Многоязычный интерфейс'),text:t('Offer several languages on screen and on printed betslips.','Интерфейс и печатные купоны на нескольких языках.')},
              {icon:ICON('tracker'),title:t('Bet tracking','Статус ставки'),text:t('Let players check the status of their bets at the terminal.','Игрок проверяет свою ставку прямо на терминале.')},
              {icon:DRAFT('operating-hours'),title:t('Operating hours','Часы работы'),text:t('Set opening hours and terminal settings for each location.','Задавайте часы работы и настройки терминала для каждой точки.')},
            ]},
            {label:t('Cashier','Касса'),items:[
              {icon:DRAFT('fast-bet-placement'),title:t('Fast bet placement','Быстрый приём ставок'),text:t('Speed up bet placement at the counter.','Кассир быстрее оформляет ставку.')},
              {icon:DRAFT('player-registration'),title:t('Player registration','Регистрация игроков'),text:t('Register new players at the counter.','Новых игроков можно регистрировать прямо на кассе.')},
              {icon:DRAFT('code-and-barcode-lookup'),title:t('Code and barcode lookup','Поиск по коду и штрихкоду'),text:t('Retrieve selections prepared on a phone or terminal.','Кассир находит ставку, собранную в телефоне или на терминале.')},
              {icon:DRAFT('official-betslips'),title:t('Official betslips','Официальные купоны'),text:t('Print the betslip once the wager is confirmed.','Купон печатается сразу после подтверждения ставки.')},
              {icon:DRAFT('role-based-access'),title:t('Role-based access','Доступ по ролям'),text:t('Give cashiers and managers the rights their role needs.','У кассиров и менеджеров есть только те права, которые нужны им для работы.')},
              {icon:DRAFT('counter-reporting'),title:t('Counter reporting','Отчёты по кассе'),text:t('See transactions and reports for each counter.','Операции и отчёты по каждой кассе.')},
            ]},
            {label:t('Network management','Управление сетью'),items:[
              {icon:DRAFT('business-hierarchies'),title:t('Business hierarchies','Структура сети'),text:t('Structure the network by region, outlet and team.','Разделите сеть по регионам, точкам и командам.')},
              {icon:DRAFT('agent-networks'),title:t('Agent networks','Агентские сети'),text:t('Extend account services through agents.','Агенты обслуживают счета игроков.')},
              {icon:DRAFT('transaction-records'),title:t('Transaction records','Учёт операций'),text:t('Track every transaction across the network.','Видна каждая операция в сети.')},
              {icon:DRAFT('network-reporting'),title:t('Network reporting','Отчёты по сети'),text:t('Report on activity across all outlets.','Отчёты о работе всех точек.')},
              {icon:DRAFT('central-promotions'),title:t('Central promotions','Акции для всей сети'),text:t('Manage promotional content on terminals from one place.','Управляйте акциями на терминалах из одного места.')},
              {icon:ICON('trading'),title:t('Trading limits','Лимиты'),text:t('Set trading limits centrally for every outlet.','Задавайте лимиты сразу для всех точек.')},
            ]},
            {label:t('Payments','Платежи'),items:[
              {icon:DRAFT('terminal-deposits'),title:t('Terminal deposits','Пополнение счёта'),text:t('Players deposit funds directly at the terminal.','Игрок пополняет счёт прямо на терминале.')},
              {icon:DRAFT('secure-payment-modules'),title:t('Secure payment modules','Платёжные модули'),text:t('Integrated payment modules for fast transactions.','Встроенные платёжные модули быстро и безопасно проводят платежи.')},
              {icon:DRAFT('financial-oversight'),title:t('Financial oversight','Финансовый контроль'),text:t('Follow financial movements across every outlet.','Видно, сколько денег прошло через каждую точку.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} items={[
        {q:t('Do terminal updates need an on-site visit?','Нужно ли выезжать на точку, чтобы обновить терминал?'),a:t('No. Terminals are updated over the air and monitored remotely, so most changes need no visit.','Нет. Терминалы обновляются и настраиваются удалённо, поэтому для большинства изменений выезжать не нужно.')},
        {q:t('Can we start with retail and add online later?','Можно ли начать с точек, а онлайн добавить позже?'),a:t('Yes. Start retail-only and connect web and mobile on the same platform when you’re ready.','Да. Начните с точек и подключите сайт и приложение на той же платформе, когда будете готовы.')},
        {q:t('What support do retail operators get?','Какую поддержку получают точки?'),a:t('24/7 monitoring and support for terminals, with trading and operational teams behind the sportsbook.','Мы круглосуточно следим за терминалами и помогаем с ними. За спортсбук отвечают наши трейдеры и операционная команда.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Retail / Land-based"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
