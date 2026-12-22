// Widgets Library · Integration («Your sportsbook. And everywhere else.»): the visuals of the shared Bento (Boris 22.12). His
// «Bento blocks» have no Widgets page, so these are drawn from the same parts as the other products' panels. Pages: one page of
// widgets that rebuilds itself for each audience. CasinoSell: a live match lands in a casino lobby. Campaign: the final's
// countdown and moving prices. Affiliate: a partner's article with your widget in it. Assemble: one widget, then a whole
// interface. Demo data. The copy is in main.tsx; the panel and its parts: src/product/panel.tsx; styles: integration.css.
import React,{type ReactNode} from 'react';
import {symbol} from '../product/blocks';
import {Glyph,Live,Odds,Segments,Slot,Url,css,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

/** The page is built for one audience, then for the next: its widget takes the large place at the top. */
export function Pages({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2800,turn);
  const audiences:[string,string,number[]][]=[
    [t('Football fans','Любители футбола'),t('Leagues first','Сначала турниры'),[0,1,3,2]],
    [t('Live bettors','Ставят в лайве'),t('Live matches first','Сначала матчи в лайве'),[1,0,2,3]],
    [t('Casual players','Заходят иногда'),t('Best offers first','Сначала акции'),[2,1,0,3]],
  ];
  const widgets:[string,string,ReactNode][]=[
    [t('Competitions','Турниры'),'flag.fill',<div className="cv-tags">{['Brasileirão','Premier League','LaLiga'].map(name=><b key={name}>{name}</b>)}</div>],
    [t('Live now','В лайве'),'sportscourt.fill',<div className="wl-match"><b>Flamengo 1–0 Palmeiras</b><Live>63′</Live><Odds items={['1.48','4.10','7.25']} at={0}/></div>],
    [t('Boosted odds','Акции'),'percent',<div className="wl-match"><b>{t('Flamengo to win','Победит Flamengo')}</b><s>2.10</s><em>2.40</em></div>],
    [t('Upcoming','Скоро'),'newspaper.fill',null],
  ];
  const order=audiences[step][2];
  return <div ref={ref} className="cv wl-pages">
    <div><small>{t('Your players','Ваши игроки')}</small>{audiences.map(([name,note],i)=><div key={name} data-hot={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}><i/><div><b>{name}</b><small>{note}</small></div></div>)}</div>
    <div><Url>your-site.com</Url><div className="wl-pages__site">{widgets.map(([name,icon,detail],i)=>{const at=order.indexOf(i);return <div key={name} data-at={at} style={css({'--at':at})}><Glyph icon={symbol(icon)}/><b>{name}</b><div>{detail}</div></div>;})}</div></div>
  </div>;
}
/** A casino lobby with an empty place; the live match lands in it, then its price is picked. */
export function CasinoSell({turn}:{turn?:number}){
  const {ref,step}=usePlay(5,()=>1200,turn,2);
  const games:[string,string][]=[[t('Slots','Слоты'),'gamecontroller.fill'],[t('Blackjack','Блэкджек'),'rectangle.3.group.fill'],[t('Roulette','Рулетка'),'sparkles']];
  return <div ref={ref} className="cv wl-casino">
    <Url>your-site.com/casino</Url>
    <div className="wl-casino__games">{games.map(([name,icon])=><div key={name}><Glyph icon={symbol(icon)}/><small>{name}</small></div>)}</div>
    <Slot filled={step>0}><div className="wl-match"><b>Flamengo 1–0 Palmeiras</b><Live>63′</Live></div><Odds items={['1.48','4.10','7.25']} at={step>1?0:-1}/></Slot>
  </div>;
}
/** The countdown runs by the second, a price moves every three. */
const PRICES:[string,string,string][]=[['2.10','3.40','3.80'],['2.05','3.40','3.90'],['2.05','3.30','3.90'],['2.12','3.30','3.75']];
export function Campaign({turn}:{turn?:number}){
  const {ref,step}=usePlay(3600,()=>1000,turn),left=2*3600+14*60+9-step,two=(n:number)=>String(n).padStart(2,'0');
  const beat=Math.floor(step/3)%PRICES.length,prices=PRICES[beat],before=PRICES[(beat+PRICES.length-1)%PRICES.length];
  const moved=step>2?prices.findIndex((price,i)=>price!==before[i]):-1;
  return <div ref={ref} className="cv wl-camp">
    <div className="cv-head"><small>{t('The final starts in','До финала')}</small><small>{t('Sunday, 20:00','Воскресенье, 20:00')}</small></div>
    <em className="cv-value">{two(Math.floor(left/3600))}:{two(Math.floor(left/60)%60)}:{two(left%60)}</em>
    <div className="wl-camp__match"><b>Flamengo – Palmeiras</b><Odds items={prices} at={moved}/></div>
  </div>;
}
/** A partner's article and your widget in it; its price moves. */
export function Affiliate({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,2);
  return <div ref={ref} className="cv wl-aff">
    <Url>partner-site.com</Url>
    <div className="wl-aff__text"><i/><i/><i/></div>
    <Slot filled={step>0}><div className="wl-match"><small>{t('Your brand','Ваш бренд')}</small><Live>63′</Live></div><b>Flamengo – Palmeiras</b><Odds items={[step>3?'2.05':'2.10','3.40','3.80']} at={step>1?0:-1}/></Slot>
  </div>;
}
/** One widget on the page, then all of them. */
export function Assemble({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(7,s=>s===6?2600:s?500:2200,turn,6);
  const kinds:[string,string][]=[[t('Event widget','Виджет события'),'sportscourt.fill'],[t('Highlights','Главное'),'sparkles'],[t('Odds','Коэффициенты'),'chart.bar.xaxis'],[t('Carousel','Карусель'),'rectangle.3.group.fill'],[t('Boosted odds','Акции'),'percent']];
  return <div ref={ref} className="cv wl-all">
    <Segments items={[t('One widget','Один виджет'),t('Whole interface','Весь интерфейс')]} active={step?1:0} pick={i=>pick(i*6)}/>
    <div>{kinds.map(([name,icon],i)=><Slot key={name} filled={i<=step}><Glyph icon={symbol(icon)}/><b>{name}</b></Slot>)}</div>
  </div>;
}
