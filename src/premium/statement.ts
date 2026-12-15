import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import {$,node,reduced} from '../sections';
// Keep the same 1.08-second scrub sequence and the original scroll endpoints.
// A single live text layer paints grey over the unrevealed part of the accent.
export function setupPremiumStatement(){
  const section=$('section-statement'),text=node('I4011:36550;3933:58740');
  if(!section||!text)return()=>{};
  if(reduced()){
    const accent=text.querySelector<HTMLElement>('.premium-gradient')!;accent.style.setProperty('--gradient-reveal','100%');accent.dataset.gradientFilled='true';text.dataset.statementReady='true';return()=>{};
  }
  const split=SplitText.create(text,{type:'words,chars',wordsClass:'statement-word',charsClass:'statement-character'});
  const accent=text.querySelector<HTMLElement>('.premium-gradient')!,chars=split.chars as HTMLElement[];
  accent.classList.add('premium-statement-accent');accent.style.setProperty('--gradient-reveal','100%');accent.dataset.gradientFilled='true';
  const plain=chars.filter(c=>!c.closest('.premium-gradient'));gsap.set(plain,{color:'rgba(255,255,255,0.20)'});text.dataset.statementReady='true';
  const accentIndices=chars.flatMap((char,i)=>char.closest('.premium-gradient')?[i]:[]),step=1/Math.max(1,chars.length-1),duration=.08;
  let filled=false;
  const updateAccent=()=>{
    const next=parseFloat(accent.style.getPropertyValue('--gradient-reveal'))>=99.99;
    if(next!==filled){filled=next;accent.dataset.gradientFilled=String(next);accent.dispatchEvent(new Event('premium:gradient-state',{bubbles:true}));}
  };
  const timeline=gsap.timeline({scrollTrigger:{id:'statement-fill',trigger:section,start:'top top+=76',end:'bottom bottom',scrub:true,invalidateOnRefresh:true,onUpdate:self=>section.dataset.progress=String(self.progress)}});
  chars.forEach((char,i)=>{if(!char.closest('.premium-gradient'))timeline.to(char,{color:'#ffffff',duration,ease:'none'},i*step);});
  if(accentIndices.length)timeline.to(accent,{'--gradient-reveal':'100%',duration:duration+(accentIndices.length-1)*step,ease:'none',onUpdate:updateAccent},accentIndices[0]*step);
  // First entrance, in the manner of the other blocks (walrus.xyz): the eyebrow
  // fades in rising 30px, the quote comes out of a 20px blur. The fill by scroll
  // above is untouched: it paints the letters, this moves the whole block.
  const eyebrow=text.parentElement?.querySelector<HTMLElement>(':scope>p:first-child');
  const parts=[eyebrow!==text?eyebrow:null,text].filter((el):el is HTMLElement=>!!el);
  const eased=parts.map(el=>el.style.transition);parts.forEach(el=>{el.style.transition='none';});
  gsap.set(parts,{opacity:0});
  const settle=()=>{gsap.set(parts,{clearProps:'opacity,transform,filter'});parts.forEach((el,i)=>{el.style.transition=eased[i];});};
  const entrance=gsap.timeline({paused:true,defaults:{ease:'power2.out'},onComplete:settle});
  if(parts.length>1)entrance.fromTo(parts[0],{opacity:0,y:30},{opacity:1,y:0,duration:1},.3);
  entrance.fromTo(text,{opacity:0,filter:'blur(20px)',y:20},{opacity:1,filter:'blur(0px)',y:0,duration:1.2},0);
  const enter=ScrollTrigger.create({trigger:section,start:'top 80%',once:true,onEnter:()=>entrance.play()});
  ScrollTrigger.refresh();
  return()=>{enter.kill();entrance.kill();settle();timeline.scrollTrigger?.kill();timeline.kill();split.revert();};
}
