// Layout 11, after torquestudio.es: copy on the left, one glass card on the right.
//   TqSplit — heading, lead and text; a list becomes numbered rows that light up one at a time
//             (auto, or under the pointer), and the card on the right names the lit row
//   TqCards — heading on the left, tall cards on the right, one in front, dashes to switch
import React,{useEffect,useState,type ReactNode} from 'react';
import {Sf} from './hybrid';
import type {FlowItem} from './layouts';
import './torque.css';

const slot=(item:FlowItem)=>(item.art??item.tile??'').split('\n');
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

export function TqSplit({item,index=0}:{item:FlowItem;index?:number}){
  const [on,setOn]=useState(0),[held,setHeld]=useState(false),[kind,...what]=slot(item),count=item.list?.length??0;
  useEffect(()=>{
    if(!count||held||still())return;
    const timer=setInterval(()=>setOn(i=>(i+1)%count),2600);
    return()=>clearInterval(timer);
  },[count,held]);
  return <section className="tp-section tq" data-glow-weights={index%2?'0.06,0.16':'0.1,0.22'}>
    <div className="tq__copy" data-entrance="">
      <h2>{item.title}</h2>
      <p className="tq__lead">{item.body[0]}</p>
      {item.body.slice(1).map(p=><p key={p} className="tq__text">{p}</p>)}
      {item.list&&<ol className="tq__list" onMouseLeave={()=>setHeld(false)}>{item.list.map((label,i)=><li key={label} data-active={i===on} onMouseEnter={()=>{setOn(i);setHeld(true);}}><span>{`0${i+1}`}</span>{label}</li>)}</ol>}
    </div>
    <div className="tq__media" data-entrance="media"><div className="tq-card" data-smooth="on" aria-hidden="true">
      <span>{kind}</span>{what.join(' ')}
      {item.list&&<em key={on}>{item.list[on]}</em>}
    </div></div>
  </section>;
}

export function TqCards({title,draft,items}:{title:ReactNode;draft?:boolean;items:{item:FlowItem;icon:string}[]}){
  const [on,setOn]=useState(0);
  return <section className="tp-section tq tq--cards" data-glow-weights="0.10,0.22">
    <div className="tq__copy" data-entrance="" data-copy-draft={draft?'true':undefined}><h2>{title}</h2></div>
    <div className="tq__deck" data-entrance="media"><div>
      <div className="tq__track" style={{translate:`calc(${-on} * (var(--tq-card) + 24px)) 0`}}>{items.map(({item,icon},i)=><article key={item.key} className="tq-tall" data-active={i===on} data-smooth="on" aria-hidden={i!==on} onClick={()=>setOn(i)}>
        <Sf name={icon}/><h3>{item.title}</h3><p className="tq-tall__lead">{item.body[0]}</p>{item.body.slice(1).map(p=><p key={p}>{p}</p>)}
      </article>)}</div>
      <div className="tq__pager">{items.map(({item},i)=><button key={item.key} type="button" aria-label={`Card ${i+1} of ${items.length}`} aria-pressed={i===on} onClick={()=>setOn(i)}/>)}</div>
    </div></div>
  </section>;
}
