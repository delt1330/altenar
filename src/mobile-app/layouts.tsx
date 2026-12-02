// Text-layout variants for review, switched with ?layout=0…4. Temporary: once one
// variant is chosen, keep its markup and delete the rest together with the switch.
//   0  first version (kit blocks as built)
//   1  two levels: same blocks, eyebrows / group headings / step labels hidden (layouts.css only)
//   2  visual first: one item per screen, illustration leads, copy is the caption
//   3  read more: heading and first paragraph, the rest opens on click
//   4  points: every sentence on its own line
//   5  pinned phone: the phone stays on screen while the app copy scrolls past; launch copy in three columns
//   6  chapters: large heading, lead with key words in white, tiles of mixed sizes (chapters.tsx)
//   7–9  cinematic, gallery, tabs (apple.tsx)
//   10  cinematic crossed with the Sportsbook page (hybrid.tsx)
//   11  copy left, glass card right, numbered rows, tall cards (torque.tsx)
//   12  Sportsbook blocks on shared styles with a sticky section nav (journey.tsx)
//   13  journey of rounded panels: stepper, centred heading, rail notes, bento (panels.tsx)
//   14  the reference's forms with rhythm: nine blocks, no two neighbours alike (rhythm.tsx)
import React,{useEffect,useRef,useState,type ReactNode} from 'react';
import {artSlot,TileSlot} from '../product/blocks';
import './layouts.css';

export type FlowItem={key:string;title:ReactNode;body:string[];list?:string[];art?:string;tile?:string};

const NAMES=['First version','Two levels','Visual first','Read more','Points','Pinned phone','iMac · tiles','XDR · cinematic','AirPods · gallery','AppleCare · tabs','XDR × Sportsbook','Torque','Sportsbook blocks','MultiversX panels','Torque rhythm'];
const SCROLL_KEY='mobile-app-layout-scroll';
const requested=Number(new URLSearchParams(location.search).get('layout'));
export const LAYOUT=Number.isInteger(requested)&&requested>0&&requested<NAMES.length?requested:0;
document.documentElement.dataset.layout=String(LAYOUT);

/** After a switch the page reloads; return to the same relative place. */
export function restoreScroll(){
  const at=Number(sessionStorage.getItem(SCROLL_KEY));
  sessionStorage.removeItem(SCROLL_KEY);
  if(at>0)requestAnimationFrame(()=>scrollTo({top:at*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'}));
}

function choose(layout:number){
  const range=document.documentElement.scrollHeight-innerHeight;
  sessionStorage.setItem(SCROLL_KEY,String(range>0?scrollY/range:0));
  const url=new URL(location.href);
  if(layout)url.searchParams.set('layout',String(layout));else url.searchParams.delete('layout');
  location.assign(url);
}

export const LayoutSwitch=()=><div className="lx-switch" role="group" aria-label="Text layout variant">
  {NAMES.map((name,i)=><button key={name} type="button" title={name} aria-label={name} aria-pressed={i===LAYOUT} onClick={()=>choose(i)}>{i}</button>)}
  <span>{NAMES[LAYOUT]}</span>
</div>;

const Checks=({items}:{items?:string[]})=>items?<ul className="rd-local-list">{items.map(item=><li key={item}>{item}</li>)}</ul>:null;
const sentences=(text:string[])=>text.flatMap(p=>p.split(/(?<=[.!?])\s+/));

function More({children}:{children:ReactNode}){
  const [open,setOpen]=useState(false);
  return <>
    <div className="lx-more" data-open={open} inert={!open}><div>{children}</div></div>
    <button className="lx-more__toggle" type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Show less':'Read more'}</button>
  </>;
}

function Copy({item}:{item:FlowItem}){
  const [first,...rest]=item.body;
  if(LAYOUT===3)return <>
    <p className="tp-body">{first}</p>
    {(rest.length>0||item.list)&&<More>{rest.map(p=><p key={p} className="tp-body">{p}</p>)}<Checks items={item.list}/></More>}
  </>;
  if(LAYOUT===4)return <>
    <ul className="lx-points">{sentences(item.body).map(s=><li key={s}>{s}</li>)}</ul>
    <Checks items={item.list}/>
  </>;
  return <>{item.body.map(p=><p key={p} className="tp-body">{p}</p>)}<Checks items={item.list}/></>;
}

/** Layouts 2–4: every item is a row of its own — media on one side, copy on the other, alternating. */
export const Flow=({id,items}:{id:string;items:FlowItem[]})=><div className="lx-flow" id={id}>
  {items.map((item,i)=><section key={item.key} className="tp-section lx-row" data-flip={i%2?'true':undefined} data-glow-weights={i%2?'0.06,0.16':'0.09,0.2'}>
    <div className="lx-row__media" data-entrance="media">{item.tile?<TileSlot label={item.tile}/>:<img src={artSlot(item.art!,1000,LAYOUT===2?860:680)} alt=""/>}</div>
    <div className="lx-row__copy" data-entrance=""><h2>{item.title}</h2><Copy item={item}/></div>
  </section>)}
</div>;

/** Paragraph one of an item is its thesis: set large; the rest is detail. */
const Thesis=({item}:{item:FlowItem})=><>
  <p className="lx-thesis">{item.body[0]}</p>
  {item.body.slice(1).map(p=><p key={p} className="lx-detail">{p}</p>)}
  {item.list&&<ul className="lx-spec">{item.list.map(entry=><li key={entry}>{entry}</li>)}</ul>}
</>;
const screenName=(item:FlowItem)=>(item.art??item.tile??'').split('\n').slice(1).join(' ');

/** Layout 5: `phone` items scroll past a pinned device whose screen follows the item at mid-viewport; `system` items sit in columns under one wide illustration. */
export function Story({id,phone,system,systemArt}:{id:string;phone:FlowItem[];system:FlowItem[];systemArt:string}){
  const [active,setActive]=useState(0),list=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const articles=[...list.current!.children];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(articles.indexOf(entry.target));}),{rootMargin:'-50% 0px -50% 0px'});
    articles.forEach(article=>observer.observe(article));
    return()=>observer.disconnect();
  },[]);
  return <>
    <section className="tp-section lx-phone" id={id} data-glow-weights="0.09,0.2">
      <div className="lx-phone__stage"><div className="lx-phone__device" aria-hidden="true">
        {phone.map((item,i)=><div key={item.key} className="lx-phone__screen" data-active={i===active}><span>Screen {i+1} of {phone.length}</span>{screenName(item)}</div>)}
      </div></div>
      <div className="lx-phone__text" ref={list}>{phone.map((item,i)=><article key={item.key} data-active={i===active}><h2>{item.title}</h2><Thesis item={item}/></article>)}</div>
    </section>
    <section className="tp-section lx-system" data-glow-weights="0.06,0.16">
      <img src={artSlot(systemArt,1400,340)} alt=""/>
      <div className="lx-system__columns">{system.map(item=><article key={item.key}><h2>{item.title}</h2><Thesis item={item}/></article>)}</div>
    </section>
  </>;
}
