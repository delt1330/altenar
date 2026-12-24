import {createRetail,setupRetail} from './glow/retail';
import {createWhiteLabel,setupWhiteLabel} from './glow/white-label';
import prototype from './solutions-prototype.html?raw';
import {$} from '../sections';
import {createTurnkeyStack, setupTurnkeyStack} from './turnkey-stack';
import './turnkey-stack.css';
import {eagerAfterFirstScreen} from '../shared/when-near';

export function replaceSolutions(){
  const previous=$('section-solutions')!,template=$('button-split__label',previous)!.parentElement!;
  const section=new DOMParser().parseFromString(prototype,'text/html').querySelector<HTMLElement>('.solutions-scroll')!;
  section.dataset.name='section-solutions';section.dataset.nodeId='4324:44803';section.classList.add('premium-solutions');
  const title=section.querySelector('h1')!,heading=document.createElement('h2');heading.innerHTML=title.innerHTML;heading.className='premium-heading';heading.dataset.nodeId='4324:44808';title.replaceWith(heading);
  const gradient=heading.querySelector<HTMLElement>('.gradient')!;gradient.className='premium-gradient';gradient.dataset.gradientFilled='false';gradient.style.setProperty('--gradient-angle','87.7846deg');
  section.querySelectorAll<HTMLImageElement>('.solution-img').forEach(img=>{img.src='/premium-media/solutions/'+img.getAttribute('src')!.split('/').at(-1);img.removeAttribute('fetchpriority');img.decoding='async';});
  section.querySelector('.solution-img[data-panel="0"]')!.replaceWith(createTurnkeyStack());section.querySelector('.solution-img[data-panel="1"]')!.replaceWith(createRetail());section.querySelector('.solution-img[data-panel="2"]')!.replaceWith(createWhiteLabel());
  section.querySelectorAll<HTMLElement>('.solution-panel').forEach((panel,index)=>{
    // Accordion item (Figma 9572:27908): the product name is the toggle; the description and See solution
    // open under it. The art on the right follows the open item.
    const h2=panel.querySelector('h2')!,description=panel.querySelector('p')!,toggle=document.createElement('button');
    toggle.type='button';toggle.className='solution-panel-toggle';toggle.dataset.target=String(index);toggle.textContent=h2.textContent;h2.replaceChildren(toggle);
    const body=document.createElement('div'),copy=document.createElement('div');body.className='solution-panel-body';body.id=`solution-panel-${index}-body`;copy.className='solution-panel-copy';
    toggle.setAttribute('aria-controls',body.id);
    const placeholder=panel.querySelector('[data-placeholder-link]')!,cta=template.cloneNode(true) as HTMLElement;
    cta.querySelectorAll('[data-node-id],[id]').forEach(n=>{n.removeAttribute('data-node-id');n.removeAttribute('id');});cta.removeAttribute('data-node-id');
    // Only reuse the button internals. The old instance's root classes carried
    // position:absolute/top/left from the former illustration canvas.
    cta.className='premium-solution-cta premium-primary';cta.removeAttribute('style');
    cta.dataset.solutionLinkMissing='true';cta.dataset.premiumSplit='true';cta.setAttribute('aria-label',placeholder.getAttribute('aria-label')!);cta.setAttribute('aria-description','Solution destination has not been supplied.');cta.setAttribute('aria-disabled','true');cta.setAttribute('role','link');cta.tabIndex=0;
    $('button-split__label',cta)!.querySelector('p')!.textContent='SEE SOLUTION';placeholder.remove();copy.append(description,cta);body.append(copy);h2.after(body);panel.id=`solution-panel-${index}`;
    panel.removeAttribute('inert');panel.removeAttribute('aria-hidden');
  });
  const bar=document.createElement('span');bar.className='solution-progress';bar.setAttribute('aria-hidden','true');section.querySelector('.solution-panel')!.before(bar);
  previous.replaceWith(section);
  // Move the existing benefits carousel, preserving its nodes and handlers.
  section.after($('section-benefits')!);
}

// A product opens on click or when the mouse rests on its name (Boris 24.12, as Platform on Sportsbook). Scrolling the
// page never changes the open product. The bar beside the list shows how far down it the open one is.
export function setupSolutions(){
  const container=$('section-solutions')!,stage=container.querySelector<HTMLElement>('.solutions-sticky')!;
  const disposeStack=setupTurnkeyStack(container,stage),disposeRetail=setupRetail(container),disposeWhiteLabel=setupWhiteLabel(container);
  // Illustrations are lazy so they skip the first screen; fetch them right after it (when-near.ts).
  eagerAfterFirstScreen(container.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'));
  const nav=Array.from(container.querySelectorAll<HTMLElement>('.solution-panel-toggle')),art=Array.from(container.querySelectorAll<HTMLElement>('.solution-img')),panels=Array.from(container.querySelectorAll<HTMLElement>('.solution-panel'));
  let active=-1;
  function activate(index:number){
    index=Math.max(0,Math.min(2,index));if(index===active)return;active=index;container.dataset.solution=String(index+1);
    nav.forEach((item,i)=>item.setAttribute('aria-expanded',String(i===index)));
    art.forEach((item,i)=>{item.classList.toggle('is-active',i===index);item.toggleAttribute('inert',i!==index);item.setAttribute('aria-hidden',String(i!==index));});panels.forEach((panel,i)=>{const shown=i===index,body=panel.querySelector<HTMLElement>('.solution-panel-body')!;panel.classList.toggle('is-active',shown);body.toggleAttribute('inert',!shown);body.setAttribute('aria-hidden',String(!shown));});
  }
  const clicks=nav.map((button,index)=>{
    const choose=()=>activate(index);
    // A short rest, so a pointer only crossing the list opens nothing.
    let rest=0;
    const enter=(event:PointerEvent)=>{if(event.pointerType==='mouse')rest=window.setTimeout(choose,90);},leave=()=>window.clearTimeout(rest);
    button.addEventListener('click',choose);button.addEventListener('pointerenter',enter);button.addEventListener('pointerleave',leave);
    return()=>{leave();button.removeEventListener('click',choose);button.removeEventListener('pointerenter',enter);button.removeEventListener('pointerleave',leave);};
  });
  const gradient=container.querySelector<HTMLElement>('.premium-gradient')!;
  const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;gradient.dataset.gradientFilled='true';gradient.dispatchEvent(new Event('premium:gradient-state',{bubbles:true}));observer.disconnect();},{threshold:.12});observer.observe(stage);
  activate(0);
  // The stacks are wider than the pinned screen is tall, so their lower tiers hang below it. Once the block
  // unpins, the next section (its own top padding included) starts STACK_GAP below the lowest stack.
  const artColumn=container.querySelector<HTMLElement>('.solution-art')!,STACK_DEPTH=1.12,STACK_GAP=120;
  const fitBottom=()=>{
    const next=container.nextElementSibling as HTMLElement|null,stageBox=stage.getBoundingClientRect(),art=artColumn.getBoundingClientRect();
    const overhang=art.top-stageBox.top+Math.min(art.width,780)*STACK_DEPTH-stageBox.height;
    const space=Math.ceil(overhang+STACK_GAP-(next?parseFloat(getComputedStyle(next).paddingTop)||0:0));
    container.style.marginBottom=space>0?`${space}px`:'';
  };
  const resize=new ResizeObserver(fitBottom);resize.observe(stage);resize.observe(artColumn);fitBottom();
  return()=>{disposeWhiteLabel();disposeRetail();disposeStack();observer.disconnect();resize.disconnect();container.style.marginBottom='';clicks.forEach(fn=>fn());};
}
