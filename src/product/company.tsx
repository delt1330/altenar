// Blocks about the company itself (Figma page-about--1440, 9826:12938). Styles: company.css.
//   Carousel     — a row of cards that scrolls past the page's field: heading and arrows on top, progress under it
//   ValueCards   — Carousel of glass cards: icon, title, text
//   MediaCards   — Carousel of press cards with a cut corner: the outlet's logo, title, reading time, date; the card is one link
//   Timeline     — the company's years: a large year, what happened, a ruler to drag or click; the years go by themselves
//   Leaders      — portraits with a name and a role, four in a row
//   Involvement  — an accordion of topics beside a photo gallery
import React,{useEffect,useRef,useState,type KeyboardEvent,type PointerEvent,type ReactNode} from 'react';
import {Gradient,Icon,type Head} from './blocks';
import {ArrowSlant,NavArrow,linkTo} from './controls';
import {t} from './lang';
import './company.css';

const Arrows=({onStep,atStart,atEnd,label}:{onStep:(by:1|-1)=>void;atStart?:boolean;atEnd?:boolean;label:string})=><div className="pp-arrows" role="group" aria-label={label}>
  <NavArrow direction="prev" label={t('Back','Назад')} disabled={atStart} onClick={()=>onStep(-1)}/>
  <NavArrow direction="next" label={t('Next','Вперёд')} disabled={atEnd} onClick={()=>onStep(1)}/>
</div>;

type RowHead=Omit<Head,'eyebrow'>&{eyebrow?:string;tail?:string};
export function Carousel({id,eyebrow,lead,accent,tail,name,children}:RowHead&{id?:string;name:string;children:ReactNode}){
  const track=useRef<HTMLUListElement>(null),bar=useRef<HTMLSpanElement>(null),[edge,setEdge]=useState({start:true,end:false});
  useEffect(()=>{
    const row=track.current!;
    const update=()=>{
      const rest=row.scrollWidth-row.clientWidth,seen=row.clientWidth/row.scrollWidth,at=rest>0?row.scrollLeft/rest:0;
      bar.current!.style.transform=`translateX(${at*(1-seen)*100}%) scaleX(${seen})`;
      const next={start:row.scrollLeft<4,end:row.scrollLeft>rest-4};
      setEdge(edge=>edge.start===next.start&&edge.end===next.end?edge:next);
    };
    update();row.addEventListener('scroll',update,{passive:true});
    const size=new ResizeObserver(update);size.observe(row);
    return ()=>{row.removeEventListener('scroll',update);size.disconnect();};
  },[]);
  const step=(by:1|-1)=>{const row=track.current!,[a,b]=row.children as unknown as HTMLElement[];row.scrollBy({left:by*(b.offsetLeft-a.offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});};
  return <section id={id} className="tp-section pp-carousel">
    <div className="pp-carousel__head" data-entrance="">
      <div className="tp-section-head">{eyebrow&&<p className="tp-eyebrow">{eyebrow}</p>}<h2>{lead}{accent&&<>{' '}<Gradient>{accent}</Gradient></>}{tail}</h2></div>
      <Arrows label={name} onStep={step} atStart={edge.start} atEnd={edge.end}/>
    </div>
    <ul className="pp-carousel__track" ref={track} aria-label={name}>{children}</ul>
    <div className="pp-carousel__progress" aria-hidden="true"><span ref={bar}/></div>
  </section>;
}

export type Value={icon:string;title:string;text:string};
export const ValueCards=({items,...rest}:RowHead&{id?:string;name:string;items:Value[]})=><Carousel {...rest}>
  {items.map(({icon,title,text},i)=><li key={title} className="pp-value" data-glow={i%3}><Icon src={`/shared/solar/${icon}.svg`}/><h3>{title}</h3><p>{text}</p></li>)}
</Carousel>;

export type Mention={logo:string;outlet:string;title:string;minutes:number;date:string;href:string};
export const MediaCards=({items,tag,...rest}:RowHead&{id?:string;name:string;tag:string;items:Mention[]})=><Carousel {...rest}>
  {items.map(({logo,outlet,title,minutes,date,href},i)=><li key={href} className="pp-media" data-glow={i%3}>
    <svg className="pp-notch" viewBox="0 0 84 80" width="84" height="80" fill="none" aria-hidden="true"><path data-fill="" d="M83.5 0V16C83.5 22.35 78.35 27.5 72 27.5H45.26C40.42 27.5 36.2 30.81 35.06 35.52L26.14 72.24C25.11 76.5 21.29 79.5 16.91 79.5H0V0Z"/><path d="M83.5 0V16C83.5 22.35 78.35 27.5 72 27.5H45.26C40.42 27.5 36.2 30.81 35.06 35.52L26.14 72.24C25.11 76.5 21.29 79.5 16.91 79.5H0"/></svg>
    <div className="pp-media__cover"><img src={logo} width="400" height="200" loading="lazy" alt={outlet}/><span>{tag}</span></div>
    <h3 data-proper-name=""><a {...linkTo(href)} data-arrow-host="">{title}<ArrowSlant/></a></h3>
    <p className="pp-media__time">{minutes} {t('min read','мин чтения')}</p>
    <time>{date}</time>
  </li>)}
</Carousel>;

/** How long a year stays before the next one comes by itself. */
const YEAR_TIME=3500;
export type Chapter={year:number;title:string;text:string;facts?:string[]};
const PER_YEAR=4; // marks of the ruler for a year
export function Timeline({id,eyebrow,chapters}:{id?:string;eyebrow:string;chapters:Chapter[]}){
  const [at,setAt]=useState(0),ruler=useRef<HTMLDivElement>(null),[held,setHeld]=useState(false);
  // The years go by themselves, round and round, so it is clear that they can be leafed through (comment 3eb10fc7, Boris 24.12).
  // They wait while the pointer or the keyboard focus is in the block, the ruler is dragged or the block is off screen.
  const section=useRef<HTMLElement>(null),[busy,setBusy]=useState(false),[focused,setFocused]=useState(false),[seen,setSeen]=useState(false);
  useEffect(()=>{const io=new IntersectionObserver(([e])=>setSeen(e.isIntersecting),{threshold:.5});io.observe(section.current!);return ()=>io.disconnect();},[]);
  useEffect(()=>{
    if(!seen||busy||focused||held||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const timer=window.setTimeout(()=>setAt(i=>(i+1)%chapters.length),YEAR_TIME);
    return ()=>clearTimeout(timer);
  },[at,seen,busy,focused,held,chapters.length]);
  const first=chapters[0].year,marks=(chapters[chapters.length-1].year-first)*PER_YEAR,share=(year:number)=>(year-first)*PER_YEAR/marks;
  const step=(by:number)=>setAt(i=>Math.min(chapters.length-1,Math.max(0,i+by)));
  const nearest=(e:PointerEvent)=>{
    const box=ruler.current!.getBoundingClientRect(),chip=86,x=(e.clientX-box.left-chip/2)/(box.width-chip);
    setAt(chapters.reduce((best,{year},i)=>Math.abs(share(year)-x)<Math.abs(share(chapters[best].year)-x)?i:best,0));
  };
  const onKeyDown=(e:KeyboardEvent)=>{
    const by={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-chapters.length,End:chapters.length}[e.key];
    if(by){e.preventDefault();step(by);}
  };
  return <section id={id} className="tp-section pp-timeline" aria-label={eyebrow} ref={section} onPointerEnter={e=>{if(e.pointerType==='mouse')setBusy(true);}} onPointerLeave={()=>setBusy(false)}
    onFocus={e=>setFocused(e.target.matches(':focus-visible'))} onBlur={()=>setFocused(false)}>
    <p className="tp-eyebrow">{eyebrow}</p>
    <div className="pp-timeline__chapters">
      {chapters.map(({year,title,text,facts},i)=><div key={year} className="pp-timeline__chapter" data-side={i<at?'before':i>at?'after':undefined} aria-hidden={i!==at}>
        <strong>{year}</strong><h2>{title}</h2><p>{text}</p>{facts&&<small>{facts.join('  ·  ')}</small>}
      </div>)}
    </div>
    <div className="pp-timeline__bar">
      <div><NavArrow direction="prev" label={t('Earlier','Раньше')} disabled={!at} onClick={()=>step(-1)}/></div>
      <div className="pp-timeline__ruler" ref={ruler} role="slider" tabIndex={0} aria-label={eyebrow} aria-valuemin={first} aria-valuemax={first+marks/PER_YEAR} aria-valuenow={chapters[at].year} aria-valuetext={`${chapters[at].year}, ${chapters[at].title}`}
        data-held={held?'':undefined} onKeyDown={onKeyDown}
        onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setHeld(true);nearest(e);}} onPointerMove={e=>{if(held)nearest(e);}} onPointerUp={()=>setHeld(false)} onPointerCancel={()=>setHeld(false)}>
        <span className="pp-timeline__marks">{Array.from({length:marks+7},(_,i)=><i key={i} data-chapter={chapters.some(({year})=>(year-first)*PER_YEAR===i)?'':undefined} style={{left:`${i/marks*100}%`}}/>)}</span>
        <span className="pp-timeline__at" style={{transform:`translateX(${share(chapters[at].year)*100}%)`}}><b>{chapters[at].year}</b></span>
      </div>
      <div><NavArrow direction="next" label={t('Later','Позже')} disabled={at===chapters.length-1} onClick={()=>step(1)}/></div>
    </div>
  </section>;
}

export type Leader={name:string;role:string;photo:string};
export const Leaders=({people}:{people:Leader[]})=><ul className="pp-leaders">
  {people.map(({name,role,photo})=><li key={name}><div><img src={photo} width="280" height="258" loading="lazy" alt=""/></div><h3 data-proper-name="">{name}</h3><p>{role}</p></li>)}
</ul>;

export type Topic={title:string;text:string;partners?:{name:string;logo:string;size:[number,number];href:string}[]};
export function Involvement({id,lead,accent,body,topics,photos,galleryLabel}:{id?:string;lead:string;accent:string;body:string;topics:Topic[];photos:string[];galleryLabel:string}){
  const [open,setOpen]=useState(0),[at,setAt]=useState(0),[near,setNear]=useState(false),gallery=useRef<HTMLDivElement>(null);
  const two=(n:number)=>String(n).padStart(2,'0'),count=photos.length;
  // Photos load when the block is close, then only the one shown and its neighbours.
  const [seen,setSeen]=useState<number[]>([]);
  useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setNear(true);io.disconnect();}},{rootMargin:'600px'});io.observe(gallery.current!);return ()=>io.disconnect();},[]);
  useEffect(()=>{if(near)setSeen(seen=>[...new Set([...seen,at,(at+1)%count,(at+count-1)%count])]);},[near,at,count]);
  return <section id={id} className="tp-section pp-involvement">
    <div className="pp-involvement__copy" data-entrance="">
      <h2>{lead}<br/><Gradient>{accent}</Gradient></h2>
      <p className="tp-body">{body}</p>
      <div className="pp-topics">{topics.map(({title,text,partners},i)=><div key={title} className="pp-topic" data-open={open===i?'':undefined}>
        <h3><button type="button" aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{title}</span><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.500 8L10 12.500L14.500 8"/></svg></button></h3>
        <div className="pp-topic__panel" inert={open!==i}><div><p>{text}</p>{partners&&<div className="pp-topic__partners">{partners.map(({name,logo,size,href})=><a key={name} {...linkTo(href)} aria-label={name}><img src={logo} width={size[0]} height={size[1]} loading="lazy" alt=""/></a>)}</div>}</div></div>
      </div>)}</div>
    </div>
    <div className="pp-gallery" ref={gallery} role="group" aria-label={galleryLabel}>
      {photos.map((src,i)=>seen.includes(i)&&<img key={src} src={src} width="696" height="572" alt="" data-on={i===at?'':undefined}/>)}
      <span className="pp-gallery__count" aria-live="polite">{two(at+1)}<i>/</i>{two(count)}</span>
      <Arrows label={galleryLabel} onStep={by=>setAt((at+by+count)%count)}/>
    </div>
  </section>;
}
