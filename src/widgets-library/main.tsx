// Sportsbook Front-End Widgets Library, built for Figma ALTENAR.COM · Redesign › Product Widgets (9910:5632, RU 9911:12322) and
// the rules of 18 December: the approved EN and RU copy (16 December) with the expanded texts, on the shared product blocks.
//   hero        → Hero: laptop with a casino or partner page and glass widgets around it (stand-in until the render), mono lines
//   platform    → PlatformSteps: four roles without numbers; the back panel is the widget configuration, the front a widget per role
//   integration → IntegrationBento as on AGP (Boris 21.12): four channels as the tall tile and three normal ones with live visuals
//                 (integration.tsx); the lead is the hero's «Use one widget or build a whole interface.», the chips the widget kinds
//   benefits    → Benefits: five rows
//   features    → Features in light glass, four tabs; the full catalogue waits for product data
// Client cases (Home's two, temporary), FAQ, Contact with Widgets Library chosen; menu and footer are shared.
// English and Russian (?lang=ru): Contact, menu and footer stay English. No embed snippet: the embedding method is not confirmed.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {Hero,PlatformSteps,IntegrationBento,Benefits,Features,Faq,UiZones,UiSports,UiMatch,symbol} from '../product/blocks';
import {Layouts,CasinoSell,Campaign,Affiliate} from './integration';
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
const DRAFT=(name:string)=>`/shared/feature-icons/draft/widgets/${name}.svg`;
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// Platform panels (Figma 9910:5646, RU 9911:12336): the back panel is the widget configuration, its zones light up for the
// open step; the front a widget per role in the language of the Event widget (9911:10726): a title, a status in blue with a
// count, then compact event cards. Demo data, not product figures; RU team names and decimal commas as in the RU frame.
const odd=(price:string)=>t(price,price.replace('.',','));
const Front=({title,status,count,children}:{title:string;status:string;count:string;children:React.ReactNode})=><div className="wl-front">
  <div className="wl-front__head"><p className="pp-ui__title pp-ui__title--lg">{title}</p><p className="wl-front__context"><b>{status}</b><span>{count}</span></p></div>
  {children}
</div>;
const prices=(...items:string[])=>items.map((price,i)=>[String(i),odd(price)] as [string,string]);
const EventWidget=()=><Front title={t('Event widget','Виджет события')} status={t('Live','Лайв')} count={t('2 events','2 события')}>
  <div className="wl-pair">
    <UiMatch compact meta={t('La Liga','Ла Лига')} clock="64′" home={t('Real Betis','Бетис')} away={t('Valencia','Валенсия')} score={[1,0]} odds={prices('1.85','3.60','4.20')}/>
    <UiMatch compact meta={t('Serie A','Серия А')} clock="31′" home={t('Napoli','Наполи')} away={t('Lazio','Лацио')} score={[0,0]} odds={prices('2.10','3.20','3.40')}/>
  </div>
</Front>;
// Discovery and navigation: the sport bar and the competition hubs of the chosen sport.
const Navigation=()=><Front title={t('Navigation','Навигация')} status={t('Football','Футбол')} count={t('4 competitions','4 турнира')}>
  <div className="wl-nav">
    <UiSports items={[['football',t('Football','Футбол')],['basketball',t('Basketball','Баскетбол')],['tennis',t('Tennis','Теннис')]]}/>
    <div className="pp-ui__cells wl-hubs" style={{'--cols':2} as React.CSSProperties}>
      {[[t('La Liga','Ла Лига'),'10'],[t('Serie A','Серия А'),'10'],[t('Bundesliga','Бундеслига'),'9'],[t('Ligue 1','Лига 1'),'9']].map(([name,count])=><span key={name}>{name}<em>{count}</em></span>)}
    </div>
  </div>
</Front>;
// Promotions: a boosted price (the old one struck through, the new one as the chosen price) and a Bet Card, a ready-made
// bet the team picked, at its one price: nothing is boosted there.
const Promotions=()=><Front title={t('Boosted odds','Бусты')} status={t('Today','Сегодня')} count={t('2 offers','2 предложения')}>
  <div className="wl-pair wl-offers">
    <UiMatch compact meta={t('La Liga','Ла Лига')} clock={t('Boost','Буст')} home={t('Sevilla','Севилья')} away={t('Villarreal','Вильярреал')} odds={prices('2.40','2.80')} on={1}/>
    <UiMatch compact meta={t('Serie A','Серия А')} clock="Bet Card" home={t('Roma','Рома')} away={t('Atalanta','Аталанта')} odds={prices('3.90')} on={0}/>
  </div>
</Front>;
// Insights: Betting Insights (form over the last five) and the Bet Mentor suggestion for the same match.
const FORM:Record<string,string>={W:t('W','В'),D:t('D','Н'),L:t('L','П')};
const Insights=()=><Front title="Bet Mentor" status={t('Serie A','Серия А')} count={t('Napoli v Lazio','Наполи — Лацио')}>
  <div className="pp-ui__match wl-insight" data-compact="">
    <div className="pp-ui__match-head"><span className="pp-ui__meta">{t('Last 5 matches','Последние 5 матчей')}</span><span className="pp-ui__live">Betting Insights</span></div>
    {[[t('Napoli','Наполи'),'WWDWL'],[t('Lazio','Лацио'),'DWLWD']].map(([team,form])=><div key={team} className="pp-ui__team"><i aria-hidden="true">{team[0]}</i><span>{team}</span>
      <div className="wl-form">{[...form].map((r,i)=><i key={i} data-r={r}>{FORM[r]}</i>)}</div>
    </div>)}
    <div className="wl-tip"><span>{t('Both teams to score','Обе забьют')}</span><b>{odd('1.75')}</b></div>
  </div>
</Front>;

// Mono lines on the hero's sides: a neutral widget configuration, no embed snippet, timings or figures.
const CODE=[
  ['widget: "event"','market: "match-result"','skin: "brand-a"'],
  ['[WIDGET] BET_BUILDER   READY','[WIDGET] HIGHLIGHTS    READY','[WIDGET] BOOSTED_ODDS  READY'],
  ['placement: "casino/lobby"','theme: "dark"'],
  ['layout.apply("homepage")'],
  ['schedule: "saturday"','→ publish ✔'],
  ['skins: ["brand-a", "brand-b"]'],
  ['carousel.sport("football")'],
];

function Page(){
  useLayoutEffect(()=>{
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'lottoland'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="widgets-library">
        <Hero
          eyebrow={t('Product','Продукт')}
          lead={t('Sportsbook widgets.','Виджеты спортсбука.')} accent={t('Ready in a few clicks.','Готовы за пару кликов.')}
          body={t('A library of ready-to-use front-end components for sportsbook content, navigation, promotions and bet discovery. Use one widget or build a whole interface.','Библиотека готовых компонентов для фронтенда: спортивный контент, навигация, промо и подсказки для ставок. Возьмите один виджет или соберите весь интерфейс.')}
          ctas={[DEMO]}
          art="/widgets-library/hero.webp" artFit="wide"
          code={CODE}
          proof={[
            {icon:DRAFT('ready-to-use-components'),text:t('Ready-to-use components','Готовые компоненты')},
            {icon:DRAFT('configured-in-a-few-clicks'),text:t('Configured in a few clicks','Настройка в пару кликов')},
            {icon:DRAFT('embeds-on-partner-sites'),text:t('Embeds on casino and partner sites','Встраиваются на сайты казино и партнёров')},
          ]}
        />

        <PlatformSteps
          id="platform" eyebrow={t('Platform','Платформа')} lead={t('Pick the role.','Выберите задачу.')} accent={t('Find the widget.','Найдите виджет.')}
          body={t('Browse the full collection or filter it by the role each widget plays in the player journey.','Смотрите всю коллекцию или отфильтруйте её по задаче, которую решает виджет.')}
          stage={{w:683,h:370,back:[386,0,0],front:[321,362,120]}}
          back={{screen:<UiZones title={t('Widgets configuration','Настройка виджетов')} pills={[t('Homepage','Главная'),t('Desktop','Десктоп')]} columns={[
            [{label:t('Navigation','Навигация'),mark:'1'},{label:t('Boosted odds','Бусты'),mark:'2'}],
            [{label:t('Sport bar','Виды спорта'),mark:'1'},{label:t('Highlights','Главное'),mark:'2'},{label:t('Event widget','Событие'),mark:'0'},{label:t('Upcoming','Матчи')}],
            [{label:t('Betslip','Купон'),mark:'3'}],
          ]}/>}}
          steps={[
            {title:t('Sportsbook content','Спортивный контент'),body:t('Present sports, competitions, events, markets and live betting in formats suited to different pages and audiences, from a single event to a whole tournament.','Виды спорта, турниры, матчи, рынки и лайв в форматах для разных страниц и аудиторий: от одного матча до целого турнира.'),panel:<EventWidget/>},
            {title:t('Discovery and navigation','Поиск и навигация'),body:t('Carousels, curated selections, competition hubs and navigation components help players quickly find relevant events and markets in high-volume sportsbook content.','Карусели, подборки, страницы турниров и навигация помогают быстро найти нужный матч или рынок даже в очень большой линии.'),panel:<Navigation/>},
            {title:t('Promotions','Промо'),body:t('Put boosted odds, curated Bet Cards, enhanced offers and other selected bets where players will see them, and prioritise the campaigns that matter most to your strategy.','Показывайте бусты, подборки Bet Cards, спецпредложения и другие выбранные ставки там, где игрок их заметит. На первый план выводите кампании, которые важнее для вашей стратегии.'),panel:<Promotions/>},
            {title:t('Insights','Подсказки'),body:t('Betting Insights and Bet Mentor add event data, bet suggestions and new ways to build a bet, for new and experienced bettors alike.','Betting Insights и Bet Mentor показывают данные о событии, подсказывают идеи и предлагают новые способы собрать ставку. Полезны и новичкам, и опытным игрокам.'),panel:<Insights/>},
          ]}
        />

        <IntegrationBento
          id="integration" eyebrow={t('Integration','Интеграция')} lead={t('Your sportsbook.','В вашем спортсбуке.')} accent={t('And everywhere else.','И за его пределами.')}
          body={t('Ready-made widgets put betting content wherever it can attract attention: your sportsbook, casino pages, campaigns and partner sites, without adding development costs.','Готовые виджеты выводят ставки туда, где их заметят: в спортсбук, на страницы казино, в рекламные кампании и на сайты партнёров. Дополнительных затрат на разработку нет.')}
          tiles={[
            {size:'tall',kind:'sportsbook',visual:<Layouts/>,title:t('Your sportsbook','Ваш спортсбук'),body:t('Add widgets to Altenar’s front end or your own and shape betting pages around your players.','Добавляйте виджеты во фронтенд Altenar или в собственный и собирайте страницы под своих игроков.')},
            {size:'small',kind:'casino',visual:<CasinoSell/>,title:t('Casino cross-sell','Кросс-селл в казино'),body:t('Introduce sports betting to casino players on the pages they already visit.','Предлагайте ставки на спорт игрокам казино на тех страницах, куда они и так заходят.')},
            {size:'small',kind:'campaign',visual:<Campaign/>,title:t('Campaign landing pages','Лендинги под кампании'),body:t('Build campaign landing pages with live markets for the big sporting events that bring the most traffic.','Собирайте лендинги с живой линией под крупные спортивные события, которые приносят больше всего трафика.')},
            {size:'small',kind:'affiliate',visual:<Affiliate/>,title:t('Affiliate sites','Сайты аффилиатов'),body:t('Give affiliates and partners live betting content for their own pages and extend your brand’s reach to their audiences.','Дайте аффилиатам и партнёрам живую линию для их страниц, и ваш бренд увидит их аудитория.')},
          ]}
          closing={t('Use one widget or build a whole interface.','Возьмите один виджет или соберите весь интерфейс.')}
          chips={[
            {label:t('Event widgets','Виджеты событий'),icon:symbol('sportscourt.fill')},
            {label:t('Highlights','Главное'),icon:symbol('sparkles')},
            {label:t('Market displays','Витрина линии'),icon:symbol('chart.bar.xaxis')},
            {label:t('Carousels','Карусели'),icon:symbol('rectangle.3.group.fill')},
            {label:t('Boosted odds','Бусты'),icon:symbol('percent')},
          ]}
        />

        <Benefits
          id="benefits" eyebrow={t('Benefits','Преимущества')} lead={t('Styled to fit.','В вашем стиле.')} accent={t('Updated when you choose.','Обновления по графику.')}
          body={t('Every widget runs on Altenar’s sportsbook technology and does one specific job in the player journey. Choose the components that fit your product strategy.','Все виджеты работают на технологии спортсбука Altenar, и у каждого своя задача. Выберите те, что нужны вашему продукту.')}
          items={[
            {icon:DRAFT('multi-skin-management'),title:t('Multi-skin management','Управление скинами'),body:t('Manage widgets for several brands or skins from a single back office, with brand- and market-specific configuration for each one.','Виджеты нескольких брендов и скинов управляются из одного бэк-офиса. У каждого свои настройки под бренд и рынок.')},
            {icon:DRAFT('layouts-and-styling'),title:t('Layouts and styling','Компоновка и стили'),body:t('Customise layouts and styling so every widget matches your brand, whether it sits on your sportsbook, a casino page or a partner site.','Настройте компоновку и стиль так, чтобы виджет смотрелся как родной в спортсбуке, на странице казино или на сайте партнёра.')},
            {icon:DRAFT('market-configuration'),title:t('Market configuration','Настройка под рынок'),body:t('Configure each widget by brand and market and keep full control over which content appears where.','Настраивайте каждый виджет под бренд и рынок и сами решайте, какой контент где показывать.')},
            {icon:DRAFT('real-time-or-scheduled-updates'),title:t('Real-time or scheduled updates','Сразу или по расписанию'),body:t('Update the front end in real time when something changes, or schedule changes in advance and let them go live on time.','Меняйте фронтенд в реальном времени или планируйте изменения заранее, и они выйдут точно в срок.')},
            {icon:DRAFT('improvements-included'),title:t('Improvements included','Обновления включены'),body:t('Improvements roll out across all deployed widgets, so every placement gets new functionality.','Улучшения появляются во всех установленных виджетах, где бы они ни стояли.')},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Content','Контент'),items:[
              {icon:DRAFT('event-widgets'),title:t('Event widgets','Виджеты событий'),text:t('Show a single event with its key markets.','Один матч и его главные рынки.')},
              {icon:DRAFT('upcoming-matches'),title:t('Upcoming matches','Ближайшие матчи'),text:t('List the next fixtures with odds, so players see what to bet on next.','Ближайшие матчи с коэффициентами: сразу видно, на что поставить дальше.')},
              {icon:DRAFT('highlights'),title:t('Highlights','Главное'),text:t('Feature the biggest events and most popular markets of the day.','Главные события и самые популярные рынки дня.')},
              {icon:DRAFT('market-displays'),title:t('Market displays','Витрина линии'),text:t('Present markets in formats for different pages.','Линия в разных форматах для разных страниц.')},
              {icon:ICON('tournament'),title:t('Tournament content','Турниры'),text:t('Bring a competition’s events together.','Все матчи турнира в одном месте.')},
            ]},
            {label:t('Discovery','Навигация'),items:[
              {icon:DRAFT('carousels'),title:t('Carousels','Карусели'),text:t('Scroll through events and offers.','Лента событий и предложений.')},
              {icon:DRAFT('curated-selections'),title:t('Curated selections','Подборки'),text:t('Hand-picked events and bets.','Матчи и ставки, отобранные вручную.')},
              {icon:DRAFT('competition-hubs'),title:t('Competition hubs','Страницы турниров'),text:t('One page for each competition, with its events and markets together.','Отдельная страница для каждого турнира с его матчами и рынками.')},
              {icon:DRAFT('navigation-components'),title:t('Navigation components','Навигация'),text:t('Guide players through sports and events.','Помогает игроку ориентироваться в видах спорта и матчах.')},
            ]},
            {label:t('Promotions','Промо'),items:[
              {icon:ICON('odds'),title:t('Boosted odds','Бусты'),text:t('Put odds boosts in front of players.','Повышенные коэффициенты на видном месте.')},
              {icon:DRAFT('bet-cards'),title:'Bet Cards',text:t('Curated ready-made bets, chosen by your team and shown where players will see them.','Готовые ставки, которые ваша команда подбирает и размещает там, где их заметят.')},
              {icon:DRAFT('enhanced-offers'),title:t('Enhanced offers','Спецпредложения'),text:t('Special terms on selected bets.','Особые условия на выбранные ставки.')},
            ]},
            {label:t('Insights','Подсказки'),items:[
              {icon:DRAFT('betting-insights'),title:'Betting Insights',text:t('Event data and stats next to the markets.','Данные и статистика матча рядом с рынками.')},
              {icon:DRAFT('bet-mentor'),title:'Bet Mentor',text:t('Bet suggestions and alternative ways to build a bet, for new and experienced bettors.','Идеи для ставок и новые способы их собрать, для новичков и опытных игроков.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} items={[
        {q:t('Can we match widgets to our brand?','Можно ли оформить виджеты в нашем стиле?'),a:t('Yes. Layouts and styling are customisable, and each brand or skin is configured in one back office.','Да. Компоновка и стили меняются, а каждый бренд или скин настраивается в одном бэк-офисе.')},
        {q:t('Can widgets run on casino and affiliate sites?','Можно ли ставить виджеты на сайты казино и аффилиатов?'),a:t('Yes. Embed them on casino pages, landing pages, affiliate websites and external campaigns.','Да. Виджеты встраиваются на страницы казино, лендинги, сайты аффилиатов и во внешние кампании.')},
        {q:t('Can we use widgets with our own front end?','Можно ли добавить виджеты в наш собственный фронтенд?'),a:t('Yes. Add ready-made components to an existing front end. For full control of the interface, see the Sportsbook Front-End API.','Да. Готовые компоненты встраиваются в уже работающий фронтенд. Если нужен полный контроль над интерфейсом, посмотрите Sportsbook Front-End API.')},
        {q:t('How are widgets updated?','Как обновляются виджеты?'),a:t('Change them in real time or on a schedule. Improvements roll out across all deployed widgets.','В реальном времени или по расписанию. Улучшения появляются во всех установленных виджетах.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Widgets Library"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
