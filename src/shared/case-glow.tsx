import {createRoot,type Root} from 'react-dom/client';
import {ShaderFill,type Shader} from '@figma/expressive-components';
import {setup,render,manifest} from './case-glow-shader';

// Case card media (Figma marketing/case-card 9059:10843): the "Altenar Glow" shader with the parameters from the design.
// WebGPU only; without it ShaderFill draws nothing and the media keeps its dark fill. The canvas lives only while the
// card is near the viewport, and stands still for reduced motion.
const params={timeOffset:15.800000190734863,colorBlue:{r:0.003921568859368563,g:0.5529412031173706,b:1,a:1},intensity:1,ringSize:0.09999999403953552,blueSize:0.5699999928474426,lens:1,colorMid:{r:0.10999999940395355,g:0.36500000953674316,b:0.9020000100135803,a:1},speed:4.849999904632568,fadeTop:0,seed:72,softness:1.3600000143051147,fadeBottom:0,background:{r:0.0117647061124444,g:0.0313725508749485,b:0.054901961237192154,a:1},colorCore:{r:0.04313725605607033,g:0.8549019694328308,b:1,a:1},waveRate:20};

export function mountCaseGlow(host:HTMLElement){
  if(!('gpu' in navigator))return ()=>{};
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shader:Shader={setup,render,manifest,params:still?{...params,speed:0}:params};
  let root:Root|null=null;
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&!root){root=createRoot(host);root.render(<ShaderFill shader={shader} className="case-card__shader-canvas"/>);}
    else if(!entry.isIntersecting&&root){root.unmount();root=null;}
  },{rootMargin:'200px'});
  observer.observe(host);
  return ()=>{observer.disconnect();root?.unmount();root=null;};
}
