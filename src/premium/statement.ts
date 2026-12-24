import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,node,reduced} from '../sections';
import {lockLines,softHeading} from '../shared/soft-heading';
// The statement enters as every other heading does (Boris 24.12; it used to fill in by scroll): letter by letter out of a
// blur the first time it scrolls a fifth of the screen up, the eyebrow rising after it.
export function setupPremiumStatement(){
  const section=$('section-statement'),text=node('I4011:36550;3933:58740');
  if(!section||!text)return()=>{};
  const accent=text.querySelector<HTMLElement>('.premium-gradient')!;
  accent.classList.add('premium-statement-accent');accent.style.setProperty('--gradient-reveal','100%');
  accent.dataset.gradientFilled='true';text.dataset.statementReady='true';
  if(reduced())return()=>{};
  const eyebrow=text.parentElement?.querySelector<HTMLElement>(':scope>p:first-child'),label=eyebrow&&eyebrow!==text?eyebrow:null;
  const parts=label?[label,text]:[text];
  gsap.set(parts,{opacity:0});
  let stop=()=>{};
  const enter=ScrollTrigger.create({trigger:text,start:'top 80%',once:true,onEnter:()=>{
    if(label)gsap.fromTo(label,{opacity:0,y:30},{opacity:1,y:0,duration:1,delay:.3,ease:'power2.out',clearProps:'opacity,transform'});
    stop=softHeading(text,0,lockLines(text));gsap.set(text,{opacity:1});
  }});
  ScrollTrigger.refresh();
  return()=>{enter.kill();stop();gsap.set(parts,{clearProps:'opacity,transform'});};
}
