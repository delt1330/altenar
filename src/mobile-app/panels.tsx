// Layout 13 (the first take on layout 12), after multiversx.com/builders-hub: the page is a journey of large rounded panels.
// Each panel: a stepper showing where you are, a centred heading with a short lead, then
// side notes on a rail (dot + small text) beside one media card, and — when the item has a
// list — a bento of icon cards. Step labels are draft copy.
import React from 'react';
import {Sf} from './hybrid';
import type {FlowItem} from './layouts';
import './panels.css';

export function Panels({id,items,steps,icons}:{id:string;items:FlowItem[];steps:string[];icons:Record<number,string[]>}){
  const go=(event:React.MouseEvent,n:number)=>{
    event.preventDefault();
    document.getElementById(`${id}-${n}`)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  };
  return <div id={id} className="mv-flow">
    {items.map((item,i)=>{
      const [kind,...what]=(item.art??item.tile??'').split('\n'),rest=item.body.slice(1);
      return <section key={item.key} className="mv" id={`${id}-${i}`} data-smooth="on" data-glow-weights={i%2?'0.06,0.16':'0.1,0.22'}>
        <span className="mv__rail" aria-hidden="true"/>
        <nav className="mv__steps" aria-label="Page chapters">{steps.map((step,n)=><a key={step} href={`#${id}-${n}`} data-distance={Math.min(3,Math.abs(n-i))} aria-current={n===i?'step':undefined} onClick={event=>go(event,n)}>{step}</a>)}</nav>
        <header data-entrance=""><h2>{item.title}</h2><p className="mv__lead">{item.body[0]}</p></header>
        <div className="mv__rows" data-entrance="">
          {rest.length>0&&<div className="mv__notes">{rest.map(p=><p key={p}>{p}</p>)}</div>}
          <div className="mv__media" data-tile={item.tile?'true':undefined} data-smooth="on" aria-hidden="true"><span>{kind}</span>{what.join(' ')}</div>
        </div>
        {item.list&&icons[i]&&<div className="mv__bento" data-count={item.list.length} data-entrance="">{item.list.map((label,n)=><article key={label} data-smooth="on"><Sf name={icons[i][n]}/><h3>{label}</h3></article>)}</div>}
      </section>;
    })}
  </div>;
}
