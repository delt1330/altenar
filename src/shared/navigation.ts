import {gamingPlatformUrl,mobileAppUrl,turnkeyProductUrl,frontEndApiUrl,widgetsLibraryUrl,ssbtMonitoringUrl,retailUrl,aboutUrl,exhibitionsUrl,iceBarcelonaUrl} from './routes';
export function mountNavigation(){
  const nav=document.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]');
  const links=Array.from(nav?.querySelectorAll<HTMLElement>('[data-name="navbar__link"]')||[]);
  const link=(name:RegExp)=>links.find(el=>name.test((el.textContent||'').trim()));
  const solutions=link(/^solutions$/i),products=link(/^products$/i),events=link(/^events$/i),company=link(/^company$/i);
  if(!nav||!solutions)return()=>{};
  nav.dataset.sharedNavigation='true';
  const logo=nav.querySelector<HTMLElement>('[data-name="logo_main"]');
  const goHome=(e:Event)=>{e.preventDefault();e.stopImmediatePropagation();window.location.assign(import.meta.env.BASE_URL);};
  const logoKey=(e:KeyboardEvent)=>{if(e.key==='Enter'||e.key===' ')goHome(e);};
  logo?.setAttribute('aria-label','Home');
  logo?.addEventListener('click',goHome,true);
  logo?.addEventListener('keydown',logoKey,true);
  const menus:Dropdown[]=[];
  const stage=createStage();
  const burger=mountBurger(nav,()=>menus.forEach(menu=>menu.closeSub()));
  const hide=mountScrollHide(nav,()=>{menus.forEach(menu=>menu.close());burger.close();});
  const closeOthers=(self:Dropdown)=>menus.forEach(menu=>{if(menu!==self)menu.close();});
  const order=(el:HTMLElement)=>links.indexOf(el);
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';

  // List items carry their label in a span, so hover can move the text 4px right without moving the highlight.
  const item=(label:string,attrs='')=>`<button type="button"${attrs}><span class="glow-mega-item">${label}</span></button>`;
  const sports=`<div class="glow-mega-sports"><div class="glow-mega-label">Sportsbook</div><a href="${turnkeyProductUrl}"><strong>Turnkey Sportsbook</strong><span>Find the right way to launch or scale</span></a><a href="${retailUrl}"><strong>Retail</strong><span>Find the right way to launch</span></a><button type="button"><strong>Full Gaming</strong><span>Sportsbook and casino on one platform</span></button></div>`;
  const services=`<div class="glow-mega-services"><div class="glow-mega-label">Managed services</div>${['Integration','Migration','Implementation','Business support','Risk &amp; trading','Client success'].map(label=>item(label)).join('')}</div>`;
  // Desktop panel (Figma 8095:24466): three solution cards (Boris 20.12: White Label and Omni Channel out, Full Gaming in, with
  // the prototype's picture, 21.12), then the Managed services list. The burger keeps the plain lists above.
  const arrow='<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 6H9.5M6 9.5L9.5 6L6 2.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card=(tag:string,attrs:string,title:string,sub:string,art:string,cta='See solution')=>`<${tag} class="glow-mega-card" ${attrs}><span class="glow-mega-card__text"><span class="glow-mega-card__title">${title}</span><span class="glow-mega-card__sub">${sub}</span></span><span class="glow-mega-card__art">${art?`<img src="/shared/mega-menu/${art.includes('.')?art:`${art}.png`}" alt="" width="400" height="400" loading="lazy">`:''}</span><span class="glow-mega-card__cta"><span>${cta}</span><span class="glow-mega-arrow">${arrow}${arrow}</span></span></${tag}>`;
  const cards=`<div class="glow-mega-solutions"><div class="glow-mega-label">Solution</div><div class="glow-mega-cards">${card('a',`href="${turnkeyProductUrl}"`,'Turnkey','Find the right way to launch or scale','turnkey')}${card('a',`href="${retailUrl}"`,'Retail','Find the right way to launch','retail')}${card('button','type="button"','Full Gaming','Sportsbook and casino on one platform','omni')}</div></div>`;
  // Non-link items lead to the Solutions section.
  const toSolutions=()=>document.querySelector<HTMLElement>('[data-name="section-solutions"]')?.scrollIntoView({behavior:reduced(),block:'start'});
  menus.push(mountDropdown(nav,solutions,burger,stage,{order:order(solutions),id:'glow-solutions',menu:`${cards}${services}`,sub:`${sports}${services}`,onButton:toSolutions,closeOthers}));

  // Products panel (Figma 9051:75377): five product cards, each with its page and, small, the illustration of that page's
  // hero (Boris 21.12): stills of the hero scenes taken at 1440, on transparency (public/shared/mega-menu/product-*.webp).
  if(products){
    const list:[string,string,string,string][]=[
      ['Native Mobile App','Branded sportsbook apps for iOS and Android.',mobileAppUrl,'product-mobile.webp'],
      ['Altenar Gaming Platform','Sportsbook, casino and player accounts in one platform.',gamingPlatformUrl,'product-agp.webp'],
      ['Sportsbook Front-End Widgets Library','Build your front end with configurable widgets.',widgetsLibraryUrl,'product-widgets.webp'],
      ['Sportsbook Front-End API','Build and control your own sportsbook front end.',frontEndApiUrl,'product-api.webp'],
      ['SSBT Monitoring Software','Monitor self-service betting terminals remotely.',ssbtMonitoringUrl,'product-ssbt.webp'],
    ];
    const productCards=list.map(([title,sub,url,art])=>card('a',`href="${url}"`,title,sub,art,'See product')).join('');
    const productLinks=list.map(([title,,url])=>url?`<a href="${url}"><span class="glow-mega-item">${title}</span></a>`:item(title)).join('');
    menus.push(mountDropdown(nav,products,burger,stage,{order:order(products),id:'glow-products',variant:'products',menu:`<div class="glow-mega-cards">${productCards}</div>`,sub:`<div class="glow-mega-group"><div class="glow-mega-links">${productLinks}</div></div>`,onButton:()=>{},closeOthers}));
  }

  const longSvg='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.33 8H12.67M8 12.67L12.67 8L8 3.33" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // Right arrows in the panels share the cards' roll: two copies, the visible one leaves right as the other comes in from the left.
  const longArrow=`<span class="glow-mega-arrow">${longSvg}${longSvg}</span>`;
  const group=(label:string,items:string)=>`<div class="glow-mega-group"><div class="glow-mega-label">${label}</div><div class="glow-mega-links">${items}</div></div>`;
  // Events panel: the prototype's lists (21.12) — Expos with All expos and meetings and the upcoming expos with their dates,
  // then Altenar Events — and the next event card on the right, with no label over it (Boris, 21.12).
  // All expos and meetings leads to the Exhibitions page (22.12), the card to the event's own page (23.12); the rest have no pages yet and only close the menu.
  if(events){
    const dated=(title:string,date:string)=>`<button type="button" class="glow-mega-dated"><span class="glow-mega-item">${title}</span><span class="glow-mega-date">${date}</span></button>`;
    const upcoming=([['SIGMA Africa','15–17 Feb · Cape Town'],['Africa Gaming Expo','16–19 Mar · Lagos'],['GAT Expo Cartagena','30 Mar – 1 Apr · Cartagena']] as const).map(([title,date])=>dated(title,date)).join('');
    const expos=`<div class="glow-mega-group"><div class="glow-mega-label">Expos</div><div class="glow-mega-links"><a href="${exhibitionsUrl}"><span class="glow-mega-item">All expos and meetings</span></a></div><div class="glow-mega-label glow-mega-label--next">Upcoming</div><div class="glow-mega-links">${upcoming}</div></div>`;
    const own=group('Altenar Events',`${item('Malta Tech Talks')}${item('Malta Business Talks')}`);
    const next=`<div class="glow-mega-next"><a href="${iceBarcelonaUrl}" class="glow-mega-promo"><img src="/shared/mega-menu/next-event.webp" alt="" width="560" height="528" loading="lazy"><span class="glow-mega-promo__tag">January 2027</span><span class="glow-mega-promo__text"><span class="glow-mega-promo__title">ICE Barcelona</span><span class="glow-mega-promo__sub">Expo · Barcelona</span></span></a></div>`;
    menus.push(mountDropdown(nav,events,burger,stage,{order:order(events),id:'glow-events',variant:'events',menu:`<div class="glow-mega-nav"><div class="glow-mega-groups">${expos}${own}</div></div>${next}`,sub:`${expos}${own}`,onButton:()=>{},closeOthers}));
  }

  // Company panel (prototype, variant B): the company pages, then the awards card. About Us has its page (23.12); the rest have none yet and only close the menu.
  if(company){
    const pages=`<div class="glow-mega-links"><a href="${aboutUrl}"><span class="glow-mega-item">About Us</span></a>${['Gambling Licences','Territories of Expertise','Press &amp; Media'].map(label=>item(label)).join('')}</div>`;
    const awards=`<button type="button" class="glow-mega-promo"><img src="/shared/mega-menu/awards.webp" alt="" width="640" height="857" loading="lazy"><span class="glow-mega-promo__tag">Awards 2026</span><span class="glow-mega-promo__body"><span class="glow-mega-promo__text"><span class="glow-mega-promo__title">5 industry awards this year</span><span class="glow-mega-promo__sub">Including Sportsbook Platform Provider of the Year at BEGE Awards 2026</span></span><span class="glow-mega-promo__link">See all awards${longArrow}</span></span></button>`;
    menus.push(mountDropdown(nav,company,burger,stage,{order:order(company),id:'glow-company',variant:'company',align:'right',menu:`${pages}${awards}`,sub:`<div class="glow-mega-group">${pages}</div>`,onButton:()=>{},closeOthers}));
  }
  // Pointing at another link in the bar closes an open panel, so only one link is highlighted at a time.
  const pill=mountNavPill(nav,links);
  const plain=links.filter(el=>!el.dataset.navSubmenu);
  // Passing over it on the way to the next panel (Products → Events crosses Clients & Cases) keeps the morph, as the prototype:
  // the close waits 80ms and entering a link with a panel cancels it.
  let plainTimer=0;
  const closeAll=()=>{if(matchMedia(COMPACT).matches)return;clearTimeout(plainTimer);plainTimer=window.setTimeout(()=>menus.forEach(menu=>menu.close()),80);};
  const keep=()=>clearTimeout(plainTimer);
  const withPanel=links.filter(el=>el.dataset.navSubmenu);
  plain.forEach(el=>el.addEventListener('pointerenter',closeAll));withPanel.forEach(el=>el.addEventListener('pointerenter',keep));
  return()=>{clearTimeout(plainTimer);pill();plain.forEach(el=>el.removeEventListener('pointerenter',closeAll));withPanel.forEach(el=>el.removeEventListener('pointerenter',keep));menus.forEach(menu=>menu.dispose());stage.dispose();burger.dispose();hide();logo?.removeEventListener('click',goHome,true);logo?.removeEventListener('keydown',logoKey,true);delete nav.dataset.sharedNavigation;};
}

type Dropdown={close:()=>void;closeSub:()=>void;dispose:()=>void};
type Burger=ReturnType<typeof mountBurger>;
type Stage=ReturnType<typeof createStage>;
type DropdownOptions={id:string;order:number;variant?:string;align?:'right';menu:string;sub:string;onButton:(button:HTMLElement)=>void;closeOthers:(self:Dropdown)=>void};

// A nav link with a dropdown: a glass panel under the island on wide screens, an accordion under its row in the burger.
function mountDropdown(nav:HTMLElement,trigger:HTMLElement,burger:Burger,stage:Stage,{id,order,variant,align,menu:menuHtml,sub:subHtml,onButton,closeOthers}:DropdownOptions):Dropdown{
  const menu=document.createElement('div');menu.className='glow-mega-menu';menu.id=`${id}-menu`;menu.hidden=true;
  if(variant)menu.dataset.menu=variant;
  if(align)menu.dataset.align=align;
  menu.innerHTML=menuHtml;
  const glide=mountGlide(menu);
  document.body.append(menu);trigger.setAttribute('role','button');trigger.tabIndex=0;trigger.setAttribute('aria-controls',menu.id);trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-haspopup','true');
  const sub=document.createElement('div');sub.className='glow-nav-sub';sub.id=`${id}-sub`;sub.inert=true;
  if(variant)sub.dataset.menu=variant;
  sub.innerHTML=`<div class="glow-nav-sub-inner">${subHtml}</div>`;trigger.after(sub);
  // Centred under the island; a right-aligned panel (Company) ends under its link instead, 20px past it, inside the window.
  const position=()=>{const rect=nav.getBoundingClientRect();menu.style.top=`${rect.bottom}px`;
    if(align!=='right')return;
    const right=Math.min(innerWidth-20,trigger.getBoundingClientRect().right+20);
    menu.style.setProperty('left',`${Math.max(20,right-menu.offsetWidth)}px`,'important');};
  const compactQuery=matchMedia(COMPACT),compact=()=>compactQuery.matches;
  const setSub=(open:boolean)=>{sub.classList.toggle('glow-nav-sub-open',open);sub.inert=!open;if(compact())trigger.setAttribute('aria-expanded',String(open));};
  trigger.dataset.navSubmenu='true';
  let timer=0,isOpen=false;
  // The stage shows the panel first, so closing the others turns into a morph from theirs rather than a close and reopen.
  const setOpen=(open:boolean)=>{clearTimeout(timer);isOpen=open;if(open){stage.show(menu,order,position);closeOthers(self);}else stage.hide(menu);trigger.setAttribute('aria-expanded',String(open));nav.classList.toggle('glow-menu-open',open);};
  // Hover intent as the prototype: a panel opens after 90ms (40ms when another is already open, so moving along the bar
  // morphs at once) and closes 220ms after the pointer leaves the bar and the panel.
  const enter=()=>{if(compact())return;clearTimeout(timer);if(!isOpen)timer=window.setTimeout(()=>setOpen(true),stage.isOpen()?40:90);};
  const cancel=()=>{if(!isOpen)clearTimeout(timer);};
  const leave=()=>{if(compact())return;clearTimeout(timer);timer=window.setTimeout(()=>{if(isOpen)setOpen(false);},220);};
  const toggle=(e:Event)=>{e.preventDefault();e.stopPropagation();if(compact())setSub(!sub.classList.contains('glow-nav-sub-open'));else setOpen(!isOpen);};
  const click=(e:Event)=>{if(compact())return toggle(e);e.preventDefault();e.stopPropagation();setOpen(true);};
  const key=(e:KeyboardEvent)=>{if(e.key==='Enter'||e.key===' ')toggle(e);else if(e.key==='Escape'&&!compact()){setOpen(false);trigger.focus();}};
  const menuKey=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.focus();}};
  const outside=(e:PointerEvent)=>{if(isOpen&&!nav.contains(e.target as Node)&&!menu.contains(e.target as Node))setOpen(false);};
  // A pick from either list closes everything; buttons then do what the menu says.
  const pick=(e:Event)=>{const target=e.target as HTMLElement;
    if(target.closest('a[href]')){setOpen(false);burger.close();return;}
    const button=target.closest<HTMLElement>('button');if(!button)return;
    const fromBurger=burger.isOpen();setOpen(false);burger.close();if(fromBurger&&(e as MouseEvent).detail===0)burger.focus();
    onButton(button);};
  const syncMode=()=>{setOpen(false);setSub(false);trigger.setAttribute('aria-controls',compact()?sub.id:menu.id);trigger.setAttribute('aria-expanded','false');if(compact())trigger.removeAttribute('aria-haspopup');else trigger.setAttribute('aria-haspopup','true');};
  const self:Dropdown={
    close:()=>{if(isOpen)setOpen(false);},
    closeSub:()=>setSub(false),
    dispose:()=>{clearTimeout(timer);compactQuery.removeEventListener('change',syncMode);delete trigger.dataset.navSubmenu;trigger.removeEventListener('pointerenter',enter);trigger.removeEventListener('pointerleave',cancel);trigger.removeEventListener('click',click);trigger.removeEventListener('keydown',key);nav.removeEventListener('pointerleave',leave);menu.removeEventListener('pointerenter',enter);menu.removeEventListener('pointerleave',leave);window.removeEventListener('resize',position);window.removeEventListener('scroll',position);menu.removeEventListener('keydown',menuKey);menu.removeEventListener('click',pick);sub.removeEventListener('click',pick);document.removeEventListener('pointerdown',outside);glide();menu.remove();sub.remove();nav.classList.remove('glow-menu-open');trigger.removeAttribute('aria-controls');trigger.removeAttribute('aria-expanded');trigger.removeAttribute('aria-haspopup');},
  };
  trigger.addEventListener('pointerenter',enter);trigger.addEventListener('pointerleave',cancel);trigger.addEventListener('click',click);trigger.addEventListener('keydown',key);nav.addEventListener('pointerleave',leave);menu.addEventListener('pointerenter',enter);menu.addEventListener('pointerleave',leave);window.addEventListener('resize',position);window.addEventListener('scroll',position,{passive:true});menu.addEventListener('keydown',menuKey);menu.addEventListener('click',pick);sub.addEventListener('click',pick);document.addEventListener('pointerdown',outside);compactQuery.addEventListener('change',syncMode);syncMode();
  return self;
}

// Moves a highlight to an item's box inside a positioned host. Its corners come from navigation.css (and corner smoothing),
// not from the item. The first move after hiding jumps there and fades in;
// later moves slide (the transition lives in navigation.css).
function placeHighlight(host:HTMLElement,mark:HTMLElement,item:HTMLElement){
  const h=host.getBoundingClientRect(),r=item.getBoundingClientRect();
  const frame={translate:`${r.left-h.left-host.clientLeft}px ${r.top-h.top-host.clientTop}px`,width:`${r.width}px`,height:`${r.height}px`};
  if(!mark.classList.contains('is-on')){mark.style.transition='none';Object.assign(mark.style,frame);void mark.offsetWidth;mark.style.transition='';}
  else Object.assign(mark.style,frame);
  mark.classList.add('is-on');
}

// One hover surface per panel glides between its rows instead of each row lighting up on its own (prototype).
function mountGlide(menu:HTMLElement){
  const ROWS='.glow-mega-links>:is(button,a),.glow-mega-services>button,.glow-mega-all';
  const mark=document.createElement('span');mark.className='glow-mega-glide';mark.setAttribute('aria-hidden','true');
  menu.prepend(mark);menu.dataset.glide='';
  let hideTimer=0;
  const row=(t:EventTarget|null)=>t instanceof Element?t.closest<HTMLElement>(ROWS):null;
  const to=(item:HTMLElement)=>{clearTimeout(hideTimer);placeHighlight(menu,mark,item);};
  const hide=(ms:number)=>{clearTimeout(hideTimer);hideTimer=window.setTimeout(()=>mark.classList.remove('is-on'),ms);};
  const over=(e:PointerEvent)=>{const item=row(e.target);if(item&&menu.contains(item))to(item);};
  const out=(e:PointerEvent)=>{if(row(e.target)&&!row(e.relatedTarget))hide(140);};
  const leave=()=>hide(60);
  const focus=(e:FocusEvent)=>{const item=row(e.target);if(item&&(e.target as HTMLElement).matches(':focus-visible'))to(item);};
  const blur=(e:FocusEvent)=>{if(!menu.contains(e.relatedTarget as Node))hide(0);};
  menu.addEventListener('pointerover',over);menu.addEventListener('pointerout',out);menu.addEventListener('pointerleave',leave);
  menu.addEventListener('focusin',focus);menu.addEventListener('focusout',blur);
  return()=>{clearTimeout(hideTimer);menu.removeEventListener('pointerover',over);menu.removeEventListener('pointerout',out);menu.removeEventListener('pointerleave',leave);menu.removeEventListener('focusin',focus);menu.removeEventListener('focusout',blur);mark.remove();};
}

// The bar's links share one highlight too: it slides to the link under the pointer and rests on the link whose panel is
// open. Wide screens only; the burger keeps its own row hover.
function mountNavPill(nav:HTMLElement,links:HTMLElement[]){
  const bar=nav.querySelector<HTMLElement>('[data-name="navbar/nav"]');
  if(!bar)return()=>{};
  const mark=document.createElement('span');mark.className='glow-nav-pill';mark.setAttribute('aria-hidden','true');
  bar.append(mark);nav.dataset.navPill='';
  const wide=()=>!matchMedia(COMPACT).matches;
  const open=()=>links.find(el=>el.getAttribute('aria-expanded')==='true');
  const rest=()=>{const el=open();if(el&&wide())placeHighlight(bar,mark,el);else mark.classList.remove('is-on');};
  const enter=(e:Event)=>{if(wide())placeHighlight(bar,mark,e.currentTarget as HTMLElement);};
  links.forEach(el=>el.addEventListener('pointerenter',enter));
  bar.addEventListener('pointerleave',rest);
  // A panel opening or closing (hover, click, keyboard, scroll-away) moves the highlight unless the pointer is on the bar.
  const watch=new MutationObserver(()=>{if(!bar.matches(':hover'))rest();});
  links.forEach(el=>watch.observe(el,{attributes:true,attributeFilter:['aria-expanded']}));
  addEventListener('resize',rest);
  return()=>{watch.disconnect();links.forEach(el=>el.removeEventListener('pointerenter',enter));bar.removeEventListener('pointerleave',rest);removeEventListener('resize',rest);mark.remove();delete nav.dataset.navPill;};
}

// One glass shell sits behind every panel; the panels themselves are transparent. Opening fades the shell and the panel
// in, a little scaled and raised (as gladia.io). Moving to another link morphs the shell to the new panel's box while the
// contents cross-fade sideways, in the direction of travel (as linear.app). Closing fades both out.
function createStage(){
  const shell=document.createElement('div');shell.className='glow-mega-shell';shell.hidden=true;shell.setAttribute('aria-hidden','true');
  document.body.append(shell);
  const EASE='cubic-bezier(.16,1,.3,1)';
  let current:HTMLElement|null=null,order=0,shellRun:Animation[]=[],frame=0;
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Labels, cards and rows rise 6px into place one after another, 22ms apart (the first ten).
  const STAGGER=':is(.glow-mega-label,.glow-mega-card,.glow-mega-links>*,.glow-mega-services>button,.glow-mega-all,.glow-mega-promo)';
  const stagger=(menu:HTMLElement,delay:number)=>menu.querySelectorAll<HTMLElement>(STAGGER).forEach((el,i)=>el.animate(
    [{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:420,delay:delay+Math.min(i,10)*22,easing:EASE,fill:'backwards'}));
  const box=(r:DOMRect)=>({left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
  const stopShell=()=>{shellRun.forEach(a=>a.cancel());shellRun=[];};
  // A leaving panel takes no pointer and hides once faded, unless it was opened again meanwhile.
  const fadeOut=(el:HTMLElement,frames:Keyframe[],duration:number)=>{
    el.getAnimations().forEach(a=>a.cancel());el.style.pointerEvents='none';
    const a=el.animate(frames,{duration,easing:'ease',fill:'forwards'});
    const done=()=>{a.cancel();el.style.pointerEvents='';if(el!==current)el.hidden=true;};
    a.finished.then(done,done);
  };
  const sync=()=>{frame=0;if(current&&!shellRun.length)Object.assign(shell.style,box(current.getBoundingClientRect()));};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync);};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  return{
    show(menu:HTMLElement,ord:number,position:()=>void){
      if(current===menu)return;
      const prev=current,dir=ord>=order?1:-1,from=prev?shell.getBoundingClientRect():null;
      current=menu;order=ord;
      stopShell();menu.getAnimations({subtree:true}).forEach(a=>a.cancel());menu.style.pointerEvents='';
      menu.hidden=false;position();
      const to=menu.getBoundingClientRect();
      shell.dataset.menu=menu.dataset.menu||'';shell.hidden=false;Object.assign(shell.style,box(to));
      if(still()){if(prev)prev.hidden=true;return;}
      if(prev&&from){
        const morph=shell.animate([box(from),box(to)],{duration:500,easing:EASE});shellRun=[morph];
        morph.finished.then(()=>{shellRun=shellRun.filter(a=>a!==morph);},()=>{});
        fadeOut(prev,[{opacity:1,translate:'0 0'},{opacity:0,translate:`${-dir*28}px 0`}],220);
        menu.animate([{opacity:0,translate:`${dir*28}px 0`},{opacity:1,translate:'0 0'}],{duration:440,delay:70,easing:EASE,fill:'backwards'});
      }else{
        // As the prototype: the glass fades in quickly while it settles from a little smaller and higher, then the
        // contents rise one after another.
        const settle=[{translate:'0 -8px',scale:'.985'},{translate:'0 0',scale:'1'}],appear=[{opacity:0},{opacity:1}];
        const rise=shell.animate(settle,{duration:500,easing:EASE}),fade=shell.animate(appear,{duration:250,easing:'ease'});
        shellRun=[rise,fade];
        rise.finished.then(()=>{shellRun=shellRun.filter(a=>a!==rise&&a!==fade);},()=>{});
        menu.animate(settle,{duration:500,easing:EASE});menu.animate(appear,{duration:260,easing:'ease'});
        stagger(menu,40);
      }
    },
    hide(menu:HTMLElement){
      if(menu!==current)return;
      current=null;stopShell();
      if(still()){menu.hidden=true;shell.hidden=true;return;}
      const frames=[{opacity:1,translate:'0 0',scale:'1'},{opacity:0,translate:'0 -6px',scale:'.985'}];
      const fade=shell.animate(frames,{duration:260,easing:'ease',fill:'forwards'});shellRun=[fade];
      fade.finished.then(()=>{if(!current)shell.hidden=true;fade.cancel();shellRun=shellRun.filter(a=>a!==fade);},()=>{});
      fadeOut(menu,[{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -6px'}],220);
    },
    isOpen:()=>!!current,
    dispose(){removeEventListener('scroll',schedule);removeEventListener('resize',schedule);cancelAnimationFrame(frame);shell.remove();},
  };
}

// Below this width the links collapse behind a burger: logo, language,
// Contact us and the burger stay in the bar (see navigation.css).
const COMPACT='(max-width: 1080px)';

function mountBurger(nav:HTMLElement,onClose:()=>void){
  const links=nav.querySelector<HTMLElement>('[data-name="navbar/nav"]'),actions=nav.querySelector<HTMLElement>('[data-name="navbar-actions__pair"]');
  if(!links||!actions)return{close:()=>{},isOpen:()=>false,focus:()=>{},dispose:()=>{}};
  links.id||=`glow-nav-links`;
  const button=document.createElement('button');button.type='button';button.className='glow-nav-burger';
  button.setAttribute('aria-label','Menu');button.setAttribute('aria-controls',links.id);button.setAttribute('aria-expanded','false');
  button.innerHTML='<span></span><span></span>';actions.append(button);
  const set=(open:boolean)=>{nav.classList.toggle('glow-burger-open',open);button.setAttribute('aria-expanded',String(open));if(!open)onClose();};
  const toggle=()=>set(!nav.classList.contains('glow-burger-open'));
  const close=()=>set(false);
  const isOpen=()=>nav.classList.contains('glow-burger-open');
  const outside=(e:PointerEvent)=>{if(!nav.contains(e.target as Node))close();};
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&isOpen()){close();button.focus();}};
  // Keyboard users get focus back on the burger instead of losing it inside the hidden panel.
  const pick=(e:Event)=>{if((e.target as HTMLElement).closest('[data-name="navbar__link"]:not([data-nav-submenu])')){close();if((e as MouseEvent).detail===0)button.focus({preventScroll:true});}};
  const resize=()=>{if(!matchMedia(COMPACT).matches)close();};
  button.addEventListener('click',toggle);links.addEventListener('click',pick);document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);window.addEventListener('resize',resize);
  return{close,isOpen,focus:()=>button.focus({preventScroll:true}),dispose:()=>{close();button.remove();links.removeEventListener('click',pick);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);window.removeEventListener('resize',resize);}};
}

// Scrolling down slides the island away; any upward scroll brings it back.
// It stays visible near the top, while focused, and while a menu is open
// (opening one is an explicit request to see it).
const NARROW_RANGE=800;
function mountScrollHide(nav:HTMLElement,onHide:()=>void){
  let last=window.scrollY,hidden=false,frame=0;
  const set=(hide:boolean)=>{if(hide===hidden)return;hidden=hide;nav.classList.toggle('glow-nav-hidden',hide);if(hide)onHide();};
  const update=()=>{
    frame=0;const y=Math.max(0,window.scrollY),delta=y-last;
    // Wide at the very top, narrowing over the first NARROW_RANGE px of scroll; the island never hides inside that range.
    nav.style.setProperty('--nav-wide',String(Math.round((1-Math.min(1,y/NARROW_RANGE))*1000)/1000));
    if(y<NARROW_RANGE||nav.contains(document.activeElement))set(false);
    else if(delta>6)set(true);
    else if(delta<-6)set(false);
    if(Math.abs(delta)>6||y<NARROW_RANGE)last=y;
  };
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
  const focus=()=>set(false);
  update();window.addEventListener('scroll',scroll,{passive:true});nav.addEventListener('focusin',focus);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);nav.removeEventListener('focusin',focus);nav.classList.remove('glow-nav-hidden');nav.style.removeProperty('--nav-wide');};
}
