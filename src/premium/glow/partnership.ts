import './partnership.css';

// Icons: Material Symbols Rounded (fill, Apache 2.0) in public/shared/partnership-icons/, painted with the site
// gradient through a mask — no badge, 36×36, same as the Turnkey feature icons.
const icons=['operations','globe','trading','support','control','protect','growth'] as const;
export function setupPartnershipCards(){
  const track=document.querySelector<HTMLElement>('[data-name="benefits__track"]');
  if(!track)return;
  Array.from(track.children).forEach((element,index)=>{
    const card=element as HTMLElement,key=icons[index%icons.length];
    card.classList.add('glow-partnership-card');
    card.querySelectorAll(':scope > img,:scope > .benefit-morph,:scope > .glow-partnership-icon').forEach(el=>el.remove());
    const icon=document.createElement('span');
    icon.className='glow-partnership-icon';icon.setAttribute('aria-hidden','true');icon.dataset.iconName=key;
    icon.style.setProperty('--partnership-icon',`url('/shared/partnership-icons/${key}.svg')`);
    card.prepend(icon);
    const copy=document.createElement('div');copy.className='glow-partnership-copy';
    card.querySelectorAll(':scope > p').forEach(p=>copy.append(p));
    card.append(copy);
  });
}
