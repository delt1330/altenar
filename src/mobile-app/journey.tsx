// Layout 12: chapters built from the Sportsbook page's own blocks, so its styles, spacing and
// headings are pulled from the shared stylesheets and follow any change made there.
//   PageNav   — section links that stick to the top of the screen and mark the current chapter
//   Chapter   — the "Technology" card (tp-platform): eyebrow, heading, lead; each sentence of the
//               remaining copy becomes a titled row that opens one at a time beside the illustration.
//               An item with a list also gets a Features Overview card (tp-features) of icon tiles.
// Row titles are phrases lifted from the sentence they head (parts.tsx); eyebrows are the nav labels.
import React,{useState} from 'react';
import type {FlowItem} from './layouts';
import {anchor,FeatureIcon,PageNav,sentenceRows} from './parts';
import '../shared/sportsbook-glows.css';
import './journey.css';

export type ChapterData={label:string;item:FlowItem;icons?:string[]};
function Chapter({id,index,label,item,icons}:ChapterData&{id:string;index:number}){
  const [open,setOpen]=useState(0),{caption,rows:list}=sentenceRows(item),[kind,...what]=(item.art??item.tile??'').split('\n');
  return <div className="pg-chapter" id={anchor(id,index)}>
    <section className="tp-section tp-platform" data-glow-weights="0.10,0.22">
      <div className="tp-section-head" data-entrance=""><p className="tp-eyebrow">{label.toUpperCase()}</p><h2>{item.title}</h2><p className="tp-body">{item.body[0]}</p></div>
      <div className="tp-component-rows"><div className="tp-intro-components" data-smooth="on" data-entrance="">
        <div className="tp-disclosure-list">{list.map((row,i)=><article key={row.text} className="tp-disclosure" data-open={i===open}>
          <h3><button type="button" aria-expanded={i===open} data-step={`0${i+1}`} data-smooth="on" onClick={()=>setOpen(i)}><span>{row.title}</span></button></h3>
          <div className="tp-disclosure-body" inert={i!==open}><div><p>{row.text}</p></div></div>
        </article>)}</div>
        <div className="rd-placeholder tp-platform-illustrations pp-tile-slot" aria-hidden="true" data-smooth="on"><span>{kind}{'\n'}{what.join(' ')}</span></div>
      </div></div>
    </section>
    {item.list&&icons&&<section className="tp-section tp-features" data-glow-weights="0.06,0.13"><div className="tp-feature-shell" data-smooth="on" data-entrance="">
      {caption&&<p className="tp-body pg-caption">{caption}</p>}
      <div className="tp-feature-panels"><div className="tp-feature-panel"><div className="tp-apple-grid">{item.list.map((entry,n)=><article key={entry} className="tp-feature-tile">
        <FeatureIcon name={icons[n]}/>
        <h4>{entry}</h4>
      </article>)}</div></div></div>
    </div></section>}
  </div>;
}

export const Journey=({id,chapters}:{id:string;chapters:ChapterData[]})=><div id={id} className="pg">
  <PageNav id={id} labels={chapters.map(chapter=>chapter.label)}/>
  {chapters.map((chapter,i)=><Chapter key={chapter.item.key} id={id} index={i} {...chapter}/>)}
</div>;
