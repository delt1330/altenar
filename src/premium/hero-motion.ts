import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import {$,all} from '../sections';
import './hero-motion.css';

gsap.registerPlugin(ScrollTrigger,SplitText);

// The whole load sequence plays this much faster than the timings below (comment on Home, 23.12: the wait was long).
const PACE=1.6;

// Home hero motion.
// First load (reference: roomandpillar.com): the page is covered, the menu bar
// appears in the middle of the screen collapsed to the logo, opens out to its
// full width with the items, then rises to its place; the cover fades and
// the hero text enters (reference: walrus.xyz/products/walrus-memory): the
// slogan comes out of a blur letter by letter (each letter fades in, sharpens
// from 20px of blur and rises 20px over 1.2s, .03s apart); the eyebrow, then
// the description, then the button fade in and rise 30px over 1s.
// The cards under the hero have their own entrance (stats-motion.ts).
// Runs before first paint (Design.tsx layout effect), so nothing flashes;
// the load sequence starts once fonts are ready. Off for reduced motion.
export function setupHeroMotion(){
  const hero=$('section-hero'),nav=$('navbar--sketch-a');
  const heading=hero?.querySelector<HTMLElement>('[data-node-id="4001:111760"]');
  const main=hero&&$('hero__main',hero),aside=hero&&$('hero__aside',hero);
  if(!hero||!nav||!heading||!main||!aside||matchMedia('(prefers-reduced-motion: reduce)').matches)return()=>{};

  // Hero text, hidden before paint.
  const split=SplitText.create(heading,{type:'words,chars',tag:'span'});
  const chars=split.chars as HTMLElement[];
  const eyebrow=main.querySelector<HTMLElement>(':scope>p:first-child');
  const [text,button]=Array.from(aside.children) as HTMLElement[];
  const rise=[eyebrow,text,button].filter((el):el is HTMLElement=>!!el);
  // CSS transitions on these would chase the tween's values; off until the entrance ends.
  const eased=rise.map(el=>el.style.transition);rise.forEach(el=>{el.style.transition='none';});
  gsap.set(chars,{opacity:0,filter:'blur(20px)',y:20});
  gsap.set(rise,{opacity:0,y:30});
  let shown=false;
  const show=()=>{if(shown)return;shown=true;split.revert();gsap.set(rise,{clearProps:'opacity,transform'});rise.forEach((el,i)=>{el.style.transition=eased[i];});};
  const intro=gsap.timeline({paused:true,defaults:{ease:'power2.out'},onComplete:show})
    .to(chars,{opacity:1,filter:'blur(0px)',y:0,duration:1.2,stagger:.03},0)
    .to(rise[0],{opacity:1,y:0,duration:1},.3)
    .to(rise.slice(1),{opacity:1,y:0,duration:1,stagger:.25},.8)
    .timeScale(PACE);

  const logo=$('logo_main',nav);
  const navItems=[...all('navbar__link',nav),$('language-trigger--slant',nav),$('navbar__cta',nav),nav.querySelector<HTMLElement>('.glow-nav-burger')].filter((el):el is HTMLElement=>!!el);

  // Hidden start state, set before paint.
  gsap.set(navItems,{autoAlpha:0});
  // Opacity, not visibility: the logo carries its own visibility and would show through.
  // Hold: no CSS transitions on the bar while the entrance drives it.
  nav.classList.add('hero-load-hold');gsap.set(nav,{opacity:0});
  // The island is its own layer with the bar's frame, fill and blur, so its
  // rounded ends stay whole while it opens (made at start, see dress()).
  const island=document.createElement('div');island.className='hero-load-island';
  const glow=document.createElement('i');glow.className='hero-load-glow';island.append(glow);
  const sides=['top','right','bottom','left'].map(side=>`border-${side}-color`),frame:[string,string,string][]=[];
  // Taken at start, once the bar has its final (softened) frame: the island
  // copies it and the bar's own frame is hidden until the entrance ends.
  const dress=()=>{
    const look=getComputedStyle(nav);
    island.style.cssText=`border-color:${look.borderTopColor};background:${look.backgroundColor};backdrop-filter:${look.backdropFilter};-webkit-backdrop-filter:${look.backdropFilter};corner-shape:${look.getPropertyValue('corner-shape')||'round'}`;
    sides.forEach(prop=>{frame.push([prop,nav.style.getPropertyValue(prop),nav.style.getPropertyPriority(prop)]);nav.style.setProperty(prop,'transparent','important');});
    nav.prepend(island);nav.classList.add('hero-load-nav');
  };
  // In the bar's own stacking context (the app root), right under it.
  const cover=document.createElement('div');cover.className='hero-load-cover';(nav.parentElement?.parentElement||document.body).append(cover);

  let started=false;
  let entrance:gsap.core.Timeline|undefined;
  const settle=()=>{watch.disconnect();island.remove();frame.forEach(([prop,value,priority])=>value?nav.style.setProperty(prop,value,priority):nav.style.removeProperty(prop));nav.classList.remove('hero-load-nav','hero-load-hold');gsap.set(nav,{clearProps:'--intro-y,--intro-logo,--intro-side,--intro-round,--intro-halo,opacity'});cover.remove();};
  // Measures the bar in place, parks it centred on the screen as an island just
  // around the logo, and builds the entrance from that point in time (0 at
  // start, the current time again when the screen size changes mid-way).
  // The island opens evenly from its centre while the logo slides to its place.
  const build=(at:number)=>{
    entrance?.kill();gsap.set(nav,{'--intro-y':'0px','--intro-logo':'0px','--intro-side':'0px'});
    // Screen size from the fixed cover, the box the bar is fixed to.
    const box=nav.getBoundingClientRect(),mark=(logo||nav).getBoundingClientRect(),screen=cover.getBoundingClientRect();
    const pad=mark.left-box.left,side=Math.max(0,(box.width-mark.width-pad*2)/2);
    nav.style.setProperty('--intro-round',getComputedStyle(nav).borderTopLeftRadius);
    const slide=box.left+box.width/2-(mark.left+mark.width/2);
    const lift=screen.height/2-(box.top-screen.top)-box.height/2;
    // The shared nav pins transform to none, so the bar and the logo move by
    // translate; the island is a clip-path inset. All three are CSS vars
    // (hero-motion.css), so GSAP tweens plain numbers.
    entrance=gsap.timeline({defaults:{ease:'power3.inOut'},onComplete:settle})
      .fromTo(nav,{opacity:0,'--intro-y':`${lift}px`,'--intro-logo':`${slide}px`,'--intro-side':`${side}px`},{opacity:1,duration:.5,ease:'power1.out'})
      // One lap of light around the island's frame, then it opens.
      .set(nav,{'--intro-halo':'16px'},0)
      .fromTo(island,{'--glow-a':'0deg'},{'--glow-a':'360deg',duration:1.3,ease:'power1.inOut'},.2)
      .fromTo(island,{'--glow-o':0},{'--glow-o':1,duration:.35,ease:'power1.out'},.2)
      .to(island,{'--glow-o':0,duration:.4,ease:'power1.in'},1.1)
      .set(nav,{'--intro-halo':'0px'},1.5)
      .to(nav,{'--intro-logo':'0px','--intro-side':'0px',duration:1},1.4)
      .fromTo(navItems,{autoAlpha:0},{autoAlpha:1,duration:.5,stagger:.04,ease:'power1.out',clearProps:'opacity,visibility'},'<.35')
      .to(nav,{'--intro-y':'0px',duration:.9},'+=.1')
      .fromTo(cover,{autoAlpha:1},{autoAlpha:0,duration:.8,ease:'power1.out'},'-=.25')
      .add(()=>{intro.play();},'<.1');
    entrance.timeScale(PACE);
    if(at)entrance.time(at);
  };
  let fit=0;
  // The cover is the screen: refit when it changes size (rotation, a phone settling its viewport).
  const watch=new ResizeObserver(()=>refit());
  function refit(){cancelAnimationFrame(fit);fit=requestAnimationFrame(()=>{if(entrance&&entrance.isActive())build(entrance.time());});}
  const start=()=>{
    if(started)return;started=true;
    dress();build(0);watch.observe(cover);
  };
  Promise.resolve(document.fonts?.ready).then(start);
  const fallback=window.setTimeout(start,1500);

  return()=>{
    window.clearTimeout(fallback);entrance?.kill();intro.kill();show();settle();cancelAnimationFrame(fit);
    gsap.set(navItems,{clearProps:'all'});
  };
}
