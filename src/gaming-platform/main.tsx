// Altenar Gaming Platform (AGP) product page: the copy from Notion «Altenar Gaming Platform» in the 10-block
// structure of the copy review (artifact «Altenar Gaming Platform Review», «Как предлагаю»): modularity first,
// then what the one platform gives, player value, payments, front end, reporting, cases, FAQ, Contact.
// Every section is a block from src/product/blocks.tsx in Mobile App's layout:
//   hero                    → Hero with the art under the strip, running under the next section
//   modular platform        → Platform ("Technology": a row per point with an icon, a screen beside them; its card
//                             covers the hero art, as on Mobile App)
//   one platform            → Cards (3 + 2, picture at the bottom)
//   player value            → Tools with a phone (nav · phone · copy)
//   payments and compliance → Cards (three across)
//   front end               → Features (icon tiles: the capabilities have no copy of their own)
//   reporting               → Platform (a row per report)
//   closing                 → Closing before Contact (the brief's «A platform for growth»)
// Pictures are Mobile App's, standing in until AGP art exists. The Fast Track figures stay out until the product
// team confirms them (review, note p14). FAQ is Home's; Contact, menu and footer are shared.
// The page is in English and Russian (?lang=ru): the switch in the corner, lang.tsx. Menu, Contact, footer and the case
// card are shared and stay in English.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {setupCases,node} from '../sections';
import {LangSwitch,restoreScroll,t} from './lang';
import {Hero,Tools,Cards,Features,Platform,Closing,Faq} from '../product/blocks';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountScrollSteps,mountRisingCards,mountEntrances,mountBlockReveal,fitPhoneStage} from '../product/kit';
import {softenBorders} from '../shared/border-opacity';
import {setupSmoothScroll} from '../premium/smooth-scroll';
import {revealGroups,FOOTER_GROUP} from '../premium/block-reveal';
import {mountFooter} from '../shared/footer';
import {mountSplitButtons,prepareSplitButtons} from '../shared/split-button';
import {mountNavigation} from '../shared/navigation';
import {mountMonoType} from '../shared/mono-type';
import {mountHeadingPeriods} from '../shared/heading-periods';
import {mountCornerSmoothing} from '../shared/corner-smoothing';
import {mountContactDock} from '../shared/contact-dock';
import {mountReview} from '../review';
import {fitToolsStage} from '../shared/tools-stage';
import {mountSectionGlows} from '../shared/sportsbook-glows';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';

const CONTACT='#contact-sales';
const ANSWER=t('Answer to come from the product team.','Ответ подготовит продуктовая команда.');
// SF Symbols rendered to PNG (public/shared/sf-symbols), as on Mobile App.
const SF=(name:string)=>`/shared/sf-symbols/${name}.png`;
// Stand-ins from Mobile App (Figma, Product / Mobile App) until AGP art exists.
const STANDIN=(name:string)=>`/mobile-app/figma/${name}`;
const GAUGE=STANDIN('card-gauge.webp'),SCREEN=STANDIN('brand-editor.webp');

function Page(){
  useLayoutEffect(()=>{
    const root=document.querySelector<HTMLElement>('.premium-page')!;
    const nav=root.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]')!,footer=root.querySelector<HTMLElement>('[data-name="footer--window"]')!;
    const main=root.querySelector<HTMLElement>('.tp-main')!,hero=main.querySelector<HTMLElement>('.tp-hero')!;
    root.querySelector('.pp-after-faq')!.nextElementSibling!.id=CONTACT.slice(1);
    prepareNavbar(nav);
    mountFooter(footer);
    // Home's smooth wheel scroll; started before the page glow, which follows it.
    setupSmoothScroll();
    const background=mountPageGlow();
    mountHeroBackdrop(hero,background);
    mountSectionGlows();
    mountNavigation();

    // Buttons: Home's split button, Turnkey's hero look; the first of each row is the gradient primary.
    const go=(selector:string)=>document.querySelector(selector)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    // Client cases as on Mobile App: one case, heading centred over the card.
    const cases=node('4011:41475')!;
    cases.dataset.casesLayout='single';
    cases.querySelectorAll('[data-name="case__shapes"]').forEach(el=>el.remove());
    const title=cases.querySelectorAll<HTMLElement>('[data-name="cases__heading"]>p')[1];
    title.innerHTML=t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases.','клиентов.')+'</span>';title.classList.add('premium-heading');
    setupCases({limit:1});
    cases.querySelectorAll('[data-name="cases__controls"],[data-name="pagination__dot"]').forEach(el=>el.remove());
    prepareSplitButtons(root);
    root.querySelectorAll<HTMLElement>('.pp-cta').forEach(slot=>{
      const button=slot.firstElementChild as HTMLElement;
      button.removeAttribute('id');button.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      button.classList.add('tp-original-cta');if(slot.dataset.primary)button.classList.add('premium-primary');else button.dataset.splitVariant='light';
      button.setAttribute('role','button');button.tabIndex=0;
      const run=()=>go(slot.dataset.target!);
      button.addEventListener('click',run);
      button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run();}});
    });
    root.querySelector(CONTACT)?.querySelectorAll<HTMLElement>('[data-name="button-split__label"]').forEach(label=>label.parentElement!.classList.add('premium-primary'));
    nav.querySelectorAll<HTMLElement>('[data-name="navbar__cta"]').forEach(cta=>{cta.setAttribute('role','button');cta.tabIndex=0;cta.addEventListener('click',()=>go(CONTACT));});

    main.querySelectorAll<HTMLElement>('.rd-tools').forEach(mountScrollSteps);
    main.querySelectorAll<HTMLElement>('.rd-tools .rd-sticky').forEach(fitToolsStage);
    main.querySelectorAll<HTMLElement>('.rd-tools[data-art-fit="phone"]').forEach(fitPhoneStage);
    main.querySelectorAll<HTMLElement>('.tp-local .tp-disclosure-list').forEach(mountRisingCards);
    // The hero enters line by line; every block after it glides in whole as it scrolls into view.
    // The footer enters part by part as on Home.
    revealGroups([FOOTER_GROUP]);
    mountEntrances(hero);
    mountBlockReveal([...main.children,...main.parentElement!.children].filter((el):el is HTMLElement=>el instanceof HTMLElement&&el!==main&&el!==hero&&el.offsetHeight>0));
    mountMonoType();mountHeadingPeriods();mountCornerSmoothing();softenBorders();mountReview();
    document.fonts.ready.then(()=>{mountSplitButtons();mountContactDock();document.documentElement.classList.add('ready');restoreScroll();});
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="gaming-platform">
        {/* Headings end with a full stop, as on Mobile App. */}
        {/* 1. Hero: what AGP is, three points, one button */}
        <Hero
          eyebrow="ALTENAR GAMING PLATFORM"
          lead={t('The complete solution','Комплексное решение')} accent={t('for your iGaming operation.','для вашего iGaming-бизнеса.')}
          body={t('One integrated platform brings together your entire iGaming operation. From sportsbook and casino to player management, payments and compliance, the Altenar Gaming Platform (AGP) connects all the technology you need to manage and grow your business.','Одна интегрированная платформа объединяет весь ваш iGaming-бизнес. Спортсбук и казино, управление игроками, платежи и комплаенс: Altenar Gaming Platform (AGP) связывает все технологии, которые нужны, чтобы управлять бизнесом и развивать его.')}
          ctas={[{label:t('Request a demo','Запросить демо'),target:CONTACT,primary:true}]}
          art={STANDIN('phones-hero.webp')} artFit="phone"
          proof={[
            {icon:SF('square.stack.3d.up.fill'),text:t('Modular architecture','Модульная архитектура')},
            {icon:SF('sportscourt.fill'),text:t('Unified sportsbook and casino','Единые спортсбук и казино')},
            {icon:SF('person.text.rectangle.fill'),text:t('Connected player data','Связанные данные игроков')},
          ]}
        />

        {/* 2. Modular platform: the first question of an operator who already runs PAM, payments or a sportsbook */}
        <Platform
          id="modular-platform" eyebrow={t('MODULAR PLATFORM','МОДУЛЬНАЯ ПЛАТФОРМА')} lead={t('Technology aligned','Технологии')} accent={t('with your ambitions.','под ваши амбиции.')}
          body={t('Every operator has different commercial priorities, technology requirements and plans for expansion. AGP\'s modular architecture gives the platform the flexibility to be configured around these needs, rather than imposing a single operating model.','У каждого оператора свои коммерческие приоритеты, технические требования и планы расширения. Модульная архитектура AGP позволяет настроить платформу под эти задачи, а не навязывает единую модель работы.')}
          note={t('From individual platform components to a comprehensive turnkey operation, Altenar brings together the technology and industry expertise needed to support operators at different stages of development.','От отдельных компонентов платформы до полноценного решения под ключ: Altenar объединяет технологии и отраслевую экспертизу, чтобы поддерживать операторов на разных этапах развития.')}
          steps={[
            {icon:SF('building.2.fill'),title:t('For established operators.','Для действующих операторов.'),body:t('Integrate selected capabilities, consolidate existing systems or connect sportsbook and casino operations through a more unified architecture.','Подключайте отдельные возможности, объединяйте существующие системы или связывайте спортсбук и казино в более цельную архитектуру.'),art:SCREEN},
            {icon:SF('sportscourt.fill'),title:t('A unified sportsbook and casino ecosystem.','Единая экосистема спортсбука и казино.'),body:t('AGP connects Altenar\'s proven sportsbook technology with a broad casino offering, allowing you to bring multiple gaming verticals together within one branded operation. Players can move between sports betting, slots, table games and live casino while operators retain a connected view of activity across their products.','AGP связывает проверенную технологию спортсбука Altenar с широким выбором казино, чтобы вы могли объединить несколько игровых вертикалей под одним брендом. Игроки переходят между ставками на спорт, слотами, настольными играми и live-казино, а оператор видит активность по всем продуктам целиком.'),art:SCREEN},
            {icon:SF('sparkles'),title:t('The Altenar advantage.','Преимущество Altenar.'),body:t('Combine the platform with Altenar\'s sportsbook, native mobile app, retail betting solutions, trading and risk services and operational support to create a connected solution aligned with your business model.','Дополните платформу спортсбуком Altenar, нативным мобильным приложением, решениями для розничных ставок, трейдингом, риск-менеджментом и операционной поддержкой, чтобы получить связанное решение под вашу бизнес-модель.'),art:SCREEN},
            {icon:SF('flag.fill'),title:t('For new brands.','Для новых брендов.'),body:t('New brands can use the platform as the foundation for launching a complete iGaming operation.','Новые бренды могут взять платформу за основу для запуска полноценного iGaming-бизнеса.'),art:SCREEN},
          ]}
        />

        {/* 3. One platform: the five benefits as cards, 3 + 2 */}
        <Cards
          id="one-platform" eyebrow={t('ONE PLATFORM','ЕДИНАЯ ПЛАТФОРМА')} lead={t('All your tech','Все ваши технологии')} accent={t('perfectly in sync.','работают синхронно.')}
          body={t('AGP brings the essential components of an iGaming operation into one connected environment. From player accounts and payments to gaming content, CRM and reporting, your team can work from a shared operational foundation rather than managing multiple disconnected solutions.','AGP объединяет ключевые компоненты iGaming-бизнеса в одной связанной среде. Аккаунты игроков и платежи, игровой контент, CRM и отчётность: команда работает на общей операционной основе, а не управляет множеством разрозненных решений.')}
          note={t('This provides a clearer view of the business and creates a consistent player journey to improve retention and engagement. Reduce the burden of managing fragmented technology and support business continuity.','Так бизнес виден яснее, а путь игрока становится последовательным, что повышает удержание и вовлечённость. Снизьте нагрузку от управления разрозненными технологиями и обеспечьте непрерывность бизнеса.')}
          rows={[
            [{title:t('Lower technology overheads.','Ниже затраты на технологии.'),body:t('Consolidate essential platform capabilities and reduce the complexity of managing multiple systems and suppliers.','Объедините ключевые возможности платформы и сократите сложность управления множеством систем и поставщиков.'),art:GAUGE},
             {title:t('Greater operational efficiency.','Выше операционная эффективность.'),body:t('Connect workflows and information to reduce manual processes and administrative demands.','Свяжите процессы и данные, чтобы сократить ручную работу и административную нагрузку.'),art:GAUGE},
             {title:t('More valuable player relationships.','Более ценные отношения с игроками.'),body:t('Use connected player data to understand behaviour and coordinate engagement across products.','Используйте связанные данные игроков, чтобы понимать их поведение и согласовывать вовлечение по всем продуктам.'),art:GAUGE}],
            [{title:t('Better commercial visibility.','Яснее коммерческая картина.'),body:t('Access a broader view of financial and operational performance to support more informed decisions.','Получите более полный обзор финансовых и операционных показателей для взвешенных решений.'),art:GAUGE},
             {title:t('A platform for expansion.','Платформа для расширения.'),body:t('Add products, services and market-specific capabilities around technology designed to support the next stage of your growth journey.','Добавляйте продукты, сервисы и возможности для отдельных рынков на основе технологии, созданной для следующего этапа вашего роста.'),art:GAUGE}],
          ]}
        />

        {/* 4. Player value: accounts, segments, CRM, controls — a screen per point */}
        <Tools
          id="player-value" eyebrow={t('PLAYER VALUE','ЦЕННОСТЬ ИГРОКОВ')} lead={t('Unlock more value','Больше ценности')} accent={t('from every player.','от каждого игрока.')} artFit="phone"
          body={t('AGP\'s Player Account Management system brings player profiles, account activity and transactional information securely together, giving your business a connected view of player behaviour across sportsbook and casino.','Система управления аккаунтами игроков (PAM) в AGP надёжно объединяет профили, активность и транзакции и даёт бизнесу связанную картину поведения игроков в спортсбуке и казино.')}
          items={[
            {nav:t('Player accounts','Аккаунты игроков'),title:t('Player accounts.','Аккаунты игроков.'),body:t('Player registration and account management. Centralised player profiles and activity tracking. Real-money and bonus wallet management.','Регистрация игроков и управление аккаунтами. Единые профили игроков и отслеживание активности. Управление реальным и бонусным кошельками.'),art:STANDIN('phone-player.webp')},
            {nav:t('Segmentation and insights','Сегментация и аналитика'),title:t('Segmentation and insights.','Сегментация и аналитика.'),body:t('Player segmentation and behavioural insights provide a stronger foundation for identifying valuable segments, understanding preferences and coordinating relevant engagement to increase long-term player value.','Сегментация игроков и поведенческая аналитика помогают находить ценные сегменты, понимать предпочтения и согласовывать релевантное вовлечение, чтобы растить долгосрочную ценность игроков.'),art:STANDIN('phone-player.webp')},
            {nav:t('CRM and promotions','CRM и промо'),title:t('CRM and promotions.','CRM и промо.'),body:t('AGP connects player activity with CRM, bonus and promotional workflows. Use player information and behavioural triggers to improve the relevance of promotional activity and give teams greater control over marketing and affiliate expenditure. Integration with Fast Track CRM for multi-channel engagement.','AGP связывает активность игроков с CRM, бонусами и промо. Данные игроков и поведенческие триггеры делают промо релевантнее и дают команде больше контроля над маркетинговыми и партнёрскими расходами. Интеграция с Fast Track CRM для многоканального вовлечения.'),art:STANDIN('phone-player.webp')},
            {nav:t('Account controls','Контроль аккаунтов'),title:t('Account controls.','Контроль аккаунтов.'),body:t('Transaction monitoring and account controls. Responsible gaming functionality.','Мониторинг транзакций и контроль аккаунтов. Инструменты ответственной игры.'),art:STANDIN('phone-player.webp')},
          ]}
        />

        {/* 5. Payments and compliance: three cards */}
        <Cards
          id="payments" eyebrow={t('PAYMENTS AND COMPLIANCE','ПЛАТЕЖИ И КОМПЛАЕНС')} lead={t('Make every transaction','Каждая транзакция')} accent={t('work smarter.','работает эффективнее.')}
          body={t('AGP connects payment methods, KYC services and compliance tools within the wider platform, helping your team coordinate essential processes through an integrated environment.','AGP связывает платёжные методы, KYC-сервисы и инструменты комплаенса внутри платформы, чтобы команда вела ключевые процессы в единой среде.')}
          note={t('Support a payment experience shaped around local preferences, while connecting the verification and monitoring services required to operate across regulated markets.','Стройте платёжный опыт с учётом местных предпочтений и подключайте сервисы верификации и мониторинга, нужные для работы на регулируемых рынках.')}
          rows={[[
            {title:t('Payments.','Платежи.'),body:t('Integration with established payment gateways and aggregators. Support for local and regional payment methods. Cryptocurrency payment integrations where permitted.','Интеграция с ведущими платёжными шлюзами и агрегаторами. Поддержка локальных и региональных платёжных методов. Криптовалютные платежи там, где они разрешены.'),art:GAUGE},
            {title:t('KYC and verification.','KYC и верификация.'),body:t('KYC and identity verification integrations.','Интеграции KYC и проверки личности.'),art:GAUGE},
            {title:t('AML and fraud.','AML и антифрод.'),body:t('AML screening and transaction monitoring. Fraud prevention and case management.','AML-скрининг и мониторинг транзакций. Предотвращение мошенничества и разбор инцидентов.'),art:GAUGE},
          ]]}
        />

        {/* 6. Front end: the capabilities as tiles */}
        <Features
          id="front-end" eyebrow={t('FRONT END','ФРОНТЕНД')} lead={t('A platform shaped','Платформа')} accent={t('around your brand.','под ваш бренд.')}
          body={t('AGP includes an in-house front-end solution and content management system, giving you greater control over campaign execution and conversion opportunities without relying on development teams for every routine content change.','В AGP есть собственный фронтенд и система управления контентом: вы сами управляете кампаниями и конверсией и не зовёте разработчиков ради каждой рутинной правки контента.')}
          groups={[{label:t('Front end','Фронтенд'),items:[
            {icon:SF('rectangle.3.group.fill'),title:t('Customisable front end and site structure','Настраиваемый фронтенд и структура сайта')},
            {icon:SF('doc.richtext.fill'),title:t('Centralised content management','Централизованное управление контентом')},
            {icon:SF('line.3.horizontal'),title:t('Menu and navigation controls','Управление меню и навигацией')},
            {icon:SF('megaphone.fill'),title:t('Promotional banners and campaign landing pages','Промо-баннеры и лендинги кампаний')},
            {icon:SF('newspaper.fill'),title:t('Blog and editorial content management','Управление блогом и редакционным контентом')},
            {icon:SF('character.bubble.fill'),title:t('Multilingual content support','Поддержка мультиязычного контента')},
            {icon:SF('magnifyingglass'),title:t('SEO settings and management','Настройки и управление SEO')},
          ]}]}
        />

        {/* 7. Reporting: a row per report, the screen beside them */}
        <Platform
          id="reporting" eyebrow={t('REPORTING','ОТЧЁТНОСТЬ')} lead={t('More informed','Более взвешенные')} accent={t('business decisions.','бизнес-решения.')}
          body={t('AGP brings together financial, transactional, player and gaming data to provide a broader view of business performance.','AGP объединяет финансовые, транзакционные, игровые данные и данные игроков в более полную картину эффективности бизнеса.')}
          note={t('Rather than relying on disconnected reporting environments, teams can access insights across different products, providers and player segments.','Вместо разрозненных систем отчётности команды получают аналитику по разным продуктам, провайдерам и сегментам игроков.')}
          steps={[
            {icon:SF('person.crop.circle.fill'),title:t('Player activity and account performance.','Активность игроков и показатели аккаунтов.'),body:'',art:SCREEN},
            {icon:SF('banknote.fill'),title:t('Cashflow and transactions.','Денежный поток и транзакции.'),body:'',art:SCREEN},
            {icon:SF('gamecontroller.fill'),title:t('Game and provider performance.','Эффективность игр и провайдеров.'),body:'',art:SCREEN},
            {icon:SF('plusminus.circle.fill'),title:t('Player wins and losses.','Выигрыши и проигрыши игроков.'),body:'',art:SCREEN},
            {icon:SF('percent'),title:t('Actual game RTP analysis.','Анализ фактического RTP игр.'),body:'',art:SCREEN},
            {icon:SF('person.line.dotted.person.fill'),title:t('Affiliate performance.','Эффективность аффилиатов.'),body:'',art:SCREEN},
            {icon:SF('chart.bar.doc.horizontal.fill'),title:t('Operational and management reporting.','Операционная и управленческая отчётность.'),body:'',art:SCREEN},
          ]}
        />
      </main>

      {/* 8. Client cases: Home's carousel, one case (an AGP case is still to come) */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 9. FAQ: Home's section; answers come from the product team */}
      <Faq title={t('FAQ.','Частые вопросы.')} items={[
        {q:t('Can we migrate existing players and balances?','Можно ли перенести текущих игроков и их балансы?'),a:ANSWER},
        {q:t('Which modules can we take on their own?','Какие модули можно подключить отдельно?'),a:ANSWER},
        {q:t('Who owns the player data?','Кому принадлежат данные игроков?'),a:ANSWER},
        {q:t('Which markets and licences is AGP certified for?','Для каких рынков и лицензий сертифицирована AGP?'),a:ANSWER},
        {q:t('How many casino games and providers are available?','Сколько игр казино и провайдеров доступно?'),a:ANSWER},
        {q:t('How long does a launch or migration take?','Сколько времени занимает запуск или миграция?'),a:ANSWER},
      ]}/>

      {/* 10. Closing: the brief's final block, one button to the form */}
      <div className="tp-main">
        <Closing
          eyebrow="ALTENAR GAMING PLATFORM" lead={t('A platform','Платформа')} accent={t('for growth.','для роста.')}
          body={t('Connect your sportsbook, casino, players, payments and engagement through the Altenar Gaming Platform. Discover how an integrated iGaming platform can help simplify your operation, improve player value and create more opportunities for sustainable growth.','Объедините спортсбук, казино, игроков, платежи и вовлечение в Altenar Gaming Platform. Узнайте, как интегрированная iGaming-платформа помогает упростить работу, повысить ценность игроков и открыть больше возможностей для устойчивого роста.')}
          ctas={[{label:t('Request a demo','Запросить демо'),target:CONTACT,primary:true}]}
        />
      </div>

      {/* 11. Contact */}
      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
    <LangSwitch/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
