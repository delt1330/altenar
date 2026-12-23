// ICE Barcelona, an event's own page (Figma ALTENAR.COM · Redesign › page-event-ice-barcelona--1440, 10301:22496):
//   hero    → Hero with a card: the stand, the facts and the event's site (EventStand)
//   find us → FloorPlan: hall 5, the way to stand M20
//   team    → TeamGrid without filters: the seven going (altenar.com/meetings/ice-barcelona) and the request card
//   video   → VideoCover: the film of ICE 2026 on YouTube
//   awards  → the shared AwardList
//   form    → the shared Contact form in its meeting variant; a card's button chooses its person there
// The next event's page is a copy of this file with its own data. English and Russian; the form stays English, as everywhere.
import '../shared/font-trial';
import React,{useLayoutEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact} from '../Design';
import {AwardList} from '../shared/awards';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {Hero} from '../product/blocks';
import {Select} from '../product/controls';
import {EventStand,FloorPlan,HeadedSection,TeamGrid,VideoCover} from '../product/events';
import {TEAM} from './people';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const AWAY=['Vagelis Bairlis','Charlie Williams'];
const GOING=TEAM.filter(member=>!AWAY.includes(member.name)).map(member=>({...member,call:CONTACT}));
const ANYONE='Anyone available';
const PEOPLE=[{value:ANYONE,label:ANYONE,photo:''},...GOING.map(member=>({value:member.name,label:member.name,photo:member.photo,note:member.title}))];

function Page(){
  const [who,setWho]=useState(ANYONE);
  useLayoutEffect(()=>{mountProductPage({languages:true});},[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="ice-barcelona">
        <Hero
          inline eyebrow={t('Upcoming event','Ближайшая выставка')} lead="ICE" accent="Barcelona"
          body={t('One of the industry’s biggest global events, with 65,000+ visitors from around the world. Operators, suppliers, platforms, regulators and technology specialists meet here to explore new products, partnerships and market opportunities.','Одна из крупнейших выставок индустрии: больше 65 000 посетителей со всего мира. Операторы, поставщики, платформы и регуляторы приезжают сюда, чтобы посмотреть новые продукты и найти партнёров.')}
          ctas={[{label:t('Book a meeting','Назначить встречу'),target:CONTACT,primary:true}]}
          card={<EventStand
            stand="/exhibitions/ice-stand.webp"
            stats={[['18–20',t('January 2027','января 2027')],['Gran Via',t('Fira Barcelona, Spain','Fira Barcelona, Испания')],['5M20',t('Stand in Hall 5','Стенд в павильоне 5')]]}
            site={{label:t('Event website','Сайт выставки'),href:'https://www.icegaming.com/'}}
          />}
        />

        <FloorPlan
          id="find-us" eyebrow={t('Find us','Как нас найти')} lead={t('Hall 5,','Павильон 5,')} accent={t('stand M20','стенд M20')}
          body={t('Enter from the walkway and go straight ahead. We are in the third block on the left.','Войдите с галереи и идите прямо. Мы в третьем ряду слева.')}
          link={{label:t('Get directions','Построить маршрут'),href:'https://www.google.com/maps/dir/?api=1&destination=Fira+Barcelona+Gran+Via'}}
          plan="/exhibitions/ice-floor-plan.svg" alt={t('Plan of Hall 5: the way from the walkway to stand M20','План павильона 5: путь от галереи к стенду M20')}
        />

        <TeamGrid
          id="team" eyebrow={t('Altenar at ICE','Altenar на ICE')} lead={t('Who you will','Кого вы')} accent={t('meet','встретите')}
          body={t('Choose a colleague and book a time at our stand.','Выберите, с кем хотите поговорить, и запишитесь на встречу на стенде.')}
          languagesLabel={t('Languages','Языки')} callLabel={t('Book a meeting','Назначить встречу')} profileLabel={t('About','О человеке')}
          members={GOING} onCall={setWho}
          request={{title:t('Not sure who to meet?','Не знаете, с кем встретиться?'),text:t('Tell us what you would like to discuss, and we will match you with the right person.','Расскажите, что хотите обсудить, и мы подберём нужного человека.'),cta:t('Send a request','Отправить запрос'),href:CONTACT}}
        />

        <VideoCover
          id="video" eyebrow={t('Last exhibition','Прошлая выставка')} lead={t('How it went','Как это было')} accent={t('in 2026','в 2026')}
          cover="/exhibitions/ice-2026.webp" href="https://www.youtube.com/watch?v=ioBI13aKZl8" label={t('Watch the film of ICE Barcelona 2026 on YouTube','Смотреть видео с ICE Barcelona 2026 на YouTube')}
        />

        <HeadedSection id="awards" eyebrow={t('Awards','Награды')} lead={t('Industry','Признание')} accent={t('recognition','индустрии')}><AwardList/></HeadedSection>
      </main>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71" meeting={{
        title:['Book a meeting','at ICE Barcelona'],text:'Choose a day and a topic, and we will confirm the time and the person.',
        days:['18 January','19 January','20 January'],
        who:<Select key="who" name="person" label="Who would you like to meet?" options={PEOPLE} value={who} onChange={setWho}/>,
      }}/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
