// Mobile App · Integration («Fits your stack. Or runs on ours.»): the visuals of the shared Bento, from Boris's «Bento blocks», Dark
// (22.12), cleaned up by his notes: no outlines and no captions the picture does without. Connect: the operator's systems over the
// API and one balance, the same on the site and in the app. Standalone: the app alone or the whole Altenar platform with it.
// Journey: one player goes from the counter to the app and the website. Later: the app is there, the site and the shop take their
// empty places when they are needed. Demo data. The copy is in main.tsx; the panel and its parts: src/product/panel.tsx; styles:
// integration.css.
import React from 'react';
import {PHONE_ICON,WEB_ICON,symbol} from '../product/blocks';
import {Glyph,Mark,Segments,Url,css,on,range,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

/** A deposit goes through the payment system and the PAM, and the balance changes on the site and in the app at once. */
export function Connect({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,4),busy=step===1?3:step===2?0:-1,synced=step>=3,balance=synced?'€170.40':'€120.40';
  const money=<div className="mb-money"><em key={balance}>{balance}</em><b data-on={on(synced)}>+€50.00</b></div>;
  return <div ref={ref} className="cv mb-con">
    <div>{[t('Player accounts (PAM)','Аккаунты игроков (PAM)'),t('Sportsbook','Спортсбук'),t('Casino','Казино'),t('Payments','Платежи')].map((name,i)=><div key={name} className="mb-sys" data-hot={on(i===busy)}><b>{name}</b><Mark value/></div>)}</div>
    <div className="mb-devices">
      <div className="mb-site"><Url>your-site.com</Url><nav><i/><i/><i/><i/></nav>{money}</div>
      <div className="mb-phone"><i/>{money}</div>
    </div>
  </div>;
}
/** The app alone, then with the whole platform. */
export function Standalone({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(2,()=>2600,turn,1);
  const parts=[t('Altenar sportsbook','Спортсбук Altenar'),t('Web sportsbook','Веб-спортсбук'),t('Retail','Точки'),t('Trading and risk','Трейдинг и риски')];
  return <div ref={ref} className="cv mb-stack">
    <Segments items={[t('Standalone','Отдельно'),t('Full platform','Вся платформа')]} active={step} pick={pick}/>
    <div className="mb-layer" data-app=""><Glyph icon={PHONE_ICON}/><b>{t('Your mobile app','Ваше приложение')}</b></div>
    {parts.map((name,i)=><div key={name} className="mb-layer" data-on={on(step===1)} style={css({'--i':i})}><b>{name}</b></div>)}
  </div>;
}
/** One player, three places: the same person goes from one to the next. */
export function Journey({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2200,turn,2);
  const stops:[string,string][]=[[symbol('building.2.fill'),t('Bet placed at the counter','Ставка на кассе')],[PHONE_ICON,t('Followed live in the app','Матч в приложении')],[WEB_ICON,t('Cashed out on the website','Кэшаут на сайте')]];
  return <div ref={ref} className="cv mb-jour" style={css({'--at':step})}>
    {stops.map(([icon,what],i)=><div key={what} data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}><Glyph icon={icon}/><b>{what}</b></div>)}
    <i className="mb-jour__player"><Glyph icon={symbol('person.crop.circle.fill')}/></i>
  </div>;
}
/** The app is in place; the site and the shop's terminal take their empty places one after the other. */
export function Later({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,s=>s===2?3400:1700,turn,2),lines=range(3).map(i=><i key={i}/>);
  const devices:[string,string,boolean,number][]=[['web',t('Website','Сайт'),step>0,1],['app',t('App','Приложение'),true,0],['shop',t('Retail','Точка'),step>1,2]];
  return <div ref={ref} className="cv mb-grow">{devices.map(([kind,name,here,to])=><div key={kind} data-on={on(here)} data-pick="" onPointerEnter={()=>pick(to)}>
    <div className="mb-dev" data-kind={kind}><div>{lines}</div><small>+</small></div><b>{name}</b>
  </div>)}</div>;
}
