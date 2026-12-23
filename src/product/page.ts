// Product page start-up, the same on every product and solution page built from blocks.tsx: header, footer and language
// switch, smooth scroll and the page glow, buttons, Client cases, the stepped and rising sections, entrances.
// The page renders its blocks; this wires them once they are in the DOM (call it from useLayoutEffect).
import {setupCases,node} from '../sections';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountHeroLayers,mountScrollSteps,mountEntrances,mountBlockReveal,fitPhoneStage,mountPlatformSteps,mountAccordionStack,mountLeadStack,mountCodeBackdrop} from './kit';
import {mountLangSwitch,restoreScroll} from './lang';
import {softenBorders} from '../shared/border-opacity';
import {setupSmoothScroll} from '../premium/smooth-scroll';
import {revealGroups,FOOTER_GROUP} from '../premium/block-reveal';
import {mountFooter} from '../shared/footer';
import {mountSplitButtons,prepareSplitButtons} from '../shared/split-button';
import {mountNavigation} from '../shared/navigation';
import {mountMonoType} from '../shared/mono-type';
import {mountHeadingPeriods} from '../shared/heading-periods';
import {mountCornerSmoothing} from '../shared/corner-smoothing';
import {mountContactDock} from '../shared/contact-dock';
import {mountReview} from '../review';
import {fitToolsStage} from '../shared/tools-stage';
import {mountSectionGlows} from '../shared/sportsbook-glows';
import {mountEcosystemGlow} from '../shared/ecosystem-glow';
import {mountArrowRollover} from '../shared/arrows';

export const CONTACT='#contact-sales';

export type ProductPageOptions={
  /** Client cases: the heading (HTML, the accent in .premium-gradient), the eyebrow above it, how many cases.
   *  One case stands centred without carousel controls (cases.css, data-cases-layout="single"). A page may have none. */
  cases?:{title:string;eyebrow?:string;count?:number;
    /** The case to show, by slug (cases.json). Behind its logo stands the case's own photo (cases.json), unless `picture` gives another. */
    slug?:string;picture?:string;
    /** Tags for a case on this page instead of the shared ones, by slug (cases.json). */
    tags?:Record<string,string[]>};
  /** Hero backdrop: Turnkey's shader glow (Figma 9786:64332) over the code glow. */
  ecosystemGlow?:boolean;
  /** The page has an EN/RU version: the switch goes in the footer. */
  languages?:boolean;
};

/** Client cases: Home's carousel, its heading set by the page. */
function mountCases(caseOptions:NonNullable<ProductPageOptions['cases']>){
  const cases=node('4011:41475')!,count=caseOptions.count??1;
  if(count===1)cases.dataset.casesLayout='single';
  cases.querySelectorAll('[data-name="case__shapes"]').forEach(el=>el.remove());
  const heading=cases.querySelectorAll<HTMLElement>('[data-name="cases__heading"]>p');
  if(caseOptions.eyebrow&&heading[0])heading[0].textContent=caseOptions.eyebrow;
  heading[1].innerHTML=caseOptions.title;heading[1].classList.add('premium-heading');
  setupCases({limit:count,pick:caseOptions.slug?[caseOptions.slug]:undefined,picture:caseOptions.picture??'photo'});
  Object.entries(caseOptions.tags??{}).forEach(([slug,tags])=>cases.querySelector(`[data-case-slug="${slug}"] .case-card__tags`)?.replaceChildren(...tags.map(text=>{const tag=document.createElement('span');tag.className='case-card__tag';tag.textContent=text;return tag;})));
  if(count===1)cases.querySelectorAll('[data-name="cases__controls"],[data-name="pagination__dot"]').forEach(el=>el.remove());
  // View all cases: Home's text button (cases.css styles it as .slant-button, set on Home by setupButtonStates).
  else{
    cases.querySelectorAll('[data-name="cases__controls"] [data-name="button__plate"]').forEach(plate=>plate.parentElement!.classList.add('slant-button'));
    // The arrows' glyph rolls over on hover, as on Home (rollover.ts); until then the icon stays hidden.
    cases.querySelectorAll<HTMLElement>('.nav-arrow').forEach(arrow=>{const icon=arrow.querySelector<HTMLElement>('[data-name="button__icon"]');if(icon)mountArrowRollover(arrow,arrow,arrow.dataset.direction==='prev'?'prev':'next',icon);});
  }
}

export function mountProductPage({cases:caseOptions,ecosystemGlow,languages}:ProductPageOptions){
  const root=document.querySelector<HTMLElement>('.premium-page')!;
  const nav=root.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]')!,footer=root.querySelector<HTMLElement>('[data-name="footer--window"]')!;
  const main=root.querySelector<HTMLElement>('.tp-main')!,hero=main.querySelector<HTMLElement>('.tp-hero')!;
  root.querySelector('.pp-after-faq')!.nextElementSibling!.id=CONTACT.slice(1);
  prepareNavbar(nav);
  mountFooter(footer);
  if(languages)mountLangSwitch();
  // Home's smooth wheel scroll; started before the page glow, which follows it.
  setupSmoothScroll();
  const background=mountPageGlow();
  mountHeroBackdrop(hero,background);
  if(ecosystemGlow)mountEcosystemGlow(hero);
  mountSectionGlows({needShell:false});
  mountNavigation();

  // Buttons: Home's split button, Turnkey's hero look; the first of each row is the gradient primary.
  const go=(selector:string)=>document.querySelector(selector)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  if(caseOptions)mountCases(caseOptions);
  // Cards and rows that are one link: the glyph of their slanted arrow rolls over (ArrowSlant, events.tsx).
  main.querySelectorAll<HTMLElement>('.arrow-slant').forEach(arrow=>{const icon=arrow.querySelector<HTMLElement>('[data-name="button__icon"]'),link=arrow.closest<HTMLElement>('[data-arrow-host]');if(icon&&link)mountArrowRollover(arrow,link,'next',icon);});
  prepareSplitButtons(root);
  root.querySelectorAll<HTMLElement>('.pp-cta').forEach(slot=>{
    const button=slot.firstElementChild as HTMLElement;
    button.removeAttribute('id');button.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    button.classList.add('tp-original-cta');if(slot.dataset.primary)button.classList.add('premium-primary');else button.dataset.splitVariant='light';
    button.setAttribute('role','button');button.tabIndex=0;
    const run=()=>go(slot.dataset.target!);
    button.addEventListener('click',run);
    button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run();}});
  });
  // A split button drawn inside a card that is one link (SplitFace): glass at rest, the primary one over it on hover.
  root.querySelectorAll<HTMLElement>('.pp-split-face').forEach(face=>{
    const button=face.firstElementChild as HTMLElement;
    [button,...button.querySelectorAll('[id]')].forEach(el=>el.removeAttribute('id'));
    if(face.dataset.tone==='glass')button.dataset.splitVariant='glass';else button.classList.add('tp-original-cta','premium-primary');
  });
  // Links to a place on this page (linkTo, controls.tsx) scroll as the buttons do.
  main.querySelectorAll<HTMLAnchorElement>('[data-scroll-to]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();go(link.hash);}));
  root.querySelector(CONTACT)?.querySelectorAll<HTMLElement>('[data-name="button-split__label"]').forEach(label=>label.parentElement!.classList.add('premium-primary'));
  nav.querySelectorAll<HTMLElement>('[data-name="navbar__cta"]').forEach(cta=>{cta.setAttribute('role','button');cta.tabIndex=0;cta.addEventListener('click',()=>go(CONTACT));});

  main.querySelectorAll<HTMLElement>('.rd-tools').forEach(mountScrollSteps);
  main.querySelectorAll<HTMLElement>('.rd-tools .rd-sticky').forEach(fitToolsStage);
  main.querySelectorAll<HTMLElement>('.rd-tools[data-art-fit="phone"]').forEach(fitPhoneStage);
  main.querySelectorAll<HTMLElement>('.pp-steps').forEach(mountPlatformSteps);
  main.querySelectorAll<HTMLElement>('.pp-accordion[data-art="stack"]').forEach(mountAccordionStack);
  main.querySelectorAll<HTMLElement>('.pp-leads__list').forEach(mountLeadStack);
  hero.querySelectorAll<HTMLElement>('.pp-code').forEach(mountCodeBackdrop);
  // The hero enters line by line; every block after it glides in whole as it scrolls into view.
  // Blocks with their own motion (pinned stepper, sticky stack, scrolled rows) enter part by part instead
  // ([data-entrance-own]): a whole-block fade would override their panels' states and their glass.
  // The footer enters part by part as on Home.
  revealGroups([FOOTER_GROUP]);
  mountEntrances(hero);
  mountHeroLayers(hero);
  const own=[...main.querySelectorAll<HTMLElement>('[data-entrance-own]')];
  own.forEach(mountEntrances);
  mountBlockReveal([...main.children,...main.parentElement!.children].filter((el):el is HTMLElement=>el instanceof HTMLElement&&el!==main&&el!==hero&&!own.includes(el)&&el.offsetHeight>0));
  // Test: Liquid Glass with ?glisse; the library loads only then.
  if(new URLSearchParams(location.search).has('glisse'))import('../shared/glisse').then(m=>m.whenGlassReady());
  mountMonoType();mountHeadingPeriods();mountCornerSmoothing();softenBorders();mountReview();
  document.fonts.ready.then(()=>{mountContactDock();mountSplitButtons();document.documentElement.classList.add('ready');if(languages)restoreScroll();});
}
