// Mobile App · «Your brand. Your mobile sportsbook.» (Boris 25.12: phones instead of the stack of tiles): PlatformSteps, device 'trio'. Three phones
// stay in place and each step shows one thing in three versions: the brand, the order of the blocks, the language, the country's own sport.
// One home screen (Screen) for all twelve; the parts come from the phone above (screens.tsx). Demo names and prices. Class prefix br-; only
// div, b, i, em and small inside, as in screens.tsx. Sizes in cqw of the screen: brand.css.
import './brand.css';
import type {ReactNode} from 'react';
import {LANG,t} from '../product/lang';
import {BALLS} from '../product/balls';
import {Crest,Ico,Status,type Team} from './screens';

const on=(value:boolean)=>value?'':undefined;
type Block='live'|'promo'|'sports'|'next';
type Words={live:string;boost:string;offer:string;next:string;sports:string[];teams:string[]};
type Match={a:Team;b:Team;score:string;clock:string;odds:string[]};
type Look={brand?:'ember'|'kickline'|'verda';name?:string;chip?:string;order?:Block[];words?:Words;sports?:number[];match?:Match;fixtures?:[Team,Team,string[]][]};

const team=(name:string,a:string,b:string,cut:Team['cut']):Team=>({name,a,b,cut});
const EN:Words={live:'Live',boost:'Weekend boost',offer:'+15% on accumulators',next:'Tonight',sports:['Football','Hockey','Rugby','Basketball'],teams:['Lisbon','Paris','Munich','Turin','Madrid','Milan','Seville','Vienna']};
const RU:Words={live:'Лайв',boost:'Бонус выходных',offer:'+15% к экспрессу',next:'Сегодня вечером',sports:['Футбол','Хоккей','Регби','Баскетбол'],teams:['Лиссабон','Париж','Мюнхен','Турин','Мадрид','Милан','Севилья','Вена']};
const ES:Words={live:'En vivo',boost:'Fin de semana',offer:'+15% en combinadas',next:'Esta noche',sports:['Fútbol','Hockey','Rugby','Baloncesto'],teams:['Lisboa','París','Múnich','Turín','Madrid','Milán','Sevilla','Viena']};
const PT:Words={live:'Ao vivo',boost:'Fim de semana',offer:'+15% em múltiplas',next:'Hoje à noite',sports:['Futebol','Hóquei','Rugby','Basquete'],teams:['Lisboa','Paris','Munique','Turim','Madrid','Milão','Sevilha','Viena']};
const OWN=LANG==='ru'?RU:EN;

function Screen({brand,name=t('Your brand','Ваш бренд'),chip='€250.00',order=['live','promo','sports','next'],words=OWN,sports=[0,1,2,3],match,fixtures}:Look){
  const [lisbon,paris,munich,turin,madrid,milan,seville,vienna]=words.teams;
  const main=match??{a:team(lisbon,'#1f9d61','#f4f5f7','half'),b:team(paris,'#27407f','#d4454f','band'),score:'1 – 1',clock:'38′',odds:['2.60','2.90','3.10']};
  const next=fixtures??[
    [team(munich,'#d23b45','#f4f5f7','half'),team(turin,'#f4f5f7','#1b1d22','band'),['1.70','4.80']],
    [team(madrid,'#f4f5f7','#5b6cd9','sash'),team(milan,'#c8343d','#16181d','band'),['1.85','4.20']],
    [team(seville,'#f4f5f7','#d23b45','half'),team(vienna,'#5a3b8c','#f4f5f7','band'),['2.40','2.95']],
  ];
  const blocks:Record<Block,ReactNode>={
    live:<div key="live" className="br-card br-live">
      <b className="ph-badge"><i/>{words.live} {main.clock}</b>
      <div className="br-live__row"><div><Crest team={main.a}/><b>{main.a.name}</b></div><b className="br-live__score">{main.score}</b><div><Crest team={main.b}/><b>{main.b.name}</b></div></div>
      <div className="br-odds">{main.odds.map((odd,i)=><b key={odd} data-on={on(i===0)}>{odd}</b>)}</div>
    </div>,
    promo:<div key="promo" className="br-promo"><b>{words.boost}</b><small>{words.offer}</small></div>,
    sports:<div key="sports" className="br-sports">{sports.map((sport,i)=><div key={sport} data-on={on(i===0)}><svg viewBox="0 0 64 64">{BALLS[sport][1]}</svg><small>{words.sports[sport]}</small></div>)}</div>,
    next:<div key="next" className="br-next"><b>{words.next}</b><div className="br-card">{next.map(([a,b,odds])=><div key={a.name} className="br-fix"><div><b>{a.name}</b><b>{b.name}</b></div><div className="br-odds">{odds.map(odd=><b key={odd}>{odd}</b>)}</div></div>)}</div></div>,
  };
  return <div className="ph br" data-brand={brand}>
    <Status/>
    <div className="br-top"><b><i/>{name}</b><em>{chip}</em></div>
    <div className="br-blocks">{order.map(block=>blocks[block])}</div>
    <div className="br-tabs">{(['home','live','ticket','user'] as const).map((icon,i)=><i key={icon} data-on={on(i===0)}><Ico d={icon}/></i>)}</div>
    <i className="ph-homebar"/>
  </div>;
}

/** Left, centre (in front), right. */
const Trio=({looks}:{looks:[Look,Look,Look]})=><div className="br-trio">{looks.map((look,i)=><div key={i} className="br-phone"><div className="pp-screen__ui"><Screen {...look}/></div></div>)}</div>;

/** The colours, the font and the corners. */
export const Brands=()=><Trio looks={[{brand:'ember',name:'Ember'},{brand:'kickline',name:'Kickline'},{brand:'verda',name:'Verda'}]}/>;
/** The same blocks, the offer at another height in each. */
export const Layouts=()=><Trio looks={[{order:['promo','live','sports','next']},{order:['live','promo','sports','next']},{order:['sports','next','promo','live']}]}/>;
export const Languages=()=><Trio looks={[{chip:'ES',words:ES},{chip:LANG.toUpperCase()},{chip:'PT',words:PT}]}/>;

const RIO=team(t('Rio','Рио'),'#c8343d','#16181d','band'),SANTOS=team(t('Santos','Сантос'),'#f4f5f7','#16181d','half'),RECIFE=team(t('Recife','Ресифи'),'#c8343d','#f4f5f7','sash'),SALVADOR=team(t('Salvador','Салвадор'),'#27407f','#d4454f','half');
const TORONTO=team(t('Toronto','Торонто'),'#27407f','#f4f5f7','sash'),MONTREAL=team(t('Montreal','Монреаль'),'#c8343d','#27407f','band'),OTTAWA=team(t('Ottawa','Оттава'),'#16181d','#c8343d','half'),CALGARY=team(t('Calgary','Калгари'),'#c8343d','#f0c24b','band');
const DURBAN=team(t('Durban','Дурбан'),'#16181d','#f4f5f7','sash'),PRETORIA=team(t('Pretoria','Претория'),'#5b9ad9','#f4f5f7','half'),CAPE=team(t('Cape Town','Кейптаун'),'#27407f','#f4f5f7','band'),GEORGE=team(t('George','Джордж'),'#1f9d61','#f0c24b','sash');
const MARKET:Block[]=['sports','live','next','promo'];
/** The country's own sport comes first: in the row of sports and in the live match. */
export const Markets=()=><Trio looks={[
  {chip:t('Canada','Канада'),order:MARKET,sports:[1,3,0,2],match:{a:TORONTO,b:MONTREAL,score:'3 – 2',clock:'48′',odds:['1.65','2.25']},fixtures:[[OTTAWA,CALGARY,['1.90','1.95']],[MONTREAL,OTTAWA,['2.10','1.75']],[CALGARY,TORONTO,['2.45','1.55']]]},
  {chip:t('Brazil','Бразилия'),order:MARKET,sports:[0,3,2,1],match:{a:RIO,b:SANTOS,score:'1 – 0',clock:'52′',odds:['1.48','4.10','7.25']},fixtures:[[RECIFE,SALVADOR,['2.30','3.05']],[SANTOS,RECIFE,['1.95','3.70']],[SALVADOR,RIO,['3.40','2.05']]]},
  {chip:t('South Africa','ЮАР'),order:MARKET,sports:[2,0,3,1],match:{a:DURBAN,b:PRETORIA,score:'17 – 12',clock:'61′',odds:['1.40','18.00','3.30']},fixtures:[[CAPE,GEORGE,['1.55','2.60']],[PRETORIA,CAPE,['2.20','1.80']],[GEORGE,DURBAN,['2.90','1.45']]]},
]}/>;
