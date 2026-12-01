// Layout 12: chapters built from the Sportsbook page's own blocks, so its styles, spacing and
// headings are pulled from the shared stylesheets and follow any change made there.
//   PageNav   — section links that stick to the top of the screen and mark the current chapter
//   Chapter   — the "Technology" card (tp-platform): eyebrow, heading, lead; each sentence of the
//               remaining copy becomes a titled row that opens one at a time beside the illustration.
//               An item with a list also gets a Features Overview card (tp-features) of icon tiles.
// Row titles are phrases lifted from the sentence they head (TITLES); eyebrows are the nav labels.
import React,{useEffect,useState,type CSSProperties} from 'react';
import type {FlowItem} from './layouts';
import '../shared/sportsbook-feature-icons.css';
import '../shared/sportsbook-glows.css';
import './journey.css';

const TITLES=[
  'responsive, intuitive experience','Quick navigation and mobile-optimised functionality',
  'pre-match markets to live betting','prioritise content, markets and features','a dedicated mobile environment',
  'Targeted push notifications','reduce acquisition costs',
  'Customisation capabilities','a recognisable experience',
  'convenient methods for authentication','Integration with existing PAM, payment and account systems','Geo-restriction capabilities',
  'distribution through Apple\'s App Store and Google Play','Version notifications',
  'Flexible API connections','integration, configuration and launch','a focused mobile product',
  'connect player experiences across different touchpoints','Shared player account and back-office infrastructure','an important part of a connected operation',
];
const capital=(text:string)=>text[0].toUpperCase()+text.slice(1);
/** Sentences of the copy after the lead, each with the phrase that heads it. A paragraph ending in a colon introduces the list. */
function rows(item:FlowItem){
  const copy=item.body.slice(1),caption=copy.find(p=>p.endsWith(':'));
  const sentences=copy.filter(p=>p!==caption).flatMap(p=>p.split(/(?<=[.!?])\s+/));
  return {caption,rows:sentences.map(text=>({text,title:capital(TITLES.find(phrase=>text.includes(phrase))??text.split(' ').slice(0,4).join(' '))}))};
}

export type ChapterData={label:string;item:FlowItem;icons?:string[]};
const anchor=(id:string,n:number)=>`${id}-${n}`;

function PageNav({id,labels}:{id:string;labels:string[]}){
  const [on,setOn]=useState(0);
  useEffect(()=>{
    const sections=labels.map((_,n)=>document.getElementById(anchor(id,n))!);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setOn(sections.indexOf(entry.target as HTMLElement));}),{rootMargin:'-45% 0px -55% 0px'});
    sections.forEach(section=>observer.observe(section));
    return()=>observer.disconnect();
  },[id,labels]);
  const go=(event:React.MouseEvent,n:number)=>{
    event.preventDefault();
    document.getElementById(anchor(id,n))?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  };
  return <nav className="pg-nav" aria-label="On this page">{labels.map((label,n)=><a key={label} href={`#${anchor(id,n)}`} aria-current={n===on?'true':undefined} onClick={event=>go(event,n)}>{label}</a>)}</nav>;
}

function Chapter({id,index,label,item,icons}:ChapterData&{id:string;index:number}){
  const [open,setOpen]=useState(0),{caption,rows:list}=rows(item),[kind,...what]=(item.art??item.tile??'').split('\n');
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
        <svg className="tp-icon tp-soft-icon" viewBox="0 0 256 256" aria-hidden="true" data-icon-name="app-feature" style={{'--feature-icon':`url(/mobile-app/icons/${icons[n]}.png)`} as CSSProperties}/>
        <h4>{entry}</h4>
      </article>)}</div></div></div>
    </div></section>}
  </div>;
}

export const Journey=({id,chapters}:{id:string;chapters:ChapterData[]})=><div id={id} className="pg">
  <PageNav id={id} labels={chapters.map(chapter=>chapter.label)}/>
  {chapters.map((chapter,i)=><Chapter key={chapter.item.key} id={id} index={i} {...chapter}/>)}
</div>;
