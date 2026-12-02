// Layout 14 — the reference's way of presenting (torquestudio.es), with rhythm: nine blocks between the
// hero and the closing, no two neighbours in the same form.
//   1 Voice      strip: the first statement; the section nav rests under it and sticks from there
//   2 Coverflow  pinned split: heading left, three phone-shaped screens turning on scroll
//   3 Rows       full-width rows; the one nearest the reader's eye line is lit
//   4 ListBoard  split: numbered list that advances by itself, a notification board beside it
//   5 Voice      pause: a dash, the second statement, empty space
//   6 Feature    dark plaque: heading + note, a feature card with a checklist, one slim row
//   7 Ring       pinned glass frame: three objects on an orbit, one caption at a time
//   8 Duo        dark plaque with a halo: two titles side by side, one "Details" expand
//   9 Rail       open: a line across the whole page with three channel discs, three notes
// Copy is the approved text, verbatim: the first paragraph of an item is its lead, every further
// sentence sits under a phrase lifted from it (parts.tsx). Type comes from the shared roles
// (data-ui-type, .tp-body, .tp-eyebrow) and surfaces from the Sportsbook classes, so edits there
// arrive here. Media are stand-ins: filled symbols painted with the site's icon gradient.
import React,{useId,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {Em} from './chapters';
import type {FlowItem} from './layouts';
import {anchor,FeatureIcon,PageNav,sentenceRows} from './parts';
import {scrollToStep,useAutoAdvance,useNearestRow,usePinMode,usePinnedProgress} from './rhythm-hooks';
import './rhythm.css';

const LABELS=['Experience','Sportsbook','Engagement','Brand','Security','Launch','Integration','Omnichannel'];
/** Launch and Integration share one block, so both labels point at chapter 5. */
const TARGETS=[0,1,2,3,4,5,5,6];
/** Set to false to ship the Security ring in its static three-column layout. */
const PIN_RING=true;

const GLYPHS={
  screens:['hand.tap.fill','gauge.with.needle.fill'],
  menu:['app.badge.fill','bolt.fill','play.circle.fill','person.crop.circle.fill'],
  rows:['sportscourt.fill','line.3.horizontal.decrease.circle.fill','apps.iphone'],
  bell:'bell.badge.fill',
  banners:['megaphone.fill','arrow.down.right.circle.fill'],
  chips:['calendar.circle.fill','chart.bar.fill','sparkles','tag.fill','info.circle.fill','arrow.triangle.2.circlepath.circle.fill'],
  fan:['textformat','paintbrush.pointed.fill','square.grid.2x2.fill'],
  checklist:['paintpalette.fill','rectangle.3.group.fill','gearshape.fill','globe.europe.africa.fill','checkmark.shield.fill','link.circle.fill'],
  slim:'eye.fill',
  ring:['lock.shield.fill','creditcard.fill','mappin.circle.fill'],
  duo:['arrow.down.app.fill','point.3.filled.connected.trianglepath.dotted'],
  journey:['storefront.circle.fill','iphone.circle.fill','globe.americas.fill'],
};

/** A filled symbol as an object: gradient through a mask, optional halo behind. `small` takes the 144px mask (sharp to ~70px). */
const Glyph=({name,halo,small}:{name:string;halo?:boolean;small?:boolean})=><span className="rh-glyph" data-halo={halo?'true':undefined} data-small={small?'true':undefined} style={{'--glyph':`url(/mobile-app/${small?'icons':'glyphs'}/${name}.png)`} as CSSProperties} aria-hidden="true"><i/></span>;

/** Left-aligned section head: eyebrow (the nav word), heading, one short lead. With `note` the lead sits to the right of the heading. */
function Head({label,title,lead,note,id}:{label:string;title:ReactNode;lead:string;note?:boolean;id?:string}){
  const top=<><p className="tp-eyebrow">{label.toUpperCase()}</p><h2 data-ui-type="section" id={id}>{title}</h2></>;
  return <div className="tp-section-head" data-align="start" data-note={note?'end':undefined} data-entrance="">
    {note?<div>{top}</div>:top}
    <p className="tp-body">{lead}</p>
  </div>;
}

/** Blocks 1 and 5: one centred sentence in the "detail" role with its key phrases in white. */
const Voice=({text,mark}:{text:string;mark?:boolean})=><section className="tp-section rh-voice" data-mark={mark?'true':undefined} data-glow-weights={mark?'0.03,0.08':'0.04,0.12'}>
  <div data-entrance="">{mark&&<i className="rh-dash" aria-hidden="true"/>}<p data-ui-type="detail"><Em text={text}/></p></div>
</section>;

/** Block 2. Scroll through the tall section turns the screens (the reference's transform); arrows and the pager do the same. */
function Coverflow({label,item}:{label:string;item:FlowItem}){
  const pin=usePinMode(),uid=useId(),section=useRef<HTMLElement>(null),screens=useRef<(HTMLElement|null)[]>([]);
  const {rows}=sentenceRows(item),count=rows.length+1,names=Array.from({length:count},(_,i)=>`${uid}s${i}`);
  const [focus,setFocus]=useState(0),shown=useRef(0);
  usePinnedProgress(section,progress=>{
    screens.current.forEach((screen,i)=>{
      if(!screen)return;
      if(progress===null){['transform','opacity','z-index','--dim'].forEach(name=>screen.style.removeProperty(name));delete screen.dataset.back;return;}
      const s=i-progress*(count-1),d=Math.min(Math.abs(s),3);
      screen.style.transform=`translate3d(-50%,-50%,0) translateX(${(86*s).toFixed(2)}%) translateZ(${(-260*d).toFixed(1)}px) rotateY(${Math.max(-26,Math.min(26,-19*s)).toFixed(2)}deg) scale(${(1-.13*d).toFixed(3)})`;
      screen.style.opacity=Math.max(0,1-.5*d).toFixed(3);
      screen.style.zIndex=String(200-Math.round(10*Math.abs(s)));
      screen.style.setProperty('--dim',Math.min(.5,.24*d).toFixed(3));
      screen.dataset.back=String(Math.abs(s)>=.5);
    });
    if(progress===null)return;
    const next=Math.round(progress*(count-1));
    if(next!==shown.current){shown.current=next;setFocus(next);}
  },pin);
  const step=(to:number)=>{if(section.current)scrollToStep(section.current,Math.max(0,Math.min(count-1,to)),count);};
  const keys=(event:React.KeyboardEvent)=>{
    const by=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
    if(by&&pin){event.preventDefault();step(focus+by);}
  };
  return <section className="tp-section rh-pin rh-flow" ref={section} data-pin={pin?'on':'off'} style={{'--travel':'170vh'} as CSSProperties} data-glow-weights="0.12,0.26">
    <div className="rh-pin__stage"><div className="rh-pin__inner rh-wrap">
      <Head label={label} title={item.title} lead={item.body[0]} id={`${uid}h`}/>
      <div className="rh-flow__side">
        <div className="rh-flow__stage" tabIndex={pin?0:undefined} role="group" aria-labelledby={`${uid}h`} onKeyDown={keys}>
          {rows.map((row,i)=><article key={row.text} className="tp-feature-shell tp-illustration-glow rh-screen" ref={el=>{screens.current[i]=el;}}>
            <Glyph name={GLYPHS.screens[i]} halo/>
            <h3 data-ui-type="detail" id={names[i]}>{row.title}</h3>
            <p className="tp-body">{row.rest}</p>
          </article>)}
          <article className="tp-feature-shell tp-illustration-glow rh-screen" ref={el=>{screens.current[rows.length]=el;}}>
            <ul className="rh-menu">{item.list!.map((entry,i)=><li key={entry}><span className="rh-tile"><Glyph name={GLYPHS.menu[i]} small/></span><span data-ui-type="card" id={i?undefined:names[rows.length]}>{entry}</span></li>)}</ul>
          </article>
        </div>
        <div className="rh-pager">{names.map((name,i)=><button key={name} type="button" aria-labelledby={name} aria-pressed={i===focus} onClick={()=>step(i)}/>)}</div>
      </div>
    </div></div>
  </section>;
}

/** Block 3. All text is always visible; the row at the reader's eye line (or under the pointer) is lit. */
function Rows({label,item}:{label:string;item:FlowItem}){
  const list=useRef<HTMLOListElement>(null),{active,hold,release}=useNearestRow(list,.42),{rows}=sentenceRows(item);
  return <section className="tp-section rh-rows" data-glow-weights="0.06,0.14"><div className="rh-wrap">
    <Head label={label} title={item.title} lead={item.body[0]}/>
    <ol ref={list} data-entrance="" onPointerLeave={release}>
      {rows.map((row,i)=><li key={row.text} className="rd-placeholder rh-glass rh-row" data-on={i===active} onPointerEnter={event=>{if(event.pointerType==='mouse')hold(i);}}>
        <h3 data-ui-type="subheading">{row.title}</h3>
        <p className="tp-body">{row.rest}</p>
        <Glyph name={GLYPHS.rows[i]} halo/>
      </li>)}
    </ol>
  </div></section>;
}

/** Block 4. Only the highlight moves: the list advances by itself and holds while the pointer or focus is inside it. */
function ListBoard({label,item}:{label:string;item:FlowItem}){
  const uid=useId(),board=useRef<HTMLDivElement>(null),buttons=useRef<(HTMLButtonElement|null)[]>([]),inside=useRef({pointer:false,focus:false});
  const list=item.list!,{caption,rows}=sentenceRows(item),{active,running,hold,release}=useAutoAdvance(board,list.length);
  const leave=(what:'pointer'|'focus')=>{inside.current[what]=false;if(!inside.current.pointer&&!inside.current.focus)release();};
  const keys=(event:React.KeyboardEvent,i:number)=>{
    const to=event.key==='ArrowDown'?(i+1)%list.length:event.key==='ArrowUp'?(i+list.length-1)%list.length:event.key==='Home'?0:event.key==='End'?list.length-1:-1;
    if(to<0)return;
    event.preventDefault();hold(to);buttons.current[to]?.focus();
  };
  return <section className="tp-section rh-engage" data-glow-weights="0.09,0.20"><div className="rh-wrap rh-engage__grid">
    <Head label={label} title={item.title} lead={item.body[0]}/>
    <div className="rh-engage__board" data-entrance="media"><div className="rd-placeholder rh-glass rh-board" ref={board}>
      <Glyph name={GLYPHS.bell} halo/>
      <div className="rh-chips" aria-hidden="true">{GLYPHS.chips.map((name,i)=><span key={name} data-on={i===active}><Glyph name={name} small/></span>)}</div>
      <div className="rh-banners">{rows.map((row,i)=><div key={row.text} className="rh-banner">
        <span className="rh-tile"><Glyph name={GLYPHS.banners[i]} small/></span>
        <div><h3 data-ui-type="card">{row.title}</h3><p className="tp-body">{row.rest}</p></div>
      </div>)}</div>
    </div></div>
    <div className="rh-engage__list">
      <p className="tp-body" id={`${uid}c`}>{caption}</p>
      <ol aria-labelledby={`${uid}c`} data-running={running} onPointerEnter={()=>{inside.current.pointer=true;}} onPointerLeave={()=>leave('pointer')} onFocus={()=>{inside.current.focus=true;}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))leave('focus');}}>
        {list.map((entry,i)=><li key={entry}><button type="button" ref={el=>{buttons.current[i]=el;}} aria-pressed={i===active} tabIndex={i===active?0:-1} onPointerEnter={event=>{if(event.pointerType==='mouse')hold(i);}} onFocus={()=>hold(i)} onClick={()=>hold(i)} onKeyDown={event=>keys(event,i)}><i aria-hidden="true">{`0${i+1}`}</i><span data-ui-type="card">{entry}</span></button></li>)}
      </ol>
    </div>
  </div></section>;
}

/** Block 6. Still on purpose: it sits between the pause and the pinned ring. */
function Feature({label,item}:{label:string;item:FlowItem}){
  const {rows}=sentenceRows(item);
  return <section className="tp-section rh-brand" data-glow-weights="0.05,0.12"><div className="rh-wrap" data-entrance="media"><div className="tp-feature-shell rh-plaque">
    <Head label={label} title={item.title} lead={item.body[0]} note/>
    <div className="rd-placeholder rh-glass rh-feature">
      <div className="tp-illustration-glow rh-fan" aria-hidden="true">{GLYPHS.fan.map(name=><span key={name} className="tp-feature-shell"><Glyph name={name}/></span>)}</div>
      <div className="rh-feature__copy">
        <h3 data-ui-type="subheading">{rows[0].title}</h3>
        <p className="tp-body">{rows[0].rest}</p>
        <div className="tp-feature-panel rh-check"><ul className="tp-apple-grid">{item.list!.map((entry,i)=><li key={entry} className="tp-feature-tile"><FeatureIcon name={GLYPHS.checklist[i]}/><h4>{entry}</h4></li>)}</ul></div>
      </div>
    </div>
    <div className="rd-placeholder rh-glass rh-slim">
      <span className="rh-tile"><Glyph name={GLYPHS.slim} small/></span>
      <h3 data-ui-type="detail">{rows[1].title}</h3>
      <p className="tp-body">{rows[1].rest}</p>
    </div>
  </div></div></section>;
}

/** Block 7. Three objects on an orbit, the front one large; scroll, the dots or the arrow keys bring the next one forward. */
function Ring({label,item}:{label:string;item:FlowItem}){
  const pin=usePinMode()&&PIN_RING,uid=useId(),section=useRef<HTMLElement>(null),objects=useRef<(HTMLElement|null)[]>([]);
  const {rows}=sentenceRows(item),count=rows.length,[front,setFront]=useState(0),shown=useRef(0);
  usePinnedProgress(section,progress=>{
    objects.current.forEach((object,i)=>{
      if(!object)return;
      if(progress===null){['transform','opacity','z-index'].forEach(name=>object.style.removeProperty(name));delete object.dataset.back;return;}
      const angle=(i-progress*(count-1))*2*Math.PI/count,depth=(1-Math.cos(angle))/2;
      object.style.transform=`translate(calc(${Math.sin(angle).toFixed(4)} * var(--ring-radius)),${(-30*depth).toFixed(1)}px) scale(${(1-.5*depth).toFixed(3)})`;
      object.style.opacity=(1-.55*depth).toFixed(3);
      object.style.zIndex=String(10-Math.round(depth*10));
      object.dataset.back=String(depth>.3);
    });
    if(progress===null)return;
    const next=Math.round(progress*(count-1));
    if(next!==shown.current){shown.current=next;setFront(next);}
  },pin);
  const step=(to:number)=>{if(section.current)scrollToStep(section.current,Math.max(0,Math.min(count-1,to)),count);};
  const keys=(event:React.KeyboardEvent)=>{
    const by=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
    if(by&&pin){event.preventDefault();step(front+by);}
  };
  return <section className="tp-section rh-pin rh-secure" ref={section} data-pin={pin?'on':'off'} style={{'--travel':'200vh'} as CSSProperties} data-glow-weights="0.12,0.26">
    <div className="rh-pin__stage"><div className="rh-pin__inner rh-wrap">
      <div className="rd-placeholder rh-glass rh-frame" tabIndex={pin?0:undefined} role="group" aria-labelledby={`${uid}h`} onKeyDown={keys}>
        <Head label={label} title={item.title} lead={item.body[0]} id={`${uid}h`}/>
        <i className="rh-orbit" aria-hidden="true"/>
        <ol className="rh-ring" role="list">{rows.map((row,i)=><li key={row.text} role="listitem" data-front={i===front}>
          <span className="rh-ring__object" ref={el=>{objects.current[i]=el;}}><Glyph name={GLYPHS.ring[i]} halo/></span>
          <div className="rh-ring__caption"><h3 data-ui-type={pin?'subheading':'detail'} id={`${uid}c${i}`}>{row.title}</h3><p className="tp-body">{row.rest}</p></div>
        </li>)}</ol>
        <div className="rh-dots">{rows.map((row,i)=><button key={row.text} type="button" aria-labelledby={`${uid}c${i}`} aria-pressed={i===front} onClick={()=>step(i)}/>)}</div>
      </div>
    </div></div>
  </section>;
}

/** Block 8. Two titles side by side; the five point titles are visible, their sentences open together behind one bar. */
function Duo({columns}:{columns:{label:string;item:FlowItem;glyph:string}[]}){
  const uid=useId(),[open,setOpen]=useState(false);
  const points=columns.map(column=>sentenceRows(column.item).rows),ids=points.flatMap((rows,c)=>rows.map((_,i)=>`${uid}p${c}${i}`));
  return <section className="tp-section rh-pair" data-glow-weights="0.05,0.12"><div className="rh-wrap" data-entrance="media"><div className="tp-feature-shell rh-plaque rh-duo" data-open={open}>
    <div className="rh-duo__grid">
      {columns.map(({label,item,glyph},c)=><div key={item.key} className="rh-duo__col">
        <Glyph name={glyph}/>
        <p className="tp-eyebrow">{label.toUpperCase()}</p>
        <h2 data-ui-type="library">{item.title}</h2>
        <p className="tp-body">{item.body[0]}</p>
        <ul className="rd-local-list">{points[c].map((row,i)=><li key={row.text}><div>
          <h3 data-ui-type="card">{row.title}</h3>
          <div className="rh-more" id={`${uid}p${c}${i}`} inert={!open}><div><p className="tp-body">{row.rest}</p></div></div>
        </div></li>)}</ul>
      </div>)}
      <i className="rh-duo__line" aria-hidden="true"/>
    </div>
    <button className="rh-expand" type="button" aria-expanded={open} aria-controls={ids.join(' ')} onClick={()=>setOpen(!open)}>
      <span className="rh-expand__disc" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9.500 6 6 6-6"/></svg></span>
      <span data-ui-type="eyebrow">Details</span>
    </button>
  </div></div></section>;
}

/** Block 9. The heading drawn once: retail, mobile and web on one line that crosses the whole page. */
function Rail({label,item}:{label:string;item:FlowItem}){
  const {rows}=sentenceRows(item);
  return <section className="tp-section rh-omni" data-glow-weights="0.08,0.18"><div className="rh-wrap">
    <Head label={label} title={item.title} lead={item.body[0]}/>
    <div className="rh-journey" aria-hidden="true">
      <i className="rh-journey__dot"/>
      <div>{GLYPHS.journey.map(name=><span key={name} className="rh-journey__disc"><Glyph name={name} halo/></span>)}</div>
    </div>
    <div className="tp-feature-panel rh-notes"><ol className="tp-apple-grid" data-entrance="">{rows.map(row=><li key={row.text} className="tp-feature-tile">
      <h3 data-ui-type="card">{row.title}</h3>
      <p className="tp-body">{row.rest}</p>
    </li>)}</ol></div>
  </div></section>;
}

export function Rhythm({id,flow,statement}:{id:string;flow:FlowItem[];statement:string[]}){
  const [experience,sportsbook,engagement,brand,security,launch,integration,omnichannel]=flow;
  return <div id={id} className="rh">
    <Voice text={statement[0]}/>
    <PageNav id={id} labels={LABELS} targets={TARGETS} initial={-1}/>
    <div className="rh-chapter" id={anchor(id,0)} data-pinned="true"><Coverflow label={LABELS[0]} item={experience}/></div>
    <div className="rh-chapter" id={anchor(id,1)} data-after-pin="true"><Rows label={LABELS[1]} item={sportsbook}/></div>
    <div className="rh-chapter" id={anchor(id,2)}><ListBoard label={LABELS[2]} item={engagement}/><Voice text={statement[1]} mark/></div>
    <div className="rh-chapter" id={anchor(id,3)}><Feature label={LABELS[3]} item={brand}/></div>
    <div className="rh-chapter" id={anchor(id,4)} data-pinned="true"><Ring label={LABELS[4]} item={security}/></div>
    <div className="rh-chapter" id={anchor(id,5)} data-after-pin="true"><Duo columns={[{label:LABELS[5],item:launch,glyph:GLYPHS.duo[0]},{label:LABELS[6],item:integration,glyph:GLYPHS.duo[1]}]}/></div>
    <div className="rh-chapter" id={anchor(id,6)}><Rail label={LABELS[7]} item={omnichannel}/></div>
  </div>;
}
