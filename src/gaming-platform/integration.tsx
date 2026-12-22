// iGaming Platform · Integration («New brand or established? AGP fits both.»): the visuals of the shared Bento, from Boris's «Bento
// blocks», Dark (22.12), one to one. Modules: the operator switches on what it needs. Launch: a new brand's site and the part of
// the platform behind each piece of it. Session: one player's wallet across sports and casino. Catalogue: products are added one
// by one, from a single component to a full turnkey operation. Demo data. The copy is in main.tsx; the panel and its parts:
// src/product/panel.tsx; styles: integration.css.
import React from 'react';
import {PHONE_ICON,symbol} from '../product/blocks';
import {Glyph,Switch,css,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

/** The set of modules changes: CMS comes on, then reporting, then CMS goes off again. */
export function Modules({turn}:{turn?:number}){
  const {ref,step}=usePlay(4,()=>2200,turn,2);
  const modules:[string,string,boolean,boolean?][]=[['PAM',t('Player accounts','Аккаунты игроков'),true],['PSP',t('Payments','Платежи'),true],['CMS','CMS',step===1||step===2,true],['CRM','CRM',true],['BI',t('Reporting','Отчёты'),step>1,true],['SB',t('Sportsbook','Спортсбук'),true]];
  const active=modules.filter(([,,value])=>value).length;
  return <div ref={ref} className="cv ab-picker">
    <div className="cv-head"><small>{t('Modules','Модули')}</small><em>{t(`${active} of 6 active`,`Включено ${active} из 6`)}</em></div>
    <div>{modules.map(([code,name,value,moves])=><div key={code} data-on={on(value)} data-moved={on(!!moves)}><small>{code}</small><b>{name}</b><Switch value={value}/></div>)}</div>
  </div>;
}
/** A new brand's site; its parts light up in turn with the name of what stands behind each. */
export function Launch({turn}:{turn?:number}){
  const parts:[string,string][]=[['front',t('Front end','Сайт')],['sports',t('Sportsbook','Спортсбук')],['casino',t('Casino','Казино')],['account',t('Player accounts','Аккаунты игроков')],['pay',t('Payments','Платежи')]];
  const {ref,step,pick}=usePlay(parts.length,()=>1800,turn,1),lit=(id:string)=>({'data-on':on(parts[step][0]===id),'data-pick':'',onPointerEnter:()=>pick(parts.findIndex(([part])=>part===id))});
  return <div ref={ref} className="ab-store">
    <em key={step}>{parts[step][1]}</em>
    <div className="cv" data-on={on(!step)}>
      <div className="ab-store__bar"><b><i/>{t('Your brand','Ваш бренд')}</b><small data-on="">{t('Sports','Спорт')}</small><small>{t('Casino','Казино')}</small><em {...lit('pay')}>{t('Deposit','Пополнить')}</em><em {...lit('account')}>JL</em></div>
      <div className="ab-store__body">
        <div {...lit('sports')}><small>{t('Football · Live','Футбол · Лайв')}</small><b>Flamengo<i>1</i></b><b>Palmeiras<i>0</i></b><div className="cv-odds">{['1.48','4.10','7.25'].map((price,i)=><b key={price} data-on={on(!i)}>{price}</b>)}</div></div>
        <div {...lit('casino')}><small>{t('Casino','Казино')}</small><div className="ab-store__games"><i/><i/><i/><i/></div></div>
      </div>
    </div>
  </div>;
}
/** Sportsbook and casino: one player's wallet. A line is added every 1.6 s, the newest on top, three shown, and the balance follows. */
const HISTORY=[
  {time:'19:02',icon:'sportscourt.fill',product:t('Football','Футбол'),action:t('Single bet','Ординар'),value:-25},
  {time:'19:10',icon:'gamecontroller.fill',product:t('Slots','Слоты'),action:t('Spin','Спин'),value:-2},
  {time:'19:24',icon:'rectangle.3.group.fill',product:t('Blackjack','Блэкджек'),action:t('Hand won','Выигрыш'),value:30},
  {time:'19:31',icon:'person.2.fill',product:t('Live roulette','Лайв-рулетка'),action:t('Bet','Ставка'),value:-10},
];
const START=221.5,money=(value:number)=>`$${Math.abs(value).toFixed(2)}`;
export function Session({turn}:{turn?:number}){
  const {ref,step}=usePlay(4,()=>1600,turn,3),shown=Math.min(step+2,HISTORY.length);
  const balance=START+HISTORY.slice(0,shown).reduce((sum,row)=>sum+row.value,0);
  return <div ref={ref} className="cv ab-session">
    <div className="ab-session__head"><em>JL</em><div><b>Jordan Lee</b><small>ID 222534563</small></div><div><small>{t('Balance','Баланс')}</small><b key={balance}>{money(balance)}</b></div></div>
    <div className="ab-session__list">{HISTORY.slice(0,shown).reverse().slice(0,3).map(row=><div key={row.time}><small>{row.time}</small><i><Glyph icon={symbol(row.icon)}/></i><div><b>{row.product}</b> <small>{row.action}</small></div><em data-plus={on(row.value>0)}>{row.value>0?'+':'−'}{money(row.value)}</em></div>)}</div>
  </div>;
}
/** The rest of Altenar, added one by one; the line under them runs from a single component to a full turnkey operation. */
export function Catalogue({turn}:{turn?:number}){
  const products:[string,string][]=[[t('Sportsbook','Спортсбук'),symbol('sportscourt.fill')],[t('Native app','Приложение'),PHONE_ICON],[t('Retail','Точки'),symbol('building.2.fill')],[t('Trading','Трейдинг'),symbol('chart.bar.xaxis')],[t('Risk','Риски'),symbol('checkmark.shield.fill')],[t('Operational support','Поддержка'),symbol('headset')]];
  const count=products.length,{ref,step,pick}=usePlay(count+2,()=>1200,turn,count-1),added=Math.min(step+1,count);
  return <div ref={ref} className="cv ab-cat">
    <div className="ab-cat__grid">{products.map(([name,icon],i)=><div key={name} data-on={on(i<added)} data-pick="" onPointerEnter={()=>pick(i)}><Glyph icon={icon}/><b>{name}</b><em>{i<added?t('Added','Добавлено'):t('Add','Добавить')}</em></div>)}</div>
    <div className="ab-cat__track"><i style={css({'--fill':added/count})}/></div>
    <div className="ab-cat__ends"><small data-on={on(added<count)}>{t('Single component','Один компонент')}</small><small data-on={on(added===count)}>{t('Full turnkey','Полностью под ключ')}</small></div>
  </div>;
}
