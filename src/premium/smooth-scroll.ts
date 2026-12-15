import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Areas that scroll vertically on their own or take the wheel themselves: the
// page's smooth scroll leaves the wheel to them. Sideways carousels are not
// here: a vertical wheel over them still scrolls the page.
const own='.partner-scroll,[data-name="country-index__viewport"],.glow-mega-menu,[data-name="navbar/nav"]';

// Smooth wheel scrolling for Home, with the reference's settings
// (walrus.xyz: 1.2s, exponential ease-out). Touch scrolling stays native.
// Driven by GSAP's ticker so scroll-linked animations stay in step.
// Lenis leaves a bare {version} object in window.lenis; the page glow (AltenarGlow, scrollEngine:window.lenis) expects
// the scroll engine itself there, or nothing.
const engine=window as unknown as {lenis?:unknown};
export function setupSmoothScroll(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){engine.lenis=undefined;return()=>{};}
  const lenis=new Lenis({duration:1.2,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,prevent:node=>node.matches(own)});
  engine.lenis=lenis;
  lenis.on('scroll',ScrollTrigger.update);
  const tick=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(tick);
  return()=>{gsap.ticker.remove(tick);lenis.destroy();engine.lenis=undefined;};
}
