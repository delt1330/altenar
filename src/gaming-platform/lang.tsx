// Page language: English by default, Russian with ?lang=ru. The switch in the corner reloads the page in the
// other language and returns to the same relative place.
import React from 'react';
import './lang.css';

export type Lang='en'|'ru';
const LANGS:Lang[]=['en','ru'];
const SCROLL_KEY='gaming-platform-lang-scroll';
const requested=new URLSearchParams(location.search).get('lang');
export const LANG:Lang=requested==='ru'?'ru':'en';
document.documentElement.lang=LANG;

/** The copy in the page's language: t('English', 'Русский'). */
export const t=(en:string,ru:string)=>LANG==='ru'?ru:en;

/** After a switch the page reloads; return to the same relative place. */
export function restoreScroll(){
  const at=Number(sessionStorage.getItem(SCROLL_KEY));
  sessionStorage.removeItem(SCROLL_KEY);
  if(at>0)requestAnimationFrame(()=>scrollTo({top:at*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'}));
}

function choose(lang:Lang){
  if(lang===LANG)return;
  const range=document.documentElement.scrollHeight-innerHeight;
  sessionStorage.setItem(SCROLL_KEY,String(range>0?scrollY/range:0));
  const url=new URL(location.href);
  if(lang==='en')url.searchParams.delete('lang');else url.searchParams.set('lang',lang);
  location.assign(url);
}

export const LangSwitch=()=><div className="lang-switch" role="group" aria-label={t('Language','Язык')}>
  {LANGS.map(lang=><button key={lang} type="button" lang={lang} aria-label={lang==='en'?'English':'Русский'} aria-pressed={lang===LANG} onClick={()=>choose(lang)}>{lang.toUpperCase()}</button>)}
</div>;
