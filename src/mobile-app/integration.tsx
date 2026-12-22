// Mobile App · Integration («Fits your stack. Or runs on ours.»): the visuals of the shared Bento, from Boris's «Bento blocks», Dark
// (22.12), one to one. Connect: the operator's systems over the API and one player account, the same in the app and on the site.
// Standalone: what stands under the app, your own systems or the whole Altenar platform. Journey: one bet from the counter to
// the app and the website. Later: web and retail join the app when they are needed. Demo data. The copy is in main.tsx; the
// panel and its parts: src/product/panel.tsx; styles: integration.css.
import React from 'react';
import {PHONE_ICON,WEB_ICON,symbol} from '../product/blocks';
import {Glyph,Segments,Url,css,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

const RETAIL_ICON=symbol('building.2.fill');

const Account=({web,synced}:{web?:boolean;synced:boolean})=>{
  const balance=synced?'€170.40':'€120.40';
  return <div className="mb-acc" data-web={on(!!web)}>
    {web?<Url>your-site.com</Url>:<i className="mb-acc__notch"/>}
    <small>{web?t('Web','Сайт'):t('App','Приложение')}</small>
    <b>Jordan Lee</b>
    <em key={balance}>{balance}</em>
    <div data-on={on(synced)}><b>{t('Deposit','Депозит')}</b><b>+€50.00</b></div>
  </div>;
};
/** A deposit goes through the payment system and the PAM, and the balance changes in the app and on the site at once. */
export function Connect({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,4),busy=step===1?3:step===2?0:-1;
  const systems:[string,string][]=[['PAM',t('Player accounts','Аккаунты игроков')],[t('Sportsbook','Спортсбук'),t('Bets and markets','Матчи и ставки')],[t('Casino','Казино'),t('Games','Игры')],[t('Payments','Платежи'),t('Deposits, withdrawals','Депозиты, выводы')]];
  return <div ref={ref} className="cv mb-con">
    <div><small>{t('Your systems · API','Ваши системы · API')}</small>{systems.map(([name,note],i)=><div key={name} className="mb-sys" data-hot={on(i===busy)}><i/><div><b>{name}</b><small>{note}</small></div><em>{i===busy?t('Syncing','Обмен данными'):t('Connected','Подключено')}</em></div>)}</div>
    <div><small>{t('One player account','Один аккаунт игрока')}</small><div className="mb-con__channels"><Account synced={step>=3}/><Account web synced={step>=3}/></div></div>
  </div>;
}
/** The same app on the operator's own systems or on the whole platform. */
export function Standalone({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(2,()=>2600,turn,1);
  const layers=[t('Altenar sportsbook','Спортсбук Altenar'),t('Web sportsbook','Веб-спортсбук'),t('Retail','Точки'),t('Trading and risk','Трейдинг и риски')];
  return <div ref={ref} className="cv mb-stack">
    <Segments items={[t('Standalone','Отдельно'),t('Full platform','Вся платформа')]} active={step} pick={pick}/>
    <div className="mb-layer" data-app=""><Glyph icon={PHONE_ICON}/><b>{t('Your mobile app','Ваше приложение')}</b></div>
    <div key={step} className="mb-stack__under">{step?layers.map((name,i)=><div key={name} className="mb-layer" style={css({'--i':i})}><b>{name}</b><small>Altenar</small></div>)
      :<div className="mb-own"><small>{t('Your existing systems','Ваши текущие системы')}</small>{['PAM',t('Payments','Платежи'),t('Casino','Казино')].map(name=><b key={name}>{name}</b>)}</div>}</div>
  </div>;
}
/** One bet, three places. */
export function Journey({turn}:{turn?:number}){
  const {ref,step}=usePlay(5,()=>1300,turn,4),shown=Math.min(step+1,3);
  const stops=[
    {icon:RETAIL_ICON,where:t('Retail','Точка'),what:t('Bet placed at the counter','Ставка сделана на кассе'),time:'18:40'},
    {icon:PHONE_ICON,where:t('Mobile','Приложение'),what:t('Followed live in the app','Матч смотрит в приложении'),time:'19:05'},
    {icon:WEB_ICON,where:t('Web','Сайт'),what:t('Cashed out on the website','Кэшаут на сайте'),time:shown===3?'+€42.00':'20:12'},
  ];
  return <div ref={ref} className="cv mb-jour">
    <div className="mb-jour__head"><em>JL</em><div><b>Jordan Lee</b><small>{t('Bet #48213 · one account','Ставка #48213 · один аккаунт')}</small></div></div>
    <div className="mb-jour__stops">{stops.map((stop,i)=><div key={i} data-on={on(i<shown)}><div><i><Glyph icon={stop.icon}/></i><em>{stop.time}</em></div><small>{stop.where}</small><b>{stop.what}</b></div>)}</div>
  </div>;
}
/** The app first, the rest when it is needed. */
export function Later({turn}:{turn?:number}){
  const {ref,step}=usePlay(5,()=>1600,turn,4),shown=Math.min(step+1,3);
  const products:[string,string,string][]=[[PHONE_ICON,t('Mobile app','Приложение'),t('Live','Работает')],[WEB_ICON,t('Web sportsbook','Веб-спортсбук'),t('Added in month 7','Добавлен на 7-й месяц')],[RETAIL_ICON,t('Retail','Точки'),t('Added in month 15','Добавлены на 15-й месяц')]];
  return <div ref={ref} className="cv mb-grow">{products.map(([icon,name,when],i)=><div key={name} data-on={on(i<shown)}><i>{i?'+':''}</i><Glyph icon={icon}/><em>{name}</em><small>{i<shown?when:t('When you need it','Когда понадобится')}</small></div>)}</div>;
}
