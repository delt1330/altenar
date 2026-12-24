import {gsap} from 'gsap';
import {SplitText} from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

// A heading's entrance as on Home's hero (premium/hero-motion.ts, after walrus.xyz): letter by letter out of a 20px
// blur, rising 20px, 1.2s each, .03s apart, power2.out. Text painted with a clipped gradient (background-clip:text)
// keeps it: for the length of the entrance every letter carries its own slice of that gradient, then the markup and
// styles are put back as they were.
// Call it when the entrance starts: the letters are hidden at once, so the heading itself can be made visible.
export function softHeading(el:HTMLElement,delay=0,done?:()=>void){
  // Gradient holders and their boxes, measured before the split moves anything.
  const holders=[el,...el.querySelectorAll<HTMLElement>('*')].filter(node=>{
    const css=getComputedStyle(node);
    // Only text that really shows its gradient: clipped to the glyphs and with a transparent fill. A heading may carry
    // a clipped gradient for its accent word while its own text is filled solid.
    const clear=(value:string)=>value==='transparent'||/,\s*0\)$/.test(value);
    return css.backgroundImage!=='none'&&(css.webkitBackgroundClip==='text'||css.backgroundClip==='text')&&clear(css.webkitTextFillColor||css.color);
  }).map(node=>({node,image:getComputedStyle(node).backgroundImage,box:node.getBoundingClientRect(),lines:getComputedStyle(node).getPropertyValue('-webkit-box-decoration-break')==='clone'?[...node.getClientRects()]:[],inline:node.style.backgroundImage,priority:node.style.getPropertyPriority('background-image')}));
  // Letters are wrapped in <div>, not <span>: stylesheets paint a heading's accent with rules like `h2 span`, which
  // would catch every letter.
  const split=SplitText.create(el,{type:'words,chars',tag:'div'});
  const chars=split.chars as HTMLElement[];
  holders.forEach(({node,image,box:whole,lines})=>{
    chars.filter(char=>node.contains(char)).forEach(char=>{
      const at=char.getBoundingClientRect(),middle=at.top+at.height/2;
      // box-decoration-break:clone gives every line the whole gradient.
      const box=lines.find(line=>middle>=line.top&&middle<=line.bottom)??whole;
      const own:Record<string,string>={'background-image':image,'background-repeat':'no-repeat','background-size':`${box.width}px ${box.height}px`,
        'background-position':`${box.left-at.left}px ${box.top-at.top}px`,'-webkit-background-clip':'text','background-clip':'text','-webkit-text-fill-color':'transparent'};
      Object.entries(own).forEach(([name,value])=>char.style.setProperty(name,value,'important'));
    });
    // The holder's own gradient would still show through the hidden letters; some of these rules are !important.
    node.style.setProperty('background-image','none','important');
  });
  const restore=()=>{split.revert();holders.forEach(({node,inline,priority})=>{node.style.setProperty('background-image',inline,priority);});done?.();};
  gsap.set(chars,{opacity:0,filter:'blur(20px)',y:20});
  const tween=gsap.to(chars,{opacity:1,filter:'blur(0px)',y:0,duration:1.2,stagger:.03,delay,ease:'power2.out',onComplete:restore});
  return()=>{tween.kill();restore();};
}
/**
 * Holds a long text to the line breaks it has now, for the length of its entrance: split into letters it wraps in other
 * places, so the lines would jump when the markup is put back. Returns the release.
 */
export function lockLines(el:HTMLElement){
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=document.createRange(),breaks:[Text,number][]=[];
  let bottom=-Infinity;
  for(let text=walker.nextNode() as Text|null;text;text=walker.nextNode() as Text|null)for(let i=0;i<text.length;i++){
    if(/\s/.test(text.data[i]))continue;
    range.setStart(text,i);range.setEnd(text,i+1);
    const box=range.getBoundingClientRect();
    if(bottom!==-Infinity&&box.top+box.height/2>bottom)breaks.push([text,i]);
    bottom=box.bottom;
  }
  breaks.reverse().forEach(([text,i])=>{const br=document.createElement('br');br.dataset.lineLock='';text.splitText(i).before(br);});
  const space=el.style.whiteSpace;el.style.whiteSpace='nowrap';
  return()=>{el.style.whiteSpace=space;el.querySelectorAll('br[data-line-lock]').forEach(br=>br.remove());el.normalize();};
}
/** What counts as a heading here: h1/h2 and the titles marked by markTitles. */
export const TITLE='h1,h2,[data-soft-heading]';
/**
 * Marks the titles that are not h1/h2 (Home's sections set them as large paragraphs: Client cases, FAQ, Contact) with
 * data-soft-heading and returns every title of the scope. A title set as several large lines is marked on their parent.
 */
export function markTitles(scope:HTMLElement){
  const big=(el:Element)=>el.matches('h2')||(el.matches('p')&&parseFloat(getComputedStyle(el).fontSize)>=36&&!el.closest('.case-card,[data-name="cases__slide"],[data-name="faq__list"]'));
  const titles=new Set<HTMLElement>();
  scope.querySelectorAll<HTMLElement>('h2,p').forEach(el=>{
    if(!big(el))return;
    const parent=el.parentElement!,lines=parent.children.length>1&&[...parent.children].every(big);
    const title=lines?parent:el;
    if(!title.matches('h2'))title.dataset.softHeading='';
    titles.add(title);
  });
  return [...titles];
}
/**
 * A title's group (the title and the lines around it, children of one parent) enters by itself the first time it
 * scrolls a fifth of the screen up: the title letter by letter, the rest rising after it. For blocks no other
 * entrance covers (Sportsbook: Client cases, Contact, ALL YOU NEED).
 */
export function mountSoftTitles(scope:HTMLElement){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  [...new Set(markTitles(scope).map(title=>title.parentElement!))].forEach(head=>{
    if(head.dataset.softTitles!==undefined||head.getBoundingClientRect().top<innerHeight)return;
    head.dataset.softTitles='';
    const items=[...head.children].filter((el):el is HTMLElement=>el instanceof HTMLElement),delays=softDelays(items);
    const eased=items.map(el=>el.style.transition);
    items.forEach(el=>{el.style.transition='none';});gsap.set(items,{opacity:0});
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      observer.disconnect();
      items.forEach((el,i)=>{
        const settle=()=>{gsap.set(el,{clearProps:'opacity,transform'});el.style.transition=eased[i];};
        if(el.matches(TITLE)){softHeading(el,delays[i],settle);gsap.set(el,{opacity:1});}
        else gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:1,delay:delays[i],ease:'power2.out',onComplete:settle});
      });
    },{rootMargin:'0px 0px -20% 0px'});
    observer.observe(head);
  });
}
/** Delays of the parts around a heading, as on Home's hero: the heading at 0, what stands before it at .3s, what follows from .8s, .25s apart. */
export function softDelays(items:Element[]){
  const head=items.findIndex(el=>el.matches(TITLE));
  return items.map((_,i)=>head<0?.3+Math.min(i,6)*.2:i===head?0:i<head?.3:.8+Math.min(i-head-1,6)*.25);
}
