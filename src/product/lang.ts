// Product pages' language, one for all of them (Boris, 22.12): the choice is kept in localStorage, so the other pages open in
// it and those already open in other tabs switch at once. English by default. The address shows ?lang=ru while the page is
// Russian, so a copied link opens in Russian; a followed link with ?lang=ru or ?lang=en sets the language for every page.
// The switch sits in the footer's bottom row, beside the font switch (shared/font-trial.ts); choosing the other language
// reloads the page and returns to the same relative place.
import './lang.css';

export type Lang='en'|'ru';
const LANGS:Lang[]=['en','ru'];
const KEY='altenar-lang',SCROLL_KEY='product-lang-scroll';
const known=(value:string|null):Lang|null=>LANGS.find(lang=>lang===value)??null;
// Storage can be blocked (private windows): the address alone sets the language then.
const stored=()=>{try{return known(localStorage.getItem(KEY));}catch{return null;}};
const store=(lang:Lang)=>{try{localStorage.setItem(KEY,lang);}catch{/* the address keeps it */}};
/** This page's address in the language: ?lang=ru, or no lang for English. */
const address=(lang:Lang)=>{
  const url=new URL(location.href);
  if(lang==='en')url.searchParams.delete('lang');else url.searchParams.set('lang',lang);
  return url;
};

function initial():Lang{
  const asked=known(new URLSearchParams(location.search).get('lang')),kept=stored();
  // Back, forward and reload return to an address written before the last switch: the kept choice wins there.
  const type=(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined)?.type;
  return (type==='navigate'||!kept?asked??kept:kept)??'en';
}
export const LANG:Lang=initial();
document.documentElement.lang=LANG;
if(stored()!==LANG)store(LANG);
if(new URLSearchParams(location.search).get('lang')!==(LANG==='en'?null:LANG))history.replaceState(history.state,'',address(LANG));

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
  store(lang);
  location.replace(address(lang));
}
// The language chosen on another page: an open tab follows at once, a page restored by Back as it comes back.
const follow=()=>{const kept=stored();if(kept)choose(kept);};
addEventListener('storage',event=>{if(event.key===KEY)follow();});
addEventListener('pageshow',event=>{if(event.persisted)follow();});

/**
 * EN / RU in the footer's bottom row: a switch like the font switch beside it (Boris, 21.12), EN on the left, RU on the right,
 * the current language in white. The switches share one slot under the copyright with the font switch, which font-trial.ts
 * mounts on its own; the footer can be rebuilt, so the slot is found again and the font switch taken into it.
 */
export function mountLangSwitch(){
  const group=document.createElement('button');
  group.type='button';group.className='footer-lang';group.setAttribute('role','switch');
  group.setAttribute('aria-label','Русский');group.setAttribute('aria-checked',String(LANG==='ru'));
  group.innerHTML=LANGS.map(lang=>`<span class="footer-lang__label" lang="${lang}">${lang.toUpperCase()}</span>`).join('<span class="footer-lang__track" aria-hidden="true"><span></span></span>');
  // The knob slides over before the page reloads in the other language.
  group.addEventListener('click',()=>{
    const next:Lang=LANG==='ru'?'en':'ru';
    group.setAttribute('aria-checked',String(next==='ru'));
    setTimeout(()=>choose(next),180);
  });
  const slot=document.createElement('div');slot.className='footer-switches';slot.append(group);
  const mount=()=>{
    const bottom=document.querySelector('[data-shared-footer] [data-name="footer__bottom"]'),socials=bottom?.querySelector(':scope>.premium-footer-socials');
    if(!bottom||!socials)return;
    if(slot.parentElement!==bottom)bottom.insertBefore(slot,socials);
    const font=bottom.querySelector<HTMLElement>(':scope>[data-font-trial-toggle]');
    if(font)slot.prepend(font);
  };
  mount();
  new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
}
