// Layouts 7–9, each after one reference page (layout 6, tiles, is in chapters.tsx):
//   7  cinematic — one idea per screen: hero-size heading, lead, full-width media, small notes in columns
//   8  gallery   — items as tall cards in a horizontal rail with arrows
//   9  tabs      — a filter on top, the chosen group as cards side by side
import React,{useRef,useState} from 'react';
import {Em} from './chapters';
import type {FlowItem} from './layouts';
import './apple.css';

function Art({item,className=''}:{item:FlowItem;className?:string}){
  const [kind,...what]=(item.art??item.tile??'').split('\n');
  return <div className={`ch-art ${className}`} data-tile={item.tile?'true':undefined} data-smooth="on" aria-hidden="true"><span>{kind}</span>{what.join(' ')}</div>;
}
const Rest=({item}:{item:FlowItem})=><>{item.body.slice(1).map(p=><p key={p}><Em text={p}/></p>)}{item.list&&<ul>{item.list.map(entry=><li key={entry}>{entry}</li>)}</ul>}</>;
const hasRest=(item:FlowItem)=>item.body.length>1||!!item.list;

export const Cinematic=({id,items}:{id:string;items:FlowItem[]})=><div id={id}>
  {items.map((item,i)=><section key={item.key} className="tp-section cine" data-glow-weights={i%2?'0.06,0.16':'0.1,0.22'}>
    <header data-entrance=""><h2>{item.title}</h2><p className="cine__lead"><Em text={item.body[0]}/></p></header>
    <div data-entrance="media"><Art item={item} className="cine__art"/></div>
    {hasRest(item)&&<div className="cine__notes" data-entrance="" style={{gridTemplateColumns:`repeat(${item.body.length-1+(item.list?1:0)},minmax(0,1fr))`}}><Rest item={item}/></div>}
  </section>)}
</div>;

function Rail({items}:{items:FlowItem[]}){
  const track=useRef<HTMLDivElement>(null);
  const move=(by:number)=>track.current!.scrollBy({left:by*(track.current!.firstElementChild as HTMLElement).offsetWidth,behavior:'smooth'});
  return <section className="tp-section rail" data-glow-weights="0.08,0.18">
    <div className="rail__track" ref={track} tabIndex={0}>{items.map(item=><article key={item.key} className="rail__card" data-smooth="on">
      <Art item={item} className="rail__art"/>
      <div className="rail__copy"><div><h2>{item.title}</h2><p className="rail__lead"><Em text={item.body[0]}/></p></div>{hasRest(item)&&<div className="rail__rest"><Rest item={item}/></div>}</div>
    </article>)}</div>
    <div className="rail__nav">{[-1,1].map(by=><button key={by} type="button" aria-label={by<0?'Previous':'Next'} onClick={()=>move(by)}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={by<0?'M14.500 6 8.500 12l6 6':'M9.500 6l6 6-6 6'}/></svg>
    </button>)}</div>
  </section>;
}
export const Gallery=({id,groups}:{id:string;groups:FlowItem[][]})=><div id={id}>{groups.map(items=><Rail key={items[0].key} items={items}/>)}</div>;

export function Tabs({id,groups}:{id:string;groups:{label:string;items:FlowItem[]}[]}){
  const [on,setOn]=useState(0),items=groups[on].items;
  return <section className="tp-section tabs" id={id} data-glow-weights="0.08,0.18">
    <div className="tabs__bar" role="tablist" data-copy-draft="true">{groups.map((group,i)=><button key={group.label} type="button" role="tab" aria-selected={i===on} onClick={()=>setOn(i)}>{group.label}</button>)}</div>
    <div className="tabs__panel" role="tabpanel" key={on} style={{gridTemplateColumns:`repeat(${items.length},minmax(0,1fr))`}}>{items.map(item=><article key={item.key} className="tabs__card" data-smooth="on">
      <Art item={item} className="tabs__art"/>
      <h2>{item.title}</h2><p className="tabs__lead"><Em text={item.body[0]}/></p>
      {hasRest(item)&&<div className="tabs__rest"><Rest item={item}/></div>}
    </article>)}</div>
  </section>;
}
