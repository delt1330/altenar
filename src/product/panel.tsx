// Parts of a live panel (Boris 22.12: his «Bento blocks», Dark): what the card visuals (card-visuals.tsx) and the integration visuals
// (integration.tsx of each product page) are made of. A visual plays while it is on screen, one card after another; what the
// visitor points at holds for a while. With reduced motion it stands still. Styles: panel.css.
// Text uses b, i, em, s and small: the glow theme paints p, span and li white with !important.
import React,{useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {BALLS} from './balls';
import './panel.css';

export const css=(vars:Record<string,string|number>)=>vars as CSSProperties;
export const on=(value:boolean)=>value?'':undefined;
export const range=(n:number)=>Array.from({length:n},(_,i)=>i);

/** Whether at least 40% of the visual is on screen. */
export function useSeen(ref:React.RefObject<HTMLDivElement|null>){
  const [seen,setSeen]=useState(false);
  useEffect(()=>{
    const el=ref.current;if(!el)return;
    const io=new IntersectionObserver(([entry])=>setSeen(entry.isIntersecting&&entry.intersectionRatio>=.4),{threshold:[0,.4]});
    io.observe(el);return()=>io.disconnect();
  },[]);
  return seen;
}
/** The steps of a visual: ms(step) is how long each lasts; turn delays the first, so that cards move one after another;
 *  pick(step) shows a step the visitor chose and holds it. */
const HOLD=5000;
export function usePlay(count:number,ms:(step:number)=>number,turn=0,still=0){
  const ref=useRef<HTMLDivElement>(null),held=useRef(false),first=useRef(true);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step,setStep]=useState(reduced?still:0),[nudge,setNudge]=useState(0),seen=useSeen(ref);
  useEffect(()=>{
    if(!seen||reduced)return;
    const wait=held.current?HOLD:ms(step)+(first.current?turn*700:0);held.current=false;
    const timer=window.setTimeout(()=>{first.current=false;setStep(s=>(s+1)%count);},wait);
    return()=>clearTimeout(timer);
  },[seen,step,nudge]);
  return {ref,step,pick:(next:number)=>{if(next===step&&held.current)return;held.current=true;setStep(next);setNudge(n=>n+1);}};
}
/** The segmented switch; with pick it answers the pointer. */
export const Segments=({items,active,pick}:{items:ReactNode[];active:number;pick?:(i:number)=>void})=><div className="cv-segments">{items.map((item,i)=><b key={i} data-on={on(i===active)} data-pick={pick&&''} onPointerEnter={pick&&(()=>pick(i))}>{item}</b>)}</div>;
/** A line of a panel: its name, then a value or a switch; hot marks what has just changed. */
export const Row=({name,children,hot}:{name:string;children:ReactNode;hot?:boolean})=><div className="cv-row" data-hot={on(!!hot)}><b>{name}</b>{children}</div>;
export const Switch=({value}:{value:boolean})=><i className="cv-switch" data-on={on(value)}/>;
/** Not here yet (+) or in place (a tick on blue). */
export const Mark=({value}:{value:boolean})=><i className="cv-mark" data-on={on(value)}/>;
/** What the panel is and, on the right, its state: a dot (white by default) and a word. */
export const HeadLine=({name,state,tone}:{name:ReactNode;state?:string;tone?:'alert'|'busy'})=><div className="cv-head">{name}{state&&<em data-tone={tone}><i/>{state}</em>}</div>;
export const Ball=({sport}:{sport:number})=><svg className="cv-ball" viewBox="0 0 64 64">{BALLS[sport][1]}</svg>;
/** An icon (symbol(), PHONE_ICON, WEB_ICON of blocks.tsx): a mask painted with the text colour. */
export const Glyph=({icon}:{icon:string})=><i className="cv-glyph" style={css({'--icon':icon})}/>;
/** The bar of a browser window with its address, and what stands at its end. */
export const Url=({children,end}:{children:ReactNode;end?:ReactNode})=><div className="cv-url"><i/><i/><i/><small>{children}</small>{end}</div>;
/** The live minute. */
export const Live=({children}:{children:ReactNode})=><em className="cv-minute"><i className="cv-live"/>{children}</em>;
/** Three prices; on is the one in blue. */
export const Odds=({items,at=-1}:{items:string[];at?:number})=><div className="cv-odds">{items.map((item,i)=><b key={i} data-on={on(i===at)}><em key={item}>{item}</em></b>)}</div>;
/** An empty place on a page (+) that takes a ready widget: it lands tinted blue, then takes the page's grey. */
export const Slot=({filled,children,className=''}:{filled:boolean;children:ReactNode;className?:string})=><div className={`cv-slot ${className}`} data-on={on(filled)}><small>+</small><div>{children}</div></div>;
