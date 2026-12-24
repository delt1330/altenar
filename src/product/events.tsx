// Event blocks (Figma ALTENAR.COM · Redesign: Exhibitions 10333:59997, ICE Barcelona 10301:22496, components 10358:29140),
// for any page about events or people. Small controls they use are in controls.tsx, styles in events.css.
//   EventFeatured — the next event as a card: facts and the button on the left, a photo on the right (Hero `card`)
//   EventList     — rows of events, filtered by region chips
//   EventStand    — an event's hero under the copy (Hero `card`): the stand, StatsRow over its foot, the event's site
//   StatsRow      — 3, 4, 6 or 8 facts in one glass row: a large value and a line under it
//   FloorPlan     — section head with a link over the hall's plan, flat or in 3D (floor-plan-3d.ts) by a switch
//   TeamGrid      — people as cards: region, name, role, languages, a button and the arrow to their page; optional filters
//                   and a closing request card
//   VideoCover    — a picture with a play button that opens the film
// The tag of the featured card is the case card's (shared/cases.css, which the page imports with the other shared styles).
import React,{useEffect,useRef,useState,type ReactNode} from 'react';
import {CtaButton,SectionHead,SplitFace,type Cta,type Head} from './blocks';
import {Switcher,ArrowSlant,Chips,Flag,FlagToggle,QuietButton,Select,TextLink,linkTo,type Option} from './controls';
import {AlivePhoto} from './alive-photo';
import type {FloorPlan3D} from './floor-plan-3d';
import {t} from './lang';
import './events.css';

/** href: the event's page; the whole card leads there, the button on it to the form. */
export type Featured={tag:string;name:string;href?:string;facts:[string,string][];cta:Cta;photo:string};
export const EventFeatured=({tag,name,href,facts,cta,photo}:Featured)=><article className="pp-featured" data-linked={href?'':undefined}>
  <div className="pp-featured__content">
    <span className="case-card__tag">{tag}</span>
    <h2 data-proper-name="">{href?<a href={href}>{name}</a>:name}</h2>
    <dl>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="pp-featured__footer"><CtaButton {...cta}/></div>
  </div>
  <div className="pp-featured__photo"><img src={photo} width="1204" height="801" alt=""/></div>
</article>;

/** Items stay in the page while filtered out (hidden), so their arrows keep their rollover. The first option of a filter
 *  shows everything. */
const EVERYTHING=0;
const passes=(options:Option[],value:string,own:string[])=>value===options[EVERYTHING].value||own.includes(value);

/** Nothing matches the filters (team-empty): what to do about it and one button that clears them. */
export type Empty={title:string;text:string;clear:string};
const NoMatches=({title,text,clear,shown,onClear}:Empty&{shown:boolean;onClear:()=>void})=><div className="pp-listing__empty" role="status">
  {shown&&<><h3>{title}</h3><p>{text}</p><QuietButton onClick={onClear}>{clear}</QuietButton></>}
</div>;

export type ListedEvent={date:string;name:string;place:string;region:string;href:string};
export function EventList({id,events,regions,filterLabel,empty,...head}:Head&{id?:string;body?:string;events:ListedEvent[];regions:Option[];filterLabel:string;empty:Empty}){
  const [region,setRegion]=useState(regions[EVERYTHING].value);
  const shown=events.map(event=>passes(regions,region,[event.region])),any=shown.includes(true);
  return <section id={id} className="tp-section pp-listing" data-glow-weights="0.10,0.22">
    <SectionHead inline {...head}/>
    <div className="pp-listing__filters"><Chips label={filterLabel} options={regions} value={region} onChange={setRegion}/></div>
    <ul className="pp-events" hidden={!any}>
      {events.map((event,i)=><li key={event.name} hidden={!shown[i]}>
        <a {...linkTo(event.href)} data-arrow-host="">
          <span className="pp-events__date premium-gradient" data-gradient-filled="true">{event.date}</span>
          <h3 data-proper-name="">{event.name}</h3>
          <p>{event.place}</p>
          <ArrowSlant/>
        </a>
      </li>)}
    </ul>
    <NoMatches {...empty} shown={!any} onClear={()=>setRegion(regions[EVERYTHING].value)}/>
  </section>;
}

/** Wide: 3 and 4 in one row, 6 and 8 in two. */
export const StatsRow=({items}:{items:[value:string,label:string][]})=><ul className="pp-stats" data-count={items.length}>
  {items.map(([value,label])=><li key={value}><strong className="premium-gradient" data-gradient-filled="true">{value}</strong><span>{label}</span></li>)}
</ul>;

/** wide: a larger render, 800 × 608 (About). */
export const EventStand=({stand,stats,site,wide}:{stand:string;stats:[string,string][];site?:{label:string;href:string};wide?:boolean})=><div className="pp-stand" data-wide={wide?'':undefined}>
  <img className="pp-stand__art" src={stand} width={wide?1600:1280} height={wide?1216:815} alt=""/>
  <StatsRow items={stats}/>
  {site&&<TextLink href={site.href}>{site.label}</TextLink>}
</div>;

/** Opens in 3D; both views are one drawn scene, see floor-plan-3d.ts. The SVG it reads shows itself only if that fails. */
export function FloorPlan({id,plan,alt,link,...head}:Head&{id?:string;body?:string;plan:string;alt:string;link:{label:string;href:string}}){
  const views:Option[]=[{value:'3d',label:t('3D','3D')},{value:'flat',label:t('Flat','Плоская')}];
  const canvas=useRef<HTMLCanvasElement>(null),scene=useRef<FloorPlan3D|null>(null),[view,setView]=useState('3d'),[state,setState]=useState<'loading'|'ready'|'failed'>('loading');
  useEffect(()=>{
    let gone=false;
    const near=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;near.disconnect();
      import('./floor-plan-3d').then(m=>m.mountFloorPlan3D(canvas.current!,plan)).then(made=>{if(gone)return made.dispose();scene.current=made;setState('ready');}).catch(()=>setState('failed'));
    },{rootMargin:'600px'});
    near.observe(canvas.current!);
    return ()=>{gone=true;near.disconnect();scene.current?.dispose();scene.current=null;};
  },[plan]);
  useEffect(()=>{scene.current?.show(view==='3d');},[view,state]);
  return <section id={id} className="tp-section pp-plan">
    <SectionHead inline {...head}/>
    <div className="pp-plan__link"><TextLink href={link.href}>{link.label}</TextLink></div>
    <div className="pp-plan__views" hidden={state==='failed'}><Switcher label={t('View of the map','Вид карты')} options={views} value={view} onChange={setView}/></div>
    <div className="pp-plan__map" data-view={view} data-state={state}><img src={plan} width="1120" height="454" loading="lazy" alt={alt}/><canvas ref={canvas} aria-hidden="true"/></div>
  </section>;
}

/** A language a person speaks: a country flag (public/shared/flags), its full name for the tooltip and screen readers, the
 *  short one for the line on the card. */
export type Language={flag:string;name:string;short:string};
/** title: the role in English, for the form, which has no translation.
 *  size: the photo's own proportions, drawn 220 high on the portrait's bottom edge. tag: the region on the card; regions:
 *  every region the person covers, for the filter. film: the photo coming alive under the pointer, see alive-photo.tsx;
 *  filmSize: its size on the same scale as `size` when it is larger than the photo. */
export type Member={film?:string;filmSize?:[number,number];name:string;role:string;title?:string;tag:string;zone:string;languages:Language[];regions:string[];call:string;href:string;photo:string;size:[number,number]};
export type TeamFilters={regions:Option[];zones:Option[];regionLabel:string;zoneLabel:string;clear:string;empty:Empty};
const PHOTO=220;

const TeamCard=({member,callLabel,profileLabel,onCall}:{member:Member;callLabel:string;profileLabel:string;onCall?:(name:string)=>void})=>{
  const k=PHOTO/member.size[1],fit=([w,h]:[number,number]):[number,number]=>[Math.round(w*k),Math.round(h*k)];
  return <>
    <svg className="pp-notch" viewBox="0 0 84 80" width="84" height="80" fill="none" aria-hidden="true"><path data-fill="" d="M83.5 0V16C83.5 22.35 78.35 27.5 72 27.5H45.26C40.42 27.5 36.2 30.81 35.06 35.52L26.14 72.24C25.11 76.5 21.29 79.5 16.91 79.5H0V0Z"/><path d="M83.5 0V16C83.5 22.35 78.35 27.5 72 27.5H45.26C40.42 27.5 36.2 30.81 35.06 35.52L26.14 72.24C25.11 76.5 21.29 79.5 16.91 79.5H0"/></svg>
    <div className="pp-team__portrait">
      {member.film?<AlivePhoto photo={member.photo} film={member.film} size={fit(member.size)} filmSize={member.filmSize&&fit(member.filmSize)}/>:<img src={member.photo} width={fit(member.size)[0]} height={PHOTO} loading="lazy" alt=""/>}
      <span className="pp-team__tag">{member.tag}</span>
    </div>
    <div className="pp-team__info"><h3 data-proper-name="">{member.name}</h3><p>{member.role}</p></div>
    <div className="pp-team__languages">{member.languages.map(language=><Flag key={language.flag} src={language.flag}/>)}<span>{member.languages.map(({short},i)=>i?t(short,short.toLowerCase()):short).join(', ')}</span></div>
    <div className="pp-team__call"><QuietButton href={member.call} name={member.name} onClick={onCall&&(()=>onCall(member.name))}>{callLabel}</QuietButton></div>
    <a className="pp-team__profile" {...linkTo(member.href)} data-arrow-host="" data-tone="glass" aria-label={`${profileLabel}: ${member.name}`}><ArrowSlant/></a>
  </>;
};

/** request: a card after the people for those who do not know whom to ask; it takes the rest of the last row (two cells).
 *  onCall: the button was pressed on this person's card (the event page chooses them in its form). */
export function TeamGrid({id,members,filters,request,callLabel,profileLabel,languagesLabel,onCall,...head}:Head&{id?:string;body?:string;members:Member[];filters?:TeamFilters;request?:{title:string;text:string;cta:string;href:string};callLabel:string;profileLabel:string;languagesLabel:string;onCall?:(name:string)=>void}){
  const [region,setRegion]=useState(filters?.regions[EVERYTHING].value??''),[zone,setZone]=useState(filters?.zones[EVERYTHING].value??''),[spoken,setSpoken]=useState<string[]>([]);
  const languages=[...new Map(members.flatMap(member=>member.languages).map(language=>[language.flag,language])).values()];
  const shown=members.map(member=>!filters||(passes(filters.regions,region,member.regions)&&passes(filters.zones,zone,[member.zone])&&(!spoken.length||member.languages.some(language=>spoken.includes(language.flag)))));
  const any=shown.includes(true),clear=()=>{setRegion(filters!.regions[EVERYTHING].value);setZone(filters!.zones[EVERYTHING].value);setSpoken([]);};
  const filtered=!!filters&&(region!==filters.regions[EVERYTHING].value||zone!==filters.zones[EVERYTHING].value||spoken.length>0);
  return <section id={id} className="tp-section pp-listing" data-glow-weights="0.10,0.22">
    <SectionHead inline {...head}/>
    {filters&&<div className="pp-listing__filters" data-split="">
      <div>
        <Select label={filters.zoneLabel} options={filters.zones} value={zone} onChange={setZone}/>
        <Select label={filters.regionLabel} options={filters.regions} value={region} onChange={setRegion}/>
        {filtered&&<TextLink onClick={clear}>{filters.clear}</TextLink>}
      </div>
      <div role="group" aria-label={languagesLabel}>
        <span className="pp-listing__label">{languagesLabel}</span>
        {languages.map(({flag,name})=><FlagToggle key={flag} flag={flag} name={name} on={spoken.includes(flag)} onChange={on=>setSpoken(on?[...spoken,flag]:spoken.filter(item=>item!==flag))}/>)}
      </div>
    </div>}
    <ul className="pp-team" hidden={!any}>
      {members.map((member,i)=><li key={member.name} className="pp-team__card" hidden={!shown[i]} data-alive-host={member.film?'':undefined}><TeamCard {...{member,callLabel,profileLabel,onCall}}/></li>)}
      {request&&<li className="pp-team__request"><a {...linkTo(request.href)} data-split-host=""><h3>{request.title}</h3><p>{request.text}</p><SplitFace label={request.cta}/></a></li>}
    </ul>
    {filters&&<NoMatches {...filters.empty} shown={!any} onClear={clear}/>}
  </section>;
}

/** label: what the film is, for screen readers. */
export const VideoCover=({id,cover,href,label,...head}:Head&{id?:string;body?:string;cover:string;href:string;label:string})=><section id={id} className="tp-section pp-video">
  <SectionHead inline {...head}/>
  <a className="pp-video__cover" {...linkTo(href)} aria-label={label}>
    <img src={cover} width="2048" height="956" loading="lazy" alt=""/>
    <span aria-hidden="true"><svg viewBox="0 0 24 28" width="24" height="28"><path d="M22.3 11.4a3 3 0 0 1 0 5.2L4.5 26.9A3 3 0 0 1 0 24.3V3.7A3 3 0 0 1 4.5 1.1z" fill="currentColor"/></svg></span>
  </a>
</section>;

/** A section of the page with the standard heading over any content (the awards list). */
export const HeadedSection=({id,children,...head}:Head&{id?:string;body?:string;children:ReactNode})=><section id={id} className="tp-section pp-headed"><SectionHead inline {...head}/>{children}</section>;
