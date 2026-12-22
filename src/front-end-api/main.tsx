// Sportsbook Front-End API, built for Figma ALTENAR.COM · Redesign › Product API (9910:4624, RU 9911:10825) and the rules of
// 18 December: the approved EN and RU copy (16 December) with the expanded texts, on the shared product blocks.
//   hero        → Hero: laptop with a code editor and a phone in another brand's colours (stand-in until the render), mono lines
//   platform    → PlatformSteps device="pair": five steps without numbers, a JSON card in front of the screen it builds
//   integration → IntegrationBento as on AGP (Boris 21.12): the line «Combine any option…» as the lead with its chips, three tiles with live visuals (integration.tsx)
//   benefits    → Benefits: five rows; High availability without the 99.99% figure (no source yet)
//   features    → Features in light glass, three tabs; items waiting for product data stay off the page
// Client cases (Home's two, temporary), FAQ, Contact with Sportsbook API chosen; menu and footer are shared.
// English and Russian (?lang=ru): Contact, menu and footer stay English. The code is demo data: no endpoints, timings or figures.
import '../shared/font-trial';
import {useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {ApiCall,WidgetSlots,Release} from './integration';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {mountApiScene} from './hero-scene';
import {Hero,PlatformSteps,IntegrationBento,Benefits,Features,Faq,UiTabs,UiRow,UiCheck,UiPair,UiOdds,UiMatch,symbol,PHONE_ICON} from '../product/blocks';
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
const DRAFT=(name:string)=>`/shared/feature-icons/draft/api/${name}.svg`;
const DEMO={label:t('Book a demo','Записаться на демо'),target:CONTACT,primary:true};

// Code + screen for the five steps: demo data (Figma 9910:4624), not an API reference.
// JSON lines stay within 36 characters (the card clips wider ones) and never split a string, so keys and values keep their
// colours (kit.css, theme 9914:13592: keys in the accent, values white).
const Discovery=()=><UiPair label="sports · demo" json={`
{
  "sports": [
    { "name": "Football", "leagues":
      ["La Liga", "Serie A",
       "Premier League"] },
    { "name": "Basketball" },
    { "name": "Tennis" }
  ],
  "favourites": ["La Liga"]
}`}>
  <UiTabs items={['Sports','Live']}/>
  <div className="pp-ui__chips"><span data-on="">Football</span><span>Basketball</span><span>Tennis</span></div>
  <p className="pp-ui__heading" style={{marginTop:18}}>Top leagues</p>
  <div className="pp-ui__chips"><span>La Liga</span><span>Serie A</span><span>Premier League</span></div>
  <p className="pp-ui__heading" style={{marginTop:18}}>Your favourites</p>
  <UiRow meta="Football · La Liga" label="Atlético Madrid v Barcelona" value="21:00"/>
  <UiRow meta="Football · Serie A" label="Fiorentina v Juventus" value="20:45"/>
  <UiRow meta="Football · Premier League" label="Liverpool v Tottenham" value="Sat"/>
</UiPair>;
const Live=()=><UiPair label="event · demo" json={`
{
  "event":
    "Atlético Madrid v Barcelona",
  "competition": "La Liga",
  "status": "live",
  "clock": "56′",
  "score": [1, 0],
  "markets": "open"
}`}>
  <UiTabs items={['Live','Upcoming']}/>
  <UiMatch meta="La Liga" clock="LIVE 56′" home="Atlético Madrid" away="Barcelona" score={[1,0]} odds={[['1','2.10'],['X','4.50'],['2','2.75']]}/>
  <UiMatch meta="Serie A" clock="LIVE 62′" home="Fiorentina" away="Juventus" score={[1,1]} odds={[['1','3.35'],['X','3.00'],['2','2.30']]}/>
  <p className="pp-ui__heading" style={{marginTop:14}}>Starting soon</p>
  <UiRow meta="Premier League · Sat 18:30" label="Liverpool v Tottenham" value="1.85"/>
</UiPair>;
const Markets=()=><UiPair label="markets · demo" json={`
{
  "markets": [
    { "name": "Match result",
      "order": 1 },
    { "name": "Total goals",
      "order": 2 },
    { "name": "Both teams to score",
      "order": 3 }
  ],
  "layout": "popular-first"
}`}>
  <span className="pp-ui__meta">La Liga · Today 21:00</span>
  <p className="pp-ui__name" style={{margin:'2px 0 14px'}}>Atlético Madrid v Barcelona</p>
  <UiTabs items={['Popular','Goals','Players']}/>
  <p className="pp-ui__heading">Match result</p>
  <UiOdds items={[['1','2.10'],['X','3.40'],['2','3.25']]}/>
  <p className="pp-ui__heading" style={{marginTop:16}}>Total goals 2.5</p>
  <UiOdds items={[['Over','1.80'],['Under','2.00']]}/>
  <p className="pp-ui__heading" style={{marginTop:16}}>Both teams to score</p>
  <UiOdds items={[['Yes','1.70'],['No','2.10']]}/>
</UiPair>;
const Betslip=()=><UiPair label="bet · demo" json={`
{
  "selection": "Barcelona",
  "market": "Match result",
  "odds": 2.75,
  "stake": 10.00,
  "status": "accepted"
}`}>
  <UiTabs items={['Betslip','My bets']}/>
  <div className="pp-ui__amount"><span className="pp-ui__meta">Atlético Madrid v Barcelona · Match result</span><b>Barcelona</b><span className="pp-ui__pill">2.75</span></div>
  <UiRow meta="Stake" label="€10.00" value="Return €27.50"/>
  <p className="pp-ui__heading" style={{marginTop:14}}>Status</p>
  <UiCheck label="Odds confirmed" status="2.75"/>
  <UiCheck label="Bet placed" status="Accepted"/>
  <span className="pp-ui__btn" style={{marginTop:12}}>Place bet</span>
</UiPair>;
const Promotions=()=><UiPair label="promotion · demo" json={`
{
  "promotion": "Weekend boost",
  "type": "odds_boost",
  "placement": "home",
  "audience": "all_players"
}`}>
  <UiTabs items={['Promotions','Bet Cards']}/>
  <div className="pp-ui__banner"><span className="pp-ui__meta">Home · odds boost</span><b>Weekend boost</b><span className="pp-ui__btn">Bet now</span></div>
  <p className="pp-ui__heading">Boosted odds</p>
  <UiRow meta="La Liga" label="Barcelona to win" value="2.75 → 3.00"/>
  <UiRow meta="Serie A" label="Both teams to score" value="1.70 → 1.90"/>
  <UiRow meta="Premier League" label="Over 2.5 goals" value="1.85 → 2.05"/>
</UiPair>;

// Mono lines on the hero's sides: neutral pseudo-code about the page's theme, no endpoints, timings or figures.
const CODE=[
  ['$ sportsbook connect','CONTENT ..... READY','TRADING ..... READY','BETTING ..... READY'],
  ['sports.list()','  .competitions()','  .events({ live: true })'],
  ['{ "market": "Match result",','  "status": "open" }'],
  ['betslip.add(selection)','betslip.place()','→ BET ACCEPTED ✔'],
  ['theme: "your-brand"','layout: "your-design"'],
  ['[FRONT END]  YOURS','[SPORTSBOOK] ALTENAR'],
  ['promotions.get("home")'],
];

function Page(){
  useLayoutEffect(()=>{
    mountApiScene(); // the hero scene from Boris's prototype (21.12), before the page wiring
    mountProductPage({
      cases:{eyebrow:t('Growing together','Растём вместе'),title:t('Client','Кейсы')+' <span class="premium-gradient" data-gradient-filled="true">'+t('cases','клиентов')+'</span>',count:1,slug:'lottoland'},
      languages:true,
    });
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="front-end-api">
        <Hero
          eyebrow={t('Product','Продукт')}
          lead={t('Front-end API.','Front-end API.')} accent={t('Your interface, our sportsbook.','Интерфейс ваш, спортсбук наш.')}
          body={t('Build your own sportsbook interface and connect it to Altenar’s content, trading and betting engine through one API. You own the design and the roadmap.','Разработайте свой интерфейс и подключите к нему линию, трейдинг и движок ставок Altenar через один API. Дизайн и развитие продукта остаются за вами.')}
          ctas={[DEMO]}
          scene="api"
          code={CODE}
          proof={[
            {icon:DRAFT('full-front-end-ownership'),text:t('Full front-end ownership','Полный контроль над фронтендом')},
            {icon:DRAFT('own-product-roadmap'),text:t('Your own product roadmap','Собственный роадмап')},
            {icon:DRAFT('sportsbook-and-trading'),text:t('Altenar’s sportsbook and trading','Спортсбук и трейдинг Altenar')},
          ]}
        />

        <PlatformSteps
          id="platform" device="pair" eyebrow={t('Platform','Платформа')} lead={t('One API.','Один API.')} accent={t('The whole betting journey.','Всё для приёма ставок.')}
          body={t('The API connects your own interface to everything a complete betting journey needs. Your team, not the provider, decides how players move through sports, markets and bets.','Через API ваш интерфейс получает всё, что нужно игроку, чтобы найти матч и поставить. Как он ищет виды спорта, рынки и ставки, решает ваша команда, а не провайдер.')}
          steps={[
            {title:t('Sports discovery','Виды спорта и события'),body:t('Shape how players navigate sports, competitions and events. Put your audience’s favourites first and make the next betting opportunity easier to find.','Вы сами решаете, как игрок ищет виды спорта, турниры и матчи. Поднимите наверх то, что любит ваша аудитория, и следующая ставка найдётся быстрее.'),panel:<Discovery/>},
            {title:t('Pre-match and live','Прематч и лайв'),body:t('Connect to extensive pre-match and in-play content and build betting experiences around it that keep players engaged across different sports and events.','Подключите широкую линию в прематче и лайве и стройте на ней сценарии, которые удерживают игрока на разных видах спорта и событиях.'),panel:<Live/>},
            {title:t('Events and markets','События и рынки'),body:t('Control how events, odds and markets are organised and displayed. Give priority to the competitions and markets that support your commercial objectives.','Вы управляете тем, как на витрине показаны матчи, коэффициенты и рынки. Поднимайте наверх те турниры и рынки, которые важны для вашего бизнеса.'),panel:<Markets/>},
            {title:t('Bet placement','Оформление ставки'),body:t('Design a bet placement flow that fits naturally into your wider platform, from spotting an opportunity to a confirmed bet, without friction along the way.','Спроектируйте оформление ставки так, чтобы оно органично вписалось в вашу платформу: от выбора исхода до подтверждения без лишних шагов.'),panel:<Betslip/>},
            {title:t('Promotions','Промо'),body:t('Bring selected sportsbook promotions and engagement mechanics into your own front end, and decide how each campaign reaches your players.','Подключайте к своему фронтенду нужные акции и промомеханики спортсбука и сами решайте, как игрок узнает о каждой кампании.'),panel:<Promotions/>},
          ]}
        />

        <IntegrationBento
          id="integration" eyebrow={t('Integration','Интеграция')} lead={t('Build it all.','Сделайте всё сами.')} accent={t('Or plug it in.','Или подключите готовое.')}
          body={t('Choose the level of front-end ownership that matches your development capabilities, product ambitions and roadmap. Our team helps you find the right model.','Решите, какую часть фронтенда вести своими силами. Это зависит от ресурсов разработки, амбиций и роадмапа, а наша команда поможет подобрать модель.')}
          tiles={[
            {size:'tall',kind:'api',visual:<ApiCall/>,title:'Sportsbook Front-End API',body:t('For operators with in-house developers who want maximum control over the sportsbook interface, UX and product roadmap. You build the front end; Altenar’s sportsbook runs behind it.','Для операторов с собственной разработкой, которым нужен максимальный контроль над интерфейсом, UX и роадмапом. Фронтенд делаете вы, а спортсбук под ним обеспечивает Altenar.')},
            {size:'wide',kind:'widgets',visual:<WidgetSlots/>,title:'Front-End Widgets Library',body:t('Add ready-made sportsbook components to an existing front end. Implementation is faster, and you keep control over the wider experience.','Встройте готовые компоненты спортсбука в свой фронтенд. Запуск пройдёт быстрее, а всё остальное на сайте останется под вашим контролем.')},
            {size:'small',kind:'front-end',visual:<Release/>,title:'Altenar Sportsbook Front End',body:t('A complete, customisable sportsbook front end, supplied and continuously developed by Altenar. You configure it; we keep developing it.','Готовый настраиваемый фронтенд спортсбука, который Altenar поставляет и постоянно развивает. Настройка за вами, разработка за нами.')},
          ]}
          closing={t('Combine any option with managed trading and risk services, retail technology or the native mobile app, or choose a turnkey or omnichannel sportsbook','К любому варианту можно добавить трейдинг и риск-менеджмент от Altenar, решение для розницы или нативное приложение, а можно сразу взять спортсбук под ключ или омниканальное решение')}
          chips={[
            {label:t('Trading','Трейдинг'),icon:symbol('chart.bar.xaxis')},
            {label:t('Risk','Риски'),icon:symbol('checkmark.shield.fill')},
            {label:t('Retail','Розница'),icon:symbol('building.2.fill')},
            {label:t('Native app','Приложение'),icon:PHONE_ICON},
            {label:t('Turnkey','Под ключ'),icon:symbol('square.stack.3d.up.fill')},
            {label:t('Omnichannel','Омниканал'),icon:symbol('rectangle.3.group.fill')},
          ]}
        />

        <Benefits
          id="benefits" eyebrow={t('Benefits','Преимущества')} lead={t('Peak traffic.','Пиковая нагрузка.')} accent={t('Steady performance.','Стабильная работа.')}
          body={t('Cloud architecture with stateless services, caching and geographic data distribution keeps your front end responsive when activity spikes.','Облачная архитектура со stateless-сервисами, кэшированием и географически распределёнными данными держит скорость фронтенда, когда нагрузка резко растёт.')}
          items={[
            {icon:DRAFT('scales-with-demand'),title:t('Scales with demand','Масштабируется под нагрузку'),body:t('Distributed cloud architecture with stateless services scales as activity spikes around major sporting events, so the front end stays responsive when the most players are betting.','Во время крупных матчей нагрузка резко растёт. Распределённая облачная архитектура со stateless-сервисами масштабируется вместе с ней, и фронтенд работает быстро, даже когда ставок больше всего.')},
            {icon:DRAFT('low-latency'),title:t('Low latency','Низкие задержки'),body:t('Geographic data distribution and intelligent caching deliver data from locations close to your players, in every market you operate in.','Данные распределены географически и кэшируются, поэтому на любом вашем рынке игрок получает их с ближайшей площадки.')},
            {icon:DRAFT('high-availability'),title:t('High availability','Высокая доступность'),body:t('Availability across the whole technology stack.','Доступность обеспечена на всех уровнях технологического стека.')},
            {icon:DRAFT('flexible-hosting'),title:t('Flexible hosting','Хостинг на выбор'),body:t('Choose the hosting configuration that suits your set-up.','Выберите конфигурацию, которая подходит вашей инфраструктуре.')},
            {icon:DRAFT('integration-support'),title:t('Integration support','Помощь с интеграцией'),body:t('Our technical and product teams work with yours through integration, implementation and launch. After go-live, the partnership continues with ongoing operational support.','Наши технические и продуктовые специалисты вместе с вашей командой проходят интеграцию, внедрение и запуск. После запуска мы остаёмся на связи и обеспечиваем операционную поддержку.')},
          ]}
        />

        <Features
          id="features" eyebrow={t('Feature library','Библиотека функций')} lead={t('Features','Обзор')} accent={t('overview','функций')} shell="light"
          groups={[
            {label:t('Content and markets','Контент и линия'),items:[
              {icon:DRAFT('sports-coverage'),title:t('Sports coverage','Виды спорта'),text:t('Extensive sports and betting content to build your front end around.','Широкая линия и спортивный контент, на которых можно построить свой фронтенд.')},
              {icon:DRAFT('official-data-feeds'),title:t('Official data feeds','Официальные данные'),text:t('Official data feeds behind every market your interface displays.','За каждым рынком в вашем интерфейсе стоят официальные фиды.')},
              {icon:DRAFT('pre-match-markets'),title:t('Pre-match markets','Прематч'),text:t('Comprehensive pre-match markets across sports and competitions, presented in your own design.','Глубокая роспись в прематче по разным видам спорта и турнирам, в вашем дизайне.')},
              {icon:DRAFT('live-markets'),title:t('Live markets','Лайв'),text:t('Comprehensive in-play markets that update as the action unfolds.','Глубокая роспись в лайве, которая обновляется по ходу матча.')},
              {icon:ICON('builder'),title:'Bet Builder',text:t('Let players combine selections from one event into a single bet.','Игрок объединяет несколько исходов одного матча в одну ставку.')},
              {icon:ICON('specials'),title:t('Player props','Ставки на игроков'),text:t('Markets on individual player performance for fans who follow athletes.','Рынки на статистику отдельных игроков для тех, кто следит за конкретными спортсменами.')},
            ]},
            {label:t('Trading and risk','Трейдинг и риски'),items:[
              {icon:ICON('trading'),title:t('Integrated trading','Встроенный трейдинг'),text:t('Trading built into the platform.','Трейдинг уже входит в платформу.')},
              {icon:ICON('profiling'),title:t('Risk management','Риск-менеджмент'),text:t('Risk management across markets and players.','Контроль рисков по рынкам и игрокам.')},
              {icon:ICON('acceptance'),title:t('Intelligent bet acceptance','Умный приём ставок'),text:t('Accept more bets despite minor odds moves.','Небольшие движения коэффициента не мешают принять ставку.')},
              {icon:DRAFT('configurable-margins'),title:t('Configurable margins','Настраиваемая маржа'),text:t('Set your own margins.','Задавайте маржу сами.')},
              {icon:DRAFT('markets-and-limits'),title:t('Markets and limits','Рынки и лимиты'),text:t('Configure which markets you offer and the limits that apply to them.','Выбирайте, какие рынки предлагать и с какими лимитами.')},
            ]},
            {label:t('Engagement','Вовлечение'),items:[
              {icon:DRAFT('promotional-tools'),title:t('Promotional tools','Промоинструменты'),text:t('Bring sportsbook promotions into your own front end and decide how campaigns reach players.','Показывайте акции спортсбука в своём фронтенде и сами решайте, как игрок о них узнает.')},
              {icon:DRAFT('player-engagement-tools'),title:t('Player engagement tools','Инструменты вовлечения'),text:t('Engagement mechanics for your players.','Механики, которые поддерживают интерес игроков.')},
            ]},
          ]}
        />
      </main>

      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      <Faq title={t('Questions?','Вопросы')} accent={t('Answers.','и ответы')} items={[
        {q:t('Can we combine the API with other Altenar products?','Можно ли использовать API вместе с другими продуктами Altenar?'),a:t('Yes. Add managed trading and risk services, retail technology or the native mobile app.','Да. К нему можно добавить трейдинг и риск-менеджмент от Altenar, решения для розницы или нативное приложение.')},
        {q:t('How does the platform handle peak traffic?','Как платформа справляется с пиковой нагрузкой?'),a:t('Distributed cloud architecture with stateless services, caching and geographic data distribution scales with demand.','За счёт распределённой облачной архитектуры. Stateless-сервисы, кэширование и географическое распределение данных позволяют ей масштабироваться вместе с нагрузкой.')},
        {q:t('What support continues after launch?','Что с поддержкой после запуска?'),a:t('The partnership continues after go-live, with ongoing access to sportsbook expertise, platform development and operational support.','Мы продолжаем работать вместе: делимся экспертизой в спортсбуке, развиваем платформу и обеспечиваем операционную поддержку.')},
      ]}/>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" product="Sportsbook API"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
