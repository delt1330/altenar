// iGaming Platform · Integration («New brand or established? AGP fits both.»): the visuals of the shared Bento, from Boris's «Bento
// blocks», Dark (22.12), one to one. Modules: the operator switches on what it needs. Launch: a new brand's site and the part of
// the platform behind each piece of it. Session: one player's wallet across sports and casino. Catalogue: products are added one
// by one, from a single component to a full turnkey operation. Demo data. The copy is in main.tsx; the panel and its parts:
// src/product/panel.tsx; styles: integration.css.
import React from 'react';
import {PHONE_ICON,symbol} from '../product/blocks';
import {Glyph,Mark,Odds,Switch,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

/** The set of modules changes: CMS comes on, then reporting, then CMS goes off again. */
export function Modules({turn}:{turn?:number}){
  const {ref,step}=usePlay(4,()=>2200,turn,2);
  const modules:[string,boolean][]=[[t('Player accounts','Аккаунты игроков'),true],[t('Payments','Платежи'),true],['CMS',step===1||step===2],['CRM',true],[t('Reporting','Отчёты'),step>1],[t('Sportsbook','Спортсбук'),true]];
  return <div ref={ref} className="cv ab-picker">{modules.map(([name,value])=><div key={name} data-on={on(value)}><b>{name}</b><Switch value={value}/></div>)}</div>;
}
/** A new brand's site; its parts light up in turn: sports, casino, payments, the player's account. */
export function Launch({turn}:{turn?:number}){
  const parts=['sports','casino','pay','account'],games=['gamecontroller.fill','rectangle.3.group.fill','sparkles','person.2.fill'];
  const {ref,step,pick}=usePlay(parts.length,()=>1800,turn),lit=(id:string)=>({'data-on':on(parts[step]===id),'data-pick':'',onPointerEnter:()=>pick(parts.indexOf(id))});
  return <div ref={ref} className="cv ab-store">
    <div className="ab-store__bar"><b><i/>{t('Your brand','Ваш бренд')}</b><em {...lit('pay')}>{t('Deposit','Пополнить')}</em><em {...lit('account')}><Glyph icon={symbol('person.crop.circle.fill')}/></em></div>
    <div className="ab-store__body">
      <div {...lit('sports')}><b>Flamengo<i>1</i></b><b>Palmeiras<i>0</i></b><Odds items={['1.48','4.10','7.25']}/></div>
      <div {...lit('casino')}>{games.map(icon=><i key={icon}><Glyph icon={symbol(icon)}/></i>)}</div>
    </div>
  </div>;
}
/** Sportsbook and casino: one player's wallet. A line is added every 1.6 s, the newest on top, three shown, and the balance follows. */
const HISTORY=[
  {icon:'sportscourt.fill',product:t('Football','Футбол'),value:-25},
  {icon:'gamecontroller.fill',product:t('Slots','Слоты'),value:-2},
  {icon:'rectangle.3.group.fill',product:t('Blackjack','Блэкджек'),value:30},
  {icon:'person.2.fill',product:t('Live roulette','Лайв-рулетка'),value:-10},
];
const START=221.5,money=(value:number)=>`$${Math.abs(value).toFixed(2)}`;
export function Session({turn}:{turn?:number}){
  const {ref,step}=usePlay(4,()=>1600,turn,3),shown=Math.min(step+2,HISTORY.length);
  const balance=START+HISTORY.slice(0,shown).reduce((sum,row)=>sum+row.value,0);
  return <div ref={ref} className="cv ab-session">
    <div className="ab-session__head"><Glyph icon={symbol('person.crop.circle.fill')}/><b>Jordan Lee</b><em key={balance}>{money(balance)}</em></div>
    <div className="ab-session__list">{HISTORY.slice(0,shown).reverse().slice(0,3).map(row=><div key={row.product}><Glyph icon={symbol(row.icon)}/><b>{row.product}</b><em data-plus={on(row.value>0)}>{row.value>0?'+':'−'}{money(row.value)}</em></div>)}</div>
  </div>;
}
/** The rest of Altenar, added one by one until everything is in place. */
export function Catalogue({turn}:{turn?:number}){
  const products:[string,string][]=[[t('Sportsbook','Спортсбук'),symbol('sportscourt.fill')],[t('Native app','Приложение'),PHONE_ICON],[t('Retail','Точки'),symbol('building.2.fill')],[t('Trading','Трейдинг'),symbol('chart.bar.xaxis')],[t('Risk','Риски'),symbol('checkmark.shield.fill')],[t('Operational support','Поддержка'),symbol('headset')]];
  const count=products.length,{ref,step,pick}=usePlay(count,s=>s===count-1?3200:1100,turn,count-1);
  return <div ref={ref} className="cv ab-cat">{products.map(([name,icon],i)=><div key={name} data-on={on(i<=step)} data-pick="" onPointerEnter={()=>pick(i)}><Glyph icon={icon}/><b>{name}</b><Mark value={i<=step}/></div>)}</div>;
}
