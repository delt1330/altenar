// Turnkey Sportsbook (/Sportsbook/, Sportsbook/index.html), rebuilt from the product blocks (src/product/blocks.tsx) instead of
// the portable Turnkey bundle: Figma ALTENAR.COM · Redesign › Turnkey 9910:6718 (= 10101:60006), the approved EN and RU copy
// of 16 December. Desktop follows the Figma geometry through the blocks' Turnkey options (kit.css «Turnkey Sportsbook variants»):
//   hero              → Hero artFit="square": the copy higher, the 900 × 900 «Sports Content» render under the CTA, the strip
//                       over its lower part, the tile's front corner under it (Figma 9910:6726; Boris 21.12)
//   flexible platform → PlatformSteps as on the other product pages, without a frame (Boris 20.12): the heading scrolls by,
//                       the stage pinned step by step as on AGP: the sportsbook at the back, a back-office panel per step (9910:6738; platform.tsx)
//   local market      → LeadCards over the interactive globe, as on Retail (Boris 22.12): two cards one under another, the lead
//                       on the left and three tiles on the right; the Native Mobile App tile links to its page
//   more ways to grow → Accordion stack: the four Turnkey renders docked into one block by their trays (tray: measured on the
//                       2048px renders); pointing at a render or an item spreads them, lights that render and opens the
//                       item, as Home's Turnkey stack (9910:6959; Boris 21.12)
//   feature library   → Features in light glass, four tabs of six: the accepted icons and, until Boris picks, the lab's
//                       candidates (2052977713); tabs 2–4 and Backend Control keep the longer /Sportsbook/ descriptions
// Client cases (Home's carousel, two cases), FAQ (Home's; no eyebrow, the first question open), Contact (Turnkey Sportsbook
// chosen), menu and footer are shared.
// English and Russian (?lang=ru). Mono lines behind the hero are off by default: ?code shows them as an option.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {Hero,PlatformSteps,LeadCards,Accordion,Features,Faq} from '../product/blocks';
import {PLATFORM_BACK,PLATFORM_STAGE,platformPanels} from './platform';
import {mobileAppUrl} from '../shared/routes';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const MEDIA=(name:string)=>`/_turnkey/premium-media/${name}`;
// Icons: the accepted ones (lab/features) and, until Boris picks, the lab's candidate for the tile.
const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/turnkey/${name}.svg`;
const SOLAR=(name:string)=>`/shared/solar/${name}.svg`;
// Mono lines behind the hero (an option for Boris, ?code): neutral demo lines, no endpoints, intervals or figures.
const CODE=new URLSearchParams(location.search).has('code')?[
  ['widgets.layout = "home"','widgets.add("live_now")'],
  ['theme.apply(brand)','theme.font = brand.typeface'],
  ['markets.priority = [','  "football", "tennis"',']'],
  ['promo.publish("weekend_boost")'],
  ['trading.margin = config.margin','limits.apply(profile)'],
  ['risk.alert → TRADING TEAM'],
  ['support: 24/7 ✔'],
]:undefined;

function Page(){
  useLayoutEffect(()=>{
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'wplay'},
      ecosystemGlow:true,languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="turnkey">
        {/* 1. Hero */}
        <Hero
          eyebrow={t('Solution','Решение')}
          lead={t('Turnkey sportsbook.','Спортсбук под ключ.')} accent={t('Built for market leaders.','Для лидеров рынка.')}
          body={t('Power your business with a platform that combines a fully customisable front end, premium content, expert trading and advanced risk management.','Спортсбук, который настраивается под ваш бизнес: свой дизайн сайта, премиальный контент, опытные трейдеры и контроль рисков.')}
          ctas={[{label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true}]}
          art="/turnkey/hero-sports-content.webp" artFit="square" code={CODE}
          proof={[
            {icon:DRAFT('regulatory-environments'),text:t('Built for complex regulatory environments','Подходит для стран со строгими правилами')},
            {icon:DRAFT('product-differentiation'),text:t('Real product differentiation','Продукт, непохожий на другие')},
            {icon:DRAFT('expert-support'),text:t('24/7 expert support','Поддержка экспертов 24/7')},
          ]}
        />

        {/* 2. Flexible platform: pinned steps, the player's sportsbook at the back, the tool that shapes it in front. */}
        <PlatformSteps
          id="platform" eyebrow={t('Flexible platform','Гибкая платформа')} lead={t('Your strategy evolves.','Меняется стратегия.')} accent={t('Our technology adapts.','Меняется и платформа.')}
          body={t('Launch faster and use a solution that reflects your strategy, not your provider’s limitations. Our turnkey platform combines flexible technology, expert trading and operational support.','Запускайтесь быстрее и развивайте спортсбук так, как решите вы, а не провайдер. В решение под ключ входят гибкая платформа, опытные трейдеры и операционная поддержка.')}
          back={PLATFORM_BACK} stage={PLATFORM_STAGE}
          steps={[
            {title:t('Built around your brand, designed for your players','Под ваш бренд, для ваших игроков'),body:t('A flexible, widget-based front end and intuitive drag-and-drop editor give your team the freedom to shape every aspect of your site’s look, feel and functionality.','Сайт собирается из готовых блоков, их просто перетаскивают мышкой. Внешний вид, логику и функции ваша команда меняет сама.'),panel:platformPanels[0]},
            {title:t('Flexibility across every layer','Настраивается всё'),body:t('Configure markets, content, navigation and promotions in a CMS designed around your operational needs.','Виды спорта, ставки, меню и акции меняются в CMS, сделанной под задачи оператора.'),panel:platformPanels[1]},
            {title:t('From first click to lasting loyalty','От первого клика до постоянного игрока'),body:t('Promotional tools for every stage, from acquisition to retention, help you respond to market opportunities and build lasting player value.','Акции есть для каждого этапа: привлечь игрока, увлечь и удержать. С ними проще быстро реагировать на рынок и больше зарабатывать с каждого игрока.'),panel:platformPanels[2]},
            {title:t('Proactive protection for your sportsbook','Спортсбук под защитой'),body:t('Fraud prevention and risk management tools are built to catch automated and sophisticated betting activity and protect your profits.','Система находит ботов и подозрительные ставки и защищает вашу прибыль.'),panel:platformPanels[3]},
            {title:t('Continuous support for your operation','Поддержка без выходных'),body:t('Your operation never stops, and neither do we. Technical, trading and operational teams work 24/7 as an extension of your business.','Ваш бизнес работает без остановки, и мы тоже. Технические специалисты, трейдеры и операционная команда на связи 24/7 и работают как часть вашей команды.'),panel:platformPanels[4]},
          ]}
        />

        {/* 3. Local market: Retail's lead cards over the globe (Boris 22.12). The tiles' titles are the approved list items; their
            texts are approved lines too: Retail's hero, the Products menu, Home (testimonial, stats) and this card's own lead.
            The Retail and SSBT tiles stay text until linking them to their pages is approved. */}
        <LeadCards
          globe eyebrow={t('Local market','Местный рынок')} lead={t('Local advantage.','Местный подход.')} accent={t('Global scale.','Глобальный масштаб.')}
          body={t('No two markets are the same. Adapt to local player expectations, market dynamics and regulatory requirements without compromising on scale.','В каждой стране свои игроки, свой спорт и свои правила. Подстраивайтесь под них и продолжайте расти.')}
          cards={[
            {title:t('One player journey, connected from end to end','Точки и онлайн работают вместе'),
              body:t('Retail and digital channels converge into one player journey. Manage content, betting activity and engagement through a single platform while delivering a consistent brand experience wherever your players choose to bet.','Контентом, ставками и общением с игроками вы управляете на одной платформе. Где бы человек ни поставил, он видит один и тот же бренд.'),
              items:[
                {icon:SOLAR('shop'),title:t('Retail Sportsbook','Спортсбук для розницы'),body:t('Self-service terminals, cashier betting and your digital sportsbook together on one platform.','Терминалы самообслуживания, кассы и онлайн-спортсбук на одной платформе.')},
                {icon:SOLAR('smartphone'),title:t('Native Mobile App','Нативное приложение'),body:t('Branded sportsbook apps for iOS and Android.','Спортсбук под вашим брендом для iOS и Android.'),href:mobileAppUrl},
                {icon:SOLAR('monitor'),title:t('SSBT Monitoring Software','Мониторинг SSBT'),body:t('Monitor self-service betting terminals remotely.','Следите за терминалами самообслуживания удалённо.')},
              ]},
            {title:t('Supporting confident expansion','Уверенный выход на новые рынки'),
              body:t('From market entry to ongoing operations, technology designed for complex regulatory frameworks helps navigate local requirements while maintaining a consistent, scalable sportsbook infrastructure.','Платформа рассчитана на страны со строгими правилами. Она помогает соблюдать их на старте и каждый день, а сам спортсбук остаётся одним для всех стран.'),
              items:[
                {icon:SOLAR('global'),title:t('50+ countries','50+ стран'),body:t('Local market expertise, proven across the globe.','Мы знаем, как устроены ставки в разных странах мира.')},
                {icon:SOLAR('shield-check'),title:t('Licensed by MGA, UKGC and ONJN','Лицензии MGA, UKGC и ONJN'),body:t('Fast-track market entry in strict jurisdictions.','Быстрый старт в странах со строгими правилами.')},
                {icon:SOLAR('server-square'),title:t('Scalable infrastructure','Готов к росту'),body:t('Consistent sportsbook infrastructure, from market entry to ongoing operations.','Одна и та же платформа и на запуске, и в ежедневной работе.')},
              ]},
          ]}
        />

        {/* 4. More ways to grow: the accordion beside Turnkey's pictures */}
        <Accordion
          id="grow" stack eyebrow={t('More ways to grow','Точки роста')} lead={t('Engage players.','Вовлекайте игроков.')} accent={t('Grow on your terms.','Развивайте бизнес по-своему.')}
          items={[
            {title:t('Promotions to power a competitive edge','Акции, которые выделяют вас'),body:t('Our flexible bonus engine helps you create personalised offers that increase engagement, improve retention and grow player lifetime value.','Гибкая система бонусов помогает собирать персональные предложения. Игроки чаще ставят, дольше остаются с вами и приносят больше.'),art:MEDIA('turnkey/competitive-promotions-76152bd7e96f.webp'),tray:[87,2001,1630,1799]},
            {title:t('Relevance starts with the right content','Показывайте то, что любят игроки'),body:t('From global competitions to local favourites, prioritise the sports, leagues and markets that matter most to your players.','Мировые турниры или местные лиги: поднимайте наверх тот спорт и те ставки, которые важны вашим игрокам.'),art:MEDIA('turnkey/relevant-sports-content-1c6eee94d470.webp'),tray:[89,1995,1648,1902]},
            {title:t('From insight to action, faster','Меняйте всё на ходу'),body:t('Make product and content changes in real time and act on local demand without waiting for a development queue.','Правьте сайт и контент в реальном времени и сразу отвечайте на интерес игроков. Ждать разработчиков не нужно.'),art:MEDIA('turnkey/insight-to-action-cfe7ab505b95.webp'),tray:[81,1994,1594,1768]},
            {title:t('Built for what’s next','Основа для роста'),body:t('Enter new markets, expand an existing operation or add a sportsbook to your casino. The technology adapts to each route.','Выходите в новую страну, расширяйте бизнес или добавляйте ставки к казино. Платформа подходит для любого из этих путей.'),art:MEDIA('turnkey/built-for-next-1dd6e3e3b142.webp'),tray:[91,1977,1661,1752]},
          ]}
        />

        {/* 5. Feature library: four tabs of six */}
        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Innovation Tools','Инновации'),items:[
              {icon:ICON('builder'),title:t('Bet Builder/Same Game Parlay','Конструктор ставок (Bet Builder)'),text:t('Let players combine compatible selections from the same event into one bet, with flexible options across major sports.','Игрок собирает несколько событий одного матча в одну ставку. Работает во всех основных видах спорта.')},
              {icon:ICON('specials'),title:t('Player specials','Ставки на игроков'),text:t('Offer player-focused markets that let bettors follow individual performances and build bets around the athletes they care about.','Ставки на то, как сыграет конкретный спортсмен: игрок следит за любимцами и ставит на них.')},
              {icon:ICON('acceptance'),title:t('Intelligent bet acceptance','Умный приём ставок'),text:t('Filter out minor odds movements during the live bet delay to accept more wagers at the prices players originally selected.','Пока ставка в лайве обрабатывается, коэффициент может чуть измениться. Она всё равно проходит, и по тому коэффициенту, который выбрал игрок.')},
              {icon:ICON('odds'),title:t('Boost odds manager','Повышенные коэффициенты'),text:t('Create tailored odds-boost campaigns for selected events and competitions, with configurable rules and automated campaign generation.','Повышайте коэффициенты на выбранные матчи и турниры. Правила гибкие, акции создаются автоматически.')},
              {icon:ICON('tags'),title:t('Player tags','Теги игроков'),text:t('Create and assign audience tags in bulk, then connect them with Bet Cards and Boosted Odds for more relevant promotions.','Отмечайте группы игроков тегами и показывайте каждой свои Bet Cards и повышенные коэффициенты.')},
              {icon:ICON('cashout'),title:t('Advanced cashout','Расширенный кэшаут'),text:t('Give players more control before settlement, including partial cashout that keeps part of their stake in the active bet.','Игрок может забрать часть денег до конца матча, а остальное оставить в игре.')},
            ]},
            {label:t('Engage and Retain','Вовлечение и удержание'),items:[
              {icon:DRAFT('micro-markets'),title:t('Micro markets','Микроставки'),text:t('Offer fast, in-play bets on immediate moments such as the next point or play, with outcomes decided in seconds or minutes.','Ставки на то, что случится прямо сейчас: на следующее очко или розыгрыш. Результат известен через секунды или минуты.')},
              {icon:ICON('streaming'),title:t('Live streaming','Трансляции'),text:t('Keep players close to the action with live streaming integrated into their sportsbook experience.','Игрок смотрит матч там же, где ставит.')},
              {icon:ICON('tracker'),title:t('Match trackers','Матч-трекеры'),text:t('Enrich live betting with real-time match tracking and scoreboards, helping players follow the event as it unfolds.','Ход матча и счёт в реальном времени: следить за игрой и ставить удобнее.')},
              {icon:ICON('virtual'),title:t('Virtual sports','Виртуальный спорт'),text:t('Extend your content beyond traditional sporting calendars with virtual events available around the clock.','Виртуальные матчи идут круглосуточно и заполняют паузы, когда настоящих мало.')},
              {icon:ICON('freeplay'),title:t('Free-to-play games','Бесплатные игры'),text:t('Engage new and existing users through prediction and fantasy games that do not require real-money wagers.','Прогнозы и фэнтези без реальных денег привлекают новых игроков и возвращают постоянных.')},
              {icon:ICON('tournament'),title:t('Tournament lobby','Страница турнира'),text:t('Bring markets, statistics, promotions, teams and player insights together in one dedicated hub for major competitions.','Отдельный раздел для крупного турнира: ставки, статистика, акции, команды и игроки.')},
            ]},
            {label:t('Promotional Tools','Акции и бонусы'),items:[
              {icon:ICON('early'),title:t('Early & Super Early Payout','Ранняя выплата'),text:t('Settle eligible football bets as winners when a team takes a two-goal lead, or a one-goal lead with Super Early Payout.','Как только команда ведёт в два мяча, подходящая ставка на футбол сразу считается выигравшей. С Super Early Payout хватает одного.')},
              {icon:ICON('boredraw'),title:t('Bore Draw','Возврат при 0:0'),text:t('Refund losing qualifying football bets when the match ends 0–0, with eligible competitions and markets configured by the operator.','Если матч закончился 0:0, проигравшие ставки по условиям акции возвращаются. Турниры и виды ставок выбираете вы.')},
              {icon:ICON('winnings'),title:t('Winnings Boost','Увеличенный выигрыш'),text:t('Let players increase potential net winnings on qualifying bets without changing their stake, using operator-defined campaign criteria.','По подходящим ставкам игрок может выиграть больше, не меняя сумму. Условия акции задаёте вы.')},
              {icon:ICON('multiple'),title:t('Multiple Bonus','Бонус на экспресс'),text:t('Add bonus winnings to successful accumulator bets, with the bonus increasing according to the number of selections.','Бонус к выигрышу, если экспресс сыграл. Чем больше событий в нём, тем выше бонус.')},
              {icon:ICON('rewards'),title:t('Rewards System','Программа наград'),text:t('Award free prize-draw entries for qualifying bets, with customisable campaign rules, prize pools and payout structures.','За подходящие ставки игрок получает бесплатные билеты в розыгрыш. Правила, призовой фонд и выплаты настраиваются.')},
              {icon:ICON('riskfree'),title:t('Risk-Free Bet','Безрисковая ставка'),text:t('Offer promotional bets without risking players’ own funds, with qualifying conditions and bonus amounts configured by the operator.','Акция, в которой игрок не рискует своими деньгами. Условия и размер бонуса задаёте вы.')},
            ]},
            {label:t('Backend Control','Бэк-офис'),items:[
              {icon:ICON('management'),title:t('Content and layout management','Контент и блоки'),text:t('Shape your sportsbook with a widget-based front end and drag-and-drop editor across desktop, mobile and retail channels.','Настраивайте сайт, мобильную версию и терминалы: собирайте страницы из виджетов и переставляйте их мышкой.')},
              {icon:DRAFT('drag-and-drop-editor'),title:t('Drag-and-drop editor','Редактор без кода'),text:t('Arrange front-end widgets visually in a drag-and-drop editor, without code or a development queue.','Расставляйте виджеты мышкой, без кода и очереди в разработку.')},
              {icon:DRAFT('sport-and-market-priorities'),title:t('Sport and market priorities','Порядок видов спорта'),text:t('Put the sports, leagues and markets your players follow first.','Поднимайте наверх спорт, лиги и ставки, за которыми следят ваши игроки.')},
              {icon:ICON('trading'),title:t('Flexible trading management','Свои условия ставок'),text:t('Configure margins, limits and bet acceptance to suit your strategy, supported by managed trading expertise.','Сами задавайте маржу, лимиты и правила приёма ставок. Опытные трейдеры помогут.')},
              {icon:ICON('profiling'),title:t('Risk management and player profiling','Риски и профили игроков'),text:t('Combine player profiling, automated alerts and experienced trading teams to identify unusual betting patterns and manage exposure.','Профили игроков, автоматические уведомления и опытные трейдеры помогают вовремя замечать необычные ставки и управлять рисками.')},
              {icon:DRAFT('fraud-prevention'),title:t('Fraud prevention','Защита от мошенников'),text:t('Catch automated and sophisticated betting activity before it hits your margin.','Находите ботов и подозрительные ставки до того, как они ударят по прибыли.')},
            ]},
          ]}
        />
      </main>

      {/* 6. Client cases: Home's carousel, two cases */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 7. FAQ: Home's section */}
      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} open={0} items={[
        {q:t('How long does a turnkey deployment typically take?','Сколько занимает запуск под ключ?'),a:t('Depending on your branding customisation and licence status, deployments typically launch in 8 to 12 weeks.','Обычно 8–12 недель. Срок зависит от того, сколько менять в дизайне и в каком статусе ваша лицензия.')},
        {q:t('Are we required to source separate data and odds feeds?','Нужно ли отдельно покупать данные и коэффициенты?'),a:t('No. Sports content, odds and trading are part of the platform, so there are no separate feeds to contract.','Нет. Спортивные данные, коэффициенты и трейдинг уже входят в платформу.')},
        {q:t('Does the system support localised sports priority filters?','Можно ли самим решать, какой спорт показывать первым?'),a:t('Yes. You decide which sports, leagues and markets come first in each market and can change them in real time.','Да. Для каждой страны вы сами решаете, какой спорт, лиги и ставки идут первыми, и меняете порядок в реальном времени.')},
        {q:t('Is the wallet architecture compatible with existing casino software?','Подойдёт ли спортсбук к кошельку нашего казино?'),a:t('Yes. The sportsbook connects to your existing casino platform and player account system.','Да. Спортсбук подключается к вашей казино-платформе и системе аккаунтов игроков.')},
        {q:t('How far can we customise the front end?','Что можно поменять на сайте?'),a:t('Layouts, styling, widgets and content are all configurable in the drag-and-drop editor and CMS. For full ownership of the interface, use the Sportsbook Front-End API.','Расположение блоков, стиль, виджеты и контент. Всё это делается в визуальном редакторе и CMS. Если нужен полностью свой интерфейс, подойдёт Sportsbook Front-End API.')},
        {q:t('What support do we get after launch?','Какая поддержка будет после запуска?'),a:t('Dedicated technical, trading and operational teams work with you 24/7, as an extension of your own team.','С вами 24/7 работают технические специалисты, трейдеры и операционная команда. Они становятся частью вашей команды.')},
      ]}/>

      {/* 8. Contact (Figma: no closing block before it) */}
      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Turnkey Sportsbook"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
