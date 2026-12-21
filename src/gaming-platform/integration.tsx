// AGP · «New brand or established? AGP fits both.» (Boris 21.12): the bento of the AGP prototype (artifact «AGP · прототип
// страницы», section integration-bento-art) in place of the sticky integration stack. Three columns, two rows: a tall tile for
// new brands (a platform built layer by layer up to the brand, then «Live»), a wide one for established operators (modules
// joined to the AGP core, dots running along the links), a tile for sportsbook and casino (one player's wallet across
// products, a new line every 1.6 s) and the services tile (the lead and the services as chips).
// The copy is the approved one (16.12); the visuals follow the UI illustration theme of Figma 9914:13592 (tokens --ui-* in
// kit.css): white rows at .05–.10, thin light outlines, no glow or rings; the accent fill only on the core and the brand
// layer, the one flashing value is the balance. Everything inside the visuals is demo data. Styles: integration.css.
import React,{useEffect,useRef,useState,type CSSProperties} from 'react';
import {SectionHead,type Head} from '../product/blocks';
import {t} from '../product/lang';
import './integration.css';

type Tile={title:string;body:string};
const css=(vars:Record<string,string|number>)=>vars as CSSProperties;
const SYMBOL=(name:string)=>`url("/shared/sf-symbols/${name}.png")`;
// The prototype's phone glyph for «Native app» (no SF Symbol of its own in the set).
const PHONE='url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M9.2%201.5h5.6c2%200%203.2%201.2%203.2%203.2v14.6c0%202-1.2%203.2-3.2%203.2H9.2C7.2%2022.5%206%2021.3%206%2019.3V4.7C6%202.7%207.2%201.5%209.2%201.5zm1.3%202.2a.8.8%200%200%200%200%201.6h3a.8.8%200%200%200%200-1.6z%22%2F%3E%3C%2Fsvg%3E")';
const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/** New brands: the platform's layers rise from the bottom up to the brand, «Live» lights up, and the build starts over (7 s). */
function Launch(){
  const layers=[t('Platform','Платформа'),t('Payments and KYC','Платежи и KYC'),t('Player accounts','Аккаунты игроков'),t('Sportsbook and casino','Спортсбук и казино'),t('Your brand','Ваш бренд')];
  return <div className="ib-launch">
    <em className="ib-launch__live"><i/>Live</em>
    <div className="ib-launch__stack">{[...layers].reverse().map((label,n)=><b key={label} className="ib-layer" style={css({'--i':layers.length-1-n})}>{label}</b>)}</div>
  </div>;
}

/** Established operators: six modules joined to the AGP core by dashed links; a dot runs along each link in turn. */
function Modules(){
  const left=['PAM',t('Payments','Платежи'),'CMS'],right=['CRM',t('Reporting','Отчёты'),t('Sportsbook','Спортсбук')],rows=[34,100,166];
  const link=(side:'l'|'r',y:number)=>side==='l'?`M70 ${y}C108 ${y} 104 100 112 100`:`M210 ${y}C172 ${y} 176 100 168 100`;
  return <div className="ib-modules">
    <svg className="ib-modules__links" viewBox="0 0 280 200" width="280" height="200">{rows.map(y=><g key={y}><path d={link('l',y)}/><path d={link('r',y)}/></g>)}</svg>
    {rows.map((y,i)=><React.Fragment key={y}>
      <i className="ib-spark" style={{offsetPath:`path('${link('l',y)}')`,animationDelay:`${i*.8}s`}}/>
      <i className="ib-spark" style={{offsetPath:`path('${link('r',y)}')`,animationDelay:`${.4+i*.8}s`}}/>
    </React.Fragment>)}
    <div className="ib-core"><b>AGP</b></div>
    {left.map((label,i)=><b key={label} className="ib-pill ib-pill--l" style={{top:rows[i]}}>{label}</b>)}
    {right.map((label,i)=><b key={label} className="ib-pill ib-pill--r" style={{top:rows[i]}}>{label}</b>)}
  </div>;
}

/** Sportsbook and casino: one player's wallet. A line is added every 1.6 s while the tile is on screen, the newest on top,
 *  three shown, and the balance follows; after the fourth line it holds one beat and starts over. */
const HISTORY=[
  {time:'19:02',icon:'sportscourt.fill',product:t('Football','Футбол'),action:t('Single bet','Ординар'),value:-25},
  {time:'19:10',icon:'gamecontroller.fill',product:t('Slots','Слоты'),action:t('Spin','Спин'),value:-2},
  {time:'19:24',icon:'rectangle.3.group.fill',product:t('Blackjack','Блэкджек'),action:t('Hand won','Выигрыш'),value:30},
  {time:'19:31',icon:'person.2.fill',product:t('Live roulette','Лайв-рулетка'),action:t('Bet','Ставка'),value:-10},
];
const START=221.5,money=(v:number)=>`$${Math.abs(v).toFixed(2)}`;
function Session(){
  const ref=useRef<HTMLDivElement>(null);
  const [step,setStep]=useState(()=>reduced()?HISTORY.length:1);
  useEffect(()=>{
    const el=ref.current;
    if(!el||reduced())return;
    let timer=0;
    const tick=()=>{setStep(k=>k>HISTORY.length?1:k+1);timer=window.setTimeout(tick,1600);};
    const io=new IntersectionObserver(([entry])=>{clearTimeout(timer);if(entry.isIntersecting)timer=window.setTimeout(tick,1600);},{threshold:.35});
    io.observe(el);
    return()=>{io.disconnect();clearTimeout(timer);};
  },[]);
  const shown=Math.min(step,HISTORY.length);
  const balance=START+HISTORY.slice(0,shown).reduce((sum,row)=>sum+row.value,0);
  return <div className="ib-session" ref={ref}>
    <div className="ib-session__head">
      <b className="ib-session__avatar">JL</b>
      <div className="ib-session__who"><b>Jordan Lee</b><small>ID 222534563</small></div>
      <div className="ib-session__balance"><small>{t('Balance','Баланс')}</small><b key={balance}>{money(balance)}</b></div>
    </div>
    <ul className="ib-session__list">{HISTORY.slice(0,shown).reverse().slice(0,3).map(row=><li key={row.time}>
      <small>{row.time}</small>
      <i style={css({'--icon':SYMBOL(row.icon)})}/>
      <div className="ib-session__what"><b>{row.product}</b> {row.action}</div>
      <b className="ib-session__value" data-plus={row.value>0?'':undefined}>{row.value>0?'+':'−'}{money(row.value)}</b>
    </li>)}</ul>
  </div>;
}

export function IntegrationBento({id,brands,operators,cross,services,...head}:Head&{id?:string;body?:string;brands:Tile;operators:Tile;cross:Tile;services:string}){
  const chips=[
    {label:t('Sportsbook','Спортсбук'),icon:SYMBOL('sportscourt.fill')},
    {label:t('Native app','Приложение'),icon:PHONE},
    {label:t('Retail','Розница'),icon:SYMBOL('building.2.fill')},
    {label:t('Trading','Трейдинг'),icon:SYMBOL('chart.bar.xaxis')},
    {label:t('Risk','Риски'),icon:SYMBOL('checkmark.shield.fill')},
  ];
  const text=(tile:Tile)=><div className="ib-text"><h3>{tile.title}</h3><p>{tile.body}</p></div>;
  return <section id={id} className="pp-ibento" data-glow-weights="0.06,0.16" data-entrance-own="">
    <SectionHead {...head}/>
    <div className="ib-grid" data-entrance="">
      <article className="ib-tile ib-tile--brands">{text(brands)}<div className="ib-art ib-art--launch" aria-hidden="true"><Launch/></div></article>
      <article className="ib-tile ib-tile--operators">{text(operators)}<div className="ib-art ib-art--modules" aria-hidden="true"><Modules/></div></article>
      <article className="ib-tile ib-tile--cross">{text(cross)}<div className="ib-art ib-art--cross" aria-hidden="true"><Session/></div></article>
      <article className="ib-tile ib-tile--services">
        <h3 className="ib-lead">{services}</h3>
        <ul className="ib-chips">{chips.map(chip=><li key={chip.label}><i style={css({'--icon':chip.icon})}/>{chip.label}</li>)}</ul>
      </article>
    </div>
  </section>;
}
