// Small controls of the product and event pages; every state is in controls.css and docs/DESIGN-SYSTEM.md, «Контролы».
//   ArrowSlant   — core/arrow-slant: the slanted arrow of a card or row that is one link
//   NavArrow     — the site's back/next arrow of a carousel (shared/arrows.ts), the same as on Home
//   Chips        — one choice out of a few, the Contact form's chips
//   Switcher     — two or three views of the same thing: one track, the plate slides to the chosen side
//   Select       — core/select: dropdown with one choice
//   FlagToggle   — core/language-chip: a flag that is on or off
//   QuietButton  — core/button-quiet: the glass button inside a card
//   TextLink     — core/text-link: a mono caps link without a plate
// Styles of the chips are shared with the Contact form (shared/contact.css, shared/controls.css, [data-shared-chips]).
import React,{useEffect,useId,useRef,useState,type CSSProperties,type KeyboardEvent,type ReactNode} from 'react';
import {mountArrow,mountArrowRollover} from '../shared/arrows';
import './controls.css';

/** photo and note: a portrait and a quiet line after the label (Select only); photo '' draws a person's outline instead. */
export type Option={value:string;label:string;photo?:string;note?:string};

/** A link out of the site opens in a new tab; a page of the site and a place on the page open here ([data-scroll-to]:
 *  page.ts scrolls to it smoothly). */
export const linkTo=(href:string)=>/^https?:/.test(href)?{href,target:'_blank',rel:'noopener'}:href.startsWith('#')?{href,'data-scroll-to':''}:{href};

/** The plate and the glyph answer to the link the arrow stands in (its [data-arrow-host]; wired in page.ts). */
export const ArrowSlant=()=><span className="arrow-slant" aria-hidden="true"><span data-name="button__icon"><img src="/assets/imgButtonIcon.svg" alt=""/></span></span>;

/** Back and Next side by side move as a pair: their slants stay parallel. Arrows that stand apart get a parent each. */
export function NavArrow({direction,label,disabled=false,onClick}:{direction:'prev'|'next';label:string;disabled?:boolean;onClick:()=>void}){
  const ref=useRef<HTMLButtonElement>(null),paint=useRef<()=>void>(undefined);
  useEffect(()=>{
    const el=ref.current!;
    paint.current=mountArrow(el,direction,`/assets/arrow${direction==='prev'?'Prev':'Next'}Default.svg`);
    return mountArrowRollover(el,el,direction,el.querySelector<HTMLElement>('[data-name="button__icon"]')!);
  },[direction]);
  useEffect(()=>paint.current?.(),[disabled]);
  return <button ref={ref} type="button" className="nav-arrow" aria-label={label} aria-disabled={disabled} onClick={()=>{if(!disabled)onClick();}}>
    <span data-name="button__icon"><img src={`/assets/imgButtonIcon${direction==='prev'?'1':''}.svg`} alt=""/></span>
  </button>;
}

export function Switcher({label,options,value,onChange}:{label:string;options:Option[];value:string;onChange:(value:string)=>void}){
  const name=useId(),at=Math.max(0,options.findIndex(option=>option.value===value));
  return <div className="pp-switcher" role="radiogroup" aria-label={label} style={{'--count':options.length,'--at':at} as CSSProperties}>
    <i aria-hidden="true"/>
    {options.map(option=><label key={option.value}>
      <input type="radio" name={name} value={option.value} checked={option.value===value} onChange={()=>onChange(option.value)}/>
      <span>{option.label}</span>
    </label>)}
  </div>;
}

export function Chips({label,options,value,onChange}:{label:string;options:Option[];value:string;onChange:(value:string)=>void}){
  const name=useId();
  return <div className="pp-chips" data-shared-chips="" role="radiogroup" aria-label={label}>
    {options.map(option=><label key={option.value} className="d58 d0 d1 d54 d115 d3 d56 d6 d57 d13 choice-chip">
      <input type="radio" name={name} value={option.value} checked={option.value===value} onChange={()=>onChange(option.value)}/>
      <p className="d9 d59 d60 d61 d62 d6 d13 d63 d64 d65 d18">{option.label}</p>
    </label>)}
  </div>;
}

const Choice=({option}:{option:Option})=><span className="pp-select__choice">
  {option.photo!==undefined&&<span className="pp-select__face">{option.photo?<img src={option.photo} width="28" height="28" alt=""/>:<svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="14" cy="11" r="3.6"/><path d="M7.5 21.5c.9-3.3 3.4-5 6.5-5s5.600 1.700 6.500 5"/></svg>}</span>}
  <span>{option.label}</span>{option.note&&<span className="pp-select__note">{option.note}</span>}
</span>;

/** Arrows, Home, End, Enter and Escape work as in a native select. `name` puts the choice into the form around it. */
export function Select({label,options,value,onChange,name}:{label:string;options:Option[];value:string;onChange:(value:string)=>void;name?:string}){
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
    {name&&<input type="hidden" name={name} value={options[current].value}/>}
    <button type="button" className="pp-select__trigger" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-label={label}
      aria-activedescendant={open?`${id}-${active}`:undefined} onClick={()=>open?setOpen(false):show()} onKeyDown={onKeyDown} onBlur={()=>setOpen(false)}>
      <Choice option={options[current]}/>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M6 9L12 15L18 9"/></svg>
    </button>
    <ul className="pp-select__menu" id={`${id}-list`} role="listbox" aria-label={label} hidden={!open}>
      {options.map((option,i)=><li key={option.value} id={`${id}-${i}`} role="option" aria-selected={i===current} data-active={i===active?'':undefined}
        onPointerDown={e=>e.preventDefault()} onPointerMove={()=>setActive(i)} onClick={()=>pick(i)}>
        <Choice option={option}/>
        {i===current&&<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5"/></svg>}
      </li>)}
    </ul>
  </div>;
}

/** A country flag (public/shared/flags) in a circle. */
export const Flag=({src}:{src:string})=><img className="pp-flag" src={src} width="24" height="24" alt=""/>;
export const FlagToggle=({flag,name,on,onChange}:{flag:string;name:string;on:boolean;onChange:(on:boolean)=>void})=><button type="button" className="pp-flag-toggle" aria-pressed={on} aria-label={name} title={name} onClick={()=>onChange(!on)}><Flag src={flag}/></button>;

/** With `href` a link, without it a button. `name` tells apart buttons that read the same. */
export function QuietButton({href,name,onClick,children}:{href?:string;name?:string;onClick?:()=>void;children:string}){
  const common={className:'pp-quiet','data-ui-type':'button','aria-label':name&&`${children}: ${name}`,onClick};
  return href?<a {...common} {...linkTo(href)}><span>{children}</span></a>:<button type="button" {...common}><span>{children}</span></button>;
}

export function TextLink({href,onClick,children}:{href?:string;onClick?:()=>void;children:ReactNode}){
  const common={className:'pp-text-link','data-ui-type':'button',onClick};
  return href?<a {...common} {...linkTo(href)}>{children}{/^https?:/.test(href)&&' ↗'}</a>:<button type="button" {...common}>{children}</button>;
}
