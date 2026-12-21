// Bottom island on the product pages. It takes over from the top nav:
// shown while the nav is hidden by scrolling down, past the hero, and away from
// the Contact section and Footer, so one CTA is on screen at a time.
// Its button is the hero's main one (Boris, 21.12): the slanted split button with the arrow, "Book a demo" in the page's
// language. Mount the dock before mountSplitButtons, so the copy gets its own shape and hover.
import './contact-dock.css';

const NAV='.premium-page>[data-shared-navigation]';

export function mountContactDock(){
  const nav=document.querySelector<HTMLElement>(NAV),cta=nav?.querySelector<HTMLElement>("[data-name='navbar__cta']");
  const hero=document.querySelector<HTMLElement>("[data-name='section-hero']");
  const stops=[...document.querySelectorAll<HTMLElement>('[data-shared-contact],[data-shared-footer]')];
  if(document.querySelector('.glow-contact-dock'))return true;
  if(!nav||!cta||!hero||stops.length<2)return false;

  const dock=document.createElement('div');dock.className='glow-contact-dock';
  const label=document.createElement('p');label.className='glow-contact-dock__label';label.textContent="Ready to grow? Let's talk";
  // A copy of the hero's main button (the nav CTA where a page has none); clicks go to the original.
  const source=hero.querySelector<HTMLElement>('.premium-primary[data-premium-split]:not([data-shared-split])')??cta;
  const button=source.cloneNode(true) as HTMLElement;
  button.querySelectorAll('[data-node-id]').forEach(el=>el.removeAttribute('data-node-id'));button.removeAttribute('data-node-id');
  // The hero may still be entering: its button's inline entrance state is not the copy's.
  ['opacity','transform','translate','visibility','filter'].forEach(name=>button.style.removeProperty(name));
  button.classList.add('glow-contact-dock__cta');
  button.addEventListener('click',()=>source.click());
  button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();source.click();}});
  dock.append(label,button);document.body.append(dock);

  const near=new Set<Element>();
  const update=()=>{
    const pastHero=!hero||hero.getBoundingClientRect().bottom<0;
    const show=nav.classList.contains('glow-nav-hidden')&&pastHero&&!near.size;
    dock.classList.toggle('is-visible',show);dock.inert=!show;
  };
  new MutationObserver(update).observe(nav,{attributes:true,attributeFilter:['class']});
  const io=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));update();});
  stops.forEach(el=>io.observe(el));
  window.addEventListener('scroll',update,{passive:true});
  update();
  return true;
}
