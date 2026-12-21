// AGP · «New brand or established? AGP fits both.» (Boris 21.12): the visuals of the shared integration bento
// (IntegrationBento in blocks.tsx, from the AGP prototype's integration-bento-art). A platform built layer by layer up to the
// brand, then «Live» (new brands); modules joined to the AGP core, dots running along the links (established operators);
// one player's wallet across products, a new line every 1.6 s (sportsbook and casino). The copy is the approved one, in
// main.tsx. Figma 9914:13592 theme: the accent fill only on the core and the brand layer, the one flashing value is the
// balance. Everything inside the visuals is demo data. Styles: integration.css.
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {Hub,symbol} from '../product/blocks';
import {t} from '../product/lang';
import './integration.css';

const css=(vars:Record<string,string|number>)=>vars as CSSProperties;
const SYMBOL=symbol;
const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/** New brands: the platform's layers rise from the bottom up to the brand, «Live» lights up, and the build starts over (7 s). */
export function Launch(){
  const layers=[t('Platform','Платформа'),t('Payments and KYC','Платежи и KYC'),t('Player accounts','Аккаунты игроков'),t('Sportsbook and casino','Спортсбук и казино'),t('Your brand','Ваш бренд')];
  return <div className="ib-launch">
    <em className="ib-launch__live"><i/>Live</em>
    <div className="ib-launch__stack">{[...layers].reverse().map((label,n)=><b key={label} className="ib-layer" style={css({'--i':layers.length-1-n})}>{label}</b>)}</div>
  </div>;
}

/** Established operators: six modules joined to the AGP core (the shared Hub). */
export const Modules=()=><Hub core={<b>AGP</b>} left={['PAM',t('Payments','Платежи'),'CMS']} right={['CRM',t('Reporting','Отчёты'),t('Sportsbook','Спортсбук')]}/>;

/** Sportsbook and casino: one player's wallet. A line is added every 1.6 s while the tile is on screen, the newest on top,
 *  three shown, and the balance follows; after the fourth line it holds one beat and starts over. */
const HISTORY=[
  {time:'19:02',icon:'sportscourt.fill',product:t('Football','Футбол'),action:t('Single bet','Ординар'),value:-25},
  {time:'19:10',icon:'gamecontroller.fill',product:t('Slots','Слоты'),action:t('Spin','Спин'),value:-2},
  {time:'19:24',icon:'rectangle.3.group.fill',product:t('Blackjack','Блэкджек'),action:t('Hand won','Выигрыш'),value:30},
  {time:'19:31',icon:'person.2.fill',product:t('Live roulette','Лайв-рулетка'),action:t('Bet','Ставка'),value:-10},
];
const START=221.5,money=(v:number)=>`$${Math.abs(v).toFixed(2)}`;
export function Session(){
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
