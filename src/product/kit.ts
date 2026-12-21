// Product-page kit: page-level behaviours shared by product pages built on the
// Turnkey section classes (tp-*, rd-*). Layout and type come from the Turnkey
// stylesheet and src/shared; this file only wires behaviour.
import {risePanels} from '../shared/panel-rise';
import {GLOW_COLORS} from '../shared/glow-colors';
import {softHeading,softDelays,markTitles,TITLE} from '../shared/soft-heading';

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
    colors:GLOW_COLORS,background:'#03080E',
    scroll:true,smoothScroll:false,scrollEngine:window.lenis,motion:'auto',
  });
  return background;
}

/** Hero glow (code-glow.css) and bloom: sit under the gradient, follow the hero, fade as it scrolls away. */
export function mountHeroBackdrop(hero:HTMLElement,background:HTMLElement){
  const backdrop=document.createElement('div');
  backdrop.className='tp-hero-backdrop tp-background-active';backdrop.setAttribute('aria-hidden','true');
  backdrop.innerHTML='<div class="tp-hero-bloom"></div>';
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
  const menu=document.querySelector<HTMLElement>('[data-name^="navbar"]');
  const head=stage.querySelector<HTMLElement>(':scope>header');
  const menuBottom=()=>menu?menu.offsetTop+menu.offsetHeight:0;
  const fit=()=>{
    if(!wide.matches){section.style.removeProperty('--pp-pin');section.style.removeProperty('--pp-clear');return;}
    // The site menu comes back on every scroll up, the contact dock shows on every scroll down: the phone stands still, so
    // it keeps clear of both, 16px from each (the dock hides by translate, its offsetTop stays). kit.css sizes the phone
    // to the space left (--pp-clear); the row is centred in it.
    const dock=document.querySelector<HTMLElement>('.glow-contact-dock');
    const top=menu?menuBottom()+16:16,bottom=dock?innerHeight-dock.offsetTop+16:110;
    section.style.setProperty('--pp-clear',`${top+bottom}px`);
    section.style.setProperty('--pp-pin',`${Math.round(top+(innerHeight-bottom-top-grid.offsetHeight)/2-grid.offsetTop)}px`);
  };
  // The title scrolls away above the pinned row, and its last line would stay at the screen's top edge, by the menu, for
  // the whole pin: it fades out over its last 140px before the menu and is gone while the row is pinned.
  const fade=()=>{
    if(!head)return;
    if(!wide.matches){head.style.removeProperty('opacity');return;}
    const bottom=head.getBoundingClientRect().bottom,from=menuBottom()+24;
    head.style.opacity=String(Math.min(1,Math.max(0,(bottom-from)/140)));
  };
  let frame=0,fadeFrame=0;
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{fit();fade();});};
  addEventListener('resize',schedule);wide.addEventListener('change',schedule);document.fonts?.ready.then(schedule);
  addEventListener('scroll',()=>{cancelAnimationFrame(fadeFrame);fadeFrame=requestAnimationFrame(fade);},{passive:true});
  new ResizeObserver(schedule).observe(grid);
  fit();fade();
}

/**
 * Hero art in layers (.tp-hero-art[data-layers], back to front): on load, or when it scrolls into view, each layer glides
 * up from below, the front one first and the back one after it; then, while the hero scrolls away, each keeps rising at its own
 * pace (the front faster), eased so the two drift apart. The entrance uses transform, the scroll drift translate, so they add up.
 */
export function mountHeroLayers(hero:HTMLElement){
  const layers=[...hero.querySelectorAll<HTMLImageElement>('.tp-hero-art[data-layers] img')];
  if(!layers.length||reducedMotion()||!('animate' in hero))return;
  const count=layers.length,front=(i:number)=>count-1-i; // 0 for the front layer
  layers.forEach(el=>{el.style.opacity='0';});
  const ready=Promise.race([Promise.all(layers.map(el=>el.decode().catch(()=>{}))),new Promise(resolve=>setTimeout(resolve,500))]);
  const rise=()=>layers.forEach((el,i)=>{
    el.style.opacity='';
    el.animate([{opacity:0,transform:'translateY(220px)'},{opacity:1,transform:'translateY(0)'}],
      {duration:1600,delay:120+front(i)*260,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  });
  // On load if the art is already in view, otherwise as soon as it scrolls in.
  const art=layers[0].parentElement!;
  const seen=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;seen.disconnect();ready.then(rise);},{rootMargin:'0px 0px -8% 0px'});
  seen.observe(art);
  // Scroll drift: px of extra rise per px scrolled, front to back (at most 132px and 60px).
  const speed=(i:number)=>[.22,.1,.06][front(i)]??.06;
  const now=layers.map(()=>0);let frame=0;
  const tick=()=>{
    frame=0;
    const scrolled=Math.max(0,Math.min(600,-hero.getBoundingClientRect().top)); // the drift stops after 600px, clear of the strip above
    let moving=false;
    layers.forEach((el,i)=>{
      const target=-scrolled*speed(i),next=now[i]+(target-now[i])*.14;
      now[i]=Math.abs(target-next)<.1?target:next;if(now[i]!==target)moving=true;
      el.style.translate=`0 ${now[i].toFixed(2)}px`;
    });
    if(moving)frame=requestAnimationFrame(tick);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick);};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  tick();
}

/** Glass cards over a backdrop rise into place on scroll, as Local market does on Turnkey. */
export function mountRisingCards(list:HTMLElement){
  const cards=[...list.querySelectorAll<HTMLElement>('.tp-disclosure')];if(!cards.length)return;
  list.style.setProperty('backdrop-filter','none','important');list.style.setProperty('-webkit-backdrop-filter','none','important');
  cards.forEach(card=>{card.style.setProperty('backdrop-filter','blur(20px)','important');card.style.setProperty('-webkit-backdrop-filter','blur(20px)','important');});
  risePanels(list,cards);
}

/**
 * Blocks after the hero glide in whole the first time they scroll into view, in Home's manner (walrus.xyz): 30px up and
 * from transparent, 1s, power2.out, once, when the block has risen a fifth of the screen; its headings come out of a 20px blur. The block itself only moves; the fade goes to the parts inside that hold no glass, so the
 * glass (backdrop-filter) keeps its blur while fading instead of snapping to it at the end.
 */
export function mountBlockReveal(blocks:HTMLElement[]){
  if(reducedMotion()||!('animate' in document.body))return;
  const glassy=(el:Element)=>getComputedStyle(el).backdropFilter!=='none'||getComputedStyle(el,'::before').backdropFilter!=='none';
  const style=document.createElement('style');
  style.textContent="[data-reveal='waiting']{translate:0 30px}[data-reveal='waiting'] [data-reveal-part],[data-reveal='waiting'][data-reveal-part],[data-reveal='waiting']::before,[data-reveal='waiting'][data-glass]::after,[data-reveal='waiting'] [data-reveal-head]>*{opacity:0}";
  document.head.append(style);
  const timing={duration:1000,delay:300,easing:'cubic-bezier(.215,.61,.355,1)',fill:'both' as FillMode};
  const faded=new Map<HTMLElement,Element[]>();
  const play=(block:HTMLElement)=>{
    const parts=faded.get(block)!;
    const animations=[
      block.animate([{translate:'0 30px'},{translate:'0 0'}],timing),
      ...parts.map(el=>el.animate([{opacity:0},{opacity:1}],timing)),
    ];
    // A block holding glass keeps its own opacity; its backdrop (::before) fades on its own.
    if(!parts.includes(block))animations.push(block.animate([{opacity:0},{opacity:1}],{...timing,pseudoElement:'::before'}));
    // A glass card's outline (::after) fades with its backdrop.
    if(block.dataset.glass)animations.push(block.animate([{opacity:0},{opacity:1}],{...timing,pseudoElement:'::after'}));
    // Heading groups enter as Home's hero does: the heading letter by letter out of a blur, the lines around it rising after it.
    block.querySelectorAll<HTMLElement>('[data-reveal-head]').forEach(head=>{
      const items=[...head.children].filter((el):el is HTMLElement=>el instanceof HTMLElement),delays=softDelays(items);
      items.forEach((el,i)=>{
        if(el.matches(TITLE))softHeading(el,delays[i]);
        else animations.push(el.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],{...timing,delay:delays[i]*1000}));
      });
    });
    block.dataset.reveal='shown';
    Promise.all(animations.map(a=>a.finished)).then(()=>animations.forEach(a=>a.cancel()),()=>{});
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;observer.unobserve(entry.target);play(entry.target as HTMLElement);
  }),{rootMargin:'0px 0px -20% 0px'});
  blocks.forEach(block=>{
    if(block.getBoundingClientRect().bottom<0)return;
    // Parts to fade: the largest elements with no glass below them (a glass element fades itself and keeps its blur).
    // A heading's group (the parent of an h2) is not faded with its surroundings: it has its own entrance.
    const heads=[...new Set(markTitles(block).map(h=>h.parentElement!))].filter(head=>head!==block);
    heads.forEach(head=>head.setAttribute('data-reveal-head',''));
    const glass=[...block.querySelectorAll('*')].filter(el=>heads.includes(el as HTMLElement)||glassy(el));
    const holdsGlass=(el:Element)=>glass.some(g=>g!==el&&el.contains(g));
    const parts=(el:Element):Element[]=>holdsGlass(el)?[...el.children].flatMap(parts):[el];
    faded.set(block,(glassy(block)||holdsGlass(block)?[...block.children].flatMap(parts):[block]).filter(el=>!heads.includes(el as HTMLElement)));
    faded.get(block)!.forEach(el=>el.setAttribute('data-reveal-part',''));
    block.dataset.reveal='waiting';
    observer.observe(block);
  });
}

/**
 * Content entrances in Home's manner (walrus.xyz): each part fades in rising 30px over 1s (power2.out), .2s apart;
 * headings come out of a 20px blur over 1.2s. Once, when the [data-entrance] group scrolls in.
 * [data-entrance="now"] plays right after fonts are ready (hero).
 */
export function mountEntrances(root:HTMLElement){
  const groups=[...root.querySelectorAll<HTMLElement>('[data-entrance]')];
  if(reducedMotion()||!('animate' in root))return;
  const style=document.createElement('style');
  style.textContent="[data-entrance-state='waiting']{opacity:0}@media(prefers-reduced-motion:reduce){[data-entrance-state='waiting']{opacity:1!important}}";
  document.head.append(style);
  const easing='cubic-bezier(.215,.61,.355,1)';
  // A hero art with a screen laid over its picture (Hero screen, .pp-hero-screen) fades in as one layer: faded apart, the
  // picture would show through the half-transparent screen.
  const items=(group:HTMLElement)=>group.dataset.entrance==='media'&&group.querySelector(':scope>.pp-hero-screen')?[group]:[...group.children].filter((el):el is HTMLElement=>el instanceof HTMLElement);
  const play=(group:HTMLElement)=>{
    const media=group.dataset.entrance==='media',delays=softDelays(items(group));
    items(group).forEach((el,i)=>{
      el.dataset.entranceState='entering';
      const heading=!media&&el.matches(TITLE);
      // The heading as on Home's hero: letter by letter out of a blur.
      if(heading){softHeading(el,delays[i],()=>{el.dataset.entranceState='shown';});return;}
      const frames=media?[{opacity:0,translate:'0px 16px',scale:'.985'},{opacity:1,translate:'0px 0px',scale:'1'}]:[{opacity:0,translate:'0px 30px'},{opacity:1,translate:'0px 0px'}];
      const animation=el.animate(frames,{duration:media?1100:1000,delay:media?120+i*200:delays[i]*1000,easing,fill:'both'});
      animation.finished.then(()=>{el.dataset.entranceState='shown';animation.cancel();},()=>{});
    });
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;observer.unobserve(entry.target);play(entry.target as HTMLElement);
  }),{rootMargin:'0px 0px -20% 0px',threshold:0});
  groups.forEach(group=>{
    if(group.getBoundingClientRect().bottom<0)return;
    items(group).forEach(el=>{el.dataset.entranceState='waiting';});
    // On screen at load (the hero copy, the strip under it): play at once instead of waiting for a scroll.
    if(group.dataset.entrance==='now'||group.getBoundingClientRect().top<innerHeight)Promise.race([document.fonts?.ready??Promise.resolve(),new Promise(resolve=>setTimeout(resolve,800))]).then(()=>play(group));
    else observer.observe(group);
  });
}

/** Scrolls the page to `top` through the smooth scroll when it runs (the page glow follows it), else natively. */
function scrollPage(top:number){
  const lenis=window.lenis as {scrollTo?:(target:number,options?:Record<string,unknown>)=>void}|undefined;
  if(lenis?.scrollTo)lenis.scrollTo(top);else scrollTo({top,behavior:reducedMotion()?'instant':'smooth'});
}

/**
 * Pinned stepper (.pp-steps; the AGP prototype's script): the section is a screen plus three quarters of a screen per step;
 * its card sticks 112px from the top, clear of the menu (less if it is taller than the screen) while the steps go by one per three quarters
 * of a screen. The open step, its mark on the back panel and its front panel switch together; the bar on the track
 * grows through the open item. A click on an item scrolls to its step. Under 1024px and for reduced motion there is no
 * pin: the items open on click, as an accordion.
 */
export function mountPlatformSteps(section:HTMLElement){
  const sticky=section.querySelector<HTMLElement>('.pp-steps__sticky'),card=section.querySelector<HTMLElement>('.pp-steps__card');
  const items=[...section.querySelectorAll<HTMLElement>('.pp-steps__item')],bar=section.querySelector<HTMLElement>('.pp-steps__bar');
  const marks=[...section.querySelectorAll<HTMLElement>('.pp-ui__modules li')],panels=[...section.querySelectorAll<HTMLElement>('.pp-steps__panels>*')];
  // A back screen's zones light up for the steps their data-mark lists ("0 2").
  const zones=[...section.querySelectorAll<HTMLElement>('.pp-ui--back [data-mark]')];
  // A stage (Figma geometry) scales down as a whole in a narrower column, from 768px; below that only the front panel shows.
  const art=section.querySelector<HTMLElement>('.pp-steps__art[data-stage]'),staged=matchMedia('(min-width: 768px)');
  const count=items.length;if(!count||!sticky||!card||!bar)return;
  const pinned=matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  let open=0;
  const show=(index:number)=>{
    open=index;
    items.forEach((el,i)=>{el.dataset.active=String(i===index);el.querySelector('button')?.setAttribute('aria-expanded',String(i===index));});
    marks.forEach((el,i)=>el.classList.toggle('active',i===index));
    panels.forEach((el,i)=>{el.dataset.active=String(i===index);});
    zones.forEach(el=>el.classList.toggle('active',el.dataset.mark!.split(' ').includes(String(index))));
  };
  // Pinned, only the stage sticks (the heading, .pp-steps__head, scrolls by): centred in the band between the menu (shown on
  // scroll up) and the contact dock (shown on scroll down), 16px clear of each, like the Mobile phone (fitPhoneStage).
  const head=section.querySelector<HTMLElement>(':scope>.pp-steps__head');
  const menuBottom=()=>{const menu=document.querySelector<HTMLElement>('[data-name^="navbar"]');return menu?menu.offsetTop+menu.offsetHeight:0;};
  // The dock (70px, 24px off the bottom) may mount after this runs: until then, count its usual place.
  const dockClear=()=>{const dock=document.querySelector<HTMLElement>('.glow-contact-dock');return dock?innerHeight-dock.offsetTop+16:110;};
  let headSpace=0,stickyTop=0,range=1;
  const scale=(band=Infinity)=>{
    if(!art)return;
    const width=parseFloat(art.style.getPropertyValue('--art-w'))||1,height=parseFloat(art.style.getPropertyValue('--art-h'))||1;
    art.style.setProperty('--k',staged.matches?String(Math.min(1,art.clientWidth/width,band/height)):'1');
  };
  const fit=()=>{
    section.dataset.pinned=String(pinned.matches);
    if(!pinned.matches){scale();section.style.height='';sticky.style.top='';return;}
    const top=menuBottom()+16,band=innerHeight-top-dockClear();
    scale(band);
    headSpace=head?head.offsetHeight:0;
    const height=sticky.offsetHeight;
    stickyTop=height<=band?Math.round(top+(band-height)/2):Math.max(16,Math.round((innerHeight-height)/2));
    section.style.height=`${Math.round(headSpace+height+innerHeight*count*.75)}px`;
    sticky.style.top=`${stickyTop}px`;
    range=Math.max(1,section.offsetHeight-headSpace-height);
  };
  const update=()=>{
    if(!pinned.matches){const item=items[open];bar.style.height=`${item.offsetTop+item.offsetHeight}px`;return;}
    const progress=Math.max(0,Math.min(.9999,(stickyTop-headSpace-section.getBoundingClientRect().top)/range));
    const index=Math.min(count-1,Math.floor(progress*count)),part=progress*count-index;
    if(index!==open)show(index);
    const item=items[index];bar.style.height=`${Math.round(item.offsetTop+Math.max(12,part*item.offsetHeight))}px`;
  };
  let frame=0;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update();});};
  items.forEach((item,i)=>item.querySelector('button')!.addEventListener('click',()=>{
    if(!pinned.matches){show(i);schedule();return;}
    scrollPage(section.getBoundingClientRect().top+scrollY+headSpace-stickyTop+(i+.15)/count*range);
  }));
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',()=>{fit();schedule();});pinned.addEventListener('change',()=>{fit();schedule();});
  new ResizeObserver(()=>{fit();schedule();}).observe(card);
  if(art)new ResizeObserver(()=>{fit();schedule();}).observe(art);
  addEventListener('load',()=>{fit();schedule();});document.fonts?.ready.then(()=>{fit();schedule();});
  items.forEach(item=>item.addEventListener('transitionend',schedule));
  show(0);fit();update();
}

/** Integration stack (.pp-stack): the summary card stays in the middle of the screen (at least 96px from the top) while the
 *  cards beside it go by. CSS makes it sticky from 1024px; this sets where it sticks. Below that the card is a relative last
 *  card under the others, where the same top would push it 200–300px down over the next section, so it gets none. */
export function mountStack(section:HTMLElement){
  const summary=section.querySelector<HTMLElement>('.pp-stack__card--summary');if(!summary)return;
  const fit=()=>{summary.style.top=getComputedStyle(summary).position==='sticky'?`${Math.round(Math.max(96,(innerHeight-summary.offsetHeight)/2))}px`:'';};
  addEventListener('resize',fit);document.fonts?.ready.then(fit);new ResizeObserver(fit).observe(summary);
  fit();
}

/**
 * Accordion stack (Accordion `stack`, /Sportsbook/ More ways to grow), Home's Turnkey stack in motion
 * (src/premium/turnkey-stack.ts; Boris 21.12). At rest the renders lie collapsed into one block. Pointing at a render, or at
 * an item of the list beside it, spreads them ([data-spread]) and lights that render over the others, which dim ([data-hot],
 * [data-lit]); after a short pause on it the list opens that item (its own button, so React keeps the state). Leaving the
 * block collapses the stack and closes the list (Boris 21.12). Renders with a tray outline (data-tray) dock flush, side on side,
 * the edges in line (Boris 21.12). A render counts where its picture is opaque (alpha masks), at its spread place, so
 * spreading never moves the target from under the pointer. Mouse and keyboard, desktop only (the stack is a desktop
 * layout, kit.css).
 */
export function mountAccordionStack(section:HTMLElement){
  const grid=section.querySelector<HTMLElement>('.pp-accordion__grid'),art=section.querySelector<HTMLElement>('.pp-accordion__art');
  const pics=[...section.querySelectorAll<HTMLImageElement>('.pp-accordion__art img')],items=[...section.querySelectorAll<HTMLElement>('.pp-accordion__item')];
  if(!grid||!art||!pics.length||pics.length!==items.length)return;
  const desktop=matchMedia('(min-width: 1024px)'),SIDE=256,PAD=48,PAUSE=120,SEAM=.001;
  const masks:(Uint8ClampedArray|undefined)[]=[];
  // Where each render stands spread, as shares of its size: x shift, scale, y shift. Without tray outlines, the CSS's even
  // steps (--spread); with them, docked.
  const centre=(pics.length-1)/2,cssNumber=(name:string)=>parseFloat(getComputedStyle(art).getPropertyValue(name))||0;
  const place=pics.map((_,i)=>({dx:0,scale:1,y:(i-centre)*cssNumber('--spread')}));
  // Docking (data-tray: the tray's left and right edge, the top of its side and its bottom at the front corner, px of the
  // render): each render scales to the first one's width and centres on it, and stands on the one above, the top of its
  // side under that one's bottom, a hair higher (SEAM) so no gap shows; spread, a --gap between each. Both stacks centre on
  // the renders' mean place, as the even steps do.
  const dock=()=>{
    const trays=pics.map(pic=>(pic.dataset.tray||'').split(' ').map(Number));
    if(trays.some(tray=>tray.length!==4||tray.some(n=>!Number.isFinite(n))))return;
    const [left0,right0]=trays[0],gap=cssNumber('--gap');
    const fit=trays.map(([left,right,rim,bottom],i)=>{
      const pic=pics[i],w=pic.naturalWidth||1,h=pic.naturalHeight||1,scale=(right0-left0)/(right-left);
      const atY=(v:number)=>.5+(v/h-.5)*scale;
      return {scale,dx:(left0+right0)/2/(pics[0].naturalWidth||1)-(.5+((left+right)/2/w-.5)*scale),rim:atY(rim),bottom:atY(bottom)};
    });
    const rest=[0],open=[0];
    for(let i=1;i<fit.length;i++){const step=fit[i-1].bottom-fit[i].rim-SEAM;rest.push(rest[i-1]+step);open.push(open[i-1]+step+gap);}
    const mean=(list:number[])=>list.reduce((sum,v)=>sum+v,0)/list.length,restMean=mean(rest),openMean=mean(open);
    pics.forEach((pic,i)=>{
      place[i]={dx:fit[i].dx,scale:fit[i].scale,y:open[i]-openMean};
      pic.style.setProperty('--dx',fit[i].dx.toFixed(5));pic.style.setProperty('--s',fit[i].scale.toFixed(5));
      pic.style.setProperty('--y',(rest[i]-restMean).toFixed(5));pic.style.setProperty('--y-open',(open[i]-openMean).toFixed(5));
    });
  };
  Promise.all(pics.map((img,i)=>img.decode().then(()=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=SIDE;
    const context=canvas.getContext('2d',{willReadFrequently:true})!;context.drawImage(img,0,0,SIDE,SIDE);
    masks[i]=context.getImageData(0,0,SIDE,SIDE).data;
  }).catch(()=>{}))).then(dock);
  let hot=-1,spread=false,timer=0,pointer:{x:number;y:number}|null=null;
  const show=(index:number,open:boolean)=>{
    if(open!==spread){spread=open;art.toggleAttribute('data-spread',open);}
    if(index===hot)return;
    hot=index;art.toggleAttribute('data-hot',index>=0);pics.forEach((pic,i)=>pic.toggleAttribute('data-lit',i===index));
  };
  const choose=(index:number,now=false)=>{
    clearTimeout(timer);if(index<0)return;
    const open=()=>{if(items[index].dataset.open!=='true')items[index].querySelector('button')?.click();};
    if(now)open();else timer=window.setTimeout(open,PAUSE);
  };
  // At rest the list closes too (Accordion stack), on desktop only: below 1024px the picture follows the open item.
  const reset=()=>{
    clearTimeout(timer);show(-1,false);
    if(desktop.matches&&items.some(el=>el.dataset.open==='true'))section.dispatchEvent(new Event('pp-accordion:close'));
  };
  const inside=(box:DOMRect,x:number,y:number,pad=0)=>x>=box.left-pad&&x<=box.right+pad&&y>=box.top-pad&&y<=box.bottom+pad;
  // The render under a point, at its spread place: of the renders opaque there, the one whose middle is nearest, so the
  // stack reads top to bottom in even bands, as the renders stand.
  const renderAt=(x:number,y:number)=>{
    const box=art.getBoundingClientRect();
    let best=-1,distance=Infinity;
    for(let i=0;i<pics.length;i++){
      const pic=pics[i],{dx,scale,y:shift}=place[i],w=pic.offsetWidth*scale,h=pic.offsetHeight*scale;if(!w||!h)continue;
      const left=box.left+pic.offsetLeft+dx*pic.offsetWidth+(pic.offsetWidth-w)/2,top=box.top+pic.offsetTop+shift*pic.offsetHeight+(pic.offsetHeight-h)/2;
      const px=Math.floor((x-left)/w*SIDE),py=Math.floor((y-top)/h*SIDE);
      if(px<0||py<0||px>=SIDE||py>=SIDE)continue;
      const mask=masks[i];if(mask&&mask[(py*SIDE+px)*4+3]<=80)continue;
      const off=Math.abs(y-top-h/2);if(off<distance){distance=off;best=i;}
    }
    return best;
  };
  const track=(x:number,y:number)=>{
    if(!inside(grid.getBoundingClientRect(),x,y,spread?PAD:0)){if(spread||hot>=0)reset();return;}
    const item=items.findIndex(el=>inside(el.getBoundingClientRect(),x,y));
    const index=item>=0?item:renderAt(x,y);
    if(index>=0){if(index!==hot)choose(index);show(index,true);return;}
    if(spread){clearTimeout(timer);show(-1,true);}
  };
  addEventListener('pointermove',(event:PointerEvent)=>{
    if(event.pointerType==='touch'||!desktop.matches)return;
    pointer={x:event.clientX,y:event.clientY};track(pointer.x,pointer.y);
  },{passive:true});
  // Scrolling under a still pointer only collapses the stack once the block has gone from under it.
  addEventListener('scroll',()=>{if(spread&&pointer&&!inside(grid.getBoundingClientRect(),pointer.x,pointer.y,PAD))reset();},{passive:true});
  document.documentElement.addEventListener('pointerleave',reset);
  addEventListener('blur',reset);
  desktop.addEventListener('change',()=>{clearTimeout(timer);show(-1,false);});
  // A click on a render opens its item at once.
  art.addEventListener('click',event=>{const index=renderAt(event.clientX,event.clientY);if(index>=0)choose(index,true);});
  // Keyboard: an item's button in focus spreads the stack and lights its render (the button opens the item itself).
  grid.addEventListener('focusin',event=>{
    if(!desktop.matches)return;
    const index=items.findIndex(el=>el.contains(event.target as Node));if(index>=0)show(index,true);
  });
  grid.addEventListener('focusout',event=>{if(!grid.contains(event.relatedTarget as Node|null))reset();});
}

/**
 * Mono lines on the hero's sides (rule 9; ethiack.com, measured): fragments of 1–5 lines, 10px, barely brighter than the
 * page, placed around the headline (left and right of the copy, below the button) where they clear its lines, the art and
 * the strip by 40px, and at least 40px under the menu (Boris 18.12: not in the band under the menu). Each types out with a block caret
 * (22ms a character, a short pause between lines), stays a while, erases (10ms a character) and comes back elsewhere with
 * another fragment; every ~2s two of them move. Six from 1024px, three from 768px, none below. Paused while the hero is
 * off screen or the tab is hidden; for reduced motion they stand typed, without caret or movement. Decoration only
 * (aria-hidden): the lines are illustrative, not product claims.
 */
export function mountCodeBackdrop(layer:HTMLElement){
  let pool:string[][]=[];
  try{pool=JSON.parse(layer.dataset.pool??'[]');}catch{return;}
  const hero=layer.parentElement as HTMLElement|null;
  if(!pool.length||!hero)return;
  const PAD=40,TOP=140,TYPE=22,ERASE=10,LINE_PAUSE=150,SWAP=2000;
  type Slot={el:HTMLPreElement;text:string;shown:number;state:'typing'|'idle'|'erasing'|'hidden';at:number;born:number;next:number};
  const slots:Slot[]=[];let poolIndex=0,running=false,frame=0,lastSwap=0;
  const take=()=>{const lines=pool[poolIndex%pool.length];poolIndex++;return lines.join('\n');};
  const obstacles=()=>{
    const base=layer.getBoundingClientRect();
    // The copy's own text lines (its headline and paragraphs are full-width blocks), so fragments can sit beside them.
    const rects:DOMRect[]=[];
    hero.querySelectorAll<HTMLElement>('.tp-hero-copy>*').forEach(el=>{
      if(!/^(H1|P)$/.test(el.tagName)){rects.push(el.getBoundingClientRect());return;}
      const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=document.createRange();
      for(let node=walk.nextNode();node;node=walk.nextNode()){
        if(!node.textContent?.trim())continue;
        range.selectNodeContents(node);rects.push(...[...range.getClientRects()].filter(r=>r.width>0));
      }
    });
    hero.querySelectorAll<HTMLElement>('.tp-hero-art,.tp-proof').forEach(el=>rects.push(el.getBoundingClientRect()));
    return rects.map(r=>({left:r.left-base.left-PAD,top:r.top-base.top-PAD,right:r.right-base.left+PAD,bottom:r.bottom-base.top+PAD}));
  };
  const overlaps=(a:{left:number;top:number;right:number;bottom:number},b:typeof a)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
  // A free place for a fragment of this size: random tries over the layer, clear of the content and of the other fragments.
  const place=(slot:Slot)=>{
    const w=layer.clientWidth,h=layer.clientHeight,block=obstacles();
    slot.el.textContent=slot.text;
    const fw=slot.el.offsetWidth+12,fh=slot.el.offsetHeight;
    const taken=slots.filter(s=>s!==slot&&s.state!=='hidden').map(s=>({left:s.el.offsetLeft-24,top:s.el.offsetTop-24,right:s.el.offsetLeft+s.el.offsetWidth+24,bottom:s.el.offsetTop+s.el.offsetHeight+24}));
    for(let i=0;i<60;i++){
      // From 40px under the menu (its bottom is ~98px), never in the strip right under it.
      const left=24+Math.random()*Math.max(1,w-fw-48),top=TOP+Math.random()*Math.max(1,h-fh-TOP-24);
      const box={left,top,right:left+fw,bottom:top+fh};
      if(block.some(b=>overlaps(box,b))||taken.some(b=>overlaps(box,b)))continue;
      slot.el.style.left=`${Math.round(left)}px`;slot.el.style.top=`${Math.round(top)}px`;
      return true;
    }
    return false;
  };
  const render=(slot:Slot)=>{slot.el.textContent=slot.text.slice(0,slot.shown);};
  const start=(slot:Slot,now:number)=>{
    slot.text=take();
    if(!place(slot)){slot.state='hidden';slot.el.textContent='';slot.at=now+800;return;}
    slot.shown=0;slot.state='typing';slot.at=now;slot.born=now;slot.next=now;render(slot);slot.el.dataset.typing='';
  };
  const wide=()=>innerWidth>=1024?6:innerWidth>=768?3:0;
  const build=()=>{
    const count=wide();
    while(slots.length<count){
      const el=document.createElement('pre');el.dataset.monoType='true';layer.append(el);
      slots.push({el,text:'',shown:0,state:'hidden',at:0,born:0,next:0});
    }
    while(slots.length>count)slots.pop()!.el.remove();
  };
  if(reducedMotion()){
    build();
    const settle=()=>slots.forEach(slot=>{slot.text=take();if(place(slot)){slot.shown=slot.text.length;render(slot);}else slot.el.textContent='';});
    document.fonts?.ready.then(settle);
    return;
  }
  const tick=(now:number)=>{
    frame=0;if(!running)return;
    if(now-lastSwap>SWAP){
      lastSwap=now;
      // The two oldest fragments that have finished typing make way.
      slots.filter(s=>s.state==='idle').sort((a,b)=>a.born-b.born).slice(0,2).forEach(s=>{s.state='erasing';s.next=now;s.el.dataset.typing='';});
    }
    slots.forEach(slot=>{
      if(slot.state==='hidden'){if(now>=slot.at)start(slot,now);return;}
      if(slot.state==='typing'&&now>=slot.next){
        slot.shown++;render(slot);
        const char=slot.text[slot.shown-1];
        slot.next=now+(char==='\n'?LINE_PAUSE:TYPE);
        if(slot.shown>=slot.text.length){slot.state='idle';delete slot.el.dataset.typing;}
      }else if(slot.state==='erasing'&&now>=slot.next){
        slot.shown=Math.max(0,slot.shown-2);render(slot);slot.next=now+ERASE*2;
        if(!slot.shown){slot.state='hidden';delete slot.el.dataset.typing;slot.at=now+300+Math.random()*500;}
      }
    });
    frame=requestAnimationFrame(tick);
  };
  const play=()=>{if(running||!slots.length)return;running=true;frame=requestAnimationFrame(tick);};
  const pause=()=>{running=false;cancelAnimationFrame(frame);frame=0;};
  let visible=true;
  const sync=()=>{if(visible&&!document.hidden)play();else pause();};
  new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync();}).observe(layer);
  document.addEventListener('visibilitychange',sync);
  addEventListener('resize',()=>{const before=slots.length;build();if(slots.length&&!before)sync();if(!slots.length)pause();});
  // After the heading has come in: staggered starts so the fragments do not all type at once.
  Promise.race([document.fonts?.ready??Promise.resolve(),new Promise(resolve=>setTimeout(resolve,800))]).then(()=>setTimeout(()=>{
    build();const now=performance.now();lastSwap=now;
    slots.forEach((slot,i)=>{slot.state='hidden';slot.at=now+i*450;});
    sync();
  },1400));
}
