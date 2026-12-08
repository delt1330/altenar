import {gamingPlatformUrl,mobileAppUrl,turnkeyProductUrl} from './routes';
import {mountTextRoll} from './text-roll';
export function mountNavigation(){
  mountTextRoll();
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
  const burger=mountBurger(nav,()=>menus.forEach(menu=>menu.closeSub()));
  const hide=mountScrollHide(nav,()=>{menus.forEach(menu=>menu.close());burger.close();});
  const closeOthers=(self:Dropdown)=>menus.forEach(menu=>{if(menu!==self)menu.close();});
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';

  // List items carry their label in a span, so hover can move the text 4px right without moving the highlight.
  const item=(label:string,attrs='')=>`<button type="button"${attrs}><span class="glow-mega-item">${label}</span></button>`;
  const sports=`<div class="glow-mega-sports"><div class="glow-mega-label">Sportsbook</div><a href="${turnkeyProductUrl}"><strong>Turnkey Sportsbook</strong><span>Find the right way to launch or scale</span></a><button type="button"><strong>Retail</strong><span>Find the right way to launch</span></button><button type="button"><strong>White label</strong><span>Find the way to launch or scale</span></button><button type="button"><strong>Omni channel</strong><span>Find the right way to launch or scale</span></button></div>`;
  const services=`<div class="glow-mega-services"><div class="glow-mega-label">Managed services</div>${['Integration','Migration','Implementation','Business support','Risk &amp; trading','Client success'].map(label=>item(label)).join('')}</div>`;
  // Desktop panel (Figma 8095:24466): four solution cards, then the Managed services list. The burger keeps the plain lists above.
  const arrow='<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 6H9.5M6 9.5L9.5 6L6 2.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card=(tag:string,attrs:string,title:string,sub:string,art:string,cta='See solution')=>`<${tag} class="glow-mega-card" ${attrs}><span class="glow-mega-card__text"><span class="glow-mega-card__title">${title}</span><span class="glow-mega-card__sub">${sub}</span></span><span class="glow-mega-card__art"><img src="/shared/mega-menu/${art}.png" alt="" width="400" height="400" loading="lazy"></span><span class="glow-mega-card__cta"><span>${cta}</span>${arrow}</span></${tag}>`;
  const cards=`<div class="glow-mega-solutions"><div class="glow-mega-label">Solution</div><div class="glow-mega-cards">${card('a',`href="${turnkeyProductUrl}"`,'Turnkey','Find the right way to launch or scale','turnkey')}${card('button','type="button"','Retail','Find the right way to launch','retail')}${card('button','type="button"','White Label','Find the way to launch or scale','white-label')}${card('button','type="button"','Omni Channel','Find the right way to launch or scale','omni')}</div></div>`;
  // Non-link items lead to the Solutions section.
  const toSolutions=()=>document.querySelector<HTMLElement>('[data-name="section-solutions"]')?.scrollIntoView({behavior:reduced(),block:'start'});
  menus.push(mountDropdown(nav,solutions,burger,{id:'glow-solutions',menu:`${cards}${services}`,sub:`${sports}${services}`,onButton:toSolutions,closeOthers}));

  // Products panel (Figma 9051:75377): five product cards. Mobile App and Gaming Platform have pages; the rest only close the menu.
  if(products){
    const list:[string,string,string?][]=[
      ['Native Mobile App','Branded sportsbook apps for iOS and Android.',mobileAppUrl],
      ['Altenar Gaming Platform','Sportsbook, casino and player accounts in one platform.',gamingPlatformUrl],
      ['Sportsbook Front-End Widgets Library','Build your front end with configurable widgets.'],
      ['Sportsbook Front-End API','Build and control your own sportsbook front end.'],
      ['SSBT Monitoring Software','Monitor self-service betting terminals remotely.'],
    ];
    const productCards=list.map(([title,sub,url])=>card(url?'a':'button',url?`href="${url}"`:'type="button"',title,sub,'product','See product')).join('');
    const productLinks=list.map(([title,,url])=>url?`<a href="${url}"><span class="glow-mega-item">${title}</span></a>`:item(title)).join('');
    menus.push(mountDropdown(nav,products,burger,{id:'glow-products',variant:'products',menu:`<div class="glow-mega-cards">${productCards}</div>`,sub:`<div class="glow-mega-group"><div class="glow-mega-links">${productLinks}</div></div>`,onButton:()=>{},closeOthers}));
  }

  const longArrow='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.33 8H12.67M8 12.67L12.67 8L8 3.33" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const group=(label:string,items:string)=>`<div class="glow-mega-group"><div class="glow-mega-label">${label}</div><div class="glow-mega-links">${items}</div></div>`;
  // Events panel (prototype, variant A): the next event card on the left, Expos and Altenar events lists and All events on the right.
  // There are no event pages yet: Book a meeting opens the contact form (as Contact us), the rest only close the menu.
  if(events){
    const expos=group('Expos',`${item('Expo calendar')}${item('Book a meeting',' data-nav-action="contact"')}`);
    const own=group('Altenar events',`${item('Malta Tech Talks')}${item('Malta Business Talks')}`);
    const all=`<button type="button" class="glow-mega-all"><span class="glow-mega-item">All events</span>${longArrow}</button>`;
    const next=`<div class="glow-mega-next"><div class="glow-mega-label">Next event</div><button type="button" class="glow-mega-promo"><img src="/shared/mega-menu/next-event.webp" alt="" width="560" height="528" loading="lazy"><span class="glow-mega-promo__tag">January 2027</span><span class="glow-mega-promo__text"><span class="glow-mega-promo__title">ICE Barcelona</span><span class="glow-mega-promo__sub">Expo · Barcelona</span></span></button></div>`;
    const contact=()=>nav.querySelector<HTMLElement>("[data-name='navbar__cta']")?.click();
    menus.push(mountDropdown(nav,events,burger,{id:'glow-events',variant:'events',menu:`${next}<div class="glow-mega-nav"><div class="glow-mega-groups">${expos}${own}</div>${all}</div>`,sub:`${expos}${own}<div class="glow-mega-group">${all}</div>`,onButton:button=>{if(button.dataset.navAction==='contact')contact();},closeOthers}));
  }

  // Company panel (prototype, variant B): the company pages, then the awards card. No pages yet: items only close the menu.
  if(company){
    const pages=`<div class="glow-mega-links">${['About Us','Gambling Licences','Territories of Expertise','Press &amp; Media'].map(label=>item(label)).join('')}</div>`;
    const awards=`<button type="button" class="glow-mega-promo"><img src="/shared/mega-menu/awards.webp" alt="" width="640" height="857" loading="lazy"><span class="glow-mega-promo__tag">Awards 2026</span><span class="glow-mega-promo__body"><span class="glow-mega-promo__text"><span class="glow-mega-promo__title">5 industry awards this year</span><span class="glow-mega-promo__sub">Including Sportsbook Platform Provider of the Year at BEGE Awards 2026</span></span><span class="glow-mega-promo__link">See all awards${longArrow}</span></span></button>`;
    menus.push(mountDropdown(nav,company,burger,{id:'glow-company',variant:'company',align:'right',menu:`${pages}${awards}`,sub:`<div class="glow-mega-group">${pages}</div>`,onButton:()=>{},closeOthers}));
  }
  // Pointing at another link in the bar closes an open panel, so only one link is highlighted at a time.
  const plain=links.filter(el=>!el.dataset.navSubmenu);
  const closeAll=()=>{if(!matchMedia(COMPACT).matches)menus.forEach(menu=>menu.close());};
  plain.forEach(el=>el.addEventListener('pointerenter',closeAll));
  return()=>{plain.forEach(el=>el.removeEventListener('pointerenter',closeAll));menus.forEach(menu=>menu.dispose());burger.dispose();hide();logo?.removeEventListener('click',goHome,true);logo?.removeEventListener('keydown',logoKey,true);delete nav.dataset.sharedNavigation;};
}

type Dropdown={close:()=>void;closeSub:()=>void;dispose:()=>void};
type Burger=ReturnType<typeof mountBurger>;
type DropdownOptions={id:string;variant?:string;align?:'right';menu:string;sub:string;onButton:(button:HTMLElement)=>void;closeOthers:(self:Dropdown)=>void};

// A nav link with a dropdown: a glass panel under the island on wide screens, an accordion under its row in the burger.
function mountDropdown(nav:HTMLElement,trigger:HTMLElement,burger:Burger,{id,variant,align,menu:menuHtml,sub:subHtml,onButton,closeOthers}:DropdownOptions):Dropdown{
  const menu=document.createElement('div');menu.className='glow-mega-menu';menu.id=`${id}-menu`;menu.hidden=true;
  if(variant)menu.dataset.menu=variant;
  if(align)menu.dataset.align=align;
  menu.innerHTML=menuHtml;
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
  let timer=0;
  const setOpen=(open:boolean)=>{clearTimeout(timer);if(open)closeOthers(self);menu.hidden=!open;if(open)position();trigger.setAttribute('aria-expanded',String(open));nav.classList.toggle('glow-menu-open',open);};
  const enter=()=>{if(!compact())setOpen(true);},leave=()=>{if(compact())return;clearTimeout(timer);timer=window.setTimeout(()=>{if(!menu.hidden)setOpen(false);},180);};
  const toggle=(e:Event)=>{e.preventDefault();e.stopPropagation();if(compact())setSub(!sub.classList.contains('glow-nav-sub-open'));else setOpen(menu.hidden);};
  const click=(e:Event)=>{if(compact())return toggle(e);e.preventDefault();e.stopPropagation();setOpen(true);};
  const key=(e:KeyboardEvent)=>{if(e.key==='Enter'||e.key===' ')toggle(e);else if(e.key==='Escape'&&!compact()){setOpen(false);trigger.focus();}};
  const menuKey=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.focus();}};
  const outside=(e:PointerEvent)=>{if(!menu.hidden&&!nav.contains(e.target as Node)&&!menu.contains(e.target as Node))setOpen(false);};
  // A pick from either list closes everything; buttons then do what the menu says.
  const pick=(e:Event)=>{const target=e.target as HTMLElement;
    if(target.closest('a[href]')){setOpen(false);burger.close();return;}
    const button=target.closest<HTMLElement>('button');if(!button)return;
    const fromBurger=burger.isOpen();setOpen(false);burger.close();if(fromBurger&&(e as MouseEvent).detail===0)burger.focus();
    onButton(button);};
  const syncMode=()=>{setOpen(false);setSub(false);trigger.setAttribute('aria-controls',compact()?sub.id:menu.id);trigger.setAttribute('aria-expanded','false');if(compact())trigger.removeAttribute('aria-haspopup');else trigger.setAttribute('aria-haspopup','true');};
  const self:Dropdown={
    close:()=>{if(!menu.hidden)setOpen(false);},
    closeSub:()=>setSub(false),
    dispose:()=>{clearTimeout(timer);compactQuery.removeEventListener('change',syncMode);delete trigger.dataset.navSubmenu;trigger.removeEventListener('pointerenter',enter);trigger.removeEventListener('click',click);trigger.removeEventListener('keydown',key);nav.removeEventListener('pointerleave',leave);menu.removeEventListener('pointerenter',enter);menu.removeEventListener('pointerleave',leave);window.removeEventListener('resize',position);window.removeEventListener('scroll',position);menu.removeEventListener('keydown',menuKey);menu.removeEventListener('click',pick);sub.removeEventListener('click',pick);document.removeEventListener('pointerdown',outside);menu.remove();sub.remove();nav.classList.remove('glow-menu-open');trigger.removeAttribute('aria-controls');trigger.removeAttribute('aria-expanded');trigger.removeAttribute('aria-haspopup');},
  };
  trigger.addEventListener('pointerenter',enter);trigger.addEventListener('click',click);trigger.addEventListener('keydown',key);nav.addEventListener('pointerleave',leave);menu.addEventListener('pointerenter',enter);menu.addEventListener('pointerleave',leave);window.addEventListener('resize',position);window.addEventListener('scroll',position,{passive:true});menu.addEventListener('keydown',menuKey);menu.addEventListener('click',pick);sub.addEventListener('click',pick);document.addEventListener('pointerdown',outside);compactQuery.addEventListener('change',syncMode);syncMode();
  return self;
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
