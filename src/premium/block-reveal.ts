import './block-reveal.css';

// Blocks of Home that are not text (cards, panels, lists, the form) enter the
// first time their group scrolls into view, in the manner of walrus.xyz: each
// fades in while rising 30px over 1s, the first .3s after the group arrives
// and the rest .2s apart. Texts and headings have their own entrance
// (text-motion.ts); the cards under the hero (stats-motion.ts) and the News
// cards (news-motion.ts) have theirs.
// The rise uses the `translate` property, so it never fights the transforms
// other controllers put on the same elements. A group already on screen when
// this starts is left as it is. Off for reduced motion.
type Group=[group:string,items:string];
/** The footer, shared by every page: wordmark, link columns, logos and the bottom lines, one after another. */
export const FOOTER_GROUP:Group=['[data-shared-footer]','.premium-footer-wordmark,[data-name="footer__column"],[data-name="footer__logos-row"],[data-name="footer__logos-row"]~*'];
const GROUPS:Group[]=[
  ['[data-name="section-partners"]','[data-name="partners / scroll viewport"],.partner-details'],
  // On desktop the Solutions stack, heading and list enter by scroll (turnkey-stack.ts).
  ...(matchMedia('(max-width:1023px)').matches?[['[data-name="section-solutions"]','.section-heading,.solutions-content'] as Group]:[]),
  ['[data-name="section-benefits"]','[data-name="benefits__arrows"],[data-name="benefit-card"]'],
  ['[data-name="markets__body"]','[data-name="markets/map"],[data-name="markets__sidebar"],[data-name="markets/country-card"]'],
  ['[data-name="cases__header"]','[data-name="cases__controls"]'],
  ['[data-name="section-news__header"]','[data-name="news__arrows"]'],
  ['.cases-viewport','[data-name="cases__slide"]'],
  ['[data-name="awards__list"]','[data-name="awards__row"]'],
  ['[data-name="faq__list"]','[data-name="faq__list"]>*'],
  ['[data-name="contact__panel"]','[data-name="contact__form"]'],
  FOOTER_GROUP,
];
const STEP=.2,FIRST=.3,LAST=6;

/** First entrance on scroll for the given groups (also used by the product pages for blocks their own reveals do not cover). */
export function revealGroups(groups:Group[]){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return()=>{};
  const observers:IntersectionObserver[]=[],timers:number[]=[],hidden:HTMLElement[]=[];
  const clear=(el:HTMLElement)=>{delete el.dataset.blockReveal;el.style.removeProperty('--reveal-delay');};
  groups.forEach(([groupSelector,itemSelector])=>{
    const group=document.querySelector<HTMLElement>(groupSelector);
    if(!group||group.getBoundingClientRect().top<innerHeight)return;
    const items=Array.from(group.querySelectorAll<HTMLElement>(itemSelector));
    if(group.matches(itemSelector))items.unshift(group);
    items.forEach((el,i)=>{el.dataset.blockReveal='wait';el.style.setProperty('--reveal-delay',`${FIRST+Math.min(i,LAST)*STEP}s`);hidden.push(el);});
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      observer.disconnect();
      items.forEach((el,i)=>{el.dataset.blockReveal='in';timers.push(window.setTimeout(()=>clear(el),(FIRST+Math.min(i,LAST)*STEP+1.1)*1000));});
    },{rootMargin:'0px 0px -20% 0px'});
    observer.observe(group);observers.push(observer);
  });
  return()=>{observers.forEach(observer=>observer.disconnect());timers.forEach(clearTimeout);hidden.forEach(clear);};
}

// The page's own controllers build some of these blocks; they are done when
// the root gets `ready` (main.tsx).
export function setupBlockReveal(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return()=>{};
  const root=document.documentElement;
  let dispose=()=>{};
  if(root.classList.contains('ready')){dispose=revealGroups(GROUPS);return()=>dispose();}
  const watch=new MutationObserver(()=>{if(root.classList.contains('ready')){watch.disconnect();dispose=revealGroups(GROUPS);}});
  watch.observe(root,{attributes:true,attributeFilter:['class']});
  return()=>{watch.disconnect();dispose();};
}
