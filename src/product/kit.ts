// Product-page kit: page-level behaviours shared by product pages built on the
// Turnkey section classes (tp-*, rd-*). Layout and type come from the Turnkey
// stylesheet and src/shared; this file only wires behaviour.
import {risePanels} from '../shared/panel-rise';

type Glow={destroy():void};
declare global{interface Window{AltenarGlow:new(target:HTMLElement,options:Record<string,unknown>)=>Glow;altenarPrototypeGlow?:Glow;lenis?:unknown}}

const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The header as Home and Turnkey show it: no Figma glass layers, logo for dark backgrounds. */
export function prepareNavbar(nav:HTMLElement){
  nav.querySelector('[data-name="navbar"]')?.querySelectorAll(':scope > div:not([data-name])').forEach(el=>el.remove());
  // Figma keeps the language switch and CTA outside the bar; the shared grid expects them inside (as setupLayout does on Home).
  const bar=nav.querySelector('[data-name="navbar__bar"]'),actions=nav.querySelector('[data-name="navbar-actions__pair"]');
  if(bar&&actions)bar.append(actions);
  const logo=nav.querySelector<HTMLImageElement>('[data-name="logo_main"] img');
  if(logo)logo.src='/premium-media/logo-on-dark.svg';
}

/** Dynamic gradient behind the page; sections steer it through data-glow-weights. */
export function mountPageGlow(){
  window.altenarPrototypeGlow?.destroy();
  document.getElementById('glow-background')?.remove();
  document.documentElement.dataset.altenarGlow='true';
  const background=document.createElement('div');
  background.id='glow-background';background.setAttribute('aria-hidden','true');
  document.body.prepend(background);
  if(window.AltenarGlow)window.altenarPrototypeGlow=new window.AltenarGlow(background,{
    colors:['#018DFF','#1C5DE6','#0CD8FF'],background:'#03080E',
    scroll:true,smoothScroll:false,scrollEngine:window.lenis,motion:'auto',
  });
  return background;
}

/** Hero texture and bloom: sit under the gradient, follow the hero, fade as it scrolls away. */
export function mountHeroBackdrop(hero:HTMLElement,background:HTMLElement){
  const backdrop=document.createElement('div');
  backdrop.className='tp-hero-backdrop tp-background-active';backdrop.setAttribute('aria-hidden','true');
  backdrop.innerHTML='<img class="tp-hero-texture" src="/_turnkey/premium-media/turnkey/hero-blue-clean.webp" alt="" fetchpriority="high"><div class="tp-hero-bloom"></div>';
  const underlay=document.createElement('div');
  underlay.className='tp-hero-underlay';underlay.setAttribute('aria-hidden','true');
  background.before(underlay);underlay.append(backdrop);
  let frame=0;
  const update=()=>{
    frame=0;
    const rect=hero.getBoundingClientRect(),height=Math.max(1,rect.height),visible=rect.bottom>0&&rect.top<innerHeight;
    underlay.style.height=`${height}px`;underlay.style.transform=`translate3d(0,${rect.top}px,0)`;
    underlay.style.visibility=visible?'visible':'hidden';
    if(visible)background.dataset.heroOverlay='true';else delete background.dataset.heroOverlay;
    const t=Math.max(0,Math.min(1,(-rect.top/height-.15)/.65));
    backdrop.style.opacity=String(1-t*t*(3-2*t));
    backdrop.classList.toggle('tp-background-active',visible&&!document.hidden&&!reducedMotion());
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  new ResizeObserver(schedule).observe(hero);
  update();
}

/**
 * Scroll-stepped section (.rd-tools): the stage is pinned while the page scrolls
 * through one screen per step; nav, art and copy switch together.
 */
export function mountScrollSteps(section:HTMLElement){
  const buttons=[...section.querySelectorAll<HTMLElement>('.rd-grid nav button')];
  const art=[...section.querySelectorAll<HTMLElement>('.rd-art>*')],panels=[...section.querySelectorAll<HTMLElement>('.rd-copy>*')];
  const count=buttons.length;if(!count)return;
  section.style.height=`${count*100}vh`;
  art.forEach((el,i)=>el.style.setProperty('--index',String(i)));
  let last=-1;
  // Where the active nav item sits, for an indicator that follows it (Tools with a phone).
  const mark=()=>{if(last>=0)section.style.setProperty('--rd-active-top',`${buttons[last].offsetTop}px`);};
  const update=()=>{
    const distance=Math.max(1,section.offsetHeight-innerHeight);
    const progress=Math.max(0,Math.min(.999,-section.getBoundingClientRect().top/distance)),index=Math.floor(progress*count);
    if(index===last)return;last=index;
    buttons.forEach((el,i)=>{el.classList.toggle('active',i===index);el.setAttribute('aria-current',String(i===index));});
    art.forEach((el,i)=>el.classList.toggle('active',i===index));
    panels.forEach((el,i)=>el.classList.toggle('active',i===index));
    section.style.setProperty('--progress',String((index+1)/count));section.style.setProperty('--step',String(index));
    mark();
  };
  buttons.forEach((button,i)=>button.addEventListener('click',()=>scrollTo({
    top:section.getBoundingClientRect().top+scrollY+i*(section.offsetHeight-innerHeight)/count+10,
    behavior:reducedMotion()?'instant':'smooth',
  })));
  addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{update();mark();});
  update();document.fonts?.ready.then(mark);
}

/**
 * Tools with a phone (data-art-fit="phone"), desktop: pin the stage so its row (nav · phone · copy) sits in the
 * middle of the screen above the contact dock; the title above scrolls away. Narrow screens keep fitToolsStage.
 */
export function fitPhoneStage(section:HTMLElement){
  const stage=section.querySelector<HTMLElement>('.rd-sticky'),grid=section.querySelector<HTMLElement>('.rd-grid');
  if(!stage||!grid)return;
  const wide=matchMedia('(min-width: 1024px)');
  const fit=()=>{
    if(!wide.matches){section.style.removeProperty('--pp-pin');return;}
    // Centre in the screen above the contact dock (120px at the bottom).
    section.style.setProperty('--pp-pin',`${Math.round((innerHeight-120-grid.offsetHeight)/2-grid.offsetTop)}px`);
  };
  let frame=0;
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(fit);};
  addEventListener('resize',schedule);wide.addEventListener('change',schedule);document.fonts?.ready.then(schedule);
  new ResizeObserver(schedule).observe(grid);
  fit();
}

/** Glass cards over a backdrop rise into place on scroll, as Local market does on Turnkey. */
export function mountRisingCards(list:HTMLElement){
  const cards=[...list.querySelectorAll<HTMLElement>('.tp-disclosure')];if(!cards.length)return;
  list.style.setProperty('backdrop-filter','none','important');list.style.setProperty('-webkit-backdrop-filter','none','important');
  cards.forEach(card=>{card.style.setProperty('backdrop-filter','blur(20px)','important');card.style.setProperty('-webkit-backdrop-filter','blur(20px)','important');});
  risePanels(list,cards);
}

/**
 * Blocks after the hero glide in whole as they scroll into view (as gladia.io does): 40px up and from transparent,
 * .8s, ease-out, once. The block itself only moves; the fade goes to the parts inside that hold no glass, so the
 * glass (backdrop-filter) keeps its blur while fading instead of snapping to it at the end.
 */
export function mountBlockReveal(blocks:HTMLElement[]){
  if(reducedMotion()||!('animate' in document.body))return;
  const glassy=(el:Element)=>getComputedStyle(el).backdropFilter!=='none'||getComputedStyle(el,'::before').backdropFilter!=='none';
  const style=document.createElement('style');
  style.textContent="[data-reveal='waiting']{translate:0 40px}[data-reveal='waiting'] [data-reveal-part],[data-reveal='waiting'][data-reveal-part],[data-reveal='waiting']::before,[data-reveal='waiting'][data-glass]::after{opacity:0}";
  document.head.append(style);
  const timing={duration:800,easing:'cubic-bezier(0,0,.2,1)',fill:'both' as FillMode};
  const faded=new Map<HTMLElement,Element[]>();
  const play=(block:HTMLElement)=>{
    const parts=faded.get(block)!;
    const animations=[
      block.animate([{translate:'0 40px'},{translate:'0 0'}],timing),
      ...parts.map(el=>el.animate([{opacity:0},{opacity:1}],timing)),
    ];
    // A block holding glass keeps its own opacity; its backdrop (::before) fades on its own.
    if(!parts.includes(block))animations.push(block.animate([{opacity:0},{opacity:1}],{...timing,pseudoElement:'::before'}));
    // A glass card's outline (::after) fades with its backdrop.
    if(block.dataset.glass)animations.push(block.animate([{opacity:0},{opacity:1}],{...timing,pseudoElement:'::after'}));
    block.dataset.reveal='shown';
    Promise.all(animations.map(a=>a.finished)).then(()=>animations.forEach(a=>a.cancel()),()=>{});
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;observer.unobserve(entry.target);play(entry.target as HTMLElement);
  }),{threshold:.08});
  blocks.forEach(block=>{
    if(block.getBoundingClientRect().bottom<0)return;
    // Parts to fade: the largest elements with no glass below them (a glass element fades itself and keeps its blur).
    const glass=[...block.querySelectorAll('*')].filter(glassy);
    const holdsGlass=(el:Element)=>glass.some(g=>g!==el&&el.contains(g));
    const parts=(el:Element):Element[]=>holdsGlass(el)?[...el.children].flatMap(parts):[el];
    faded.set(block,glassy(block)||holdsGlass(block)?[...block.children].flatMap(parts):[block]);
    faded.get(block)!.forEach(el=>el.setAttribute('data-reveal-part',''));
    block.dataset.reveal='waiting';
    observer.observe(block);
  });
}

/**
 * Content entrances with Turnkey's timing: opacity plus a short eased lift,
 * staggered inside each [data-entrance] group, once, when the group scrolls in.
 * [data-entrance="now"] plays right after fonts are ready (hero).
 */
export function mountEntrances(root:HTMLElement){
  const groups=[...root.querySelectorAll<HTMLElement>('[data-entrance]')];
  if(reducedMotion()||!('animate' in root))return;
  const style=document.createElement('style');
  style.textContent="[data-entrance-state='waiting']{opacity:0}@media(prefers-reduced-motion:reduce){[data-entrance-state='waiting']{opacity:1!important}}";
  document.head.append(style);
  const easing='cubic-bezier(.22,1,.36,1)';
  const items=(group:HTMLElement)=>[...group.children].filter((el):el is HTMLElement=>el instanceof HTMLElement);
  const play=(group:HTMLElement)=>{
    const media=group.dataset.entrance==='media';
    items(group).forEach((el,i)=>{
      el.dataset.entranceState='entering';
      const frames=media?[{opacity:0,translate:'0px 16px',scale:'.985'},{opacity:1,translate:'0px 0px',scale:'1'}]:[{opacity:0,translate:'0px 30px'},{opacity:1,translate:'0px 0px'}];
      const animation=el.animate(frames,{duration:media?1100:850,delay:(media?120:0)+i*110,easing,fill:'both'});
      animation.finished.then(()=>{el.dataset.entranceState='shown';animation.cancel();},()=>{});
    });
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;observer.unobserve(entry.target);play(entry.target as HTMLElement);
  }),{rootMargin:'0px 0px -10% 0px',threshold:0});
  groups.forEach(group=>{
    if(group.getBoundingClientRect().bottom<0)return;
    items(group).forEach(el=>{el.dataset.entranceState='waiting';});
    if(group.dataset.entrance==='now')Promise.race([document.fonts?.ready??Promise.resolve(),new Promise(resolve=>setTimeout(resolve,800))]).then(()=>play(group));
    else observer.observe(group);
  });
}
