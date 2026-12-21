// Widgets Library · «Your sportsbook. And everywhere else.» (Boris 21.12): the visuals of the shared integration bento
// (IntegrationBento in blocks.tsx, as AGP's; four tiles, so the tall one and three normal ones). Your sportsbook: one page
// of widgets that reorders itself for each audience. Casino cross-sell: a live match slides into a casino lobby. Campaign
// landing pages: the big final with its countdown and live prices. Affiliate sites: a partner's article with your brand's
// betting widget in it. Figma 9914:13592 theme (--ui-* in kit.css). Everything inside is demo data. The copy is in main.tsx;
// styles: integration.css.
import type {CSSProperties,ReactNode} from 'react';
import {Glyph,useTicker,symbol} from '../product/blocks';
import {t} from '../product/lang';
import './integration.css';

type WidgetId='live'|'leagues'|'boost'|'upcoming';
const AUDIENCES:{label:string;order:WidgetId[]}[]=[
  {label:t('Football fans','Футбольные фанаты'),order:['leagues','live','upcoming','boost']},
  {label:t('Live bettors','Лайв-игроки'),order:['live','boost','leagues','upcoming']},
  {label:t('Casual players','Новички'),order:['boost','upcoming','live','leagues']},
];

/** Your sportsbook: the page is built for one audience, then the next, every 2.4 s; the widgets slide to their new places. */
export function Layouts(){
  const [ref,step]=useTicker(AUDIENCES.length,2400,0);
  const order=AUDIENCES[step].order;
  const widgets:{id:WidgetId;label:string;body:ReactNode}[]=[
    {id:'live',label:t('Live now','Сейчас в лайве'),body:<div className="wl-w__row"><b>Flamengo 1–0 Palmeiras</b><em><i className="ib-live"/>63′</em></div>},
    {id:'leagues',label:t('Competitions','Турниры'),body:<div className="wl-w__chips"><i>Brasileirão</i><i>Premier League</i><i>LaLiga</i></div>},
    {id:'boost',label:t('Boosted odds','Повышенные коэффициенты'),body:<div className="wl-w__row"><b>{t('Flamengo to win','Победа Фламенго')}</b><s>2.10</s><em>2.40</em></div>},
    {id:'upcoming',label:t('Upcoming','Скоро'),body:<div className="wl-w__row"><b>Santos – Corinthians</b><small className="ib-mono">20:00</small></div>},
  ];
  return <div className="wl-layout" ref={ref}>
    <div className="wl-layout__for">{AUDIENCES.map((audience,n)=><b key={audience.label} data-on={n===step?'':undefined}>{audience.label}</b>)}</div>
    <div className="wl-layout__stack">{widgets.map(widget=><div key={widget.id} className="wl-w" style={{'--y':order.indexOf(widget.id)} as CSSProperties}>
      <small className="ib-mono">{widget.label}</small>{widget.body}
    </div>)}</div>
  </div>;
}

/** Casino cross-sell: the lobby's games, then a live match slides in under them and stays for three beats; 4 steps of 1.2 s. */
export function CasinoSell(){
  const [ref,step]=useTicker(4,1200,2);
  const games=[['gamecontroller.fill',t('Slots','Слоты')],['rectangle.3.group.fill',t('Blackjack','Блэкджек')],['sparkles',t('Roulette','Рулетка')],['person.2.fill',t('Live casino','Лайв-казино')]];
  return <div className="wl-casino" ref={ref}>
    <div className="wl-casino__games">{games.map(([icon,label])=><div key={label}><Glyph icon={symbol(icon)}/><small>{label}</small></div>)}</div>
    <div className="wl-casino__sport" data-on={step>0?'':undefined}>
      <em><i className="ib-live"/>63′</em><b>Flamengo 1–0 Palmeiras</b><div className="ib-odds"><i data-on=""><b>2.10</b></i></div>
    </div>
  </div>;
}

/** Campaign landing pages: the final's countdown runs by the second and a price moves every 3 s, up or down. */
const PRICES:[string,string,string][]=[['2.10','3.40','3.80'],['2.05','3.40','3.90'],['2.05','3.30','3.90'],['2.12','3.30','3.75']];
export function Campaign(){
  const [ref,step]=useTicker(3600,1000,0);
  const left=2*3600+14*60+9-step,two=(n:number)=>String(n).padStart(2,'0');
  const beat=Math.floor(step/3)%PRICES.length,prices=PRICES[beat],before=PRICES[(beat+PRICES.length-1)%PRICES.length];
  return <div className="ib-panel wl-camp" ref={ref}>
    <div className="wl-camp__head"><small className="ib-mono">{t('Final · Sunday 20:00','Финал · воскресенье 20:00')}</small><b>{two(Math.floor(left/3600))}:{two(Math.floor(left/60)%60)}:{two(left%60)}</b></div>
    <b className="wl-camp__match">Flamengo – Palmeiras</b>
    <div className="ib-odds">{['1','X','2'].map((label,n)=><i key={label}><small>{label}</small><b key={prices[n]} className={prices[n]!==before[n]?'ib-fresh':undefined} data-move={prices[n]>before[n]?'up':prices[n]<before[n]?'down':undefined}>{prices[n]}</b></i>)}</div>
  </div>;
}

/** Affiliate sites: a partner's article with your brand's widget in it; its price moves every 1.6 s. */
export function Affiliate(){
  const [ref,step]=useTicker(3,1600,0);
  const price=['2.10','2.05','2.12'][step];
  return <div className="ib-panel wl-aff" ref={ref}>
    <div className="wl-aff__bar"><i/><i/><i/><small className="ib-mono">partner-site.com</small></div>
    <div className="wl-aff__text"><i/><i/><i/></div>
    <div className="wl-aff__widget"><em>{t('Your brand','Ваш бренд')}</em><b>Flamengo – Palmeiras</b><div className="ib-odds"><i data-on=""><b key={price} className="ib-fresh">{price}</b></i></div></div>
  </div>;
}
