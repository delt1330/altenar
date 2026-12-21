// Hero scene of the Front-End API page, 1:1 from Boris's prototype «Front-End API · hero» (21.12): the steel plate (the API)
// with a front-end skin in it; every 2.6s the skin lifts off, a blue line sweeps the plate inwards, the floor glows and the
// next skin drops in (three skins in turn). With reduced motion the skins only cross-fade.
import './hero-scene.css';
import {el,wait,reduced,sceneBox} from '../product/hero-scene';

const ART='/front-end-api/';

export function mountApiScene(){
  const art=sceneBox('api');if(!art)return;
  const add=(name:string,className='')=>{const img=el('img',className);img.src=ART+name;img.alt='';art.append(img);return img;};
  // Back to front as in the prototype: plate, line, floor glow, then the skins.
  const plate=add('hero-plate.webp'),lines=add('hero-plate-lines.webp','fe-plate-lines'),floor=add('hero-floor-glow.webp','fe-floor-glow');
  const skins=['a','b','c'].map(key=>add(`hero-skin-${key}.webp`));
  if(!('animate' in art))return;
  const calm=reduced(),lift='-14%',shadow='drop-shadow(0 40px 30px rgba(0,0,0,.55))',flat='drop-shadow(0 0 0 rgba(0,0,0,0))';
  skins.forEach((skin,i)=>{skin.style.opacity=i?'0':'1';});
  let current=0;
  Promise.all([plate,...skins].map(img=>img.decode().catch(()=>{}))).then(async()=>{
    for(;;){
      await wait(2600);
      const out=skins[current],next=skins[(current+1)%skins.length];
      if(calm){
        out.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'});
        next.animate([{opacity:0},{opacity:1}],{duration:600,fill:'forwards'});
        await wait(600);
      }else{
        out.animate([{transform:'translateY(0)',opacity:1,filter:flat},{transform:`translateY(${lift})`,opacity:0,filter:shadow}],
          {duration:900,easing:'cubic-bezier(.5,0,.75,.35)',fill:'forwards'});
        lines.animate([{'--fe-r':'110%',opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{'--fe-r':'22%',opacity:0}],
          {duration:1300,delay:120,easing:'cubic-bezier(.45,0,.35,1)'});
        floor.animate([{opacity:0},{opacity:.75,offset:.45},{opacity:0}],{duration:1000,delay:820,easing:'ease-in-out'});
        await wait(380);
        next.animate([{transform:`translateY(${lift})`,opacity:0,filter:shadow},
          {transform:'translateY(-1.2%)',opacity:1,offset:.78,filter:'drop-shadow(0 8px 10px rgba(0,0,0,.35))'},
          {transform:'translateY(0)',opacity:1,filter:flat}],{duration:1100,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'});
        await wait(1100);
      }
      current=(current+1)%skins.length;
    }
  });
}
