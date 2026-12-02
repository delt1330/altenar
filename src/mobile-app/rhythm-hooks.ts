// Behaviour shared by the blocks of layout 14 (rhythm.tsx): one live element per section.
// Every hook stands still under prefers-reduced-motion and leaves all content reachable.
import {useEffect,useRef,useState,type RefObject} from 'react';

export const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pinned stages need room and motion: wide enough, tall enough, and the reader has not asked for less motion. */
const PIN_QUERY='(min-width:1000px) and (min-height:780px) and (prefers-reduced-motion:no-preference)';
export function usePinMode(){
  const [on,setOn]=useState(()=>matchMedia(PIN_QUERY).matches);
  useEffect(()=>{
    const query=matchMedia(PIN_QUERY),sync=()=>setOn(query.matches);
    query.addEventListener('change',sync);
    return()=>query.removeEventListener('change',sync);
  },[]);
  return on;
}

/**
 * A tall section with a sticky stage: reports how far the viewport has travelled through it, 0…1,
 * eased frame by frame so the stage keeps moving a moment after the wheel stops.
 * `apply` writes styles directly — no React render per frame. While disabled it is called once
 * with null so the block can drop what it wrote and fall back to its static layout.
 */
export function usePinnedProgress(section:RefObject<HTMLElement|null>,apply:(progress:number|null)=>void,enabled=true){
  const latest=useRef(apply);latest.current=apply;
  useEffect(()=>{
    const el=section.current;if(!el)return;
    if(!enabled){latest.current(null);return;}
    let current=-1,target=0,frame=0;
    const tick=()=>{
      frame=0;
      current=current<0?target:current+(target-current)*.3;
      if(Math.abs(target-current)<.002)current=target;
      latest.current(current);
      if(current!==target)frame=requestAnimationFrame(tick);
    };
    const measure=()=>{
      const range=el.offsetHeight-innerHeight;
      target=range>0?Math.min(Math.max(-el.getBoundingClientRect().top,0),range)/range:0;
      if(!frame)frame=requestAnimationFrame(tick);
    };
    measure();
    addEventListener('scroll',measure,{passive:true});addEventListener('resize',measure);
    return()=>{removeEventListener('scroll',measure);removeEventListener('resize',measure);cancelAnimationFrame(frame);};
  },[section,enabled]);
}

/** Scroll the page so that a pinned section shows step `index` of `count`. */
export function scrollToStep(section:HTMLElement,index:number,count:number){
  const range=section.offsetHeight-innerHeight,top=section.getBoundingClientRect().top+scrollY;
  scrollTo({top:Math.round(top+range*(count>1?index/(count-1):0)),behavior:reducedMotion()?'instant':'smooth'});
}

/**
 * Stacked rows: the row whose centre is nearest `at` (fraction of viewport height) is active;
 * a row under the pointer or holding focus wins while it does.
 */
export function useNearestRow(list:RefObject<HTMLElement|null>,at=.42){
  const [active,setActive]=useState(0),held=useRef(-1);
  useEffect(()=>{
    const el=list.current;if(!el)return;
    const rows=[...el.children] as HTMLElement[];
    let frame=0;
    const pick=()=>{
      frame=0;if(held.current>=0)return;
      const box=el.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight)return;
      const line=innerHeight*at;let best=0,distance=Infinity;
      rows.forEach((row,i)=>{const r=row.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-line);if(d<distance){distance=d;best=i;}});
      setActive(best);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(pick);};
    pick();
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
    return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);cancelAnimationFrame(frame);};
  },[list,at]);
  const hold=(index:number)=>{held.current=index;setActive(index);};
  const release=()=>{held.current=-1;};
  return {active,hold,release};
}

/**
 * A list that advances by itself while it is on screen. Hover, focus or a click hold it on the chosen
 * row; it resumes when the pointer and focus leave. Stands still under reduced motion.
 */
export function useAutoAdvance(host:RefObject<HTMLElement|null>,count:number,ms=3800){
  const [active,setActive]=useState(0),[running,setRunning]=useState(false),held=useRef(false),visible=useRef(false);
  useEffect(()=>{
    const el=host.current;if(!el||count<2||reducedMotion())return;
    const sync=()=>setRunning(visible.current&&!held.current&&!document.hidden);
    const observer=new IntersectionObserver(([entry])=>{visible.current=entry.isIntersecting;sync();},{threshold:.25});
    observer.observe(el);
    document.addEventListener('visibilitychange',sync);
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);};
  },[host,count]);
  useEffect(()=>{
    if(!running)return;
    const timer=setInterval(()=>setActive(index=>(index+1)%count),ms);
    return()=>clearInterval(timer);
  },[running,count,ms]);
  const hold=(index:number)=>{held.current=true;setRunning(false);setActive(index);};
  const release=()=>{held.current=false;setRunning(visible.current&&!document.hidden&&!reducedMotion());};
  return {active,running,hold,release};
}
