// Layout 10: the cinematic variant (7) crossed with the Sportsbook page.
//   HyChapter  — Sportsbook section head, full-width media, then either notes in columns or,
//                when the item has a list, a Features Overview card (icon + heading tiles)
//   HyPlatform — several items as the Sportsbook "Technology" card: titles open one at a time,
//                the illustration on the right follows the open one
// Icons are SF Symbols rendered to masks in public/mobile-app/icons (scratch script: sf.swift).
import React,{useState,type CSSProperties,type ReactNode} from 'react';
import {Em} from './chapters';
import type {FlowItem} from './layouts';
import './hybrid.css';

export const Sf=({name}:{name:string})=><span className="hy-sf" style={{'--sf':`url(/mobile-app/icons/${name}.png)`} as CSSProperties} aria-hidden="true"/>;
const slot=(item:FlowItem)=>(item.art??item.tile??'').split('\n');

export function HyChapter({item,icons,index=0}:{item:FlowItem;icons?:string[];index?:number}){
  const [kind,...what]=slot(item),rest=item.body.slice(1);
  return <section className="tp-section hy" data-glow-weights={index%2?'0.06,0.16':'0.1,0.22'}>
    <div className="tp-section-head" data-entrance=""><h2>{item.title}</h2><p className="tp-body"><Em text={item.body[0]}/></p></div>
    <div data-entrance="media"><div className="ch-art hy__art" data-tile={item.tile?'true':undefined} data-smooth="on" aria-hidden="true"><span>{kind}</span>{what.join(' ')}</div></div>
    {icons&&item.list?<div className="tp-features hy__features"><div className="tp-feature-shell" data-smooth="on" data-entrance="">
      {rest.length>0&&<div className="hy__features-intro">{rest.map(p=><p key={p} className="tp-body"><Em text={p}/></p>)}</div>}
      <div className="tp-feature-panels"><div className="tp-feature-panel"><div className="tp-apple-grid" data-count={item.list.length}>{item.list.map((label,i)=><article key={label} className="tp-feature-tile"><Sf name={icons[i]}/><h4>{label}</h4></article>)}</div></div></div>
    </div></div>
    :rest.length>0&&<div className="hy__notes" data-entrance="">{rest.map(p=><p key={p} className="tp-body"><Em text={p}/></p>)}</div>}
  </section>;
}

export function HyPlatform({title,draft,items}:{title:ReactNode;draft?:boolean;items:{item:FlowItem}[]}){
  const [open,setOpen]=useState(0),[kind,...what]=slot(items[open].item);
  return <section className="tp-section tp-platform hy-platform" data-glow-weights="0.10,0.22">
    <div className="tp-section-head" data-entrance="" data-copy-draft={draft?'true':undefined}><h2>{title}</h2></div>
    <div className="tp-component-rows"><div className="tp-intro-components" data-smooth="on" data-entrance="">
      <div className="tp-disclosure-list">{items.map(({item},i)=><article key={item.key} className="tp-disclosure" data-open={i===open}>
        <h3><button type="button" aria-expanded={i===open} data-step={`0${i+1}`} data-smooth="on" onClick={()=>setOpen(i)}><span>{item.title}</span></button></h3>
        <div className="tp-disclosure-body" inert={i!==open}><div>{item.body.map(p=><p key={p}>{p}</p>)}</div></div>
      </article>)}</div>
      <div className="rd-placeholder tp-platform-illustrations pp-tile-slot" key={open} aria-hidden="true" data-smooth="on"><span>{kind}{'\n'}{what.join(' ')}</span></div>
    </div></div>
  </section>;
}
