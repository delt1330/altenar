// Altenar Gaming Platform (AGP), rebuilt for Boris's comments of 18 December on Figma ALTENAR.COM · Redesign › Boris ›
// Product AGP (10101:62090): the approved EN and RU copy (16 December) with the expanded texts, in the AGP prototype's layout.
//   hero        → Hero: the back-office tablet render under the strip (Figma 10110:59694, 20.12), mono lines on the sides (2052917359, 2052983060)
//   platform    → PlatformSteps: five modules on a growing track, a back-office panel per module (2052911892)
//   integration → IntegrationBento (blocks.tsx): the prototype's bento; its live visuals in integration.tsx (Boris 21.12)
//   benefits    → Benefits: five rows that slide in with the scroll (2052948450)
//   features    → Features in light glass, four tabs of six (2052949928, 2052977456)
// Client cases (two, Home's carousel without the progress bar: 2052951228), FAQ (Home's, «Questions? Answers.»), Contact
// with iGaming Platform chosen; menu and footer are shared. English and Russian (?lang=ru): Contact, menu and footer stay English.
// Answers and items that wait for product data ([[data]] in the copy) stay off the page.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {mountAgpScene} from './hero-scene';
import {Launch,Modules,Session} from './integration';
import {Hero,PlatformSteps,IntegrationBento,Benefits,Features,Faq,UiTabs,UiRow,UiCheck,symbol,PHONE_ICON} from '../product/blocks';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

// Icons: the accepted ones (lab/features, «✓ В карточке») and, until Boris picks, the lab's candidate for the tile.
const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/agp/${name}.svg`;
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// Back-office panels for the five modules: demo data (Figma 10101:62090 and the prototype), not product figures.
const Players=()=><>
  <UiTabs items={['Players','Transactions']}/>
  <div className="pp-ui__player"><span className="pp-ui__avatar">MK</span><div><p className="pp-ui__name">Player PLR-20418</p><p className="pp-ui__meta">Verified · Malta · since 2023</p></div><span className="pp-ui__pill">Active</span></div>
  <div className="pp-ui__tiles"><div><span className="pp-ui__meta">Real money</span><b>€1,240.50</b></div><div><span className="pp-ui__meta">Bonus</span><b>€85.00</b></div></div>
  <p className="pp-ui__heading">Activity</p>
  <UiRow meta="Sportsbook" label="Real Madrid v Sevilla · Home win" value="€20.00"/>
  <UiRow meta="Casino" label="Live roulette · Red" value="€5.00"/>
  <UiRow meta="Payments" label="Deposit · Visa" value="+€100.00" plus/>
</>;
const Payments=()=><>
  <UiTabs items={['Players','Transactions']} active={1}/>
  <div className="pp-ui__amount"><span className="pp-ui__meta">Deposit · PLR-20418</span><b>€100.00</b><span className="pp-ui__pill">Approved</span></div>
  <p className="pp-ui__heading">Checks</p>
  <UiCheck label="KYC verification" status="Verified"/>
  <UiCheck label="AML screening" status="Clear"/>
  <UiCheck label="Transaction monitoring" status="No alerts"/>
  <p className="pp-ui__heading">Methods</p>
  <div className="pp-ui__chips"><span>Cards</span><span>Bank transfer</span><span>Local methods</span><span>Crypto*</span></div>
  <p className="pp-ui__foot">* where permitted</p>
</>;
const FrontEnd=()=><>
  <UiTabs items={['Pages','Banners','Menus']}/>
  <div className="pp-ui__banner"><span className="pp-ui__meta">Home · hero banner</span><b>Champions League nights</b><span className="pp-ui__btn">Bet now</span></div>
  <p className="pp-ui__heading">Pages</p>
  <UiCheck label="Home" status="Published"/>
  <UiCheck label="Promotions" status="Published"/>
  <UiCheck label="Live casino" status="Draft" wait/>
  <div className="pp-ui__chips"><span>EN</span><span>ES</span><span>PT</span><span>+ language</span></div>
</>;
const Crm=()=><>
  <UiTabs items={['Campaigns','Bonuses','Affiliates']}/>
  <p className="pp-ui__name">First deposit welcome</p>
  <div className="pp-ui__flow"><div><span className="pp-ui__meta">Trigger</span><b>First deposit</b></div><div><span className="pp-ui__meta">Bonus</span><b>Free bet</b></div><div><span className="pp-ui__meta">Channel</span><b>Fast Track CRM</b></div></div>
  <p className="pp-ui__heading">Spend this month</p>
  <div className="pp-ui__meter"><span className="pp-ui__label">Marketing</span><i style={{'--w':'62%'} as React.CSSProperties}/><span className="pp-ui__value">62%</span></div>
  <div className="pp-ui__meter"><span className="pp-ui__label">Affiliates</span><i style={{'--w':'38%'} as React.CSSProperties}/><span className="pp-ui__value">38%</span></div>
</>;
const Reporting=()=><>
  <UiTabs items={['Overview','Players','Games']}/>
  <div className="pp-ui__tiles pp-ui__tiles--three"><div><span className="pp-ui__meta">Deposits</span><b>€412K</b></div><div><span className="pp-ui__meta">Active players</span><b>18.6K</b></div><div><span className="pp-ui__meta">Bonus cost</span><b>€21K</b></div></div>
  <p className="pp-ui__heading">Activity by product</p>
  <div className="pp-ui__chart">{[46,58,52,70,64,82,76].map((h,i)=><span key={i} style={{'--h':`${h}%`,'--c':`${Math.round(h*.55)}%`} as React.CSSProperties}/>)}</div>
  <div className="pp-ui__legend"><span data-tone="a">Sportsbook</span><span data-tone="b">Casino</span></div>
</>;

// Mono lines on the hero's sides: illustrative status lines about the platform, no figures that read as claims.
const CODE=[
  ['$ agp status','PAM ........ ONLINE','WALLET ..... ONLINE','CASINO ..... ONLINE'],
  ['[KYC] DOC_CHECK  PASSED','[AML] SCREENING  CLEAR','[RG]  LIMITS    APPLIED'],
  ['player.get(#48213)','  .wallet()','  .bonuses()'],
  ['DEPOSIT  EUR 50.00  ✔','BONUS    WAGER 3/10','BET      SETTLED  WON'],
  ['segment: "high_value"','trigger: "first_deposit"','→ crm.campaign.start()'],
  ['REPORT_GGR   READY','REPORT_RTP   READY'],
  ['cms.publish("promo/welcome")'],
];

function Page(){
  useLayoutEffect(()=>{
    mountAgpScene(); // the hero scene from Boris's prototype (21.12), before the page wiring
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'betmotion'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="gaming-platform">
        <Hero
          eyebrow={t('Product','Продукт')}
          lead={t('iGaming platform.','iGaming-платформа.')} accent={t('All your tech in sync.','Всё работает вместе.')}
          body={t('AGP brings sportsbook, casino, player management, payments and compliance onto one platform built around your brand. Run the whole operation from one place, with lower technology overheads and simpler day-to-day management.','AGP объединяет спортсбук, казино, управление игроками, платежи и комплаенс на одной платформе под вашим брендом. Весь бизнес ведётся в одной системе, поэтому технологии обходятся дешевле, а управлять им каждый день проще.')}
          ctas={[DEMO]}
          scene="agp"
          code={CODE}
          proof={[
            {icon:DRAFT('player-account-management'),text:t('Player account management','Управление аккаунтами игроков')},
            {icon:DRAFT('payments-kyc-and-aml'),text:t('Payments, KYC and AML','Платежи, KYC и AML')},
            {icon:DRAFT('sportsbook-and-casino'),text:t('Sportsbook and casino','Спортсбук и казино')},
          ]}
        />

        <PlatformSteps
          id="platform" eyebrow={t('Platform','Платформа')} lead={t('Five modules.','Пять модулей.')} accent={t('One back office.','Один бэк-офис.')}
          body={t('Player accounts, payments, front end, CRM and reporting share the same data, so your team works from one view of the business.','Аккаунты игроков, платежи, фронтенд, CRM и отчётность работают на общих данных, поэтому вся команда видит одну и ту же картину.')}
          back={{title:'Back office',sub:<><b>AGP</b> 5 modules</>}}
          steps={[
            {title:t('Player accounts','Аккаунты игроков'),body:t('Profiles, activity and real-money and bonus wallets in one place. See each player across sportsbook and casino, and find the segments worth investing in.','Профиль, активность, основной и бонусный счёт игрока собраны в одном месте. Видно, как он ведёт себя в спортсбуке и казино и в какие сегменты стоит вкладываться.'),panel:<Players/>},
            {title:t('Payments and compliance','Платежи и комплаенс'),body:t('AGP connects payment gateways, local methods, KYC services and AML screening within one platform. Players pay the way they prefer in each market, and your team coordinates the checks regulated markets require.','Платёжные шлюзы, местные способы оплаты, KYC-сервисы и AML-проверки подключаются к одной платформе. Игроки платят так, как привыкли на своём рынке, а ваша команда ведёт все проверки, которых требует регулятор.'),panel:<Payments/>},
            {title:t('Front end and CMS','Фронтенд и CMS'),body:t('An in-house front end and CMS put pages, banners, menus and campaigns in your team’s hands. Launch and adjust promotions yourself, without a developer for every routine change.','Фронтенд и CMS собственной разработки позволяют вашей команде самой вести страницы, баннеры, меню и кампании. Чтобы запустить или поправить акцию, разработчик не нужен.'),panel:<FrontEnd/>},
            {title:t('CRM and bonuses','CRM и бонусы'),body:t('Player data and behavioural triggers make promotions more relevant and give your team control over marketing and affiliate spend. Integrates with Fast Track CRM for multi-channel engagement.','Данные об игроках и поведенческие триггеры делают промо точнее и помогают контролировать расходы на маркетинг и аффилиатов. Для многоканальных коммуникаций есть интеграция с Fast Track CRM.'),panel:<Crm/>},
            {title:t('Reporting','Отчёты'),body:t('Financial, transactional, player and game data in one place. See where revenue comes from and how each product, provider and player segment performs.','Финансы, транзакции, данные об игроках и играх собраны в одном месте. Видно, что приносит выручку и как работает каждый продукт, провайдер и сегмент игроков.'),panel:<Reporting/>},
          ]}
        />

        <IntegrationBento
          id="integration" eyebrow={t('Integration','Интеграция')} lead={t('New brand or established?','Новый бренд или действующий?')} accent={t('AGP fits both.','AGP подойдёт обоим.')}
          body={t('AGP’s modular architecture is configured around your business, not a single operating model. Enter a new market, add a gaming vertical or simplify an established operation.','AGP состоит из модулей и настраивается под ваш бизнес. С ней можно выйти на новый рынок, добавить вертикаль или упростить уже работающий проект.')}
          tiles={[
            {size:'tall',kind:'launch',visual:<Launch/>,title:t('New brands','Новые бренды'),body:t('Launch a complete iGaming operation on AGP, with sportsbook, casino, player accounts, payments and front end on one platform built around your brand.','Запустите на AGP полноценный iGaming-проект: спортсбук, казино, аккаунты игроков, платежи и фронтенд на одной платформе под вашим брендом.')},
            {size:'wide',kind:'modules',visual:<Modules/>,title:t('Established operators','Действующие операторы'),body:t('Integrate selected modules, consolidate existing systems or connect sportsbook and casino through a more unified architecture. Take only the capabilities you need.','Подключите отдельные модули, объедините уже работающие системы или свяжите спортсбук и казино в единую архитектуру. Берите только то, что нужно.')},
            {size:'small',kind:'session',visual:<Session/>,title:t('Sportsbook and casino','Спортсбук и казино'),body:t('Players move between sports betting, slots, table games and live casino, and you see all activity in one place.','Игрок переходит от ставок на спорт к слотам, настольным играм и лайв-казино, а вы видите всю его активность в одном месте.')},
          ]}
          closing={t('Add Altenar’s sportsbook, native app, retail, trading and risk services and operational support when you need them, from single components to a full turnkey operation.','Спортсбук, нативное приложение, розница, трейдинг, риск-менеджмент и операционная поддержка Altenar подключаются, когда понадобятся: по отдельности или сразу под ключ.')}
          chips={[
            {label:t('Sportsbook','Спортсбук'),icon:symbol('sportscourt.fill')},
            {label:t('Native app','Приложение'),icon:PHONE_ICON},
            {label:t('Retail','Розница'),icon:symbol('building.2.fill')},
            {label:t('Trading','Трейдинг'),icon:symbol('chart.bar.xaxis')},
            {label:t('Risk','Риски'),icon:symbol('checkmark.shield.fill')},
          ]}
        />

        <Benefits
          id="benefits" eyebrow={t('Benefits','Преимущества')} lead={t('Fewer systems.','Меньше систем.')} accent={t('Clearer view.','Больше ясности.')}
          body={t('With the core of your operation on one platform, the business is easier to read and the player journey stays consistent across products, which supports retention and engagement.','Когда ядро бизнеса работает на одной платформе, им проще управлять, а игроку удобно переходить между продуктами. Это помогает удерживать игроков и поддерживать их активность.')}
          items={[
            {icon:DRAFT('lower-technology-costs'),title:t('Lower technology costs','Меньше расходов на технологии'),body:t('Consolidate essential platform capabilities in one place. Working with fewer systems and suppliers lowers technology overheads and reduces the complexity of keeping several platforms in step.','Всё необходимое собрано на одной платформе. Чем меньше систем и поставщиков, тем ниже расходы на технологии и тем меньше сил уходит на их стыковку.')},
            {icon:DRAFT('less-manual-work'),title:t('Less manual work','Меньше ручной работы'),body:t('Workflows and information are connected across modules instead of passed between separate tools. Day-to-day management takes fewer manual steps and less administration.','Процессы и данные связаны между модулями, их не нужно переносить из одной системы в другую. На ежедневное управление уходит меньше ручных операций.')},
            {icon:DRAFT('stronger-player-relationships'),title:t('Stronger player relationships','Крепче связь с игроками'),body:t('Connected player data shows how each player behaves across sportsbook and casino. Use it to find valuable segments and coordinate engagement across products instead of running each one separately.','Общие данные показывают, как игрок ведёт себя в спортсбуке и казино. На их основе проще находить ценные сегменты и вести коммуникацию по всем продуктам сразу, а не по каждому отдельно.')},
            {icon:DRAFT('commercial-visibility'),title:t('Commercial visibility','Прозрачная экономика'),body:t('Financial, transactional, player and game data sit together. See where revenue is generated and how each part of the operation performs, and base decisions on the full picture.','Финансы, транзакции, данные об игроках и играх лежат в одном месте. Видно, где бизнес зарабатывает и как работает каждое направление, и решения опираются на полную картину.')},
            {icon:DRAFT('room-to-expand'),title:t('Room to expand','Запас для роста'),body:t('Add products, services and market-specific capabilities on the same platform as you grow. The infrastructure supports business continuity and adapts as your operational requirements change.','Добавляйте продукты, сервисы и функции под новые рынки на той же платформе. Инфраструктура поддерживает непрерывную работу и подстраивается под новые задачи бизнеса.')},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Players','Игроки'),items:[
              {icon:DRAFT('registration-and-accounts'),title:t('Registration and accounts','Регистрация и аккаунты'),text:t('Register players and manage their accounts in one system shared by sportsbook and casino.','Регистрируйте игроков и управляйте их аккаунтами в одной системе для спортсбука и казино.')},
              {icon:DRAFT('player-profiles'),title:t('Player profiles','Профили игроков'),text:t('Profiles, account activity and transactions in one place, stored securely and visible across products.','Профиль, активность и транзакции игрока надёжно хранятся в одном месте и видны во всех продуктах.')},
              {icon:DRAFT('real-money-and-bonus-wallets'),title:t('Real-money and bonus wallets','Основной и бонусный счёт'),text:t('Manage real-money and bonus balances side by side for every player.','Реальные деньги и бонусы каждого игрока видны рядом, в одном интерфейсе.')},
              {icon:ICON('growth'),title:t('Segmentation','Сегментация'),text:t('Behavioural insights reveal valuable segments and preferences, so engagement reaches the right players.','Поведенческая аналитика выделяет ценные сегменты и предпочтения, чтобы предложения доходили до нужных игроков.')},
              {icon:DRAFT('transaction-monitoring'),title:t('Transaction monitoring','Мониторинг транзакций'),text:t('Monitor transactions and apply account controls when activity needs a closer look.','Следите за транзакциями и ограничивайте аккаунт, если активность вызывает вопросы.')},
              {icon:DRAFT('responsible-gaming'),title:t('Responsible gaming','Ответственная игра'),text:t('Responsible gaming functionality helps protect players and meet the requirements of regulated markets.','Инструменты ответственной игры защищают игроков и помогают выполнять требования регулятора.')},
            ]},
            {label:t('Payments','Платежи'),items:[
              {icon:DRAFT('gateways-and-aggregators'),title:t('Gateways and aggregators','Шлюзы и агрегаторы'),text:t('Integrations with established payment gateways and aggregators, connected to the rest of the platform.','Интеграции с известными платёжными шлюзами и агрегаторами, связанные с остальными модулями платформы.')},
              {icon:DRAFT('local-payment-methods'),title:t('Local payment methods','Местные способы оплаты'),text:t('Support local and regional methods, so players pay the way they prefer in each market.','Местные и региональные способы оплаты, к которым привыкли игроки на каждом рынке.')},
              {icon:DRAFT('crypto-payments'),title:t('Crypto payments','Криптовалюты'),text:t('Accept cryptocurrency payments through integrations in markets where regulation permits them.','Приём криптовалюты через интеграции на рынках, где это разрешено.')},
              {icon:DRAFT('kyc-and-identity'),title:t('KYC and identity','KYC и верификация'),text:t('Identity verification integrations run the KYC checks each regulated market requires.','Сервисы верификации личности проводят KYC-проверки по требованиям каждого рынка.')},
              {icon:DRAFT('aml-screening'),title:t('AML screening','AML-проверки'),text:t('AML screening and transaction monitoring connected to player accounts and payments.','AML-проверки и мониторинг транзакций связаны с аккаунтами игроков и платежами.')},
              {icon:DRAFT('fraud-prevention'),title:t('Fraud prevention','Антифрод'),text:t('Detect fraud and manage cases in the same environment as payments and player data.','Выявляйте мошенничество и разбирайте кейсы там же, где хранятся платежи и данные игроков.')},
            ]},
            {label:t('Front end','Фронтенд'),items:[
              {icon:DRAFT('custom-front-end'),title:t('Custom front end','Кастомный фронтенд'),text:t('Customise the front end and site structure around your brand and how players navigate.','Настраивайте фронтенд и структуру сайта под свой бренд и привычки игроков.')},
              {icon:ICON('management'),title:t('Content management','Управление контентом'),text:t('Manage all site content centrally in AGP’s own CMS, without a developer for routine changes.','Весь контент сайта ведётся в собственной CMS AGP. Для рядовых правок разработчик не нужен.')},
              {icon:DRAFT('menus-and-navigation'),title:t('Menus and navigation','Меню и навигация'),text:t('Control menus and navigation to shape how players discover products and promotions.','Управляйте меню и навигацией, чтобы игроки быстрее находили продукты и акции.')},
              {icon:DRAFT('banners-and-landing-pages'),title:t('Banners and landing pages','Баннеры и лендинги'),text:t('Create promotional banners and campaign landing pages in the CMS and launch campaigns without developers.','Собирайте баннеры и лендинги в CMS и запускайте кампании без разработчиков.')},
              {icon:DRAFT('blog-and-seo'),title:t('Blog and SEO','Блог и SEO'),text:t('Publish blog and editorial content and manage SEO settings from the same CMS.','Ведите блог, публикуйте статьи и управляйте SEO в той же CMS.')},
              {icon:DRAFT('multilingual-content'),title:t('Multilingual content','Многоязычный контент'),text:t('Run content in several languages and serve every market in its own language.','Контент на нескольких языках: на каждом рынке сайт говорит на родном для игрока.')},
            ]},
            {label:t('Reporting','Отчёты'),items:[
              {icon:DRAFT('player-activity'),title:t('Player activity','Активность игроков'),text:t('Track player activity and account performance across sportsbook and casino.','Следите за активностью игроков и показателями аккаунтов в спортсбуке и казино.')},
              {icon:DRAFT('cashflow'),title:t('Cashflow','Денежный поток'),text:t('Follow cashflow and every transaction in reports built on the same data as payments.','Отчёты о движении средств и транзакциях строятся на тех же данных, что и платежи.')},
              {icon:ICON('casino'),title:t('Games and providers','Игры и провайдеры'),text:t('Compare performance by game and provider to see where casino revenue comes from.','Сравнивайте игры и провайдеров и смотрите, что приносит выручку казино.')},
              {icon:DRAFT('wins-losses-and-rtp'),title:t('Wins, losses and RTP','Выигрыши, проигрыши и RTP'),text:t('Report on player wins and losses and analyse each game’s actual RTP.','Отчёты по выигрышам и проигрышам игроков и фактический RTP каждой игры.')},
              {icon:DRAFT('affiliates'),title:t('Affiliates','Аффилиаты'),text:t('Measure affiliate performance next to player data and keep affiliate spend under control.','Оценивайте эффективность аффилиатов рядом с данными игроков и контролируйте расходы на них.')},
              {icon:DRAFT('management-reports'),title:t('Management reports','Управленческие отчёты'),text:t('Operational and management reporting across products, providers and player segments.','Операционная и управленческая отчётность по продуктам, провайдерам и сегментам игроков.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} items={[
        {q:t('Can we use only some of AGP’s modules?','Можно ли взять только часть модулей AGP?'),a:t('Yes. Integrate selected capabilities or consolidate existing systems step by step, instead of replacing everything at once.','Да. Подключайте отдельные модули или переносите системы поэтапно, менять всё сразу не нужно.')},
        {q:t('Does AGP include a casino?','Есть ли в AGP казино?'),a:t('Yes. AGP connects Altenar’s sportsbook with a casino offering of slots, table games and live casino.','Да. Вместе со спортсбуком Altenar в AGP доступны слоты, настольные игры и лайв-казино.')},
        {q:t('Which payment methods are supported?','Какие способы оплаты поддерживаются?'),a:t('Established payment gateways and aggregators, local and regional methods, and cryptocurrency where permitted.','Известные платёжные шлюзы и агрегаторы, местные и региональные способы оплаты, а также криптовалюта там, где она разрешена.')},
        {q:t('Does AGP work with Fast Track CRM?','Работает ли AGP с Fast Track CRM?'),a:t('Yes. AGP integrates with Fast Track CRM for multi-channel engagement, and player activity feeds your CRM, bonus and promotional workflows.','Да. AGP интегрирована с Fast Track CRM для многоканальных коммуникаций. Активность игроков передаётся в CRM и запускает бонусные и промосценарии.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="iGaming Platform"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
