// SSBT Monitoring Software, built for Figma ALTENAR.COM · Redesign › Product SSBT (9911:8129, RU 9912:11076) and the rules of
// 18 December: the approved EN and RU copy (16 December) with the expanded texts, on the shared product blocks.
//   hero        → Hero: chrome terminal and a tablet with the network map (stand-in until the render), mono status lines
//   platform    → PlatformSteps at the Figma geometry: the network summary behind, a monitoring screen per step in front (demo data)
//   control     → Cards: Network / Region / Shop / Terminal, each with its object, so the block differs from Platform (17.12)
//   benefits    → Benefits fit: the heading beside five tighter rows, the block within one screen; the Retail Sportsbook link stays
//   features    → Features in light glass, three tabs of six
// Client cases (Home's two, temporary), FAQ, Contact with Retail / Land-based chosen (copy.js); menu and footer are shared.
// English and Russian (?lang=ru): Contact, menu and footer stay English. Answers waiting for product data stay off the page.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {mountSsbtScene} from './hero-scene';
import {retailUrl} from '../shared/routes';
import {Hero,PlatformSteps,Cards,Benefits,Features,Faq} from '../product/blocks';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';
import './platform.css';

const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/ssbt/${name}.svg`;
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// Monitoring screens (Figma 9911:8143, RU 9912:11090; demo data, not product figures). The back panel is the network summary
// (9911:10518); the front panels follow the Terminals panel (9911:10560): tabs, a status bar, a column head and two-line rows
// with a status dot (white: online / on, toned-down red: needs attention, grey: offline / off). Styled in the UI illustration
// theme (Figma 9914:13592): platform.css.
type Tone='on'|'alert'|'off'|'idle';
const Tabs=({items,active=0}:{items:string[];active?:number})=><div className="ssbt-tabs">{items.map((item,i)=><span key={item} data-on={i===active?'':undefined}>{item}</span>)}</div>;
const Bar=({label,text,tone='alert'}:{label:string;text:React.ReactNode;tone?:Tone})=><div className="ssbt-bar" data-tone={tone}><i className="ssbt-dot"/><b>{label}</b><span>{text}</span></div>;
const Head=({left,right}:{left:string;right:string})=><div className="ssbt-head"><span>{left}</span><span>{right}</span></div>;
const Row=({name,sub,value,tone='on'}:{name:string;sub:string;value:string;tone?:Tone})=><div className="ssbt-row" data-tone={tone}><i className="ssbt-dot"/><span className="ssbt-row__text"><b>{name}</b><span>{sub}</span></span><span className="ssbt-row__value">{value}</span></div>;
const LISBON=t('Shop 18 · Lisbon','Точка 18 · Лиссабон'),PORTO=t('Shop 4 · Porto','Точка 4 · Порту'),BRAGA=t('Shop 9 · Braga','Точка 9 · Брага');
// The terminal ID never breaks at its hyphen when the bar wraps (375px, RU).
const PAPER=<Bar label={t('Alert','Алерт')} text={<>{t('Printer paper low on','Мало бумаги в принтере')} <span className="ssbt-id">SSBT-0415</span></>}/>;
const TERMINALS=[t('Terminals','Терминалы'),t('Alerts','Алерты')];

// Back: the network summary; the Alerts tile lights up while the Alerts step is open (data-mark, kit.ts).
const Summary=()=><div className="ssbt-net">
  <div className="ssbt-net__head"><span className="ssbt-net__title">{t('Network','Сеть')}</span><span className="ssbt-net__sub"><b>SSBT</b><i className="ssbt-dot"/>{t('Live','Онлайн')}</span></div>
  <div className="ssbt-tile ssbt-tile--lg"><span className="ssbt-tile__label">{t('Terminals online','Терминалы в сети')}</span><b>246 / 252</b></div>
  <div className="ssbt-net__counts">
    <div className="ssbt-tile" data-mark="1"><span className="ssbt-tile__label" data-tone="alert"><i className="ssbt-dot"/>{t('Alerts','Алерты')}</span><b>4</b></div>
    <div className="ssbt-tile"><span className="ssbt-tile__label" data-tone="off"><i className="ssbt-dot"/>{t('Offline','Не в сети')}</span><b>6</b></div>
  </div>
  <div className="ssbt-net__sync"><span>{t('Last sync','Синхронизация')}</span><span>14:32:08</span></div>
</div>;
const Network=()=><div className="ssbt-screen">
  <Tabs items={TERMINALS}/>
  {PAPER}
  <Head left={t('Terminal','Терминал')} right={t('Last heartbeat','Последний сигнал')}/>
  <div className="ssbt-list">
    <Row name="SSBT-0412" sub={LISBON} value={t('8s ago','8 с назад')}/>
    <Row name="SSBT-0415" sub={LISBON} value={t('41s ago','41 с назад')} tone="alert"/>
    <Row name="SSBT-1027" sub={PORTO} value={t('5s ago','5 с назад')}/>
    <Row name="SSBT-1102" sub={BRAGA} value={t('2h 14m ago','2 ч 14 мин назад')} tone="off"/>
    <Row name="SSBT-1131" sub={BRAGA} value={t('11s ago','11 с назад')}/>
  </div>
</div>;
const Alerts=()=><div className="ssbt-screen">
  <Tabs items={TERMINALS} active={1}/>
  {PAPER}
  <Head left={t('Peripheral','Периферия')} right={t('Status','Статус')}/>
  <div className="ssbt-list">
    <Row name={t('Printer','Принтер')} sub={t('SSBT-0415 · Shop 18','SSBT-0415 · Точка 18')} value={t('Paper low','Мало бумаги')} tone="alert"/>
    <Row name={t('Bill acceptor','Купюроприёмник')} sub={t('SSBT-1102 · Shop 9','SSBT-1102 · Точка 9')} value={t('Offline','Не в сети')} tone="off"/>
    <Row name={t('Touchscreen','Сенсорный экран')} sub={t('SSBT-1027 · Shop 4','SSBT-1027 · Точка 4')} value={t('OK','Норма')}/>
    <Row name={t('Barcode scanner','Сканер штрихкодов')} sub={t('SSBT-0412 · Shop 18','SSBT-0412 · Точка 18')} value={t('OK','Норма')}/>
    <Row name={t('Card reader','Картридер')} sub={t('SSBT-1131 · Shop 9','SSBT-1131 · Точка 9')} value={t('OK','Норма')}/>
  </div>
</div>;
const Updates=()=><div className="ssbt-screen">
  <Tabs items={[t('Updates','Обновления'),t('History','История')]}/>
  <Bar label={t('Update','Обновление')} text={t('New bet types · rolling out','Новые типы ставок · идёт установка')} tone="on"/>
  <Head left={t('Terminal','Терминал')} right={t('Status','Статус')}/>
  <div className="ssbt-list">
    <Row name="SSBT-0412" sub={LISBON} value={t('Done','Готово')}/>
    <Row name="SSBT-0415" sub={LISBON} value={t('Done','Готово')}/>
    <Row name="SSBT-1027" sub={PORTO} value="64%"/>
    <Row name="SSBT-1102" sub={BRAGA} value={t('Offline','Не в сети')} tone="off"/>
    <Row name="SSBT-1131" sub={BRAGA} value={t('Queued','В очереди')} tone="idle"/>
  </div>
</div>;
const Promo=()=><div className="ssbt-screen">
  <Tabs items={[t('Promotions','Промо'),t('Schedule','Расписание')]}/>
  <Bar label={t('Live','В эфире')} text={t('Weekend boost on terminal home screens','Буст на выходные на экранах терминалов')} tone="on"/>
  <Head left={t('Show on','Где показывать')} right={t('Status','Статус')}/>
  <div className="ssbt-list">
    <Row name={t('Network','Сеть')} sub={t('All terminals','Все терминалы')} value={t('Off','Выкл')} tone="idle"/>
    <Row name={t('Region · North','Регион · Север')} sub={t('Porto · Braga','Порту · Брага')} value={t('On','Вкл')}/>
    <Row name={t('Shop 18','Точка 18')} sub={t('Lisbon','Лиссабон')} value={t('Off','Выкл')} tone="idle"/>
    <Row name={t('Shop 4','Точка 4')} sub={t('Porto','Порту')} value={t('On','Вкл')}/>
    <Row name={t('Stadium shops','Точки у стадионов')} sub={t('Group of terminals','Группа терминалов')} value={t('On','Вкл')}/>
  </div>
</div>;

// Mono lines on the hero's sides: neutral terminal status, no intervals or figures that read as claims.
const CODE=[
  ['TERMINAL_014   ONLINE','TERMINAL_015   ONLINE','TERMINAL_022   ALERT'],
  ['[ALERT] PAPER_LOW  T-022','→ ASSIGNED  SHOP_TEAM'],
  ['network.status()','  .region("north")','  .shops()'],
  ['OTA  UPDATE  QUEUED','OTA  UPDATE  APPLIED ✔'],
  ['promo.target("stadium-shops")'],
  ['PRINTER ..... OK','SCANNER ..... OK','DISPLAY ..... OK'],
  ['hours.set("shop_18")'],
];

function Page(){
  useLayoutEffect(()=>{
    mountSsbtScene(); // the hero scene from Boris's prototype (21.12), before the page wiring
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases.','клиентов.')+'</span>',count:1,slug:'golden-palace',picture:'/retail/hero-terminals.webp'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="ssbt-monitoring">
        <Hero
          eyebrow={t('Product','Продукт')}
          lead={t('SSBT monitoring.','Мониторинг SSBT.')} accent={t('Your whole network in view.','Вся сеть на виду.')}
          body={t('Monitor, configure and update every self-service betting terminal from one central platform, and respond to issues as soon as they occur.','Отслеживайте, настраивайте и обновляйте все терминалы самообслуживания из одной системы и реагируйте на сбои сразу, как они случаются.')}
          ctas={[DEMO]}
          scene="ssbt"
          code={CODE}
          proof={[
            {icon:DRAFT('real-time-terminal-status'),text:t('Real-time terminal status','Статус терминалов в реальном времени')},
            {icon:DRAFT('central-configuration'),text:t('Central configuration','Настройка из центра')},
            {icon:DRAFT('over-the-air-updates-hero'),text:t('Over-the-air updates','Обновления по воздуху')},
          ]}
        />

        <PlatformSteps
          id="platform" eyebrow={t('Platform','Платформа')} lead={t('Spot the issue.','Видите сбой.')} accent={t('Respond faster.','Реагируете быстрее.')}
          body={t('A terminal that can’t take bets interrupts the player experience and loses turnover. Real-time status and alerts show your team where to act first.','Терминал, который не принимает ставки, прерывает игру и теряет оборот. Статус в реальном времени и алерты показывают команде, где действовать в первую очередь.')}
          back={{screen:<Summary/>}} stage={{w:710,h:434,back:[300,0,40],front:[434,276,0]}}
          steps={[
            {title:t('Network status','Статус сети'),body:t('See the status of every terminal and device in real time, from a single shop to the whole network, without relying on regular on-site supervision.','Состояние каждого терминала и устройства в реальном времени — от одной точки до всей сети, без регулярных проверок на месте.'),panel:<Network/>},
            {title:t('Alerts','Алерты'),body:t('Configurable alerts flag problems with terminals and connected peripherals as they occur. Teams see where to act first, prioritise maintenance and coordinate a faster response.','Настраиваемые алерты сразу сообщают о сбоях терминалов и подключённой периферии. Команда видит, где действовать в первую очередь, расставляет приоритеты обслуживания и реагирует быстрее.'),panel:<Alerts/>},
            {title:t('Over-the-air updates','Обновления по воздуху'),body:t('Send software improvements and new functionality from one management environment, without accessing each terminal individually, and coordinate changes across a distributed network.','Обновления софта и новые функции расходятся по сети из единой среды управления — без доступа к каждому терминалу и с согласованными изменениями на всех точках.'),panel:<Updates/>},
            {title:t('Promotional content','Промо-контент'),body:t('Manage promotions and marketing content centrally and decide what appears in each region, shop or group of terminals, so every terminal supports your current campaigns.','Акции и маркетинговый контент управляются из центра: вы решаете, что показывать в каждом регионе, на точке или группе терминалов, и каждый терминал работает на текущие кампании.'),panel:<Promo/>},
          ]}
        />

        <Cards
          id="control" eyebrow={t('Network control','Управление сетью')} lead={t('Network-wide standards.','Единые стандарты.')} accent={t('Local exceptions.','Локальные исключения.')}
          body={t('Configure terminals at network, region, shop or device level. Keep consistent standards across the estate and still allow for local operating requirements, from a handful of terminals to multi-region networks.','Настраивайте терминалы на уровне сети, региона, точки или устройства. Единые стандарты по всей сети и место для местных требований — от нескольких терминалов до сети в нескольких регионах.')}
          rows={[
            [{title:t('Network','Сеть'),body:t('Set a standard once and apply it to every terminal in the estate. Settings and content stay consistent across the network, without configuring devices one by one.','Стандарт задаётся один раз и применяется ко всем терминалам. Настройки и контент едины по всей сети — без настройки устройств по одному.'),art:'/ssbt-monitoring/object-network.webp'},
             {title:t('Region','Регион'),body:t('Adapt settings and content to regional rules and demand. Regional controls let you accommodate different requirements as the network grows into new areas.','Настройки и контент под региональные правила и спрос. Региональные уровни помогают учитывать разные требования, когда сеть выходит в новые регионы.'),art:'/ssbt-monitoring/object-region.webp'}],
            [{title:t('Shop','Точка'),body:t('Adjust operating hours, limits and promotions for one location.','Часы работы, лимиты и промо для одной точки.'),art:'/ssbt-monitoring/object-shop.webp'},
             {title:t('Terminal','Терминал'),body:t('Configure device functions, second screens and hardware monitoring parameters for an individual terminal, and track the components involved in the betting process.','Функции устройства, второй экран и параметры мониторинга железа для отдельного терминала, включая комплектующие, которые участвуют в приёме ставок.'),art:'/ssbt-monitoring/object-terminal.webp'}],
          ]}
        />

        <Benefits
          id="benefits" fit eyebrow={t('Benefits','Выгоды')} lead={t('Less downtime.','Меньше простоев.')} accent={t('Less legwork.','Меньше рутины.')}
          body={t('Centralised monitoring, configuration and maintenance reduce manual workloads and unnecessary site visits, so a growing terminal estate doesn’t bring growing costs and complexity.','Централизованный мониторинг, настройка и обслуживание сокращают ручную работу и лишние выезды — растущая сеть терминалов не тянет за собой рост затрат и сложности.')}
          items={[
            {icon:DRAFT('higher-terminal-availability'),title:t('Higher terminal availability','Терминалы чаще в работе'),body:t('Faster responses to faults keep more terminals taking bets. Less downtime means fewer interruptions for players and more value from the retail infrastructure you already have.','Быстрая реакция на сбои — больше терминалов принимают ставки. Меньше простоев — меньше перерывов для игроков и больше отдачи от розничной инфраструктуры, которая у вас уже есть.')},
            {icon:DRAFT('fewer-site-visits'),title:t('Fewer site visits','Реже выезды'),body:t('Remote configuration and over-the-air updates cut trips to each location. Technical and operational teams handle more of the network from one place.','Удалённая настройка и обновления по воздуху сокращают поездки на точки. Техническая и операционная команды ведут большую часть сети из одного места.')},
            {icon:DRAFT('faster-fault-diagnosis'),title:t('Faster fault diagnosis','Быстрее диагностика'),body:t('Hardware alerts show the status of terminal components and where intervention is needed. Teams diagnose faults faster, coordinate maintenance and limit the impact of failures.','Алерты по железу показывают состояние комплектующих терминала и где нужно вмешаться. Команда быстрее находит причину, планирует обслуживание и снижает последствия поломок.')},
            {icon:DRAFT('consistent-standards'),title:t('Consistent standards','Единые стандарты'),body:t('Central settings keep every shop on the same standard, while regional and shop-level controls cover local requirements without extra complexity.','Централизованные настройки держат все точки на одном уровне, а настройки по регионам и точкам учитывают местные требования без лишней сложности.')},
            {icon:DRAFT('part-of-retail-sportsbook'),title:t('Part of Retail Sportsbook','Часть розничного спортсбука'),body:t('Works with Altenar’s terminals, cashier systems, central reporting and digital betting channels, so terminal management and the sportsbook don’t live in separate systems.','Работает с терминалами, кассами, центральной отчётностью и цифровыми каналами ставок Altenar — управление терминалами и спортсбук не живут в разных системах.'),link:{label:t('Retail Sportsbook →','Розничный спортсбук →'),href:retailUrl}},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview.','функций.')} shell="light"
          groups={[
            {label:t('Monitoring','Мониторинг'),items:[
              {icon:ICON('management'),title:t('Central terminal management','Централизованное управление'),text:t('Manage every terminal in one central environment instead of device by device.','Все терминалы в одной централизованной среде — без настройки по одному.')},
              {icon:DRAFT('real-time-status'),title:t('Real-time status','Статус в реальном времени'),text:t('See the status of each device and its hardware as it happens.','Статус каждого устройства и его железа — в реальном времени.')},
              {icon:DRAFT('shop-region-and-network-views'),title:t('Shop, region and network views','Точка, регион, сеть'),text:t('Switch between a single shop, a region and the whole network.','Переключайтесь между одной точкой, регионом и всей сетью.')},
              {icon:DRAFT('configurable-alerts'),title:t('Configurable alerts','Настраиваемые алерты'),text:t('Choose which operational issues trigger an alert, so teams react to what matters.','Выбирайте, какие сбои вызывают алерт, — команда реагирует на то, что важно.')},
              {icon:DRAFT('peripheral-monitoring'),title:t('Peripheral monitoring','Мониторинг периферии'),text:t('Track the connected peripherals and components involved in the betting process.','Мониторинг подключённой периферии и комплектующих, участвующих в приёме ставок.')},
              {icon:DRAFT('network-performance'),title:t('Network performance','Показатели сети'),text:t('Oversee performance across the network without regular on-site supervision.','Контроль работы всей сети без регулярных проверок на месте.')},
            ]},
            {label:t('Configuration','Настройки'),items:[
              {icon:DRAFT('operating-hours'),title:t('Operating hours','Часы работы'),text:t('Set when each terminal takes bets, centrally or per shop.','Задавайте часы приёма ставок для каждого терминала — централизованно или по точкам.')},
              {icon:DRAFT('printout-language'),title:t('Printout language','Язык купона'),text:t('Choose the language of printed betslips for each location.','Язык печатных купонов для каждой точки.')},
              {icon:ICON('trading'),title:t('Trading and betting limits','Лимиты'),text:t('Set trading and betting limits by network, region or shop.','Лимиты трейдинга и ставок — на уровне сети, региона или точки.')},
              {icon:DRAFT('home-page-and-sportsbook-views'),title:t('Home page and sportsbook views','Главная и виды спортсбука'),text:t('Decide what players see first on the home page and in sportsbook views.','Решайте, что игрок видит первым на главной и в разделах спортсбука.')},
              {icon:DRAFT('second-screen-settings'),title:t('Second-screen settings','Второй экран'),text:t('Configure the additional display.','Настройка дополнительного дисплея.')},
              {icon:DRAFT('device-specific-functions'),title:t('Device-specific functions','Функции устройства'),text:t('Turn features on or off for an individual terminal.','Включайте и отключайте функции для отдельного терминала.')},
            ]},
            {label:t('Updates and content','Обновления и контент'),items:[
              {icon:DRAFT('over-the-air-updates'),title:t('Over-the-air updates','Обновления по воздуху'),text:t('Distribute software improvements remotely from the central management environment.','Обновления софта рассылаются удалённо из центральной среды управления.')},
              {icon:DRAFT('new-functionality'),title:t('New functionality','Новые функции'),text:t('Roll out new features across the whole network without accessing each terminal.','Новые функции выходят на всю сеть без доступа к каждому терминалу.')},
              {icon:DRAFT('central-promotions'),title:t('Central promotions','Промо из центра'),text:t('Manage promotional and marketing content for every terminal from one place.','Промо и маркетинговый контент для всех терминалов — из одного места.')},
              {icon:DRAFT('regional-targeting'),title:t('Regional targeting','Регионы'),text:t('Show different campaigns and sportsbook content in each region.','Разные кампании и контент спортсбука для разных регионов.')},
              {icon:DRAFT('terminal-groups'),title:t('Terminal groups','Группы терминалов'),text:t('Target content at a shop or any group of terminals.','Контент для одной точки или любой группы терминалов.')},
              {icon:DRAFT('hardware-parameters'),title:t('Hardware parameters','Параметры железа'),text:t('Set which hardware parameters monitoring tracks on each device.','Какие параметры железа отслеживает мониторинг — настраивается для каждого устройства.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы?')} accent={t('Answers.','Ответы.')} items={[
        {q:t('Can we use it without Altenar’s Retail Sportsbook?','Можно ли использовать его без розничного спортсбука Altenar?'),a:t('SSBT monitoring software is deployed as part of Altenar’s Retail Sportsbook, together with terminals, cashier systems and reporting.','Мониторинг SSBT поставляется в составе розничного спортсбука Altenar вместе с терминалами, кассами и отчётностью.')},
        {q:t('How many terminals can it manage?','Сколько терминалов можно подключить?'),a:t('From a focused group of terminals to large, multi-region networks. New devices and locations join the existing set-up.','От небольшой группы терминалов до крупной сети в нескольких регионах. Новые устройства и точки добавляются в текущую систему.')},
        {q:t('Which settings can be changed remotely?','Какие настройки меняются удалённо?'),a:t('Operating hours, printout language, trading and betting limits, home page and sportsbook views, second-screen settings and device functions.','Часы работы, язык купона, лимиты ставок, главная и виды спортсбука, второй экран и функции устройства.')},
        {q:t('How are software updates delivered?','Как доставляются обновления?'),a:t('Over the air, from the central management environment, without accessing each terminal.','По воздуху, из центральной системы управления, без доступа к каждому терминалу.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Retail / Land-based"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
