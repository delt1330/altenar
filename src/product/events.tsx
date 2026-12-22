// Exhibitions blocks (Figma ALTENAR.COM · Redesign, page-exhibitions 10333:59997), for any page that lists events or people.
//   EventFeatured — the next event as a card: facts and the button on the left, a photo on the right (Hero `card`)
//   EventList     — rows of events, filtered by region chips
//   TeamGrid      — portraits with a time zone and languages, a call button and a profile link, filtered by two selects
// Small controls they share: ArrowSlant (core/arrow-slant), Chips (the Contact form's chips), Select (core/select).
// Styles in events.css; chips take theirs from the Contact form (shared/contact.css, controls.css, data-shared-chips), the tag
// from the case card (shared/cases.css, which the page imports with the other shared styles).
import React,{useEffect,useId,useRef,useState,type KeyboardEvent} from 'react';
import {CtaButton,GlassLink,SectionHead,type Cta,type Head} from './blocks';
import {AlivePhoto} from './alive-photo';
import './events.css';

export type Option={value:string;label:string};

/** The slanted arrow of a card or row that is one link: the plate turns light and the glyph rolls over while the pointer is
 *  on the link (its [data-arrow-host]; wired in page.ts). */
export const ArrowSlant=()=><span className="arrow-slant" aria-hidden="true"><span data-name="button__icon"><img src="/assets/imgButtonIcon.svg" alt=""/></span></span>;

/** One choice out of a few, as the chips of the Contact form. */
export function Chips({label,options,value,onChange}:{label:string;options:Option[];value:string;onChange:(value:string)=>void}){
  const name=useId();
  return <div className="pp-chips" data-shared-chips="" role="radiogroup" aria-label={label}>
    {options.map(option=><label key={option.value} className="d58 d0 d1 d54 d115 d3 d56 d6 d57 d13 choice-chip">
      <input type="radio" name={name} value={option.value} checked={option.value===value} onChange={()=>onChange(option.value)}/>
      <p className="d9 d59 d60 d61 d62 d6 d13 d63 d64 d65 d18">{option.label}</p>
    </label>)}
  </div>;
}

/** Dropdown select (core/select 9216:3497). Arrows, Home, End, Enter and Escape work as in a native one. */
export function Select({label,options,value,onChange}:{label:string;options:Option[];value:string;onChange:(value:string)=>void}){
  const id=useId(),root=useRef<HTMLDivElement>(null),[open,setOpen]=useState(false),[active,setActive]=useState(0);
  const current=Math.max(0,options.findIndex(option=>option.value===value));
  const show=()=>{setActive(current);setOpen(true);};
  const pick=(index:number)=>{onChange(options[index].value);setOpen(false);};
  useEffect(()=>{
    if(!open)return;
    const away=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false);};
    document.addEventListener('pointerdown',away);
    return ()=>document.removeEventListener('pointerdown',away);
  },[open]);
  const onKeyDown=(e:KeyboardEvent)=>{
    const last=options.length-1,moves:Record<string,number>={ArrowDown:Math.min(last,active+1),ArrowUp:Math.max(0,active-1),Home:0,End:last};
    if(e.key in moves){e.preventDefault();if(open)setActive(moves[e.key]);else show();}
    else if(open&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(active);}
    else if(open&&e.key==='Escape'){e.preventDefault();setOpen(false);}
  };
  return <div className="pp-select" ref={root} data-open={open?'':undefined}>
    <button type="button" className="pp-select__trigger" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-label={label}
      aria-activedescendant={open?`${id}-${active}`:undefined} onClick={()=>open?setOpen(false):show()} onKeyDown={onKeyDown} onBlur={()=>setOpen(false)}>
      <span>{options[current].label}</span>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M6 9L12 15L18 9"/></svg>
    </button>
    <ul className="pp-select__menu" id={`${id}-list`} role="listbox" aria-label={label} hidden={!open}>
      {options.map((option,i)=><li key={option.value} id={`${id}-${i}`} role="option" aria-selected={i===current} data-active={i===active?'':undefined}
        onPointerDown={e=>e.preventDefault()} onPointerMove={()=>setActive(i)} onClick={()=>pick(i)}>
        <span>{option.label}</span>
        {i===current&&<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5"/></svg>}
      </li>)}
    </ul>
  </div>;
}

/** team: portraits of the people going (the first few) and the line beside them. */
export type Featured={tag:string;name:string;facts:[string,string][];cta:Cta;team:{photos:string[];text:string};photo:string};
export const EventFeatured=({tag,name,facts,cta,team,photo}:Featured)=><article className="pp-featured">
  <div className="pp-featured__content">
    <span className="case-card__tag">{tag}</span>
    <h2 data-proper-name="">{name}</h2>
    <dl>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="pp-featured__footer">
      <CtaButton {...cta}/>
      <div className="pp-featured__team">
        <div className="pp-avatars" aria-hidden="true">{team.photos.map(src=><i key={src}><img src={src} alt=""/></i>)}</div>
        <p>{team.text}</p>
      </div>
    </div>
  </div>
  <img className="pp-featured__photo" src={photo} width="1204" height="801" alt=""/>
</article>;

/** Items stay in the page while filtered out (hidden), so their arrows keep their rollover. The first option of a filter
 *  shows everything. */
const EVERYTHING=0;
const passes=(options:Option[],value:string,own:string[])=>value===options[EVERYTHING].value||own.includes(value);

export type ListedEvent={date:string;name:string;place:string;region:string;href:string};
export function EventList({id,events,regions,filterLabel,empty,...head}:Head&{id?:string;body?:string;events:ListedEvent[];regions:Option[];filterLabel:string;empty:string}){
  const [region,setRegion]=useState(regions[EVERYTHING].value);
  const shown=events.map(event=>passes(regions,region,[event.region]));
  return <section id={id} className="tp-section pp-listing" data-glow-weights="0.10,0.22">
    <SectionHead inline {...head}/>
    <div className="pp-listing__filters"><Chips label={filterLabel} options={regions} value={region} onChange={setRegion}/></div>
    <ul className="pp-events" hidden={!shown.includes(true)}>
      {events.map((event,i)=><li key={event.name} hidden={!shown[i]}>
        <a href={event.href} target="_blank" rel="noopener" data-arrow-host="">
          <span className="pp-events__date premium-gradient" data-gradient-filled="true">{event.date}</span>
          <h3 data-proper-name="">{event.name}</h3>
          <p>{event.place}</p>
          <ArrowSlant/>
        </a>
      </li>)}
    </ul>
    <p className="pp-listing__empty" role="status">{shown.includes(true)?'':empty}</p>
  </section>;
}

/** A language a person speaks: a country flag (public/shared/flags, drawn 46 × 32, shown 34 × 24), the language's name for the tooltip and screen readers. */
export type Language={flag:string;name:string};
/** size: the portrait's drawn size in the 384 × 288 box; it stands on the box's bottom edge, centred.
 *  film: the photo coming alive under the pointer, see alive-photo.tsx; filmSize: its drawn size when it is larger than the photo. */
export type Member={film?:string;filmSize?:[number,number];name:string;role:string;zone:string;languages:Language[];regions:string[];call:string;href:string;photo:string;size:[number,number]};
export function TeamGrid({id,members,regions,zones,regionLabel,zoneLabel,languagesLabel,callLabel,aboutLabel,empty,...head}:Head&{id?:string;body?:string;members:Member[];regions:Option[];zones:Option[];regionLabel:string;zoneLabel:string;languagesLabel:string;callLabel:string;aboutLabel:string;empty:string}){
  const [region,setRegion]=useState(regions[EVERYTHING].value),[zone,setZone]=useState(zones[EVERYTHING].value);
  const shown=members.map(member=>passes(regions,region,member.regions)&&passes(zones,zone,[member.zone]));
  return <section id={id} className="tp-section pp-listing" data-glow-weights="0.10,0.22">
    <SectionHead inline {...head}/>
    <div className="pp-listing__filters">
      <Select label={regionLabel} options={regions} value={region} onChange={setRegion}/>
      <Select label={zoneLabel} options={zones} value={zone} onChange={setZone}/>
    </div>
    <ul className="pp-team" hidden={!shown.includes(true)}>
      {members.map((member,i)=><li key={member.name} hidden={!shown[i]} data-alive-host={member.film?'':undefined}>
        <div className="pp-team__portrait">
          {member.film?<AlivePhoto photo={member.photo} film={member.film} size={member.size} filmSize={member.filmSize}/>:<img src={member.photo} width={member.size[0]} height={member.size[1]} loading="lazy" alt=""/>}
          <span className="pp-team__zone">{member.zone}</span>
          <div className="pp-team__languages" role="img" aria-label={`${languagesLabel}: ${member.languages.map(language=>language.name).join(', ')}`}>
            {member.languages.map(language=><img key={language.flag} src={language.flag} width="34" height="24" title={language.name} alt=""/>)}
          </div>
        </div>
        <div className="pp-team__info"><h3 data-proper-name="">{member.name}</h3><p>{member.role}</p></div>
        <div className="pp-team__actions">
          <GlassLink label={callLabel} href={member.call} name={member.name}/>
          <a className="pp-team__about" data-ui-type="button" href={member.href} target="_blank" rel="noopener" aria-label={`${aboutLabel}: ${member.name}`}>{aboutLabel}</a>
        </div>
      </li>)}
    </ul>
    <p className="pp-listing__empty" role="status">{shown.includes(true)?'':empty}</p>
  </section>;
}
