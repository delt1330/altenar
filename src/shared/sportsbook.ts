import './font-trial';
import {softenBorders} from './border-opacity';
import {mountFooter} from './footer';
import {createContactSection} from './contact';
import {createFaqItem} from './faq';
import {mountSplitButtons} from './split-button';
import './controls.css';
import './sportsbook-feature-icons.css';
import {mountSectionGlows} from './sportsbook-glows';
import {mountNavigation} from './navigation';
import './navigation.css';
import './typography.css';
import './responsive.css';
import {mountMonoType} from './mono-type';
import {mountHeadingPeriods} from './heading-periods';
import {mountCornerSmoothing} from './corner-smoothing';
import {mountReview} from '../review';
import {mountContactDock} from './contact-dock';
import {softHeading,softDelays,mountSoftTitles} from './soft-heading';
mountMonoType();mountCornerSmoothing();mountReview();mountHeadingPeriods();
// The nav, Contact and Footer are mounted by the Turnkey bundle; the dock waits for them.
if(!mountContactDock()){const dockWait=new MutationObserver(()=>{if(mountContactDock())dockWait.disconnect();});dockWait.observe(document.body,{childList:true,subtree:true});}

// softHeading/softDelays: Home's hero entrance for headings, used by the Turnkey entrance script.
window.AltenarUI = {mountNavigation,mountSplitButtons,createFaqItem,createContactSection,mountFooter,softHeading,softDelays};

// Load the portable export after shared component APIs are registered.
const turnkey = document.createElement('script');
turnkey.type = 'module';
turnkey.src = '/_turnkey/assets/turnkey-contained-art-20261104.js';
document.head.append(turnkey);

import './sportsbook-local-cards.css';
import {risePanels} from './panel-rise';
import './sportsbook-platform.css';
import './sportsbook-platform-icons.css';
import './sportsbook-mobile.css';
import './hero-proof.css';
import {fitToolsStage as fitToolsStageTo} from './tools-stage';
// Test: Liquid Glass with ?glisse; the library loads only then.
if(new URLSearchParams(location.search).has('glisse'))import('./glisse').then(m=>m.whenGlassReady());
// The export mounts asynchronously; attach once the requested section exists.
const mountLocalCards = () => {
  const list = document.querySelector<HTMLElement>('.tp-local-reference-card .tp-disclosure-list');
  if (!list) return false;
  const cards = Array.from(list.querySelectorAll<HTMLElement>('.tp-disclosure'));
  if (!cards.length) return false;
  list.style.setProperty('backdrop-filter', 'none', 'important');
  list.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
  cards.forEach(card => {
    card.style.setProperty('backdrop-filter', 'blur(20px)', 'important');
    card.style.setProperty('-webkit-backdrop-filter', 'blur(20px)', 'important');
  });
  risePanels(list, cards);
  return true;
};
if (!mountLocalCards()) {
  const observer = new MutationObserver(() => {if (mountLocalCards()) observer.disconnect();});
  observer.observe(document.documentElement, {childList:true,subtree:true});
}

// Apply page-specific changes as soon as the portable export has mounted.
const applyTurnkeyChanges = () => {
  const hero = document.querySelector<HTMLImageElement>('.tp-hero-art img');
  const faq = document.querySelector<HTMLElement>('[data-name="section-faq"]');
  if (!hero || !faq) return false;
  hero.src = '/_turnkey/premium-media/turnkey/platform-user.webp';
  faq.remove();
  return true;
};
if (!applyTurnkeyChanges()) {
  const observer = new MutationObserver(() => {if (applyTurnkeyChanges()) observer.disconnect();});
  observer.observe(document.documentElement, {childList:true,subtree:true});
}

softenBorders();

// The bundle creates the page's dynamic gradient with its own colours; give it the shared set once it exists.
import {GLOW_COLORS} from './glow-colors';
{
  type Glow={setColors(colors:string[]):unknown};
  const page=window as unknown as {altenarPrototypeGlow?:Glow};
  let painted:Glow|undefined;
  const paint=()=>{const glow=page.altenarPrototypeGlow;if(glow&&glow!==painted){painted=glow;glow.setColors(GLOW_COLORS);}};
  paint();new MutationObserver(paint).observe(document.documentElement,{childList:true,subtree:true});
}

// Figma 9786:64332: the glow backdrop under the hero text and under the ALL YOU NEED stage. The bundle mounts both later.
import {mountEcosystemGlow} from './ecosystem-glow';
const mountEcosystemGlows=()=>document.querySelectorAll<HTMLElement>('.tp-main .tp-hero,.rd-tools .rd-sticky').forEach(mountEcosystemGlow);
mountEcosystemGlows();
new MutationObserver(mountEcosystemGlows).observe(document.documentElement,{childList:true,subtree:true});

// Features Overview: switch between the accepted icons and the previous set. The bundle may re-render the panel, so keep watching.
import {mountFeatureIconCompare} from './feature-icon-compare';
mountFeatureIconCompare();
new MutationObserver(()=>{mountFeatureIconCompare();}).observe(document.documentElement,{childList:true,subtree:true});

// Section glows need the bundle's sections and #glow-background, both mounted asynchronously.
if (!mountSectionGlows()) {
  const glowObserver = new MutationObserver(() => {if (mountSectionGlows()) glowObserver.disconnect();});
  glowObserver.observe(document.documentElement, {childList:true,subtree:true});
}

// The portable page mounts asynchronously; keep the five Figma illustrations
// mounted so switching between platform steps is immediate.
const mountPlatformIllustrations = () => {
  const section = document.querySelector<HTMLElement>('.tp-platform');
  const placeholder = section?.querySelector<HTMLElement>('.rd-placeholder');
  const buttons = section?.querySelectorAll<HTMLButtonElement>('.tp-disclosure button[data-step]');
  if (!placeholder || !buttons || buttons.length !== 5) return false;
  placeholder.classList.add('tp-platform-illustrations');
  // Art per step. 03 (bet list) and 04 (bonus campaigns) are swapped so loyalty shows the bonus
  // campaigns and protection the bet list (Boris, 19.12; /Turnkey/ the same).
  const art = ['01', '02', '04', '03', '05'];
  for (let i = 0; i < buttons.length; i++) {
    const img = document.createElement('img');
    img.src = `/_turnkey/premium-media/features/${art[i]}.svg`;
    img.alt = '';
    img.loading = 'eager';
    img.decoding = 'async';
    img.hidden = true;
    placeholder.append(img);
  }
  const images = Array.from(placeholder.querySelectorAll<HTMLImageElement>('img'));
  const update = () => {
    const selected = Array.from(buttons).findIndex(button => button.getAttribute('aria-expanded') === 'true');
    images.forEach((image, index) => { image.hidden = index !== selected; });
  };
  const observer = new MutationObserver(update);
  buttons.forEach(button => observer.observe(button, {attributes:true,attributeFilter:['aria-expanded']}));
  update();
  return true;
};
if (!mountPlatformIllustrations()) {
  const observer = new MutationObserver(() => { if (mountPlatformIllustrations()) observer.disconnect(); });
  observer.observe(document.documentElement, {childList:true,subtree:true});
}

// Tools on tablets and phones: the pinned stage must fit the screen (tools-stage.ts).
const fitToolsStage = () => {
  const stage = document.querySelector<HTMLElement>('.rd-tools .rd-sticky');
  return !!stage && fitToolsStageTo(stage);
};
if (!fitToolsStage()) {
  const observer = new MutationObserver(() => { if (fitToolsStage()) observer.disconnect(); });
  observer.observe(document.documentElement, {childList:true,subtree:true});
}

// Client cases from Home (SectionCases + setupCases), one case only, between the page and Contact.
// The single-case variant (data-cases-layout="single", cases.css) centres the heading over the card.
import {createElement} from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {SectionCases} from '../Design';
import {setupCases} from '../sections';
import {prepareSplitButtons} from './split-button';
import './cases.css';
import './card-pattern.css';
import {setupSmoothScroll} from '../premium/smooth-scroll';
import {revealGroups,FOOTER_GROUP} from '../premium/block-reveal';
// Home's smooth wheel scroll.
setupSmoothScroll();
const mountCases = () => {
  const main = document.querySelector<HTMLElement>('.tp-main');
  if (!main?.nextElementSibling) return false;
  if (document.querySelector('[data-cases-layout]')) return true;
  // Rendered off-page, then placed as a direct child of .premium-foreground, where the glow theme styles sections.
  const host = document.createElement('div');
  flushSync(() => createRoot(host).render(createElement(SectionCases, {className: 'd44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71'})));
  const section = host.firstElementChild as HTMLElement;
  section.dataset.casesLayout = 'single';
  main.after(section);
  section.querySelectorAll('[data-name="case__shapes"]').forEach(el => el.remove());
  const title = section.querySelectorAll<HTMLElement>('[data-name="cases__heading"]>p')[1];
  title.innerHTML = 'Client <span class="premium-gradient" data-gradient-filled="true">cases</span>';
  title.classList.add('premium-heading');
  setupCases({limit: 1});
  // One case: no carousel controls or progress.
  section.querySelectorAll('[data-name="cases__controls"],[data-name="pagination__dot"]').forEach(el => el.remove());
  prepareSplitButtons(section);
  document.fonts.ready.then(() => mountSplitButtons(section));
  // Home's first entrance on scroll for the blocks the Turnkey entrance script does not cover: the case and the footer.
  revealGroups([['[data-cases-layout]','[data-name="cases__slide"]'],FOOTER_GROUP]);
  // Titles the Turnkey entrance script does not cover: Client cases, Contact, ALL YOU NEED.
  document.fonts.ready.then(()=>document.querySelectorAll<HTMLElement>('[data-cases-layout] [data-name="cases__header"],.premium-contact,.rd-tools .rd-sticky>header').forEach(mountSoftTitles));
  return true;
};
if (!mountCases()) {
  const observer = new MutationObserver(() => { if (mountCases()) observer.disconnect(); });
  observer.observe(document.documentElement, {childList:true,subtree:true});
}
