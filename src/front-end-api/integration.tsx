// Front-End API · Integration («Build it all. Or plug it in.»): the visuals of the shared Bento, from Boris's «Bento blocks», Dark
// (22.12), one to one. ApiCall: a request, the JSON coming back line by line and the operator's own card built from it, whose price
// then moves. WidgetSlots: an operator's page whose empty places take ready-made widgets. Release: what the operator switches on,
// while the version goes up on our side. Mix: any option with any services, or a whole sportsbook. Demo data. The copy is in
// main.tsx; the panel and its parts: src/product/panel.tsx; styles: integration.css.
import React from 'react';
import {symbol} from '../product/blocks';
import {Glyph,Live,Mark,Odds,Row,Segments,Slot,Switch,Url,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './integration.css';

const JSON_LINES:[string,string][]=[['"event"','"Flamengo – Palmeiras"'],['"minute"','63'],['"score"','[1, 0]'],['"odds"','[2.10, 3.40, 3.80]']];

/** GET, the response line by line (0.6 s each), the card built from it, then the home price moves. */
export function ApiCall({turn}:{turn?:number}){
  const {ref,step}=usePlay(10,()=>650,turn,9),count=JSON_LINES.length,lines=Math.min(step,count),built=step>=5,moved=step>=7;
  return <div ref={ref} className="fa-api">
    <div className="cv fa-api__code">
      <div><b>GET</b> /v2/events?live=true<em data-on={on(step>0)}>200 OK</em></div>
      <code><i data-on="">{'{'}</i>{JSON_LINES.map(([key,value],i)=><i key={key} data-on={on(i<lines)}>{'  '}<b>{key}</b>: {value}{i<count-1?',':''}</i>)}<i data-on={on(lines===count)}>{'}'}</i></code>
    </div>
    <div className="fa-api__flow" data-on={on(built)}><i/></div>
    <div className="cv fa-api__ui" data-on={on(built)}>
      <Url end={<Live>63′</Live>}>your-site.com</Url>
      <div className="fa-api__match"><b>Flamengo<i>1</i></b><b>Palmeiras<i>0</i></b></div>
      <Odds items={[moved?'2.05':'2.10','3.40','3.80']} at={built?0:-1}/>
    </div>
  </div>;
}
/** The operator's page; the live widget lands, its price is picked, the bet slip lands beside it. */
export function WidgetSlots({turn}:{turn?:number}){
  const {ref,step}=usePlay(7,()=>1000,turn,4);
  return <div ref={ref} className="cv fw">
    <Url>your-site.com</Url>
    <div className="fw__body">
      <div>
        <div className="fw__promo"/>
        <Slot filled={step>=1} className="fw__live"><Live>63′</Live><b className="fw__row">Flamengo<i>1</i></b><b className="fw__row">Palmeiras<i>0</i></b><Odds items={['2.10','3.40','3.80']} at={step>=2?0:-1}/></Slot>
      </div>
      <Slot filled={step>=3} className="fw__slip"><small>{t('Bet slip','Купон')}</small><div><b>Flamengo</b><em>2.10</em></div><b>{t('Place bet','Поставить')}</b></Slot>
    </div>
  </div>;
}
/** The version goes up while the operator's settings stay as they are. */
export function Release({turn}:{turn?:number}){
  const {ref,step}=usePlay(3,()=>2000,turn,2),version=`v${['5.17','5.18','5.19'][step]}`;
  const settings:[string,boolean][]=[[t('Cash out','Кэшаут'),true],[t('Bet builder','Конструктор ставок'),true],[t('Live streaming','Трансляции'),false]];
  return <div ref={ref} className="cv fb-rel">
    <small>{t('We keep developing it','Мы развиваем')}</small><em key={version} className="cv-value">{version}</em>
    <small>{t('You configure it','Вы настраиваете')}</small>{settings.map(([name,value])=><Row key={name} name={name}><Switch value={value}/></Row>)}
  </div>;
}
/** Every option with different services, then the two whole sportsbooks. */
type Mix={option:number;services:number[];whole:number};
const add=(option:number,...services:number[]):Mix=>({option,services,whole:-1}),take=(whole:number):Mix=>({option:-1,services:[],whole});
const MIXES=[add(0),add(0,0),add(0,0,1),add(0,0,1),add(1),add(1,3),add(1,3,2),add(1,3,2),add(2),add(2,0),add(2,0,1,2),add(2,0,1,2,3),take(0),take(0),take(1),take(1)];
export function Combine({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(MIXES.length,()=>1100,turn,3),{option,services,whole}=MIXES[step];
  const extras=[t('Trading','Трейдинг'),t('Risk control','Контроль рисков'),t('Retail','Решение для точек'),t('Mobile app','Приложение')];
  const wholes:[string,string][]=[[t('Turnkey sportsbook','Спортсбук под ключ'),'square.stack.3d.up.fill'],[t('Online and retail','Онлайн и на точках'),'rectangle.3.group.fill']];
  return <div ref={ref} className="cv fc">
    <div className="fc__build" data-dim={on(whole>=0)}>
      <Segments items={['Front-End API','Widgets Library','Altenar Front End']} active={option} pick={i=>pick(i*4+2)}/>
      <div>{extras.map((name,i)=><div key={name} data-on={on(services.includes(i))}><b>{name}</b><Mark value={services.includes(i)}/></div>)}</div>
    </div>
    {wholes.map(([name,icon],i)=><div key={name} className="fc__whole" data-on={on(i===whole)} data-pick="" onPointerEnter={()=>pick(12+i*2)}><Glyph icon={symbol(icon)}/><b>{name}</b></div>)}
  </div>;
}
