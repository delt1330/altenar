// Exhibitions (All expos and meetings), built for Figma ALTENAR.COM · Redesign › page-exhibitions--1440 (10333:59997):
//   hero     → Hero with a card: the next event (EventFeatured), a link to its page
//   calendar → EventList: 2027 events, filtered by region
//   team     → TeamGrid: sales contacts (people.ts), filtered by time zone, region and language
// Contact, menu and footer are shared; the page has no Client cases and no FAQ. ICE Barcelona has a page here
// (ice-barcelona.tsx), other events and people lead to altenar.com until theirs are made.
// English and Russian (?lang=ru): names, Contact, menu and footer stay English.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact} from '../Design';
import {t} from '../product/lang';
import {mountProductPage,CONTACT} from '../product/page';
import {Hero} from '../product/blocks';
import {EventFeatured,EventList,TeamGrid,type ListedEvent} from '../product/events';
import {iceBarcelonaUrl} from '../shared/routes';
import {AFRICA,ASIA,AUSTRALIA,EUROPE,EVERYWHERE,LATIN,NORTH,PHOTO,TEAM,ZONES} from './people';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

const MEETING=(slug:string)=>`https://altenar.com/meetings/${slug}/`;
const REGIONS=[EVERYWHERE,EUROPE,AFRICA,NORTH,LATIN,ASIA];
const CLEAR=t('Clear filters','Сбросить фильтры'),NOTHING=t('No matches found','Ничего не нашлось');

const EVENTS:ListedEvent[]=[
  {date:t('18–20 Jan','18–20 янв'),name:'ICE Barcelona',place:t('Barcelona, Spain','Барселона, Испания'),region:EUROPE.value,href:iceBarcelonaUrl},
  {date:t('15–17 Feb','15–17 фев'),name:'SiGMA Africa',place:t('Cape Town, South Africa','Кейптаун, ЮАР'),region:AFRICA.value,href:MEETING('sigma-africa')},
  {date:t('16–19 Mar','16–19 мар'),name:'Africa Gaming Expo',place:t('Lagos, Nigeria','Лагос, Нигерия'),region:AFRICA.value,href:MEETING('africa-gaming-expo')},
  {date:t('30 Mar – 1 Apr','30 мар – 1 апр'),name:'GAT Expo Cartagena',place:t('Cartagena, Colombia','Картахена, Колумбия'),region:LATIN.value,href:MEETING('gat-expo-cartagena')},
  {date:t('5–7 Apr','5–7 апр'),name:'BiS SiGMA South America',place:t('São Paulo, Brazil','Сан-Паулу, Бразилия'),region:LATIN.value,href:MEETING('bis-sigma-sao-paulo')},
  {date:t('13–14 Apr','13–14 апр'),name:'NEXT Summit',place:t('New York, USA','Нью-Йорк, США'),region:NORTH.value,href:MEETING('next-summit')},
  {date:t('14–15 Apr','14–15 апр'),name:'IGE Rome',place:t('Rome, Italy','Рим, Италия'),region:EUROPE.value,href:MEETING('ige-rome')},
  {date:t('19–21 Apr','19–21 апр'),name:'SBC Summit Europe',place:t('Amsterdam, Netherlands','Амстердам, Нидерланды'),region:EUROPE.value,href:MEETING('sbc-summit-europe')},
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
            tag={t('Next event','Ближайшая выставка')} name="ICE Barcelona" href={iceBarcelonaUrl}
            facts={[
              [t('When','Когда'),t('18–20 January 2027','18–20 января 2027')],
              [t('Where','Где'),t('Fira Barcelona Gran Via, Spain','Fira Barcelona Gran Via, Испания')],
              [t('Stand','Стенд'),t('5M20, Hall 5','5M20, павильон 5')],
            ]}
            cta={{label:t('Book a meeting','Назначить встречу'),target:CONTACT,primary:true}}
            photo={PHOTO('ice-barcelona')}
          />}
        />

        <EventList
          id="calendar" eyebrow={t('Exhibitions','Выставки')} lead={t('Where to meet','Где нас найти')} accent={t('us in 2027','в 2027')}
          filterLabel={t('Region','Регион')} regions={REGIONS} events={EVENTS} empty={{title:NOTHING,text:t('Try another region.','Попробуйте другой регион.'),clear:CLEAR}}
        />

        <TeamGrid
          id="team" eyebrow={t('Sales contacts','Отдел продаж')} lead={t('Meet','Наша')} accent={t('our team','команда')}
          languagesLabel={t('Languages','Языки')} callLabel={t('Book a call','Назначить звонок')} profileLabel={t('About','О человеке')} members={TEAM}
          filters={{
            regions:[...REGIONS,AUSTRALIA],zones:ZONES,regionLabel:t('Region','Регион'),zoneLabel:t('Time zone','Часовой пояс'),clear:t('Clear all','Сбросить всё'),
            empty:{title:NOTHING,text:t('Try another region, time zone or language.','Попробуйте другой регион, часовой пояс или язык.'),clear:CLEAR},
          }}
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
