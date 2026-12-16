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
  const items=(group:HTMLElement)=>[...group.children].filter((el):el is HTMLElement=>el instanceof HTMLElement);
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
