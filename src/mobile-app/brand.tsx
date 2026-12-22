// Mobile App · «Your brand. Your mobile sportsbook.»: a bento of four tiles on three columns (wide + normal, normal + wide);
// the tiles are the shared Bento (blocks.tsx, bento.css), brand.css styles the visuals.
// The visuals (Boris 22.12, after the cards of usetora.com and desktopgoods.app): one idea and one large object per tile, a
// large value, a white switch and the result under it; no small interface text, white and grey with the site's blue
// gradient as the only accent.
// Loops run only on screen, take turns (one tile moves at a time) and stop with reduced motion. All content is demo data.
// Text uses b, i, em, small and div: the glow theme paints p, span and li white with !important.
import React,{useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {Bento,type Head} from '../product/blocks';
import {t} from '../product/lang';
import './brand.css';

type Visual='design'|'layout'|'markets'|'languages';
export type BrandTile={title:string;body:string;visual:Visual;wide?:boolean};

const css=(vars:Record<string,string|number>)=>vars as CSSProperties;
const on=(value:boolean)=>value?'':undefined;

/** A step counter that advances every PERIOD ms while the element is on screen; `turn` (0–3) delays its first step so the
    four tiles move one after another. */
const PERIOD=3200;
function useLoop<T extends HTMLElement>(turn:number){
  const ref=useRef<T>(null);
  const [step,setStep]=useState(0);
  useEffect(()=>{
    const el=ref.current;
    if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let timer=0;
    const tick=()=>{setStep(s=>s+1);timer=window.setTimeout(tick,PERIOD);};
    const io=new IntersectionObserver(([entry])=>{
      clearTimeout(timer);
      if(entry.isIntersecting&&entry.intersectionRatio>=.35)timer=window.setTimeout(tick,PERIOD/2+turn*PERIOD/4);
    },{threshold:[0,.35]});
    io.observe(el);
    return()=>{io.disconnect();clearTimeout(timer);};
  },[turn]);
  return [ref,step] as const;
}

/** A large word; when lit, the blue gradient sweeps over it from the left. */
const Word=({children,lit}:{children:string;lit:boolean})=><em className="bset-word" data-text={children} data-on={on(lit)}>{children}</em>;
/** Several states in one cell, the active one shown. */
const Swap=({active,children,className=''}:{active:number;children:ReactNode[];className?:string})=><div className={`bset-swap ${className}`}>{children.map((child,i)=><div key={i} data-on={on(i===active)}>{child}</div>)}</div>;
/** A segmented switch with a white thumb. */
const Segments=({items,active}:{items:string[];active:number})=><div className="bset-segments" style={css({'--n':items.length,'--i':active})}><i/>{items.map((item,i)=><b key={item} data-on={on(i===active)}>{item}</b>)}</div>;

const FOOTBALL=t('Football','Футбол'),HOCKEY=t('Ice hockey','Хоккей'),RUGBY=t('Rugby','Регби'),BASKETBALL=t('Basketball','Баскетбол');
// order: the place of each sport of BALLS in the country.
const COUNTRIES=[
  {name:t('Brazil','Бразилия'),order:[0,3,2,1]},
  {name:t('Canada','Канада'),order:[2,0,3,1]},
  {name:t('South Africa','ЮАР'),order:[1,3,0,2]},
];
const BLOCKS=[t('Welcome bonus','Бонус новичку'),t('Live now','Матчи в лайве'),t('Top leagues','Топ-лиги'),t('Casino','Казино')];

// Brand: the switch goes through colour, typeface and shape, and each one is applied to the same sample: a scale and «Aa».
const BARS=24; // like the reference's gauge: bars three times wider than the gaps
const Design=()=>{
  const [ref,step]=useLoop<HTMLDivElement>(0);
  const active=step%3;
  return <div ref={ref} className="bset-panel" data-step={active}>
    <div className="bset-top"><b className="bset-aa"><i data-on={on(!active)}>Aa</i><i data-on={on(active>0)}>Aa</i></b>
      <Segments items={[t('Colour','Цвет'),t('Font','Шрифт'),t('Style','Стиль')]} active={active}/></div>
    {/* The scale fills anew each time the switch comes back to colour. */}
    <div key={Math.floor(step/3)} className="bset-scale">{Array.from({length:BARS},(_,i)=><i key={i} style={{...css({'--i':i,'--at':`${i/(BARS-1)*100}%`}),borderRadius:active===2?15:4}}/>)}</div>
  </div>;
};
// Layouts: four home-screen blocks; the last one moves to the top and takes the white.
const Layout=()=>{
  const [ref,step]=useLoop<HTMLDivElement>(1);
  return <div ref={ref} className="bset-list">{BLOCKS.map((label,i)=>{const at=(i+step)%4;return <div key={label} data-on={on(!at)} style={css({'--at':at})}><b>{label}</b><i/></div>;})}</div>;
};
// Markets: the switch picks a country, its sport comes first.
const BALLS:[string,ReactNode][]=[
  [FOOTBALL,<><circle cx="32" cy="32" r="24"/><path d="M32 24l7.6 5.5-2.9 9H27.3l-2.9-9z"/><path d="M32 24v-7M39.6 29.5l6.7-2.1M36.7 38.5l4.1 5.6M27.3 38.5l-4.1 5.6M24.4 29.5l-6.7-2.1M32 17l-9.8-6.9M32 17l9.8-6.9M46.3 27.4l3.5-11.5M46.3 27.4l9.6 7.1M40.8 44.1L52.8 44M40.8 44.1L37 55.5M23.2 44.1L27 55.5M23.2 44.1L11.2 44M17.7 27.4l-9.6 7.1M17.7 27.4l-3.5-11.5"/></>],
  [HOCKEY,<><ellipse cx="32" cy="25" rx="24" ry="10"/><path d="M8 25v14c0 5.5 10.7 10 24 10s24-4.5 24-10V25"/></>],
  [RUGBY,<g transform="rotate(-38 32 32)"><path d="M5 32c6-11 15.500-16 27-16s21 5 27 16c-6 11-15.500 16-27 16S11 43 5 32z"/><path d="M20 32h24M25 28.500v7M32 28.500v7M39 28.500v7"/></g>],
  [BASKETBALL,<><circle cx="32" cy="32" r="24"/><path d="M32 8v48M8 32h48M15 15c5.500 4.500 8.500 10.400 8.500 17S20.500 44.500 15 49M49 15c-5.500 4.500-8.500 10.400-8.500 17s3 12.500 8.500 17"/></>],
];
const Markets=()=>{
  const [ref,step]=useLoop<HTMLDivElement>(3);
  const active=step%COUNTRIES.length,country=COUNTRIES[active];
  return <div ref={ref} className="bset-panel">
    <div className="bset-top"><Swap active={active} className="bset-value">{COUNTRIES.map(item=><b key={item.name}>{item.name}</b>)}</Swap>
      <Segments items={COUNTRIES.map(item=>item.name)} active={active}/></div>
    <div className="bset-sports">{BALLS.map(([label,icon],i)=>{const at=country.order[i];return <div key={label} data-on={on(!at)} style={css({'--at':at})}><svg viewBox="0 0 64 64">{icon}</svg><b>{label}</b></div>;})}</div>
  </div>;
};

// Three greetings, lit in turn: bold, with the blue gradient on the active one (Boris 22.12).
const HELLO=['Hola.','Olá.','Hello.'];
const Languages=()=>{
  const [ref,step]=useLoop<HTMLDivElement>(2);
  return <div ref={ref} className="bset-words">{HELLO.map((word,i)=><Word key={word} lit={step%3===i}>{word}</Word>)}</div>;
};

const VISUALS:Record<Visual,()=>React.JSX.Element>={design:Design,layout:Layout,markets:Markets,languages:Languages};

export function BrandBento({id='brand',tiles,...head}:Head&{id?:string;body?:string;tiles:BrandTile[]}){
  return <Bento id={id} {...head} tiles={tiles.map(({visual,...tile})=>{const Visual=VISUALS[visual];return {...tile,kind:visual,visual:<Visual/>};})}/>;
}
