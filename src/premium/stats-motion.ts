import {gsap} from 'gsap';
import {$,reduced} from '../sections';

export function prepareStats(){
  const section=$('section-stats')!;
  section.innerHTML = `<div class="premium-stats-cards">
    <article class="premium-stats-card"><div class="premium-stats-value"><p class="premium-metric">50+</p><p>Countries</p></div><p class="premium-stats-description">Built for complex regulatory environments</p></article>
    <article class="premium-stats-card"><div class="premium-stats-value"><p class="premium-metric">39</p><p>Licences and certificates</p></div><p class="premium-stats-description">Fast-track market entry in strict jurisdictions.</p></article>
    <article class="premium-stats-card"><div class="premium-stats-value"><p class="premium-metric">900+</p><p>Experts</p></div><p class="premium-stats-description">24/7 dedicated support across<br>6 global hubs.</p></article>
  </div>`;
  // Hidden before first paint; setupStatsMotion brings the cards in.
  if (!reduced()) section.querySelectorAll<HTMLElement>('.premium-stats-card').forEach(el=>el.style.opacity='0');
}

// The cards under the hero enter one after another the first time they scroll
// into view (walrus.xyz manner: fade in while rising 30px over 1s). In each card
// the figure is wiped in softly from left to right; the digits do not roll.
// On a tall screen the cards are in view at load: then they follow the hero's
// own entrance.
export function setupStatsMotion(){
  const panel=document.querySelector<HTMLElement>('.premium-stats-cards');
  if(!panel||reduced())return()=>{};
  const cards=Array.from(panel.querySelectorAll<HTMLElement>('.premium-stats-card'));
  const metrics=cards.map(card=>card.querySelector<HTMLElement>('.premium-metric'));
  const wipe='linear-gradient(90deg,#000 calc(var(--metric-wipe)*140% - 40%),transparent calc(var(--metric-wipe)*140%))';
  metrics.forEach(metric=>{if(!metric)return;metric.style.setProperty('--metric-wipe','0');metric.style.setProperty('-webkit-mask-image',wipe);metric.style.setProperty('mask-image',wipe);});
  gsap.set(cards,{opacity:0,y:30});
  const inView=panel.getBoundingClientRect().top<innerHeight;
  let timeline:gsap.core.Timeline|undefined;
  const settle=()=>{gsap.set(cards,{clearProps:'opacity,transform'});metrics.forEach(metric=>{if(!metric)return;['--metric-wipe','-webkit-mask-image','mask-image'].forEach(prop=>metric.style.removeProperty(prop));});};
  const play=(delay:number)=>{
    timeline=gsap.timeline({delay,defaults:{ease:'power2.out'},onComplete:settle});
    cards.forEach((card,i)=>{
      timeline!.to(card,{opacity:1,y:0,duration:1},i*.3);
      if(metrics[i])timeline!.to(metrics[i],{'--metric-wipe':1,duration:1.2},i*.3+.2);
    });
  };
  let wait:MutationObserver|undefined;
  const observer=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return;
    observer.disconnect();
    // The first-load cover (hero-motion.ts) is still up: start once it is gone, after the hero text.
    const cover=document.querySelector('.hero-load-cover');
    if(!cover){play(inView?.8:.3);return;}
    wait=new MutationObserver(()=>{if(!cover.isConnected){wait!.disconnect();play(.5);}});
    wait.observe(cover.parentElement!,{childList:true});
  },{rootMargin:'0px 0px -20% 0px'});
  observer.observe(panel);
  return()=>{observer.disconnect();wait?.disconnect();timeline?.kill();settle();};
}
