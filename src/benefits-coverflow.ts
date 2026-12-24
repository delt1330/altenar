import './benefits-coverflow.css';
import {$,arrowStates,button} from './sections';

// Home, "Partnership that performs": an endless coverflow. The card in the
// middle faces the viewer, its neighbours stand on an arc turned towards it,
// and the cards beyond them are hidden — that is where a card crosses from one
// end to the other, so the row never ends. The DOM order never changes (the
// per-card hover lighting is bound to it); only transforms do.
// Geometry measured on the reference (genesisfxmarkets.com/genstream) and kept
// in card widths: a cylinder, 24.2deg a step. Per step from the middle: shift
// along X, depth, turn, drop in px and opacity.
const SHIFT=[0,1.473,2.73,3.59],DEPTH=[0,-.37,-.927,-1.626],TILT=[0,24.2,48.4,72.6],DROP=[0,4,8,12],FADE=[1,1,1,0],PERSPECTIVE=5.86;
export function setupCoverflow(section:HTMLElement,track:HTMLElement,controls:HTMLElement){
  const stage=document.createElement('div');stage.className='benefits-coverflow';
  track.before(stage);stage.append(track);
  // The arrows stand either side of the progress bar, under the cards.
  const bar=$('pagination__dot',section),nav=document.createElement('div');nav.className='benefits-coverflow-nav';
  if(bar){const [prev,next]=Array.from(controls.children);bar.before(nav);nav.append(prev,bar,next);controls.remove()}else stage.after(controls);
  section.dataset.carousel='coverflow';
  track.tabIndex=0;track.setAttribute('role','group');track.setAttribute('aria-roledescription','carousel');track.setAttribute('aria-label','Partner benefits carousel');
  const fill=$('pagination__progress',section),arrows=Array.from((bar?nav:controls).children).filter(el=>el!==bar) as HTMLElement[];
  const cards=()=>Array.from(track.children) as HTMLElement[];
  let active=0;
  const layout=()=>{
    const list=cards(),count=list.length;if(!count)return;
    const width=list[0].offsetWidth,half=Math.floor(count/2);
    // The reference spacing suits a wide screen. Narrower, the row tightens so the second
    // neighbours stay half in view at the edges, down to cards standing almost edge to edge on a phone.
    const reach=track.clientWidth/2,tight=Math.min(1,Math.max(.67,reach/(width*2.38)));
    track.style.perspective=`${width*PERSPECTIVE}px`;
    list.forEach((card,i)=>{
      card.dataset.name='benefit-card';
      let offset=((i-active)%count+count)%count;if(offset>half)offset-=count;
      const distance=Math.min(Math.abs(offset),TILT.length-1),side=Math.sign(offset);
      card.style.setProperty('--cover-x',`${side*SHIFT[distance]*width*tight}px`);
      card.style.setProperty('--cover-y',`${DROP[distance]}px`);
      card.style.setProperty('--cover-z',`${DEPTH[distance]*width*tight}px`);
      card.style.setProperty('--cover-tilt',`${-side*TILT[distance]}deg`);
      card.style.setProperty('--cover-fade',String(FADE[distance]));
      card.style.zIndex=String(10-distance);
      card.dataset.coverOffset=String(offset);
      // Backdrop blur only on a card that can lie over another one and stands wholly on screen: a blurred
      // card cut by the screen edge picks up a grey smear from beyond it (see benefits-coverflow.css).
      card.toggleAttribute('data-cover-blur',distance===0||(distance===1&&SHIFT[1]*width*tight+width/2<=reach));
      const hidden=FADE[distance]===0;
      card.toggleAttribute('inert',hidden);card.setAttribute('aria-hidden',String(offset!==0));
    });
    if(fill){fill.style.inset='0 auto 0 0';fill.style.width=`${(active+1)/count*100}%`;}
  };
  const go=(step:number)=>{const count=cards().length;if(!count)return;active=((active+step)%count+count)%count;layout();};
  arrows.forEach((arrow,i)=>{const paint=arrowStates(arrow,i);button(arrow,()=>go(i===0?-1:1),i===0?'Previous card':'Next card');arrow.setAttribute('aria-disabled','false');paint();});
  track.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();go(-1);}else if(event.key==='ArrowRight'){event.preventDefault();go(1);}});
  // A side card comes to the middle on click; a horizontal drag or swipe moves the row by a card.
  let startX=0,startY=0,pointer=-1,dragged=false;
  track.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;pointer=event.pointerId;startX=event.clientX;startY=event.clientY;dragged=false;});
  const release=(event:PointerEvent)=>{
    if(event.pointerId!==pointer)return;pointer=-1;
    const dx=event.clientX-startX,dy=event.clientY-startY;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){dragged=true;go(dx<0?1:-1);}
  };
  window.addEventListener('pointerup',release);window.addEventListener('pointercancel',()=>{pointer=-1;});
  track.addEventListener('click',event=>{
    if(dragged){dragged=false;return;}
    const card=(event.target as Element).closest<HTMLElement>('[data-cover-offset]'),offset=Number(card?.dataset.coverOffset);
    if(offset)go(offset);
  });
  // Trackpad: a sideways swipe moves one card at a time; vertical scrolling passes through.
  let cooling=0;
  track.addEventListener('wheel',event=>{
    if(Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
    event.preventDefault();
    if(Math.abs(event.deltaX)<16||performance.now()<cooling)return;
    cooling=performance.now()+450;go(event.deltaX>0?1:-1);
  },{passive:false});
  // Moves on by itself every 4s while on screen; waits under the pointer, during keyboard focus and in a hidden tab.
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    let seen=false,held=false,last=performance.now();
    new IntersectionObserver(entries=>{seen=entries[entries.length-1].isIntersecting;last=performance.now();},{threshold:.5}).observe(stage);
    const touch=()=>{last=performance.now();};
    [track,bar?nav:controls].forEach(area=>{
      area.addEventListener('pointerenter',()=>{held=true;});area.addEventListener('pointerleave',()=>{held=false;touch();});
      area.addEventListener('pointerup',touch);area.addEventListener('keydown',touch);
    });
    window.setInterval(()=>{
      if(!seen||held||document.hidden||section.querySelector(':focus-visible')){if(document.hidden)touch();return;}
      if(performance.now()-last>=4000){touch();go(1);}
    },250);
  }
  new ResizeObserver(layout).observe(track);
  new MutationObserver(layout).observe(track,{childList:true});
  layout();
}
