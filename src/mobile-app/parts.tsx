// Pieces shared by the layout variants built on the Sportsbook page's styles (12, 14).
import React,{useEffect,useState,type CSSProperties} from 'react';
import type {FlowItem} from './layouts';
import '../shared/sportsbook-feature-icons.css';
import './parts.css';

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
/**
 * Sentences of the copy after the lead, each with the phrase that heads it. Where a sentence opens
 * with its own phrase (`runin`), `rest` is the sentence without it, so heading + rest read as the
 * sentence and nothing is printed twice. A paragraph ending in a colon introduces the list.
 */
export function sentenceRows(item:FlowItem){
  const copy=item.body.slice(1),caption=copy.find(p=>p.endsWith(':'));
  const sentences=copy.filter(p=>p!==caption).flatMap(p=>p.split(/(?<=[.!?])\s+/));
  return {caption,rows:sentences.map(text=>{
    const phrase=TITLES.find(candidate=>text.includes(candidate)),runin=!!phrase&&text.startsWith(phrase);
    return {text,title:capital(phrase??text.split(' ').slice(0,4).join(' ')),runin,rest:runin?text.slice(phrase!.length).trimStart():text};
  })};
}

export const anchor=(id:string,n:number)=>`${id}-${n}`;

/**
 * Section links that stick to the top of the screen and mark the section in view.
 * `targets` lets several labels point at one section (they light up together); `initial` is what is
 * lit before the first section reaches the middle of the screen (-1: nothing).
 */
export function PageNav({id,labels,targets,initial=0}:{id:string;labels:string[];targets?:number[];initial?:number}){
  const to=targets??labels.map((_,n)=>n),key=to.join();
  const [on,setOn]=useState(initial);
  useEffect(()=>{
    const sections=[...new Set(to)].map(n=>document.getElementById(anchor(id,n))!);
    const index=(el:Element)=>Number(el.id.slice(id.length+1));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting)setOn(index(entry.target));
      // Scrolled back above the first section: return to the resting state.
      else if(entry.target===sections[0]&&entry.boundingClientRect.top>0)setOn(initial);
    }),{rootMargin:'-45% 0px -55% 0px'});
    sections.forEach(section=>observer.observe(section));
    return()=>observer.disconnect();
  },[id,key,initial]);
  const go=(event:React.MouseEvent,n:number)=>{
    event.preventDefault();
    document.getElementById(anchor(id,n))?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  };
  return <nav className="pg-nav" aria-label="On this page">{labels.map((label,n)=><a key={label} href={`#${anchor(id,to[n])}`} data-on={to[n]===on?'true':undefined} aria-current={to[n]===on&&to.indexOf(to[n])===n?'true':undefined} onClick={event=>go(event,to[n])}>{label}</a>)}</nav>;
}

/** A filled symbol painted with the site's icon gradient by the shared Features Overview rule (sportsbook-feature-icons.css). */
export const FeatureIcon=({name,className=''}:{name:string;className?:string})=><svg className={`tp-icon tp-soft-icon ${className}`} viewBox="0 0 256 256" aria-hidden="true" data-icon-name="app-feature" style={{'--feature-icon':`url(/mobile-app/icons/${name}.png)`} as CSSProperties}/>;
