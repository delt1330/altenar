// Layout variants of the Gaming Platform page for review, switched with ?layout=1…2 (2, the current one, by default).
// Temporary: once one is chosen, keep its markup and delete the rest together with the switch.
//   1  first version (first-version.tsx)
//   2  Mobile App blocks (main.tsx)
import React from 'react';
import './layouts.css';

const NAMES=['','First version','Mobile App blocks'];
const CURRENT=2;
const SCROLL_KEY='gaming-platform-layout-scroll';
const requested=Number(new URLSearchParams(location.search).get('layout'));
export const LAYOUT=Number.isInteger(requested)&&requested>0&&requested<NAMES.length?requested:CURRENT;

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
  if(layout!==CURRENT)url.searchParams.set('layout',String(layout));else url.searchParams.delete('layout');
  location.assign(url);
}

export const LayoutSwitch=()=><div className="lx-switch" role="group" aria-label="Layout variant">
  {NAMES.map((name,i)=>i>0&&<button key={name} type="button" title={name} aria-label={name} aria-pressed={i===LAYOUT} onClick={()=>choose(i)}>{i}</button>)}
  <span>{NAMES[LAYOUT]}</span>
</div>;
