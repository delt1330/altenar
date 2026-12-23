// About (Company → About Us), built for Figma ALTENAR.COM · Redesign › page-about--1440 (9826:12938):
//   hero      → Hero with a card: the trading desk over the facts (EventStand, wide)
//   approach  → ValueCards: seven cards in a carousel
//   history   → Timeline 2011–2026
//   leaders   → Leaders
//   social    → Involvement: topics and nineteen photos
//   awards    → the shared AwardList
//   media     → MediaCards: ten publications; the links are the ones on altenar.com/about (23 December)
// Contact, menu and footer are shared. English and Russian (?lang=ru): names, titles of publications, Contact, menu and footer stay English.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact} from '../Design';
import {AwardList} from '../shared/awards';
import {t} from '../product/lang';
import {mountProductPage} from '../product/page';
import {Hero} from '../product/blocks';
import {EventStand,HeadedSection} from '../product/events';
import {Involvement,Leaders,MediaCards,Timeline,ValueCards,type Chapter,type Mention,type Value} from '../product/company';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const VALUES:Value[]=[
  {icon:'cup-star',title:t('Sportsbook at our core','Всё начинается со спортсбука'),text:t('Since 2011, sports betting has been at the heart of everything we do. What began with sportsbook technology has evolved into a broader iGaming ecosystem, with sports betting remaining our core specialisation.','С 2011 года мы занимаемся прежде всего ставками на спорт. Начали с технологии спортсбука, а теперь у нас целый набор продуктов для онлайн-игр. Ставки на спорт остаются нашей главной специализацией.')},
  {icon:'hand-heart',title:t('Exclusively B2B','Работаем только с операторами'),text:t('We made a conscious decision to remain exclusively B2B. Without betting brands of our own, we dedicate our technology, expertise and resources entirely to the operators we work with.','Мы сознательно не принимаем ставки сами. Своих букмекерских брендов у нас нет, поэтому технологии, опыт и ресурсы достаются операторам, с которыми мы работаем.')},
  {icon:'crown',title:t('Enterprise by design','Для крупного бизнеса'),text:t('We specialise in long-term partnerships with Tier 1 operators whose ambitions demand bespoke development, dedicated resources and substantial investment in technology. Our solutions are built around the complexity of their businesses.','Мы надолго становимся партнёрами крупнейших операторов. Им нужны разработка под заказ, отдельная команда и серьёзные вложения в технологии. Наши решения учитывают, как сложно устроен их бизнес.')},
  {icon:'graph-up',title:t('Designed for those who invest in growth','Для тех, кто вкладывается в рост'),text:t('A request from a single operator can change the way our products evolve. From entering new jurisdictions to addressing unique player behaviours, our partners’ ambitions directly influence our development priorities.','Просьба одного оператора может изменить наши продукты. Партнёры выходят в новые страны, у их игроков свои привычки, и от этого зависит, что мы разрабатываем в первую очередь.')},
  {icon:'users-group-rounded',title:t('Beyond engineering','Не только инженеры'),text:t('Behind our technology are software engineers, professional traders, risk analysts and industry specialists. Together, they bring first-hand knowledge of how betting operations work, both technically and commercially.','Над продуктами работают программисты, профессиональные трейдеры, риск-аналитики и специалисты индустрии. Они на своём опыте знают, как устроены ставки и с технической стороны, и с коммерческой.')},
  {icon:'global',title:t('Global experience, local expertise','Мировой опыт, знание каждой страны'),text:t('From established European markets to the diverse betting cultures of Latin America, our experience across regulated jurisdictions shapes everything from product development to trading strategies and operational support.','Мы работаем и в Европе, где ставки давно привычны, и в Латинской Америке, где в каждой стране свои традиции. Этот опыт помогает нам в разработке, трейдинге и поддержке.')},
  {icon:'map-point',title:t('Built for North America','Создано для Северной Америки'),text:t('Our comprehensive North American sportsbook brings together dedicated US sports coverage, player props, same-game parlays, specialised trading and native betting layouts in a solution designed around local expectations.','В спортсбуке для Северной Америки есть американские виды спорта, ставки на показатели игроков и экспрессы внутри одного матча. Трейдинг и вид страниц ставок тоже такие, к каким там привыкли.')},
];

const employees=(n:string)=>t(`${n} employees`,`${n} сотрудников`),clients=(n:number,ru='клиентов')=>t(`${n} clients`,`${n} ${ru}`),by=(year:number)=>t(`By ${year}`,`К ${year} году`);
const HISTORY:Chapter[]=[
  {year:2011,title:t('Origins','Начало'),text:t('BetInAction Software starts developing its first sportsbook platform.','BetInAction Software начинает разрабатывать свой первый спортсбук.')},
  {year:2014,title:'Altenar',text:t('Dinos, Stanislav and Valeri found Altenar and launch a fully managed sportsbook.','Динос, Станислав и Валерий основывают Altenar и запускают спортсбук, которым полностью управляет команда компании.'),facts:[clients(16)]},
  {year:2016,title:t('Colombia','Колумбия'),text:t('Altenar enters its first regulated market with a licensed sportsbook in Colombia.','Altenar выходит на первый регулируемый рынок: получает лицензию и запускает спортсбук в Колумбии.'),facts:[employees('40'),clients(21,'клиент')]},
  {year:2018,title:t('Europe','Европа'),text:t('Altenar secures licences across Europe and opens offices in Greece and Malta.','Altenar получает лицензии в странах Европы и открывает офисы в Греции и на Мальте.'),facts:[by(2019),employees('86'),clients(27)]},
  {year:2020,title:t('New platform','Новая платформа'),text:t('Altenar launches its second-generation sportsbook. Revenue recovers by October.','Altenar запускает спортсбук второго поколения. К октябрю выручка восстанавливается.'),facts:[by(2021),employees('230'),clients(52,'клиента')]},
  {year:2022,title:t('Ontario','Онтарио'),text:t('Altenar secures licences in Ontario and Lithuania and earns ISO certification.','Altenar получает лицензии в Онтарио и Литве и проходит сертификацию ISO.'),facts:[by(2023),employees('330'),clients(80)]},
  {year:2024,title:t('Latin America','Латинская Америка'),text:t('Altenar opens offices in Brazil and Uruguay and wins a Vixio integrity award.','Altenar открывает офисы в Бразилии и Уругвае и получает награду Vixio за честность в работе.'),facts:[employees('800+'),t('50+ regulated markets','50+ регулируемых рынков')]},
  {year:2026,title:t('To be continued','Продолжение следует'),text:t('New markets, new products, new partners. The next chapter of Altenar is already being written.','Новые страны, новые продукты, новые партнёры. Мы уже пишем следующую главу.')},
];

const photo=(name:string)=>`/about/${name}.webp`;
const LEADERS=[
  {name:'Stanislav Silin',role:t('CEO and Co-Founder','Генеральный директор и сооснователь'),photo:photo('silin')},
  {name:'Dinos Stranomitis',role:t('COO and Co-Founder','Операционный директор и сооснователь'),photo:photo('stranomitis')},
  {name:'Valeri Sandler',role:t('Chairman','Председатель совета директоров'),photo:photo('valeri')},
  {name:'Maria Sandler',role:t('CLO','Директор по правовым вопросам'),photo:photo('maria')},
];

const INSPIRED='Inspired Launches V-Play Football Brazil with EstrelaBet via the Altenar Sportsbook';
const mention=(slug:string,outlet:string,title:string,minutes:number,date:string,href:string):Mention=>({logo:photo(`media-${slug}`),outlet,title,minutes,date,href});
const MEDIA:Mention[]=[
  mention('focus','Focus Gaming News','Sam Hill, Altenar: “We believe we are the most partner-oriented provider in the industry”',3,'11/09/2025','https://focusgn.com/sam-hill-altenar-we-believe-we-are-the-most-partner-oriented-provider-in-the-industry'),
  mention('yahoo','Yahoo Finance',INSPIRED,5,'12/08/2025','https://finance.yahoo.com/news/inspired-launches-v-play-football-202000004.html'),
  mention('igaming-today','iGaming Today','Altenar launches Bet Cards display feature',1,'07/08/2025','https://www.igamingtoday.com/altenar-launches-bet-cards-display-feature/'),
  mention('gaming-americas','Gaming Americas',INSPIRED,2,'13/08/2025','https://gamingamericas.com/press-releases/2025/08/13/113868/inspired-launches-v-play-football-brazil-with-estrelabet-via-the-altenar-sportsbook/'),
  mention('agb','Asia Gaming Brief','Altenar, a renowned sportsbook and iGaming software provider, announced that it has agreed to sponsor the 2025 Isle of Man Marathon and Half Marathon for another three years, taking its commitment up to 2027.',3,'15/07/2025','https://agbrief.com/news/europe/15/07/2025/altenar-strengthens-csr-drive-by-extending-sponsorship-of-the-isle-of-man-marathon-until-2027/'),
  mention('sccg','SCCG Management','Altenar brings global expertise to American market',3,'11/07/2025','https://sccgmanagement.com/sccg-news/2025/7/11/altenar-brings-global-expertise-to-american-market/'),
  mention('igaming-today','iGaming Today','Altenar enhances betting terminal with comprehensive software upgrade',2,'08/05/2025','https://www.igamingtoday.com/altenar-enhances-betting-terminal-with-comprehensive-software-upgrade/'),
  mention('casino-org','Casino.org','Altenar Boosts MLB Technology Offering for Sportsbook Operators',3,'13/05/2025','https://www.casino.org/news/altenar-boosts-mlb-technology-offering-for-sportsbook-operators/'),
  mention('gamblest','The Gamblest','Inside SiGMA Awards Americas 2025: Recap of the winners',5,'09/04/2025','https://www.thegamblest.com/inside-sigma-awards-americas-2025-recap-of-the-winners/'),
  mention('soloazar','SoloAzar','“SBC Summit Rio provided an excellent platform for business development,” explains Frederico Caputi, Altenar’s LatAm Sales Manager',10,'25/03/2025','https://www.soloazar.com/en/category/events/sbc-summit-rio-provided-an-excellent-platform-for-business-development-explains-frederico-caputi-altenars-latam-sales-manager'),
];

function Page(){
  useLayoutEffect(()=>{mountProductPage({languages:true});},[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="about">
        <Hero
          inline eyebrow={t('About','О компании')} lead={t('Who we are','Кто мы')}
          body={t('Founded in 2011, Altenar is a global B2B sportsbook and iGaming technology provider focused on Tier 1 operators in regulated markets worldwide.','Altenar с 2011 года делает спортсбуки и другие технологии для онлайн-игр. Мы работаем с крупнейшими операторами на регулируемых рынках по всему миру.')}
          card={<EventStand wide
            stand={photo('hero')}
            stats={[['7',t('Offices around the world','Офисов по всему миру')],['800+',t('Employees','Сотрудников')],['50+',t('Countries of expertise','Стран, где мы работаем')],['24/7',t('Customer service','Поддержка клиентов')]]}
          />}
        />

        <ValueCards id="approach" name={t('Our approach','Наш подход')} eyebrow={t('Our approach','Наш подход')} lead={t('Built for','Работаем ради')} accent={t('profit','прибыли')} tail={t(', not just revenue',', а не только оборота')} items={VALUES}/>

        <Timeline id="history" eyebrow={t('The history of Altenar','История Altenar')} chapters={HISTORY}/>

        <HeadedSection id="leadership" eyebrow={t('Leadership','Руководство')} lead={t('Our','Наши')} accent={t('C-levels','руководители')}><Leaders people={LEADERS}/></HeadedSection>

        <Involvement
          id="social" lead={t('Our social','Наша социальная')} accent={t('involvement','работа')}
          body={t('We support teams, events and charities in the communities around our offices.','Мы поддерживаем команды, события и благотворительные проекты там, где находятся наши офисы.')}
          galleryLabel={t('Photos','Фотографии')} photos={Array.from({length:19},(_,i)=>photo(`social-${String(i+1).padStart(2,'0')}`))}
          topics={[
            {title:t('Sport','Спорт'),text:t('We sponsor the Isle of Man Marathon, Half-Marathon and Gran Fondo cycling event.','Мы спонсируем марафон и полумарафон острова Мэн и велогонку Gran Fondo.'),partners:[
              {name:'Isle of Man Marathon',logo:photo('partner-1'),size:[49,50],href:'https://www.isleofmanmarathon.com/'},
              {name:'Gran Fondo Isle of Man',logo:photo('partner-2'),size:[48,27],href:'https://granfondoisleofman.com/'},
            ]},
            {title:t('Networking events','Встречи для профессионалов'),text:t('We host and sponsor Malta Tech Talks, Malta Business Talks and Digital Isle of Man, and run an apprenticeship scheme.','Мы проводим и спонсируем Malta Tech Talks, Malta Business Talks и Digital Isle of Man, а ещё берём учеников на стажировку.')},
          ]}
        />

        <HeadedSection id="awards" eyebrow={t('Awards','Награды')} lead={t('Industry','Признание')} accent={t('recognition','индустрии')}><AwardList/></HeadedSection>

        <MediaCards id="media" name={t('Media about us','Пресса о нас')} lead={t('Media','Пресса')} accent={t('about us','о нас')} tag={t('Reports','Статья')} items={MEDIA}/>
      </main>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
