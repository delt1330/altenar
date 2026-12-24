// Figma-style review comments on the live page, stored in Supabase
// (schema and access rules: supabase/review-comments.sql).
// - C toggles comment mode: drag to mark an area or click a point, then write.
// - Pins sit on the commented block and follow it while the page moves; every pin shows
//   its area: the marked rectangle, or for a click the element that was clicked.
// - Anyone with the link reads, comments and replies inside a comment's thread.
// - Signed-in admins give a comment a status (accepted or rejected: a mark on its pin), move
//   worked-out comments to the backlog (the `resolved` flag) and delete comments or single replies.
// - A comment with a status stays, grey and with its status: on the page a see-through pin without an area, in the list under those waiting.
// - Да / Нет / Подумать in the card reply and set the status in one click (admins).
// - A status set in the card closes it and opens the list.
// - The list has two tabs: this page (only when it has comments) and all pages. It opens on this page.
//   Status and person (once two people have threads there) are in the filter menu; what is chosen shows as chips.
// - Pointing at a comment in the list lights its object on the page; one off screen gets a marker at that edge.
//   Pointing at a pin lights its row in the list. Comments have no numbers: a pin is its author's avatar, a row has the exact time.
// - The list floats over the page or stands beside it (`dock`). Beside it, the page runs in a frame of its own (shell.js):
//   this script stays with the page, inside the frame, and draws the tool in the outer window. So there are two sets of
//   pixels: the tool's (`ui` window; every Box but a draft's) and the page's; `k` is the frame's scale between them.
// - Comment mode, the open list, its status and person carry over to the next page of the same tab (VIEW_KEY).
// - Motion is transform and opacity only, one short run each (Web Animations or review.css), none with reduced motion.
// - Comments of every page are loaded: the island's badge and a notice above it
//   show what this browser has not opened yet, the list groups them by page.
// The UI lives in a shadow root so the site's global styles and observers
// (mono type, corner smoothing) never touch it.
import {createClient, type RealtimeChannel} from '@supabase/supabase-js';
import css from './review.css?inline';

const SUPABASE_URL='https://xraxhrxqaoueebvhfvcb.supabase.co';
const SUPABASE_KEY='sb_publishable_8O71wnlUeqq8y6vG4dH-EA_jsOgQNo_'; // public key; access is limited by RLS
const NAME_KEY='altenar-review-name';
const SEEN_KEY='altenar-review-seen';
const VIEW_KEY='altenar-review-view';
const ADMIN_NAME='Boris';
const SETUP_SQL="alter table public.review_comments add column if not exists decision text check (decision in ('accepted','rejected'));";
const SQL_EDITOR='https://supabase.com/dashboard/project/xraxhrxqaoueebvhfvcb/sql/new';
const PIN=32;

type Comment={
  id:string;page:string;parent_id:string|null;anchor:string|null;
  rx:number|null;ry:number|null;rw:number|null;rh:number|null;
  px:number;py:number;pw:number;ph:number;vw:number|null;
  author:string;body:string;resolved:boolean;resolved_at:string|null;created_at:string;
  decision?:Decision|null;
};
type Decision='accepted'|'rejected';
type Status=Decision|'backlog';
type Tab='all'|'new'|Status;
type Scope='page'|'all';
type Place={path:string;at:number}; // an element and the share of it that stood in the middle of the screen
type Box={x:number;y:number;w:number;h:number};
type Draft={box:Box;anchor:string|null;rel:Box|null};

const sb=createClient(SUPABASE_URL,SUPABASE_KEY);

function pageKey(){
  const base=import.meta.env.BASE_URL||'/';
  let path=location.pathname.startsWith(base)?'/'+location.pathname.slice(base.length):location.pathname;
  path=path.replace(/index\.html$/,'');
  return path.endsWith('/')?path:path+'/';
}

const pageLabel=(p:string)=>p==='/'?'Home':p.replace(/^\/|\/$/g,'').replace(/-/g,' ');
const pageUrl=(p:string,id:string)=>`${(import.meta.env.BASE_URL||'/').replace(/\/$/,'')}${p}${location.search}#comment=${id}`;

// ---------- helpers ----------
const h=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string,text?:string)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
const storage={get:(k:string)=>{try{return localStorage.getItem(k)}catch{return null}},set:(k:string,v:string)=>{try{localStorage.setItem(k,v)}catch{/* ignore */}}};
/** Exact local date and time: "23 Dec, 14:05"; the year only when it is another one. */
function when(iso:string){
  const d=new Date(iso),year=d.getFullYear()===new Date().getFullYear()?undefined:'numeric' as const;
  return d.toLocaleString('en-GB',{day:'numeric',month:'short',year,hour:'2-digit',minute:'2-digit'});
}
const initials=(name:string)=>name.trim().split(/\s+/).slice(0,2).map(p=>p[0]?.toUpperCase()??'').join('')||'?';
const hue=(name:string)=>[...name].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);
const EASE='cubic-bezier(.22,1,.36,1)';
/** Plays once and leaves nothing behind; with reduced motion `done` runs at once. */
function play(el:Element,frames:Keyframe[]|PropertyIndexedKeyframes,duration:number,done?:()=>void,delay=0){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){done?.();return;}
  const run=el.animate(frames,{duration,delay,easing:EASE,fill:'backwards'});
  if(done)run.onfinish=run.oncancel=done;
}
function avatar(name:string,size='md'){const el=h('span',`avatar avatar--${size}`,initials(name));el.style.setProperty('--hue',String(hue(name)));return el;}
/** "Who · when" of a row: a long name is cut, the date never is. */
function meta(who:string,iso:string){const el=h('span','item__meta');el.append(h('span','item__who',who),h('span','item__when',when(iso)));return el;}
// Never `instanceof` on the tool's elements: beside the page they live in the outer window, where they are of its classes.
const isEl=(n:unknown):n is HTMLElement=>(n as Node|null)?.nodeType===1;
const editable=(el:Element|null)=>isEl(el)&&(/^(INPUT|TEXTAREA)$/.test(el.tagName)||el.isContentEditable);

// CSS path from body to the element: ids stop the walk, data-name keeps it readable.
function cssPath(el:Element):string|null{
  const parts:string[]=[];
  for(let node:Element|null=el;node&&node!==document.body&&node!==document.documentElement;node=node.parentElement){
    if(node.id&&/^[A-Za-z][\w-]*$/.test(node.id)){parts.unshift(`#${node.id}`);break;}
    const tag=node.tagName.toLowerCase(),parent:Element|null=node.parentElement;
    let part=tag;const name=node.getAttribute('data-name');
    if(name&&!/["\\\n]/.test(name))part+=`[data-name="${name}"]`;
    if(parent){const same=[...parent.children].filter(c=>c.tagName===node!.tagName);if(same.length>1)part+=`:nth-of-type(${same.indexOf(node)+1})`;}
    parts.unshift(part);
  }
  return parts.length?(parts[0].startsWith('#')?'':'body>')+parts.join('>'):null;
}

// Inside the shell: the outer tab shows this page's address and title, the tool finds its font, links to other sites leave the frame.
function joinShell(outer:Window){
  outer.history.replaceState(null,'',location.href);outer.document.title=document.title;
  const icon=document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
  if(icon&&!outer.document.querySelector('link[rel~="icon"]')){const l=outer.document.createElement('link');l.rel='icon';l.href=icon.href;outer.document.head.append(l);}
  if(!outer.document.getElementById('review-fonts')){
    const faces:string[]=[];
    for(const sheet of document.styleSheets){
      let rules:CSSRuleList;try{rules=sheet.cssRules;}catch{continue;}
      for(const rule of rules)if(rule instanceof CSSFontFaceRule&&/inter/i.test(rule.style.getPropertyValue('font-family')))
        faces.push(rule.cssText.replace(/url\(["']?([^"')]+)["']?\)/g,(_,u:string)=>`url("${new URL(u,sheet.href??document.baseURI).href}")`));
    }
    const style=outer.document.createElement('style');style.id='review-fonts';style.textContent=faces.join('\n');outer.document.head.append(style);
  }
  document.addEventListener('click',e=>{
    const a=(e.target as Element|null)?.closest?.<HTMLAnchorElement>('a[href]');
    if(a&&!a.target&&/^https?:$/.test(a.protocol)&&a.origin!==location.origin)a.target='_top';
  },true);
}

export function startReview(){
  // The window the tool is drawn in, and the frame the page runs in, if any.
  const outer=(()=>{try{return window.parent!==window&&window.parent.document.documentElement.hasAttribute('data-review-shell')?window.parent as Window&typeof globalThis:null;}catch{return null;}})();
  const ui:Window=outer??window,frameEl=outer?.document.getElementById('altenar-review-page') as HTMLIFrameElement|null??null;
  const previous=ui.document.getElementById('altenar-review');if(previous&&!outer)return;
  const life=new AbortController(); // listeners on the outer window end with this page
  const page=pageKey();
  const host=document.createElement('div');host.id='altenar-review';
  const root=host.attachShadow({mode:'open'});
  const style=document.createElement('style');style.textContent=css;root.append(style);
  // The page before keeps its list on screen until this one has loaded its comments.
  if(previous)host.style.opacity='0';
  ui.document.documentElement.append(host);
  if(outer)joinShell(outer);

  // ---------- state ----------
  let comments:Comment[]=[];let mode=false,panelOpen=false,tab:Tab='all',who:string|null=null; // who — the person the list is narrowed to
  // Which tab the list is on; null — not chosen yet: this page when it has something to show, else all.
  let scope:Scope|null=null,loaded=false,menuOpen=false;
  let peekId:string|null=null; // the comment pointed at in the list
  let dock=false,k=1,resume:Place|null=null; // resume — where to return after the reload into the shell
  // The view of the page before, in this browser tab.
  const view:{mode?:boolean;panel?:boolean;tab?:Tab;who?:string|null;dock?:boolean;resume?:Place|null}=(()=>{try{return JSON.parse(sessionStorage.getItem(VIEW_KEY)||'{}');}catch{return {};}})();
  function keepView(){try{sessionStorage.setItem(VIEW_KEY,JSON.stringify({mode,panel:panelOpen,tab,who,dock,resume}));}catch{/* private mode */}}
  let admin=false,email:string|null=null;let openId:string|null=null,hoverId:string|null=null;
  let draft:Draft|null=null;let drag:{x:number;y:number}|null=null;let signingIn=false;
  const anchors=new Map<string,Element|null>();

  // ---------- layout ----------
  const overlay=h('div','overlay');const areas=h('div','areas');const outline=h('div','outline');const spot=h('div','spot');const edge=h('div','edge');const pins=h('div','pins');
  const card=h('div','card');const preview=h('div','card card--preview');
  const toolbar=h('div','toolbar');const panel=h('aside','panel');const toast=h('div','toast');const notice=h('div','notice');
  root.append(overlay,areas,outline,spot,pins,edge,preview,card,notice,toolbar,panel,toast);
  // The wheel over the tool's own surfaces scrolls them, never the page: Home's smooth scroll (Lenis) skips
  // data-lenis-prevent, and a surface with nothing left to scroll swallows the wheel instead of passing it on.
  [panel,card,notice].forEach(surface=>{
    surface.setAttribute('data-lenis-prevent','');
    surface.addEventListener('wheel',e=>{
      const box=e.composedPath().find((n):n is HTMLElement=>isEl(n)&&n.matches('.panel__list,.thread,.field--text')&&n.scrollHeight>n.clientHeight);
      const up=e.deltaY<0;
      if(!box||(up?box.scrollTop<=0:box.scrollTop+box.clientHeight>=box.scrollHeight-1))e.preventDefault();
    },{passive:false});
  });

  const docs=[...new Set([document,ui.document])];
  // In the shell nothing under the tool scrolls by itself: the wheel over its pins and veil goes to the page.
  if(outer)host.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.composedPath().some(n=>n===panel||n===card||n===notice))return;
    e.preventDefault();
    // The page's own smooth scroll takes the wheel if it has one, otherwise the page is moved here.
    const {deltaX,deltaY,deltaMode}=e,x=e.clientX/k,y=e.clientY/k,copy=new WheelEvent('wheel',{deltaX,deltaY,deltaMode,clientX:x,clientY:y,bubbles:true,cancelable:true});
    (document.elementFromPoint(x,y)??document.body).dispatchEvent(copy);
    if(!copy.defaultPrevented)window.scrollBy({top:deltaY*(deltaMode===1?16:deltaMode===2?innerHeight:1)/k,behavior:'instant'});
  },{passive:false});

  // ---------- beside the page ----------
  const SIDE=372,ROOM=800,DESKTOP=1200; // the docked list; the narrowest window it docks in; below this width the page is scaled down, not re-laid (the site's last desktop breakpoint)
  const docked=()=>!!frameEl&&dock&&panelOpen&&ui.innerWidth>=ROOM;
  const listEdge=()=>docked()?ui.innerWidth-SIDE:ui.innerWidth-panel.offsetWidth-12;
  // The page keeps its place when its width changes: the element in the middle of the screen stays there.
  function placeNow():Place|null{
    let el:Element|null=document.elementFromPoint(innerWidth/2,innerHeight/2);
    while(el&&(el.getBoundingClientRect().height<8||getComputedStyle(el).position==='fixed'))el=el.parentElement;
    if(scrollY<8||!el||el===document.body||el===document.documentElement)return null;
    const path=cssPath(el),r=el.getBoundingClientRect();return path?{path,at:(innerHeight/2-r.top)/r.height}:null;
  }
  function returnTo(p:Place|null){
    if(!p)return;let el:Element|null=null;try{el=document.querySelector(p.path);}catch{/* the page has changed */}if(!el)return;
    const r=el.getBoundingClientRect();window.scrollTo({top:Math.max(0,scrollY+r.top+p.at*r.height-innerHeight/2),behavior:'instant'});
  }
  let fitted='';
  function fit(){
    host.classList.toggle('is-docked',docked());if(!frameEl)return;
    const room=ui.innerWidth-(docked()?SIDE:0),width=Math.max(room,Math.min(ui.innerWidth,DESKTOP)),size=`${room}/${width}/${ui.innerHeight}`;
    if(size===fitted)return;const first=!fitted,was=first?null:placeNow();fitted=size;k=room/width;
    Object.assign(frameEl.style,{width:`${width}px`,height:`${ui.innerHeight/k}px`,transform:k===1?'none':`scale(${k})`});
    // Scroll animations measure the page again a moment after a resize, so the place is set twice.
    if(was){requestAnimationFrame(()=>returnTo(was));setTimeout(()=>returnTo(was),450);}
    anchors.clear();sync();
  }
  function setDock(on:boolean){
    dock=on;resume=on&&!frameEl?placeNow():null;keepView();
    if(on&&!frameEl){location.reload();return;} // the shell takes over from here; floating again needs no reload
    renderPanel();panel.querySelector<HTMLElement>('.dock')?.focus();
  }

  // `comments` holds every page; pins use this page's threads only.
  const allRoots=()=>comments.filter(c=>!c.parent_id);
  const roots=()=>allRoots().filter(c=>c.page===page);
  // A thread's one status; the backlog covers a decision made before. Without one it waits: these are counted and stand out.
  const statusOf=(c:Comment):Status|null=>c.resolved?'backlog':c.decision??null;
  const waiting=(list:Comment[])=>list.filter(c=>!statusOf(c));
  const replies=(id:string)=>comments.filter(c=>c.parent_id===id);
  // One person however the name was typed: "Boris" and "boris " are the same.
  const personOf=(c:Comment)=>c.author.trim().toLowerCase();
  const rootOf=(c:Comment)=>c.parent_id?comments.find(x=>x.id===c.parent_id)??null:c;

  // ---------- unread ----------
  // Seen ids live in this browser. Unread = someone else's comment or reply that was never opened here; in the backlog only what was written after the thread went there.
  const seen=new Set<string>((()=>{try{return JSON.parse(storage.get(SEEN_KEY)||'[]') as string[];}catch{return [];}})());
  const isUnread=(c:Comment)=>{if(seen.has(c.id)||c.author===storage.get(NAME_KEY))return false;const r=rootOf(c);return !!r&&(!r.resolved||(!!c.parent_id&&!!r.resolved_at&&c.created_at>r.resolved_at));};
  const unread=()=>comments.filter(isUnread);
  function markSeen(list:Comment[]){
    let changed=false;list.forEach(c=>{if(!seen.has(c.id)){seen.add(c.id);changed=true;}});
    if(changed){storage.set(SEEN_KEY,JSON.stringify([...seen]));renderNotice();if(panelOpen)renderPanel();}
  }
  function go(c:Comment){
    const r=rootOf(c);if(!r)return;
    if(r.page!==page){location.href=pageUrl(r.page,r.id);return;}
    hideNotice();focusComment(r);
  }
  function flash(text:string){toast.textContent=text;toast.classList.add('is-on');clearTimeout((toast as any)._t);(toast as any)._t=setTimeout(()=>toast.classList.remove('is-on'),2600);}

  function anchorOf(c:Comment){
    if(!c.anchor)return null;let el=anchors.get(c.id);
    if(el===undefined||(el&&!el.isConnected)){try{el=document.querySelector(c.anchor);}catch{el=null;}anchors.set(c.id,el);}
    return el;
  }
  const scaled=(b:Box,by=k):Box=>({x:b.x*by,y:b.y*by,w:b.w*by,h:b.h*by});
  function areaOf(c:Comment):Box{
    const el=anchorOf(c);
    if(el&&c.rx!==null){const r=el.getBoundingClientRect();if(r.width||r.height)return scaled({x:r.left+c.rx*r.width,y:r.top+(c.ry??0)*r.height,w:(c.rw??0)*r.width,h:(c.rh??0)*r.height});}
    return scaled({x:c.px-scrollX,y:c.py-scrollY,w:c.pw,h:c.ph});
  }
  // What the comment is about: the marked area, or for a click the clicked element itself.
  const boxOf=(el:Element|null|undefined):Box|null=>{if(!el||!el.isConnected)return null;const r=el.getBoundingClientRect();return r.width&&r.height?scaled({x:r.left,y:r.top,w:r.width,h:r.height}):null;};
  const objectOf=(c:Comment):Box=>{const b=areaOf(c);return b.w>4||b.h>4?b:boxOf(anchorOf(c))??b;};
  // The pin's tail points at the bottom-right corner of the area (or the clicked point).
  const tip=(b:Box)=>({x:b.x+b.w,y:b.y+b.h});

  // ---------- toolbar ----------
  const toolBtn=h('button','tool');toolBtn.type='button';toolBtn.title='Comment (C)';toolBtn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 20V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H8l-4 3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const listBtn=h('button','tool tool--count');listBtn.type='button';listBtn.title='Comments';
  // The toolbar island hides behind the left edge with only its grip showing.
  // Hover slides it out; 3 s after the pointer leaves it tucks away again,
  // unless comment work is in progress (mode, list, open thread or draft).
  // The grip also hides it on demand; it stays tucked until the next hover or C.
  const grip=h('button','toolbar__grip');grip.type='button';grip.title='Hide';
  grip.innerHTML='<span class="grip__bars"></span><svg class="grip__chevron" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const badge=h('span','toolbar__badge');badge.hidden=true;
  const hint=h('span','toolbar__hint');hint.append(h('span','','Click an element or drag an area'),h('kbd','','Esc'));
  toolBtn.append(h('kbd','','C'));
  toolbar.append(toolBtn,hint,listBtn,grip,badge);
  const listIcon=h('span','tool__icon');listIcon.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  toolBtn.addEventListener('click',()=>setMode(!mode));
  listBtn.addEventListener('click',()=>{if(panelOpen)closePanel();else openPanel(null);});
  const HIDE_AFTER=3000;let hovered=false,hideTimer=0,tucked=false,leftSinceTuck=false;
  const busy=()=>mode||panelOpen||!!openId||!!draft;
  function reveal(){clearTimeout(hideTimer);hideTimer=0;if(!tucked)toolbar.classList.add('is-out');grip.title='Hide';}
  function tuck(){clearTimeout(hideTimer);hideTimer=0;tucked=true;leftSinceTuck=!hovered;toolbar.classList.remove('is-out');grip.title='Show';(root.activeElement as HTMLElement|null)?.blur();}
  grip.addEventListener('click',e=>{e.stopPropagation();if(toolbar.classList.contains('is-out'))tuck();else{tucked=false;reveal();}});
  function scheduleHide(){
    clearTimeout(hideTimer);
    hideTimer=window.setTimeout(()=>{hideTimer=0;if(!hovered&&!busy()&&!toolbar.contains(root.activeElement))toolbar.classList.remove('is-out');},HIDE_AFTER);
  }
  // A tucked island stays away (even mid-work) until the pointer leaves and hovers it again.
  toolbar.addEventListener('pointerenter',()=>{hovered=true;if(tucked&&leftSinceTuck)tucked=false;if(!tucked)reveal();if(unread().length)showNotice();});
  toolbar.addEventListener('pointerleave',()=>{hovered=false;if(tucked){leftSinceTuck=true;return;}if(!busy())scheduleHide();});
  toolbar.addEventListener('focusin',reveal);
  toolbar.addEventListener('focusout',()=>{if(!hovered&&!busy())scheduleHide();});
  let wasBusy=false;
  let listed='',active:string|null=null;
  function renderToolbar(){
    toolBtn.classList.toggle('is-active',mode);toolbar.classList.toggle('is-mode',mode);
    const count=String(waiting(roots()).length);if(count!==listed){listed=count;listBtn.replaceChildren(listIcon.cloneNode(true),h('span','',count));}listBtn.classList.toggle('is-active',panelOpen);
    if(active!==openId){active=openId;panel.querySelectorAll<HTMLElement>('.entry').forEach(el=>el.querySelector('.item')?.classList.toggle('is-active',el.dataset.id===openId));}
    const now=busy();
    if(now)reveal();else if(wasBusy&&!hovered)scheduleHide();
    wasBusy=now;
  }

  function setMode(on:boolean){
    mode=on;if(on){tucked=false;reveal();}if(!on){draft=null;drag=null;if(card.dataset.kind==='draft')closeCard();}
    overlay.classList.toggle('is-on',on);host.classList.toggle('is-mode',on);keepView();sync();
  }

  // ---------- drawing ----------
  overlay.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;e.preventDefault();
    if(card.dataset.kind==='draft'){closeCard();return;}
    closeCard();drag={x:e.clientX,y:e.clientY};try{overlay.setPointerCapture(e.pointerId);}catch{/* synthetic pointer */}
    showOutline({x:e.clientX,y:e.clientY,w:0,h:0});
  });
  // In comment mode the element under the cursor is outlined: a click comments on exactly that element.
  let pointer:{x:number;y:number}|null=null;
  const under=(x:number,y:number)=>document.elementsFromPoint(x/k,y/k).find(n=>n!==host)??null;
  function underCursor(){
    if(!mode||!pointer||drag||draft||openId||hoverId)return null;
    const el=under(pointer.x,pointer.y);return el&&el!==document.body&&el!==document.documentElement?boxOf(el):null;
  }
  overlay.addEventListener('pointerleave',()=>{pointer=null;});
  overlay.addEventListener('pointermove',e=>{
    pointer={x:e.clientX,y:e.clientY};
    if(!drag)return;
    showOutline({x:Math.min(drag.x,e.clientX),y:Math.min(drag.y,e.clientY),w:Math.abs(e.clientX-drag.x),h:Math.abs(e.clientY-drag.y)});
  });
  overlay.addEventListener('pointerup',e=>{
    if(!drag)return;
    let box={x:Math.min(drag.x,e.clientX),y:Math.min(drag.y,e.clientY),w:Math.abs(e.clientX-drag.x),h:Math.abs(e.clientY-drag.y)};
    drag=null;if(box.w<6&&box.h<6)box={x:e.clientX,y:e.clientY,w:0,h:0};
    startDraft(box);
  });
  function showOutline(b:Box|null,point=false){
    outline.classList.toggle('is-on',!!b);if(!b)return;
    outline.classList.toggle('is-point',point||(!b.w&&!b.h));
    Object.assign(outline.style,{left:`${b.x}px`,top:`${b.y}px`,width:`${b.w}px`,height:`${b.h}px`});
  }
  function startDraft(drawn:Box){
    // Anchor = smallest element that holds the whole area, so the pin follows layout changes.
    let el=under(drawn.x+drawn.w/2,drawn.y+drawn.h/2);const box=scaled(drawn,1/k);
    while(el&&el!==document.body){const r=el.getBoundingClientRect();if(r.width>0&&r.left<=box.x+1&&r.top<=box.y+1&&r.right>=box.x+box.w-1&&r.bottom>=box.y+box.h-1)break;el=el.parentElement;}
    const anchor=el&&el!==document.body?cssPath(el):null;let rel:Box|null=null;
    if(anchor&&el){const r=el.getBoundingClientRect();rel={x:(box.x-r.left)/r.width,y:(box.y-r.top)/(r.height||1),w:box.w/r.width,h:box.h/(r.height||1)};}
    draft={box:{x:box.x+scrollX,y:box.y+scrollY,w:box.w,h:box.h},anchor,rel};
    if(anchor&&el)anchors.set('draft',el);
    renderDraftCard();sync();
  }
  function draftArea():Box|null{
    if(!draft)return null;const el=anchors.get('draft');
    if(el&&el.isConnected&&draft.rel){const r=el.getBoundingClientRect();return scaled({x:r.left+draft.rel.x*r.width,y:r.top+draft.rel.y*r.height,w:draft.rel.w*r.width,h:draft.rel.h*r.height});}
    return scaled({x:draft.box.x-scrollX,y:draft.box.y-scrollY,w:draft.box.w,h:draft.box.h});
  }

  // ---------- status ----------
  let needsSetup=false;
  const MARK:Record<Status,string>={
    backlog:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 5h16v5H4zM6 10v9h12v-9M10 14h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    accepted:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rejected:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  };
  const LABEL:Record<Status,string>={accepted:'Accepted',rejected:'Rejected',backlog:'Backlog'};
  const TRASH='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2m-7 0 1 12h8l1-12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function chip(d:Status){const el=h('span',`chip chip--${d}`);el.innerHTML=MARK[d];el.append(h('span','',LABEL[d]));return el;}
  const BACKLOG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16v4H4zM5.5 9v10h13V9M10 13h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const RESTORE='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function iconBtn(cls:string,title:string,icon:string,run:()=>void){
    const b=h('button',`icon-btn ${cls}`);b.type='button';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=icon;
    b.addEventListener('click',e=>{e.stopPropagation();run();});return b;
  }
  // The bin asks in place: "Delete? Yes / No". The question is state, so a live update never drops it.
  let confirmId:string|null=null;
  function ask(id:string|null){confirmId=id;render();}
  function confirmRow(c:Comment){
    const row=h('div','confirm');row.append(h('span','',c.parent_id?'Delete reply?':'Delete?'));
    const yes=h('button','confirm__yes','Delete');yes.type='button';
    yes.addEventListener('click',e=>{e.stopPropagation();yes.disabled=true;yes.textContent='Deleting…';remove(c);});
    const no=h('button','link','Cancel');no.type='button';no.addEventListener('click',e=>{e.stopPropagation();ask(null);});
    row.append(yes,no);return row;
  }
  // Admin's icons for a thread, the same in its card and in the list: accept, reject, backlog, delete.
  function fillActions(box:HTMLElement,c:Comment,fromList=false){
    box.replaceChildren();if(!admin)return;
    if(confirmId===c.id){box.append(confirmRow(c));return;}
    (['accepted','rejected'] as const).forEach(d=>{
      const on=statusOf(c)===d;const b=iconBtn(`mark mark--${d}`,on?`${LABEL[d]} — click to clear`:d==='accepted'?'Accept':'Reject',MARK[d],()=>setDecision(c,on?null:d,fromList));
      b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));box.append(b);
    });
    box.append(iconBtn('',c.resolved?'Restore from backlog':'Move to backlog',c.resolved?RESTORE:BACKLOG,()=>setResolved(c,!c.resolved,fromList)),iconBtn('','Delete comment',TRASH,()=>ask(c.id)));
  }
  // The row under a thread's title: the status for those who can't change it, and the database hint.
  function fillStatus(row:HTMLElement,c:Comment){
    row.replaceChildren();const st=statusOf(c);row.hidden=admin?!needsSetup&&st!=='backlog':!st;
    if(st&&(!admin||st==='backlog'))row.append(chip(st));if(!admin)return;
    // The database has no status column yet: say so in the card and hand over the SQL.
    if(needsSetup){
      const note=h('div','setup');note.append(h('p','',"The status isn't saved: the database needs one update. Run this SQL in Supabase, then press the button again."));
      const copy=h('button','link','Copy SQL');copy.type='button';
      copy.addEventListener('click',async()=>{try{await ui.navigator.clipboard.writeText(SETUP_SQL);copy.textContent='Copied';}catch{flash(SETUP_SQL);}});
      const open=h('a','link','Open SQL Editor');open.href=SQL_EDITOR;open.target='_blank';open.rel='noopener';
      const links=h('div','setup__links');links.append(copy,open);note.append(links);row.append(note);
    }
  }

  // ---------- cards ----------
  // The card can be dragged out of the way by its header (a new comment: by its edge). It stays where it was
  // dropped, on the screen, until it closes or another comment opens.
  let moved:{x:number;y:number}|null=null,grab:{x:number;y:number}|null=null;
  card.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.composedPath().some(n=>isEl(n)&&n.matches('button,.composer__row,.field,.thread,.setup')))return;
    e.preventDefault();const r=card.getBoundingClientRect();grab={x:e.clientX-r.left,y:e.clientY-r.top};
    card.classList.add('is-dragging');try{card.setPointerCapture(e.pointerId);}catch{/* synthetic pointer */}
  });
  card.addEventListener('pointermove',e=>{if(grab){moved={x:e.clientX-grab.x,y:e.clientY-grab.y};sync();}});
  ['pointerup','pointercancel'].forEach(type=>card.addEventListener(type,()=>{grab=null;card.classList.remove('is-dragging');}));
  // What closes is a still copy that fades where the card stood (`filed`: towards the list), so the card itself is free at once.
  function fadeOut(el:HTMLElement,filed=false){
    const box=el.getBoundingClientRect(),copy=el.cloneNode(true) as HTMLElement;
    copy.classList.add('is-leaving');copy.inert=true;copy.style.height=`${box.height}px`;root.insertBefore(copy,el);
    play(copy,filed?{opacity:[1,0],translate:['0 0',`${Math.round(Math.max(40,Math.min(160,(ui.innerWidth-box.right)*.35)))}px 0`],scale:[1,.9]}:{opacity:[1,0],translate:['0 0','0 6px'],scale:[1,.97]},filed?320:180,()=>copy.remove());
  }
  function closeCard(filed=false){
    if(card.classList.contains('is-on'))fadeOut(card,filed);
    card.className='card';card.replaceChildren();delete card.dataset.kind;delete card.dataset.id;moved=grab=null;openId=null;draft=null;sync();
  }

  function composer(placeholder:string,onSend:(text:string,name:string)=>Promise<boolean>,focus=true){
    const form=h('form','composer');const needName=!storage.get(NAME_KEY);
    const name=h('input','field field--name');name.placeholder='Your name';name.maxLength=60;name.autocomplete='name';
    const text=h('textarea','field field--text');text.placeholder=placeholder;text.rows=1;text.maxLength=4000;
    const send=h('button','send');send.type='submit';send.title='Send';send.disabled=true;
    send.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ready=()=>{send.disabled=!text.value.trim()||(needName&&!name.value.trim());};
    const grow=()=>{text.style.height='auto';text.style.height=`${Math.min(text.scrollHeight,200)}px`;};
    text.addEventListener('input',()=>{ready();grow();});name.addEventListener('input',ready);
    text.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(send.disabled)return;
      const who=(needName?name.value.trim():storage.get(NAME_KEY))||'';
      if(needName)storage.set(NAME_KEY,who);
      send.disabled=true;form.classList.add('is-busy');
      const ok=await onSend(text.value.trim(),who);
      form.classList.remove('is-busy');if(ok){text.value='';grow();}ready();
    });
    if(needName)form.append(name);
    const row=h('div','composer__row');row.append(text,send);form.append(row);
    if(focus)queueMicrotask(()=>(needName?name:text).focus());
    return form;
  }

  function renderDraftCard(){
    card.className='card card--draft is-on';card.dataset.kind='draft';card.replaceChildren();
    card.append(composer('Add a comment',async(body,author)=>{
      if(!draft)return false;
      const row={page,parent_id:null,anchor:draft.anchor,rx:draft.rel?.x??null,ry:draft.rel?.y??null,rw:draft.rel?.w??null,rh:draft.rel?.h??null,
        px:draft.box.x,py:draft.box.y,pw:draft.box.w,ph:draft.box.h,vw:innerWidth,author,body};
      const {data,error}=await sb.from('review_comments').insert(row).select().single();
      if(error){flash(`Couldn't save: ${error.message}`);return false;}
      upsert(data as Comment);anchors.set((data as Comment).id,anchors.get('draft')??null);
      draft=null;openThread((data as Comment).id);return true;
    }));
  }

  // Web addresses in a message open in a new tab; punctuation right after an address stays text.
  function linked(el:HTMLElement,text:string){
    let at=0;
    for(const m of text.matchAll(/https?:\/\/[^\s<>"«»]+/gi)){
      const url=m[0].replace(/[.,;:!?)\]'’…]+$/,'');if(!URL.canParse(url))continue;
      const a=h('a','msg__link',url);a.href=url;a.target='_blank';a.rel='noopener noreferrer';
      el.append(text.slice(at,m.index),a);at=m.index!+url.length;
    }
    el.append(text.slice(at));return el;
  }
  function message(c:Comment){
    const item=h('div','msg');const head=h('div','msg__head');
    head.append(avatar(c.author,'sm'),h('span','msg__author',c.author),h('span','msg__time',when(c.created_at)));
    // A single reply can be deleted by an admin; the first message goes with the whole thread (the card's bin).
if(admin&&c.parent_id)head.append(confirmId===c.id?confirmRow(c):iconBtn('msg__del','Delete reply',TRASH,()=>ask(c.id)));
    item.append(head,linked(h('p','msg__body'),c.body));return item;
  }

  function fillThread(list:HTMLElement,c:Comment){const all=[c,...replies(c.id)];list.replaceChildren(...all.map(message));markSeen(all);}

  // One click answers and decides: the word goes to the thread as a reply, the thread gets its status.
  // What is already typed in the field is sent instead of the word.
  const QUICK:[string,Status][]=[['Да','accepted'],['Нет','rejected'],['Подумать','backlog']];
  function quickReplies(c:Comment){
    const row=h('div','quick');
    QUICK.forEach(([word,status])=>{
      const b=h('button',`quick__btn quick__btn--${status}`);b.type='button';b.innerHTML=MARK[status];b.append(h('span','',word));b.title=`Reply and ${{accepted:'accept',rejected:'reject',backlog:'move to the backlog'}[status]}`;
      b.addEventListener('click',async()=>{
        const typed=card.querySelector<HTMLTextAreaElement>('.field--text'),all=[...row.querySelectorAll('button')];all.forEach(x=>{x.disabled=true;});
        const {data,error}=await sb.from('review_comments').insert({page:c.page,parent_id:c.id,px:c.px,py:c.py,pw:0,ph:0,author:storage.get(NAME_KEY)||ADMIN_NAME,body:typed?.value.trim()||word}).select().single();
        if(error||!data){flash(`Couldn't send: ${error?.message??''}`);all.forEach(x=>{x.disabled=false;});return;}
        if(typed)typed.value='';if(!comments.some(x=>x.id===(data as Comment).id))comments.push(data as Comment);
        const now=comments.find(x=>x.id===c.id)??c;
        await (status==='backlog'?setResolved(now,true,false):setDecision(now,status,false));
        card.querySelectorAll<HTMLButtonElement>('.quick button').forEach(x=>{x.disabled=false;});
      });
      row.append(b);
    });
    return row;
  }

  function openThread(id:string){
    const c=comments.find(x=>x.id===id);if(!c){closeCard();return;}
    if(card.dataset.id&&card.dataset.id!==id)moved=grab=null;
    openId=id;card.className=`card card--thread is-on${grab?' is-dragging':''}`;card.dataset.kind='thread';card.dataset.id=id;card.replaceChildren();
    const head=h('div','card__head');head.append(h('span','card__title','Comment'));
    const actions=h('div','card__actions');
    const tools=h('div','tools');fillActions(tools,c);actions.append(tools);
    const close=h('button','icon-btn');close.type='button';close.title='Close';
    close.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    close.addEventListener('click',()=>closeCard());actions.append(close);head.append(actions);
    const status=h('div','status');fillStatus(status,c);
    const list=h('div','thread');fillThread(list,c);
    card.append(head,status,list);
    if(admin)card.append(quickReplies(c));
    card.append(composer('Reply',async(body,author)=>{
      const {data,error}=await sb.from('review_comments').insert({page,parent_id:c.id,px:c.px,py:c.py,pw:0,ph:0,author,body}).select().single();
      if(error){flash(`Couldn't send: ${error.message}`);return false;}
      upsert(data as Comment);return true;
    },false)); // an opened thread takes no focus, so C still switches comment mode
    queueMicrotask(()=>{list.scrollTop=list.scrollHeight;});
    sync();
  }

  // A comment whose status changed turns grey where it is and goes under those still waiting. From the card: the card
  // closes and the list opens. The filter and the place in the list stay the reader's own.
  function file(c:Comment,fromList:boolean){
    if(openId===c.id)closeCard(true);
    if(!fromList){hideNotice();panelOpen=true;menuOpen=false;scope='page';landed=c.id;}
    upsert(c);keepView();
    landed=null;
    flash(`Comment ${{new:'is back in New',accepted:'accepted',rejected:'rejected',backlog:'moved to the backlog'}[statusOf(c)??'new']}`);
  }
  async function setResolved(c:Comment,resolved:boolean,fromList:boolean){
    const {data,error}=await sb.from('review_comments').update({resolved,resolved_at:resolved?new Date().toISOString():null}).eq('id',c.id).select().single();
    if(error||!data){flash(error?`Couldn't update: ${error.message}`:'Only admins can move comments');return;}
    file(data as Comment,fromList);
  }
  async function setDecision(c:Comment,decision:Decision|null,fromList:boolean){
    const {data,error}=await sb.from('review_comments').update(decision?{decision,resolved:false,resolved_at:null}:{decision}).eq('id',c.id).select().single();
    if(error&&/decision/.test(error.message)){needsSetup=true;const row=card.querySelector<HTMLElement>('.status');if(row)fillStatus(row,c);else flash('Statuses need the database update: open the comment');return;}
    if(error||!data){flash(error?`Couldn't update: ${error.message}`:'Only admins can set a status');return;}
    needsSetup=false;file(data as Comment,fromList);
  }
  async function remove(c:Comment){
    const {data,error}=await sb.from('review_comments').delete().eq('id',c.id).select('id');
    confirmId=null;
    if(error||!data?.length){flash(error?`Couldn't delete: ${error.message}`:'Only admins can delete');render();return;}
    comments=comments.filter(x=>x.id!==c.id&&x.parent_id!==c.id);if(openId===c.id)closeCard();flash(c.parent_id?'Reply deleted':'Comment deleted');render();
  }

  // ---------- pins ----------
  function renderPins(){
    const list=mode||panelOpen||openId?[...roots().filter(statusOf),...waiting(roots())]:[];
    const keep=new Set(list.map(c=>c.id));
    [...pins.children,...areas.children].forEach(p=>{if(!keep.has((p as HTMLElement).dataset.id!)&&!p.classList.contains('is-leaving')){p.classList.add('is-leaving');play(p,{opacity:[1,0],...(p.classList.contains('pin')&&{scale:[1,.4]})},180,()=>p.remove());}});
    list.forEach(c=>{
      let area=areas.querySelector<HTMLElement>(`[data-id="${c.id}"]:not(.is-leaving)`);
      if(!area){area=h('div','area');area.dataset.id=c.id;areas.append(area);}
      area.className='area';
      let pin=pins.querySelector<HTMLElement>(`[data-id="${c.id}"]:not(.is-leaving)`);
      if(!pin){
        pin=Object.assign(h('button','pin'),{type:'button' as const});pin.dataset.id=c.id;
        pin.addEventListener('click',e=>{e.stopPropagation();if(openId===c.id)closeCard();else openThread(c.id);});
        pin.addEventListener('pointerenter',()=>{hoverId=c.id;renderPreview();lightRow(c.id);});
        pin.addEventListener('pointerleave',()=>{if(hoverId===c.id){hoverId=null;renderPreview();lightRow(null);}});
        pins.append(pin);
      }
      pin.replaceChildren(avatar(c.author,'sm'));const st=statusOf(c);pin.classList.toggle('is-settled',!!st);pin.classList.toggle('is-new',!st&&[c,...replies(c.id)].some(isUnread));
            if(st){const mark=h('span',`pin__mark pin__mark--${st}`);mark.innerHTML=MARK[st];pin.append(mark);}
      pin.title=`${c.author} · ${when(c.created_at)}${st?` · ${LABEL[st]}`:''}`;
    });
  }
  function renderPreview(){
    const c=hoverId&&hoverId!==openId?comments.find(x=>x.id===hoverId):null;
    if(!c&&preview.classList.contains('is-on')&&hoverId===null)fadeOut(preview);
    preview.classList.toggle('is-on',!!c);preview.replaceChildren();if(!c)return;
    preview.append(message(c));const st=statusOf(c);if(st)preview.append(chip(st));const n=replies(c.id).length;if(n)preview.append(h('p','card__note',`${n} ${n===1?'reply':'replies'}`));
    sync();
  }

  // ---------- notice ----------
  // A card above the island: the three latest unread comments of any page. It shows on load and when
  // a comment arrives, then folds into the badge; hovering the island brings it back.
  const NOTICE_FOR=12000;let noticeTimer=0,noticeHover=false;
  const CLOSE_ICON='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  function hideNotice(){clearTimeout(noticeTimer);noticeTimer=0;notice.classList.remove('is-on');}
  function showNotice(){
    if(!notice.childElementCount||panelOpen)return; // the open list already shows them
    notice.classList.add('is-on');clearTimeout(noticeTimer);
    noticeTimer=window.setTimeout(()=>{noticeTimer=0;if(noticeHover)showNotice();else hideNotice();},NOTICE_FOR);
  }
  notice.addEventListener('pointerenter',()=>{noticeHover=true;});
  notice.addEventListener('pointerleave',()=>{noticeHover=false;});
  function renderNotice(popup=false){
    const list=unread().reverse();
    badge.hidden=!list.length;badge.textContent=list.length>9?'9+':String(list.length);
    notice.replaceChildren();if(!list.length){hideNotice();return;}
    const head=h('div','notice__head');head.append(h('span','notice__title',`${list.length} new ${list.length===1?'comment':'comments'}`));
    const close=h('button','icon-btn');close.type='button';close.title='Close';close.innerHTML=CLOSE_ICON;close.addEventListener('click',hideNotice);
    const actions=h('div','notice__actions');actions.append(close);head.append(actions);notice.append(head);
    list.slice(0,3).forEach(c=>{
      const r=rootOf(c)!;const item=h('button','item');item.type='button';
      const top=h('div','item__top');top.append(avatar(c.author,'sm'),meta(`${c.author}${c.parent_id?' replied':''} · ${pageLabel(r.page)}`,c.created_at));
      item.append(top,h('p','item__body',c.body));item.addEventListener('click',()=>go(c));notice.append(item);
    });
    if(list.length>3){const more=h('button','notice__more',`${list.length-3} more in the list`);more.type='button';more.addEventListener('click',()=>openPanel('all'));notice.append(more);}
    if(popup)showNotice();
  }

  // ---------- panel ----------
  const DOCK_ICON='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm7 0v14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const FILTER_ICON='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const SMALL_CLOSE='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function openPanel(at:Scope|null){hideNotice();panelOpen=true;scope=at;keepView();renderPanel();sync();}
  function setMenu(on:boolean){menuOpen=on;renderPanel();panel.querySelector<HTMLElement>('.filter')?.focus();if(on){const m=panel.querySelector('.menu');if(m)play(m,{opacity:[0,1],scale:[.96,1],translate:['0 -4px','0 0']},180);}}
  docs.forEach(d=>d.addEventListener('pointerdown',e=>{if(menuOpen&&!e.composedPath().some(n=>isEl(n)&&n.matches('.menu,.filter')))setMenu(false);},{capture:true,signal:life.signal}));
  // Pointing at a row lights its object, pointing at a pin lights its row.
  function peek(id:string|null){if(peekId!==id){peekId=id;sync();}}
  const rowId=(e:Event)=>(e.target as Element).closest<HTMLElement>('.entry:not(.is-leaving)')?.dataset.id??null;
  panel.addEventListener('pointerover',e=>peek(rowId(e)));
  panel.addEventListener('pointerleave',()=>peek(null));
  panel.addEventListener('focusin',e=>{if((e.target as Element).matches(':focus-visible'))peek(rowId(e));});
  panel.addEventListener('focusout',()=>{if(!panel.matches(':hover'))peek(null);});
  function lightRow(id:string|null){
    panel.querySelectorAll<HTMLElement>('.entry').forEach(el=>{const on=el.dataset.id===id;el.classList.toggle('is-lit',on);if(on)el.scrollIntoView({block:'nearest',behavior:'smooth'});});
  }
  function closePanel(){panelOpen=false;menuOpen=false;peekId=null;keepView();renderPanel();markSeen(unread());sync();}
  let landed:string|null=null,drawn:string|null=null; // the comment that has just come to its section; the section and person on screen
  function renderPanel(){
    // Everything by default: those waiting on top, settled ones grey under them. A status in the filter narrows it.
    const at=tab,by=(set:Comment[],p:string|null)=>p===null?set:set.filter(c=>personOf(c)===p);
    const here=(set:Comment[])=>set.filter(c=>c.page===page);
    const having=(st:Status)=>allRoots().filter(c=>statusOf(c)===st);
    const sets:Record<Tab,Comment[]>={all:allRoots(),new:waiting(allRoots()),accepted:having('accepted'),rejected:having('rejected'),backlog:having('backlog')};
    const person=who!==null&&allRoots().some(c=>personOf(c)===who)?who:null;
    const found=by(sets[at],person);
    if(panelOpen&&loaded&&scope===null)scope=here(found).length?'page':'all';
    const hasPage=scope==='page'||roots().length>0;
    // Every count agrees with what a click shows: it takes the other choices as they are.
    const scoped=(set:Comment[])=>scope==='page'?here(set):set;
    // The names on screen, plus the chosen one even when nothing of theirs is left.
    const people=new Map<string,string>();allRoots().forEach(c=>{const p=personOf(c);if(!people.has(p)&&(p===person||scoped(sets[at]).includes(c)))people.set(p,c.author.trim());});
    const before=panel.querySelector<HTMLElement>('.panel__list'),scrolled=before?.scrollTop??0,shown=`${scope}/${at}/${person??''}`,same=panelOpen&&drawn===shown;
    const was=new Map([...before?.querySelectorAll<HTMLElement>('.entry')??[]].map(el=>[el.dataset.id!,{el,box:el.getBoundingClientRect()}]));
    drawn=panelOpen?shown:null;panel.classList.toggle('is-on',panelOpen);panel.inert=!panelOpen;if(!panelOpen)return;
    panel.replaceChildren();
    const head=h('div','panel__head');head.append(h('span','panel__title','Comments'));
    const close=h('button','icon-btn');close.type='button';close.title='Close';
    close.innerHTML=CLOSE_ICON;
    close.addEventListener('click',closePanel);
    const statuses:[Tab,string][]=[['all','All'],['new','New'],['accepted','Accepted'],['rejected','Rejected'],['backlog','Backlog']];
    const filtered=at!=='all'||person!==null;
    const filter=iconBtn(`filter${filtered?' is-on':''}${menuOpen?' is-open':''}`,'Filter',FILTER_ICON,()=>setMenu(!menuOpen));
    filter.setAttribute('aria-expanded',String(menuOpen));
    const actions=h('div','notice__actions');
    if(ui.innerWidth>=ROOM){
      const b=iconBtn(`dock${docked()?' is-open':''}`,docked()?'Float over the page':'Place beside the page',DOCK_ICON,()=>setDock(!docked()));
      b.setAttribute('aria-pressed',String(docked()));actions.append(filter,b,close);
    }else actions.append(filter,close);head.append(actions);panel.append(head);

    // A tab counts what waits; with a status chosen, what has it.
    const tabs=h('div','tabs');
    ([...(hasPage?[['page','This page']]:[]),['all','All comments']] as [Scope,string][]).forEach(([key,label])=>{
      const b=h('button','tab',label);b.type='button';b.append(h('span','tab__n',String((at==='all'?waiting(key==='page'?here(found):found):key==='page'?here(found):found).length)));
      b.classList.toggle('is-active',scope===key);b.setAttribute('aria-pressed',String(scope===key));
      b.addEventListener('click',()=>{scope=key;renderPanel();});tabs.append(b);
    });panel.append(tabs);

    const setStatus=(key:Tab)=>{tab=key;keepView();setMenu(false);},setPerson=(key:string|null)=>{who=key;keepView();setMenu(false);};
    if(filtered){
      const row=h('div','filters');
      const add=(name:string,clear:()=>void,face?:HTMLElement)=>{const b=h('button','filters__chip');b.type='button';b.title=`Clear: ${name}`;if(face)b.append(face);b.append(h('span','filters__name',name));b.insertAdjacentHTML('beforeend',SMALL_CLOSE);b.addEventListener('click',clear);row.append(b);};
      if(at!=='all')add(statuses.find(([key])=>key===at)![1],()=>setStatus('all'));
      if(person!==null)add(people.get(person)!,()=>setPerson(null),avatar(people.get(person)!,'sm'));
      panel.append(row);
    }
    if(menuOpen){
      const menu=h('div','menu');
      const option=(name:string,count:number,on:boolean,pick:()=>void,face?:HTMLElement)=>{
        const b=h('button','menu__item');b.type='button';b.setAttribute('aria-pressed',String(on));b.classList.toggle('is-active',on);
        const mark=h('span','menu__mark');if(on)mark.innerHTML=MARK.accepted;if(face)b.append(face);
        b.append(h('span','menu__name',name),h('span','tab__n',String(count)),mark);b.addEventListener('click',pick);menu.append(b);
      };
      menu.append(h('p','menu__title','Status'));
      statuses.forEach(([key,name])=>option(name,scoped(by(sets[key],person)).length,at===key,()=>setStatus(key)));
      if(people.size>1||person!==null){
        menu.append(h('p','menu__title','From'));
        ([[null,'Everyone'],...people] as [string|null,string][]).forEach(([key,name])=>option(name,scoped(by(sets[at],key)).length,person===key,()=>setPerson(key),key===null?undefined:avatar(name,'sm')));
      }
      panel.append(menu);
    }

    const newest=scoped(found).slice().reverse(),items=[...waiting(newest),...newest.filter(statusOf)];
    const list=h('div','panel__list');
    // This page first, then the other pages that have comments.
    const groups=[page,...new Set(items.map(c=>c.page).filter(p=>p!==page))].filter(p=>items.some(c=>c.page===p));
    if(!items.length&&loaded){
      const what=at==='all'?'No comments':at==='new'?'No new comments':at==='backlog'?'Nothing in the backlog':`Nothing ${at}`;
      const empty=h('div','panel__empty');empty.append(h('p','',`${what}${scope==='page'?' on this page':''}${person!==null?` from ${people.get(person)}`:''}.`));
      if(scope==='page'&&found.length){const all=h('button','link',`Show all ${found.length}`);all.type='button';all.addEventListener('click',()=>{scope='all';renderPanel();});empty.append(all);}
      else if(!filtered)empty.append(h('p','','Press C to add one.'));
      list.append(empty);
    }
    groups.forEach(p=>{
     const group=items.filter(c=>c.page===p);
     if(scope==='all')list.append(h('p','panel__group',p===page?`${pageLabel(p)} · this page`:pageLabel(p)));
     group.forEach(c=>{
      const item=h('button','item');item.type='button';item.classList.toggle('is-active',openId===c.id);
      item.classList.toggle('is-new',[c,...replies(c.id)].some(isUnread));
      const top=h('div','item__top');top.append(avatar(c.author,'sm'),meta(c.author,c.created_at));
      item.append(top,h('p','item__body',c.body));
      const n=replies(c.id).length;if(n)item.append(h('span','item__replies',`${n} ${n===1?'reply':'replies'}`));
      const st=statusOf(c);if(st)item.append(chip(st));
      item.addEventListener('click',()=>go(c));
      const row=h('div',landed===c.id?'entry is-landed':'entry');row.dataset.id=c.id;row.classList.toggle('is-lit',hoverId===c.id);row.classList.toggle('is-settled',!!st);row.append(item);
      if(admin){const tools=h('div','tools');fillActions(tools,c,true);row.append(tools);}
      list.append(row);
     });
    });
    panel.append(list,renderAccount());list.scrollTop=same?scrolled:0;
    if(same)settle(list,was);
    else if(before)play(list,{opacity:[0,1],translate:['0 8px','0 0']},260);
  }
  // The section changed on screen: who left slides out, the rest glide to their new places.
  function settle(list:HTMLElement,was:Map<string,{el:HTMLElement;box:DOMRect}>){
    const now=new Map([...list.querySelectorAll<HTMLElement>('.entry')].map(el=>[el.dataset.id!,el]));
    const frame=list.getBoundingClientRect();
    was.forEach(({el,box},id)=>{
      if(now.has(id)||box.bottom<frame.top||box.top>frame.bottom)return;
      el.classList.add('is-leaving');el.inert=true;
      Object.assign(el.style,{top:`${box.top-frame.top+list.scrollTop}px`,left:`${box.left-frame.left}px`,width:`${box.width}px`});
      list.append(el);play(el,{opacity:[1,0],translate:['0 0','56px 0']},260,()=>el.remove());
    });
    now.forEach((el,id)=>{
      const old=was.get(id);if(!old){play(el,{opacity:[0,1]},260);return;}
      const shift=old.box.top-el.getBoundingClientRect().top;if(Math.abs(shift)>1)play(el,{translate:[`0 ${shift}px`,'0 0']},380);
    });
  }
  // Home's scroll animations can cut a long smooth scroll short or move the block on the way: once the page rests,
  // aim again until the comment is there. The user's own scroll, key or press ends it.
  let stopTravel:(()=>void)|null=null;
  function focusComment(c:Comment){
    stopTravel?.();
    let tries=0,last=-1,still=0,timer=0;
    const aim=()=>{const b=scaled(areaOf(c),1/k),max=document.documentElement.scrollHeight-innerHeight;return Math.min(max,Math.max(0,b.y+scrollY-innerHeight/2+b.h/2));};
    const ways=['wheel','touchstart','keydown','pointerdown'];
    const stop=()=>{clearInterval(timer);ways.forEach(w=>[window,ui].forEach(t=>t.removeEventListener(w,stop,true)));stopTravel=null;};
    const run=()=>{tries++;window.scrollTo({top:aim(),behavior:'smooth'});};
    ways.forEach(w=>[window,ui].forEach(t=>t.addEventListener(w,stop,{capture:true,passive:true})));stopTravel=stop;
    timer=window.setInterval(()=>{
      still=Math.abs(scrollY-last)<1?still+1:0;last=scrollY;if(still<2)return;
      if(Math.abs(aim()-scrollY)<24||tries>5)stop();else{still=0;run();}
    },80);
    run();openThread(c.id);
  }
  // The sign-in form is built once and re-attached on every panel render, so
  // live updates never wipe what is being typed. Errors stay visible in the form.
  const AUTH_ERRORS:Record<string,string>={
    'Invalid login credentials':'Wrong email or password.',
    'Email not confirmed':'This user is not confirmed. In Supabase → Authentication → Users, confirm it or recreate it with Auto Confirm.',
  };
  let signinForm:HTMLFormElement|null=null,justSignedIn=false;const signinError=h('p','signin__error');
  function signinUi(){
    if(signinForm)return signinForm;
    const form=h('form','signin');
    const mail=h('input','field');mail.type='email';mail.placeholder='Email';mail.autocomplete='username';mail.required=true;
    const pass=h('input','field');pass.type='password';pass.placeholder='Password';pass.autocomplete='current-password';pass.required=true;
    const go=h('button','button','Sign in');go.type='submit';
    const cancel=h('button','link','Cancel');cancel.type='button';cancel.addEventListener('click',()=>{signingIn=false;signinError.textContent='';renderPanel();});
    [mail,pass].forEach(f=>f.addEventListener('input',()=>{signinError.textContent='';}));
    form.addEventListener('submit',async e=>{
      e.preventDefault();go.disabled=true;go.textContent='Signing in…';signinError.textContent='';
      const {error}=await sb.auth.signInWithPassword({email:mail.value.trim(),password:pass.value});
      go.disabled=false;go.textContent='Sign in';
      if(error){signinError.textContent=AUTH_ERRORS[error.message]??error.message;return;}
      pass.value='';signingIn=false;justSignedIn=true;
    });
    const row=h('div','signin__row');row.append(go,cancel);form.append(mail,pass,signinError,row);
    signinForm=form;queueMicrotask(()=>mail.focus());return form;
  }
  function renderAccount(){
    const foot=h('div','account');
    if(admin||email){
      if(admin){const who=storage.get(NAME_KEY)||ADMIN_NAME;const me=h('span','account__who');me.title=email??'';me.append(avatar(who,'sm'),h('span','account__name',who),h('span','','Admin'));foot.append(me);}
      else foot.append(h('span','account__who account__who--warn',`Signed in as ${email}, but this account is not an admin. Run the review_admins insert in Supabase.`));
      const out=h('button','link','Sign out');out.type='button';out.addEventListener('click',async()=>{await sb.auth.signOut();});foot.append(out);
      return foot;
    }
    if(!signingIn){
      const b=h('button','link','Sign in to manage comments');b.type='button';b.addEventListener('click',()=>{signingIn=true;renderPanel();});foot.append(b);return foot;
    }
    foot.append(signinUi());return foot;
  }

  // ---------- frame sync: pins, outline and cards follow the page ----------
  let frame=0,shown=false,pinned:string|null=null;
  function sync(){if(!frame)frame=requestAnimationFrame(place);}
  function place(){
    frame=0;renderToolbar();
    const show=mode||panelOpen||!!openId,free=listEdge(); // free — where the list begins
    if(show!==shown||pinned!==openId){shown=show;pinned=openId;renderPins();} // pins are built when comment work starts, not only when data changes
    pins.classList.toggle('is-on',show);areas.classList.toggle('is-on',show);
    areas.querySelectorAll<HTMLElement>('.area').forEach(area=>{
      const c=comments.find(x=>x.id===area.dataset.id);if(!c)return;const b=objectOf(c);
      // The open or hovered one is drawn by the outline.
      area.hidden=!(b.w||b.h)||!!statusOf(c)||openId===c.id||hoverId===c.id;
      Object.assign(area.style,{transform:`translate(${Math.round(b.x)}px,${Math.round(b.y)}px)`,width:`${Math.round(b.w)}px`,height:`${Math.round(b.h)}px`});
    });
    pins.querySelectorAll<HTMLElement>('.pin').forEach(pin=>{
      const c=comments.find(x=>x.id===pin.dataset.id);if(!c)return;const b=areaOf(c),t=tip(b);
      if(panelOpen&&b.x<free-PIN)t.x=Math.min(t.x,free-PIN-8); // an object that runs under the list keeps its pin in sight
      pin.style.transform=`translate(${Math.round(t.x)}px,${Math.round(t.y-PIN)}px)`;
      pin.classList.toggle('is-active',openId===c.id||hoverId===c.id);
    });
    const focus=draft?draftArea():(openId||hoverId)?(()=>{const c=comments.find(x=>x.id===(openId??hoverId));return c?areaOf(c):null;})():null;
    const lit=draft?(focus&&(focus.w>4||focus.h>4)?focus:boxOf(anchors.get('draft'))??focus):(()=>{const c=comments.find(x=>x.id===(openId??hoverId));return c?objectOf(c):null;})();
    const aim=lit?null:underCursor();outline.classList.toggle('is-aim',!!aim);
    if(!drag)showOutline(lit??aim);
    placeSpot();
    const anchorBox=focus;
    [[card,openId||draft?anchorBox:null],[preview,hoverId&&hoverId!==openId?anchorBox:null]].forEach(([el,b])=>{
      const node=el as HTMLElement,box=b as Box|null;if(!box||!node.classList.contains('is-on'))return;
      const t=tip(box);const w=node.offsetWidth,hh=node.offsetHeight;
      let x=t.x+PIN+12,y=t.y-PIN;
      const right=(panelOpen?free:ui.innerWidth)-16; // keep cards clear of the side panel
      if(x+w>right)x=Math.max(16,Math.min(t.x-w-16,right-w));
      if(node===card&&moved){x=Math.min(Math.max(8,moved.x),ui.innerWidth-w-8);y=moved.y;}
      y=Math.min(Math.max(16,y),ui.innerHeight-hh-16);
      node.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;
    });
    if(show||draft)frame=requestAnimationFrame(place);
  }

  // The object of the comment pointed at in the list: lit while the rest of the page dims. When it is off screen
  // or behind the list, a marker with the author's avatar stands at that edge instead.
  function placeSpot(){
    const c=peekId&&panelOpen&&peekId!==openId&&!drag&&!draft?comments.find(x=>x.id===peekId&&x.page===page):null;
    let b=c?objectOf(c):null;
    // A click with no object, or on a layer the size of the screen, says nothing by its box: light the place itself.
    if(b&&c){const at=areaOf(c),R=70;if(at.w<=4&&at.h<=4&&(b.w<=4&&b.h<=4||b.w*b.h>ui.innerWidth*ui.innerHeight*.5))b={x:at.x-R,y:at.y-R,w:R*2,h:R*2};}
    const free=listEdge(),EDGE=24,innerHeight=ui.innerHeight;
    const side=!b?null:b.y+b.h<EDGE?'up':b.y>innerHeight-EDGE?'down':b.x>free-EDGE?'right':b.x+b.w<EDGE?'left':null;
    const lit=b&&!side?b:null;
    if(lit){
      Object.assign(spot.style,{left:`${lit.x-4}px`,top:`${lit.y-4}px`,width:`${Math.min(lit.x+lit.w+4,free-12)-lit.x+4}px`,height:`${lit.h+8}px`});
      if(!spot.classList.contains('is-on'))void spot.offsetWidth; // it appears in place and only then glides between objects
    }
    spot.classList.toggle('is-on',!!lit);edge.classList.toggle('is-on',!!side);
    if(b&&side){
      if(edge.dataset.at!==`${c!.id}${side}`){edge.dataset.at=`${c!.id}${side}`;edge.dataset.side=side;edge.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';edge.prepend(avatar(c!.author,'sm'));}
      const w=edge.offsetWidth,hh=edge.offsetHeight,clamp=(v:number,max:number)=>Math.round(Math.min(Math.max(16,v),max));
      const x=side==='right'?free-w-12:clamp(b.x+b.w/2-w/2,free-w-12),y=side==='up'?16:side==='down'?innerHeight-hh-16:clamp(b.y+b.h/2-hh/2,innerHeight-hh-16);
      edge.style.transform=`translate(${x}px,${y}px)`;
    }
  }

  // ---------- data ----------
  function upsert(c:Comment){const i=comments.findIndex(x=>x.id===c.id);if(i<0)comments.push(c);else comments[i]=c;comments.sort((a,b)=>a.created_at.localeCompare(b.created_at));render();}
  function render(){
    renderPins();renderPanel();renderPreview();renderNotice();
    if(card.dataset.kind==='thread'&&openId){
      const c=comments.find(x=>x.id===openId);
      if(!c)closeCard();
      // While someone types a reply only the message list refreshes, so the draft and focus stay.
      else if(card.contains(root.activeElement)&&editable(root.activeElement)){
        const list=card.querySelector<HTMLElement>('.thread'),status=card.querySelector<HTMLElement>('.status');
        const tools=card.querySelector<HTMLElement>('.tools');if(tools)fillActions(tools,c);if(status)fillStatus(status,c);if(list){fillThread(list,c);list.scrollTop=list.scrollHeight;}
      }
      else openThread(openId);
    }
    sync();
  }
  async function load(){
    const {data,error}=await sb.from('review_comments').select('*').order('created_at');
    previous?.remove();host.style.opacity='';
    if(error){flash(`Comments unavailable: ${error.message}`);return;}
    comments=(data??[]) as Comment[];loaded=true;anchors.clear();render();
    // A link from another page's notice or list: #comment=<id> opens that thread here.
    const linked=location.hash.match(/^#comment=([\w-]+)$/);
    if(linked){
      [window,ui].forEach(w=>w.history.replaceState(null,'',location.pathname+location.search));
      const c=roots().find(x=>x.id===linked[1]);
      if(c)setTimeout(()=>focusComment(c),900); // the page lays out its sections first
    }
    if(unread().length)showNotice();
  }
  let autoTried=false;
  async function refreshAdmin(){
    const {data:{session}}=await sb.auth.getSession();email=session?.user.email??null;
    // On the dev server the admin signs in by himself from .env.local (never in git, never in the build),
    // so every local port and computer is signed in. The published site keeps the session of one manual sign-in.
    if(!session&&import.meta.env.DEV&&!autoTried){
      autoTried=true;const mail=import.meta.env.VITE_REVIEW_EMAIL,pass=import.meta.env.VITE_REVIEW_PASSWORD;
      if(mail&&pass){const {error}=await sb.auth.signInWithPassword({email:mail,password:pass});if(error)flash(`Auto sign-in failed: ${AUTH_ERRORS[error.message]??error.message}`);else return;}
    }
    if(!session){admin=false;render();return;}
    const {data}=await sb.from('review_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();
    admin=!!data;
    // The admin never types a name: it comes from the account (user metadata `name`), by default Boris.
    if(admin&&!storage.get(NAME_KEY))storage.set(NAME_KEY,String(session.user.user_metadata?.name||ADMIN_NAME).slice(0,60));
    if(justSignedIn){justSignedIn=false;panelOpen=true;if(admin)flash('Signed in as admin');}render();
  }
  sb.auth.onAuthStateChange(()=>{setTimeout(refreshAdmin,0);});
  const channel:RealtimeChannel=sb.channel('review:all')
    .on('postgres_changes',{event:'*',schema:'public',table:'review_comments'},payload=>{
      if(payload.eventType==='DELETE'){const id=(payload.old as {id:string}).id;comments=comments.filter(x=>x.id!==id&&x.parent_id!==id);render();return;}
      const c=payload.new as Comment,known=comments.find(x=>x.id===c.id),fresh=!known;
      // The echo of this browser's own change: nothing new to draw.
      if(known&&known.body===c.body&&known.resolved===c.resolved&&(known.decision??null)===(c.decision??null))return;
      upsert(c);if(fresh&&isUnread(c))showNotice();
    }).subscribe();
  window.addEventListener('pagehide',()=>{
    sb.removeChannel(channel);if(!outer)return;
    life.abort();[overlay,areas,outline,spot,pins,edge,card,preview,notice].forEach(el=>{el.style.display='none';}); // the next page draws its own
  });

  // ---------- keys ----------
  docs.forEach(d=>d.addEventListener('keydown',e=>{
    const active=root.activeElement??d.activeElement;
    if(e.key==='Escape'){
      if(menuOpen){setMenu(false);e.preventDefault();return;}
      if(card.classList.contains('is-on')){closeCard();e.preventDefault();return;}
      if(panelOpen&&!mode){closePanel();return;}
      if(mode){setMode(false);e.preventDefault();}
      return;
    }
    if((e.key==='c'||e.key==='C'||e.code==='KeyC')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!editable(active)&&!editable(e.composedPath()[0] as Element)){
      e.preventDefault();setMode(!mode);
    }
  },{capture:true,signal:life.signal}));
  ui.addEventListener('resize',()=>{anchors.clear();if(panelOpen)renderPanel();else fit();sync();},{passive:true,signal:life.signal});
  window.addEventListener('scroll',sync,{passive:true});

  dock=!!view.dock;panelOpen=!!view.panel;tab=(['all','new','accepted','rejected','backlog'] as Tab[]).find(t=>t===view.tab)??'all';who=view.who??null;
  // Coming from the floating list: back to the place on the page, once its sections are laid out.
  if(view.resume)[300,1200].forEach(t=>setTimeout(()=>returnTo(view.resume!),t));
  keepView();fit();renderToolbar();if(view.mode)setMode(true);renderPanel();sync();load();refreshAdmin();
}
