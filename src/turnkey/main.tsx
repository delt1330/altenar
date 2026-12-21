// Turnkey Sportsbook (/Sportsbook/, Sportsbook/index.html), rebuilt from the product blocks (src/product/blocks.tsx) instead of
// the portable Turnkey bundle: Figma ALTENAR.COM · Redesign › Turnkey 9910:6718 (= 10101:60006), the approved EN and RU copy
// of 16 December. Desktop follows the Figma geometry through the blocks' Turnkey options (kit.css «Turnkey Sportsbook variants»):
//   hero              → Hero artFit="square": the copy higher, the 900 × 900 «Sports Content» render under the CTA, the strip
//                       over its lower part, the tile's front corner under it (Figma 9910:6726; Boris 21.12)
//   flexible platform → PlatformSteps as on the other product pages, without a frame (Boris 20.12): the heading scrolls by,
//                       the stage pinned step by step as on AGP: the sportsbook at the back, a back-office panel per step (9910:6738; platform.tsx)
//   local market      → Local still over the interactive globe (public/shared/globe.js): two cards side by side, no stagger
//                       or rise (9910:6802); list items link to the products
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
import {Hero,PlatformSteps,Local,Accordion,Features,Faq} from '../product/blocks';
import {PLATFORM_BACK,PLATFORM_STAGE,platformPanels} from './platform';
import {mobileAppUrl} from '../shared/routes';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const MEDIA=(name:string)=>`/_turnkey/premium-media/${name}`;
// Icons: the accepted ones (lab/features) and, until Boris picks, the lab's candidate for the tile.
const ICON=(name:string)=>`/shared/feature-icons/accepted/${name}.svg`;
const DRAFT=(name:string)=>`/shared/feature-icons/draft/turnkey/${name}.svg`;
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
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases.','клиентов.')+'</span>',count:1,slug:'wplay',picture:'/premium-media/turnkey/sports-content-v2.webp'},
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
          body={t('Power your business with a platform that combines a fully customisable front end, premium content, expert trading and advanced risk management.','Платформа объединяет полностью настраиваемый фронтенд, спортивный контент, профессиональный трейдинг и риск-менеджмент.')}
          ctas={[{label:t('Contact sales','Связаться с нами'),target:CONTACT,primary:true}]}
          art="/turnkey/hero-sports-content.webp" artFit="square" code={CODE}
          proof={[
            {icon:DRAFT('regulatory-environments'),text:t('Built for complex regulatory environments','Для сложной регуляторной среды')},
            {icon:DRAFT('product-differentiation'),text:t('Real product differentiation','Реальное отличие от конкурентов')},
            {icon:DRAFT('expert-support'),text:t('24/7 expert support','Экспертная поддержка 24/7')},
          ]}
        />

        {/* 2. Flexible platform: pinned steps, the player's sportsbook at the back, the tool that shapes it in front. */}
        <PlatformSteps
          id="platform" eyebrow={t('Flexible platform','Гибкая платформа')} lead={t('Your strategy evolves.','Стратегия меняется.')} accent={t('Our technology adapts.','Платформа подстраивается.')}
          body={t('Launch faster and use a solution that reflects your strategy, not your provider’s limitations. Our turnkey platform combines flexible technology, expert trading and operational support.','Запускайтесь быстрее и стройте спортсбук под свою стратегию, а не под ограничения провайдера. Гибкие технологии, трейдинг и операционная поддержка — в одной платформе под ключ.')}
          back={PLATFORM_BACK} stage={PLATFORM_STAGE}
          steps={[
            {title:t('Built around your brand. Designed for your players.','Под ваш бренд. Для ваших игроков.'),body:t('A flexible, widget-based front end and intuitive drag-and-drop editor give your team the freedom to shape every aspect of your site’s look, feel and functionality.','Фронтенд на виджетах и визуальный редактор drag-and-drop позволяют вашей команде настроить внешний вид, ощущения и функции сайта до мелочей.'),panel:platformPanels[0]},
            {title:t('Flexibility across every layer','Гибкость на каждом уровне'),body:t('Configure markets, content, navigation and promotions in a CMS designed around your operational needs.','Рынки, контент, навигация и промоакции настраиваются в CMS, созданной под ваши операционные задачи.'),panel:platformPanels[1]},
            {title:t('From first click to lasting loyalty','От первого клика до лояльности'),body:t('Promotional tools for every stage, from acquisition to retention, help you respond to market opportunities and build lasting player value.','Промоинструменты для каждого этапа, от привлечения до удержания, помогают ловить возможности рынка и повышать ценность игрока.'),panel:platformPanels[2]},
            {title:t('Proactive protection for your sportsbook','Защита спортсбука'),body:t('Fraud prevention and risk management tools are built to catch automated and sophisticated betting activity and protect your profits.','Антифрод и риск-менеджмент выявляют ботов и сложные схемы ставок и защищают вашу прибыль.'),panel:platformPanels[3]},
            {title:t('Continuous support for your operation','Поддержка без перерывов'),body:t('Your operation never stops, and neither do we. Technical, trading and operational teams work 24/7 as an extension of your business.','Ваш бизнес не останавливается — и мы тоже. Технические, трейдинговые и операционные команды работают 24/7 как часть вашей команды.'),panel:platformPanels[4]},
          ]}
        />

        {/* 3. Local market: two cards over the globe. The Retail and SSBT items stay text until linking them to their pages is approved. */}
        <Local
          eyebrow={t('Local market','Локальный рынок')} lead={t('Local advantage.','Локальное преимущество.')} accent={t('Global scale.','Глобальный масштаб.')}
          body={t('No two markets are the same. Adapt to local player expectations, market dynamics and regulatory requirements without compromising on scale.','Рынки не похожи друг на друга. Учитывайте ожидания игроков, динамику рынка и требования регулятора, не теряя в масштабе.')}
          globe still
          cards={[
            {title:t('One player journey, connected from end to end','Один путь игрока от начала до конца'),
              body:[t('Retail and digital channels converge into one player journey. Manage content, betting activity and engagement through a single platform while delivering a consistent brand experience wherever your players choose to bet.','Розница и онлайн сходятся в один путь игрока. Контент, ставки и вовлечение управляются из одной платформы, а бренд выглядит одинаково везде, где игрок делает ставку.')],
              list:[t('Retail Sportsbook','Розничный спортсбук'),{label:t('Native Mobile App','Мобильное приложение'),href:mobileAppUrl},t('SSBT Monitoring Software','Мониторинг SSBT')]},
            {title:t('Supporting confident expansion','Уверенная экспансия'),
              body:[t('From market entry to ongoing operations, technology designed for complex regulatory frameworks helps navigate local requirements while maintaining a consistent, scalable sportsbook infrastructure.','От выхода на рынок до ежедневной работы: технологии для сложной регуляторики помогают выполнять местные требования на единой масштабируемой инфраструктуре.')],
              list:[t('50+ countries','50+ стран'),t('Licensed by MGA, UKGC and ONJN','Лицензии MGA, UKGC и ONJN'),t('Consistent, scalable sportsbook infrastructure','Единая масштабируемая инфраструктура спортсбука')]},
          ]}
        />

        {/* 4. More ways to grow: the accordion beside Turnkey's pictures */}
        <Accordion
          id="grow" stack eyebrow={t('More ways to grow','Больше способов расти')} lead={t('Engage players.','Вовлекайте игроков.')} accent={t('Grow on your terms.','Растите на своих условиях.')}
          items={[
            {title:t('Promotions to power a competitive edge','Промо как конкурентное преимущество'),body:t('Our flexible bonus engine helps you create personalised offers that increase engagement, improve retention and grow player lifetime value.','Гибкий бонусный движок создаёт персональные предложения, которые повышают вовлечённость, удержание и пожизненную ценность игрока.'),art:MEDIA('turnkey/competitive-promotions-76152bd7e96f.webp'),tray:[87,2001,1630,1799]},
            {title:t('Relevance starts with the right content','Ценность начинается с контента'),body:t('From global competitions to local favourites, prioritise the sports, leagues and markets that matter most to your players.','От мировых турниров до местных лиг: выводите вперёд виды спорта, чемпионаты и рынки, которые важны вашим игрокам.'),art:MEDIA('turnkey/relevant-sports-content-1c6eee94d470.webp'),tray:[89,1995,1648,1902]},
            {title:t('From insight to action, faster','От данных к действию — быстрее'),body:t('Make product and content changes in real time and act on local demand without waiting for a development queue.','Меняйте продукт и контент в реальном времени и отвечайте на местный спрос, не дожидаясь очереди разработки.'),art:MEDIA('turnkey/insight-to-action-cfe7ab505b95.webp'),tray:[81,1994,1594,1768]},
            {title:t('Built for what’s next','Готово к следующему шагу'),body:t('Enter new markets, expand an existing operation or add a sportsbook to your casino. The technology adapts to each route.','Новый рынок, рост действующего бизнеса или спортсбук для вашего казино — платформа подстроится под любой сценарий.'),art:MEDIA('turnkey/built-for-next-1dd6e3e3b142.webp'),tray:[91,1977,1661,1752]},
          ]}
        />

        {/* 5. Feature library: four tabs of six */}
        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview.','функций.')} shell="light"
          groups={[
            {label:t('Innovation Tools','Инновации'),items:[
              {icon:ICON('builder'),title:t('Bet Builder/Same Game Parlay','Bet Builder / Same Game Parlay'),text:t('Let players combine compatible selections from the same event into one bet, with flexible options across major sports.','Игрок собирает совместимые исходы одного события в одну ставку — по всем основным видам спорта.')},
              {icon:ICON('specials'),title:t('Player specials','Ставки на игроков'),text:t('Offer player-focused markets that let bettors follow individual performances and build bets around the athletes they care about.','Рынки на выступление отдельных спортсменов: ставки строятся вокруг любимых игроков.')},
              {icon:ICON('acceptance'),title:t('Intelligent bet acceptance','Умный приём ставок'),text:t('Filter out minor odds movements during the live bet delay to accept more wagers at the prices players originally selected.','Мелкие колебания коэффициентов во время задержки лайв-ставки отфильтровываются, и больше ставок принимается по выбранной цене.')},
              {icon:ICON('odds'),title:t('Boost odds manager','Менеджер бустов'),text:t('Create tailored odds-boost campaigns for selected events and competitions, with configurable rules and automated campaign generation.','Кампании с повышенными коэффициентами на выбранные события и турниры: гибкие правила и автоматическая генерация.')},
              {icon:ICON('tags'),title:t('Player tags','Теги игроков'),text:t('Create and assign audience tags in bulk, then connect them with Bet Cards and Boosted Odds for more relevant promotions.','Создавайте и массово присваивайте теги аудитории и связывайте их с Bet Cards и бустами для точных промо.')},
              {icon:ICON('cashout'),title:t('Advanced cashout','Расширенный кэшаут'),text:t('Give players more control before settlement, including partial cashout that keeps part of their stake in the active bet.','Больше контроля до расчёта, включая частичный кэшаут: часть ставки остаётся в игре.')},
            ]},
            {label:t('Engage and Retain','Вовлечение и удержание'),items:[
              {icon:DRAFT('micro-markets'),title:t('Micro markets','Микрорынки'),text:t('Offer fast, in-play bets on immediate moments such as the next point or play, with outcomes decided in seconds or minutes.','Быстрые лайв-ставки на ближайший момент — следующее очко или розыгрыш, — исход решается за секунды или минуты.')},
              {icon:ICON('streaming'),title:t('Live streaming','Видеотрансляции'),text:t('Keep players close to the action with live streaming integrated into their sportsbook experience.','Трансляции прямо в спортсбуке держат игрока рядом с событием.')},
              {icon:ICON('tracker'),title:t('Match trackers','Матч-трекеры'),text:t('Enrich live betting with real-time match tracking and scoreboards, helping players follow the event as it unfolds.','Трекинг матча и табло в реальном времени дополняют лайв-ставки и помогают следить за ходом события.')},
              {icon:ICON('virtual'),title:t('Virtual sports','Виртуальный спорт'),text:t('Extend your content beyond traditional sporting calendars with virtual events available around the clock.','Виртуальные события круглосуточно расширяют контент за пределы обычного спортивного календаря.')},
              {icon:ICON('freeplay'),title:t('Free-to-play games','Бесплатные игры'),text:t('Engage new and existing users through prediction and fantasy games that do not require real-money wagers.','Игры-прогнозы и фэнтези без ставок на реальные деньги вовлекают новых и постоянных пользователей.')},
              {icon:ICON('tournament'),title:t('Tournament lobby','Турнирное лобби'),text:t('Bring markets, statistics, promotions, teams and player insights together in one dedicated hub for major competitions.','Рынки, статистика, акции, команды и данные об игроках крупных турниров — в одном разделе.')},
            ]},
            {label:t('Promotional Tools','Промоинструменты'),items:[
              {icon:ICON('early'),title:t('Early & Super Early Payout','Ранняя выплата'),text:t('Settle eligible football bets as winners when a team takes a two-goal lead, or a one-goal lead with Super Early Payout.','Подходящие ставки на футбол рассчитываются как выигрышные, когда команда ведёт в два мяча, а с Super Early Payout — в один.')},
              {icon:ICON('boredraw'),title:t('Bore Draw','Bore Draw'),text:t('Refund losing qualifying football bets when the match ends 0–0, with eligible competitions and markets configured by the operator.','Возврат проигравших подходящих ставок на футбол, если матч закончился 0:0; турниры и рынки выбирает оператор.')},
              {icon:ICON('winnings'),title:t('Winnings Boost','Буст выигрыша'),text:t('Let players increase potential net winnings on qualifying bets without changing their stake, using operator-defined campaign criteria.','Игрок увеличивает возможный чистый выигрыш по подходящим ставкам, не меняя сумму; условия кампании задаёт оператор.')},
              {icon:ICON('multiple'),title:t('Multiple Bonus','Бонус на экспресс'),text:t('Add bonus winnings to successful accumulator bets, with the bonus increasing according to the number of selections.','Бонус к выигрышу по сыгравшим экспрессам растёт с числом исходов.')},
              {icon:ICON('rewards'),title:t('Rewards System','Система наград'),text:t('Award free prize-draw entries for qualifying bets, with customisable campaign rules, prize pools and payout structures.','Бесплатные билеты в розыгрыш призов за подходящие ставки; правила, призовой фонд и выплаты настраиваются.')},
              {icon:ICON('riskfree'),title:t('Risk-Free Bet','Безрисковая ставка'),text:t('Offer promotional bets without risking players’ own funds, with qualifying conditions and bonus amounts configured by the operator.','Промоставки без риска для собственных средств игрока; условия и размер бонуса задаёт оператор.')},
            ]},
            {label:t('Backend Control','Бэк-офис'),items:[
              {icon:ICON('management'),title:t('Content and layout management','Контент и макет'),text:t('Shape your sportsbook with a widget-based front end and drag-and-drop editor across desktop, mobile and retail channels.','Фронтенд на виджетах и редактор drag-and-drop настраивают спортсбук для десктопа, мобильных и розницы.')},
              {icon:DRAFT('drag-and-drop-editor'),title:t('Drag-and-drop editor','Редактор drag-and-drop'),text:t('Arrange front-end widgets visually in a drag-and-drop editor, without code or a development queue.','Раскладывайте виджеты фронтенда визуально в drag-and-drop-редакторе — без кода и очереди разработки.')},
              {icon:DRAFT('sport-and-market-priorities'),title:t('Sport and market priorities','Приоритеты спорта и рынков'),text:t('Put the sports, leagues and markets your players follow first.','Вперёд выходят виды спорта, лиги и рынки, за которыми следят ваши игроки.')},
              {icon:ICON('trading'),title:t('Flexible trading management','Гибкий трейдинг'),text:t('Configure margins, limits and bet acceptance to suit your strategy, supported by managed trading expertise.','Маржа, лимиты и приём ставок настраиваются под вашу стратегию, с опорой на экспертизу трейдинга.')},
              {icon:ICON('profiling'),title:t('Risk management and player profiling','Риск-менеджмент и профилирование'),text:t('Combine player profiling, automated alerts and experienced trading teams to identify unusual betting patterns and manage exposure.','Профили игроков, автоматические оповещения и опытные трейдеры выявляют необычные схемы ставок и управляют рисками.')},
              {icon:DRAFT('fraud-prevention'),title:t('Fraud prevention','Антифрод'),text:t('Catch automated and sophisticated betting activity before it hits your margin.','Ловит ботов и сложные схемы ставок до того, как они ударят по марже.')},
            ]},
          ]}
        />
      </main>

      {/* 6. Client cases: Home's carousel, two cases */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 7. FAQ: Home's section */}
      <Faq title={t('Questions?','Вопросы?')} accent={t('Answers.','Ответы.')} eyebrow={false} open={0} items={[
        {q:t('How long does a turnkey deployment typically take?','Сколько занимает запуск под ключ?'),a:t('Depending on your branding customisation and licence status, deployments typically launch in 8 to 12 weeks.','В зависимости от объёма брендинга и статуса лицензии запуск обычно занимает 8–12 недель.')},
        {q:t('Are we required to source separate data and odds feeds?','Нужно ли отдельно покупать данные и коэффициенты?'),a:t('No. Sports content, odds and trading are part of the platform, so there are no separate feeds to contract.','Нет. Спортивный контент, коэффициенты и трейдинг входят в платформу — отдельные фиды подключать не нужно.')},
        {q:t('Does the system support localised sports priority filters?','Можно ли настроить приоритеты спорта под рынок?'),a:t('Yes. You decide which sports, leagues and markets come first in each market and can change them in real time.','Да. Вы решаете, какие виды спорта, лиги и рынки идут первыми на каждом рынке, и меняете это в реальном времени.')},
        {q:t('Is the wallet architecture compatible with existing casino software?','Совместим ли кошелёк с нашим казино?'),a:t('Yes. The sportsbook connects to your existing casino platform and player account system.','Да. Спортсбук подключается к вашей казино-платформе и системе аккаунтов игроков.')},
        {q:t('How far can we customise the front end?','Насколько глубоко настраивается фронтенд?'),a:t('Layouts, styling, widgets and content are all configurable in the drag-and-drop editor and CMS. For full ownership of the interface, use the Sportsbook Front-End API.','Макеты, стили, виджеты и контент настраиваются в визуальном редакторе и CMS. Если нужен полностью свой интерфейс, подойдёт Sportsbook Front-End API.')},
        {q:t('What support do we get after launch?','Какая поддержка будет после запуска?'),a:t('Dedicated technical, trading and operational teams work with you 24/7, as an extension of your own team.','Технические, трейдинговые и операционные команды работают с вами 24/7 как часть вашей команды.')},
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
