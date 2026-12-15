import {createRoot,type Root} from 'react-dom/client';
import {ShaderFill,type Shader} from '@figma/expressive-components';
import {setup,render,manifest} from './case-glow-shader';
import './ecosystem-glow.css';

// Backdrop from Figma (ALTENAR.COM · Redesign, section-ecosystem--09-exploded 9786:64332): the "Altenar Glow" shader
// with the design's parameters, two soft lights, a dot matrix and three signal dots. It lies under the content of its
// host (the hero, the ALL YOU NEED stage on Sportsbook) and lets the page's own gradient show through its dark parts.
// The shader is WebGPU only: without it the lights, matrix and dots remain. Its canvas lives only while the host is
// near the viewport and stands still for reduced motion.
const params={timeOffset:0,colorBlue:{r:0.004000000189989805,g:0.5529999732971191,b:1,a:1},intensity:1,ringSize:0.3400000035762787,blueSize:0.15000000596046448,lens:0,colorMid:{r:0.10999999940395355,g:0.36500000953674316,b:0.9020000100135803,a:1},speed:1,fadeTop:0,seed:42,softness:0.7400000095367432,fadeBottom:0,background:{r:0.012000000104308128,g:0.03099999949336052,b:0.054999999701976776,a:1},colorCore:{r:0.04699999839067459,g:0.847000002861023,b:1,a:1},waveRate:4.570000171661377};

export function mountEcosystemGlow(host:HTMLElement){
  if(host.querySelector(':scope>.ecosystem-glow'))return;
  host.dataset.ecosystemGlow='';
  const layer=document.createElement('div');
  layer.className='ecosystem-glow';layer.setAttribute('aria-hidden','true');
  layer.innerHTML='<div class="ecosystem-glow__shader"></div><div class="ecosystem-glow__view"><i class="ecosystem-glow__light"></i><i class="ecosystem-glow__light"></i><img class="ecosystem-glow__matrix" src="/shared/ecosystem/matrix.svg" alt="" decoding="async"><i class="ecosystem-glow__signal"></i><i class="ecosystem-glow__signal"></i><i class="ecosystem-glow__signal"></i></div>';
  host.prepend(layer);
  if(!('gpu' in navigator))return;
  const slot=layer.firstElementChild as HTMLElement;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shader:Shader={setup,render,manifest,params:still?{...params,speed:0}:params};
  let root:Root|null=null;
  new IntersectionObserver(([entry])=>{
    if(!layer.isConnected)return;
    if(entry.isIntersecting&&!root){root=createRoot(slot);root.render(<ShaderFill shader={shader} className="ecosystem-glow__canvas"/>);}
    else if(!entry.isIntersecting&&root){root.unmount();root=null;}
  },{rootMargin:'200px'}).observe(layer);
}
