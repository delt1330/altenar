// Exhibitions (All expos and meetings), built for Figma ALTENAR.COM · Redesign › page-exhibitions--1440 (10333:59997):
//   hero     → Hero with a card: the next event (EventFeatured)
//   calendar → EventList: 2027 events, filtered by region
//   team     → TeamGrid: sales contacts, filtered by region and time zone
// Contact, menu and footer are shared; the page has no Client cases and no FAQ. Event and team links lead to altenar.com, as in
// Figma. Who covers which region and the people going to ICE come from altenar.com/meetings (22 December).
// English and Russian (?lang=ru): names, Contact, menu and footer stay English.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {Hero} from '../product/blocks';
import {EventFeatured,EventList,TeamGrid,type Language,type ListedEvent,type Member,type Option} from '../product/events';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const PHOTO=(name:string)=>`/exhibitions/${name}.webp`;
const MEETING=(slug:string)=>`https://altenar.com/meetings/${slug}/`;

const EUROPE:Option={value:'europe',label:t('Europe','Европа')},AFRICA:Option={value:'africa',label:t('Africa','Африка')};
const NORTH:Option={value:'north-america',label:t('North America','Северная Америка')},LATIN:Option={value:'latin-america',label:t('Latin America','Латинская Америка')};
const ASIA:Option={value:'asia',label:t('Asia','Азия')},AUSTRALIA:Option={value:'australia',label:t('Australia','Австралия')};
const EVERYWHERE:Option={value:'all',label:t('All regions','Все регионы')};
const REGIONS=[EVERYWHERE,EUROPE,AFRICA,NORTH,LATIN,ASIA];
const ZONES:Option[]=[{value:'all',label:t('All time zones','Все часовые пояса')},...['GMT−3','GMT+1','GMT+2'].map(zone=>({value:zone,label:zone}))];
const EMPTY=t('No matches. Try different filters.','Ничего не нашлось. Попробуйте другие фильтры.');

const EVENTS:ListedEvent[]=[
  {date:t('18–20 Jan','18–20 янв'),name:'ICE Barcelona',place:t('Barcelona, Spain','Барселона, Испания'),region:EUROPE.value,href:MEETING('ice-barcelona')},
  {date:t('15–17 Feb','15–17 фев'),name:'SiGMA Africa',place:t('Cape Town, South Africa','Кейптаун, ЮАР'),region:AFRICA.value,href:MEETING('sigma-africa')},
  {date:t('16–19 Mar','16–19 мар'),name:'Africa Gaming Expo',place:t('Lagos, Nigeria','Лагос, Нигерия'),region:AFRICA.value,href:MEETING('africa-gaming-expo')},
  {date:t('30 Mar – 1 Apr','30 мар – 1 апр'),name:'GAT Expo Cartagena',place:t('Cartagena, Colombia','Картахена, Колумбия'),region:LATIN.value,href:MEETING('gat-expo-cartagena')},
  {date:t('5–7 Apr','5–7 апр'),name:'BiS SiGMA South America',place:t('São Paulo, Brazil','Сан-Паулу, Бразилия'),region:LATIN.value,href:MEETING('bis-sigma-sao-paulo')},
  {date:t('13–14 Apr','13–14 апр'),name:'NEXT Summit',place:t('New York, USA','Нью-Йорк, США'),region:NORTH.value,href:MEETING('next-summit')},
  {date:t('14–15 Apr','14–15 апр'),name:'IGE Rome',place:t('Rome, Italy','Рим, Италия'),region:EUROPE.value,href:MEETING('ige-rome')},
  {date:t('19–21 Apr','19–21 апр'),name:'SBC Summit Europe',place:t('Amsterdam, Netherlands','Амстердам, Нидерланды'),region:EUROPE.value,href:MEETING('sbc-summit-europe')},
];

const MANAGER=t('Sales Manager','Менеджер по продажам'),DIRECTOR=t('Sales Director','Директор по продажам');
// Languages as on altenar.com/meetings, where American and British English have their own flags.
const US={flag:'/shared/flags/us.svg',name:t('English (US)','Английский (США)')},GB={flag:'/shared/flags/gb.svg',name:t('English (UK)','Английский (Великобритания)')};
const ES={flag:'/shared/flags/es.svg',name:t('Spanish','Испанский')},GR={flag:'/shared/flags/gr.svg',name:t('Greek','Греческий')};
const IT={flag:'/shared/flags/it.svg',name:t('Italian','Итальянский')},MT={flag:'/shared/flags/mt.svg',name:t('Maltese','Мальтийский')};
// The booking page is the same for everyone, as on altenar.com/meetings.
const CALL='https://calendly.com/d/cx63-5nq-crx?utm_content=english';
const person=(slug:string,name:string,role:string,zone:string,languages:Language[],regions:Option[],size:[number,number]):Member=>({name,role,zone,languages,call:CALL,regions:regions.map(region=>region.value),size,photo:PHOTO(slug),href:`https://altenar.com/${slug}/`});
const TEAM:Member[]=[
  person('nicolas-seccatore','Nicolás Seccatore',MANAGER,'GMT−3',[US,ES],[LATIN],[261,266]),
  {film:'/exhibitions/alejandro-cazorla.mp4',filmSize:[384,288],...person('alejandro-cazorla','Alejandro Cazorla',DIRECTOR,'GMT+2',[GB,ES],[EUROPE,LATIN],[308,269])},
  person('mitchell-harrison','Mitchell Harrison',DIRECTOR,'GMT+1',[GB],[EUROPE],[296,296]),
  person('diego-salas','Diego Salas Larrota',DIRECTOR,'GMT+2',[GB,ES],[EUROPE,LATIN,ASIA,AUSTRALIA],[285,285]),
  person('vagelis-bairlis','Vagelis Bairlis',t('Head of Sales Operations','Руководитель Sales Operations'),'GMT+2',[GB,GR],[EUROPE,AFRICA,ASIA,AUSTRALIA],[285,285]),
  person('matthew-ferrara','Matthew Ferrara',MANAGER,'GMT−3',[US],[NORTH],[293,293]),
  person('francesco-papallo','Francesco Papallo',t('Regional Director','Региональный директор'),'GMT+2',[GB,IT],[EUROPE],[295,295]),
  person('jacob-portelli','Jacob Portelli',MANAGER,'GMT+2',[GB,MT],[EUROPE,AFRICA,ASIA],[306,306]),
  {film:'/exhibitions/charlie-williams.mp4',...person('charlie-williams','Charlie Williams',t('Commercial Director','Коммерческий директор'),'GMT+2',[US],[EUROPE,AFRICA,NORTH,LATIN,ASIA,AUSTRALIA],[281,281])},
];

function Page(){
  useLayoutEffect(()=>{mountProductPage({languages:true});},[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="exhibitions">
        <Hero
          lead={t('Exhibitions','Выставки')}
          body={t('Find an event near you and book a meeting with our team.','Выберите выставку рядом с вами и запишитесь на встречу.')}
          card={<EventFeatured
            tag={t('Next event','Ближайшая выставка')} name="ICE Barcelona"
            facts={[
              [t('When','Когда'),t('18–20 January 2027','18–20 января 2027')],
              [t('Where','Где'),t('Fira Barcelona Gran Via, Spain','Fira Barcelona Gran Via, Испания')],
              [t('Stand','Стенд'),t('5M20, Hall 5','5M20, павильон 5')],
            ]}
            cta={{label:t('Book a meeting','Назначить встречу'),target:CONTACT,primary:true}}
            team={{photos:['nicolas-seccatore','alejandro-cazorla','mitchell-harrison','diego-salas'].map(PHOTO),text:t('7 of us will be there','Нас будет семеро')}}
            photo={PHOTO('ice-barcelona')}
          />}
        />

        <EventList
          id="calendar" eyebrow={t('Exhibitions','Выставки')} lead={t('Where to meet','Где нас найти')} accent={t('us in 2027','в 2027')}
          filterLabel={t('Region','Регион')} regions={REGIONS} events={EVENTS} empty={EMPTY}
        />

        <TeamGrid
          id="team" eyebrow={t('Sales contacts','Отдел продаж')} lead={t('Meet','Наша')} accent={t('our team','команда')}
          regionLabel={t('Region','Регион')} zoneLabel={t('Time zone','Часовой пояс')}
          languagesLabel={t('Languages','Языки')} callLabel={t('Book a call','Назначить звонок')} aboutLabel={t('About me','Обо мне')}
          regions={[...REGIONS,AUSTRALIA]} zones={ZONES} members={TEAM} empty={EMPTY}
        />
      </main>

      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
