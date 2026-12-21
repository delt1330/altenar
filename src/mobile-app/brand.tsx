// Mobile App · «Your brand. Your mobile sportsbook.» (Boris 18.12): a bento in the spirit of Apple's tiles in place of the
// stepper. Four capabilities, four tiles on three columns (wide + normal, normal + wide); each tile carries the item's title,
// its whole text and a visual of its own kind: a piece of the app screen re-theming through four brands, blocks that swap
// places, a word in focus with tags (the wide tile: word left, tags right), three greetings lit in turn. The glass card
// keeps the hero's phones passing under it. Styles: brand.css.
// The visuals follow the UI illustration theme of Figma 9914:13592, which is this block (Boris 20.12; tokens --ui-* in
// kit.css): a near-black panel, rows and odds in white at .05–.10, no outlines or glow, team markers as white circles,
// neutral bars. The one accent is the brand's: the design visual cycles four brands, so at any moment its screen shows one
// accent (the logo, the sport glyph, the chosen price, the live minute, the peak bar, the active tab), the first being the
// site's own blue. Its loop runs only while it is on screen and carries on where it stopped; with reduced motion it keeps
// its first brand. Everything inside it is demo data. Coloured text uses b, i, em, small and div: the glow theme paints p, span and
// li white with !important.
import React,{useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {SectionHead,type Head} from '../product/blocks';
import {t} from '../product/lang';
import './brand.css';

export type BrandTile={title:string;body:string;visual:'design'|'layout'|'markets'|'languages';wide?:boolean};

const css=(vars:Record<string,string|number>)=>vars as CSSProperties;
const on=(i:number,active:number)=>i===active?'':undefined;

/** A step counter that advances every `period` ms while the element is at least a third on screen. */
function useLoop<T extends HTMLElement>(period:number){
  const ref=useRef<T>(null);
  const [step,setStep]=useState(0);
  useEffect(()=>{
    const el=ref.current;
    if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let timer=0;
    const tick=()=>{setStep(s=>s+1);timer=window.setTimeout(tick,period);};
    const io=new IntersectionObserver(([entry])=>{
      clearTimeout(timer);
      if(entry.isIntersecting&&entry.intersectionRatio>=.35)timer=window.setTimeout(tick,period);
    },{threshold:[0,.35]});
    io.observe(el);
    return()=>{io.disconnect();clearTimeout(timer);};
  },[period]);
  return [ref,step] as const;
}

// The app screen in four brands: accent, logo and typeface change every 2.4 s; the palette chip shows which.
const BRANDS=[{color:'#08b4ff',ink:'#00142a'},{color:'#ff7a2e',ink:'#260c00'},{color:'#1fd49c',ink:'#001b11'},{color:'#a07cff',ink:'#150830'}];
// Each brand's mark: an outline with a solid core (circle, diamond, slant, drop).
const LOGOS:ReactNode[]=[
  <><circle cx="14" cy="14" r="9.5"/><circle className="pb-core" cx="14" cy="14" r="3.4"/></>,
  <><path d="M14 3.6L24.4 14 14 24.4 3.6 14z"/><path className="pb-core" d="M14 10l4 4-4 4-4-4z"/></>,
  <><path d="M10 4.5h7.5l-6 19H4z"/><path className="pb-core" d="M19.5 4.5H24l-6 19h-4.5z"/></>,
  <><path d="M14 3.8c5.7 6.3 8.6 10.6 8.6 14.5a8.6 8.6 0 0 1-17.2 0c0-3.9 2.9-8.2 8.6-14.5z"/><circle className="pb-core" cx="14" cy="18.3" r="3.2"/></>,
];
/** The same text in the four brands' typefaces, the active one shown. */
const Faces=({text,active,className=''}:{text:string;active:number;className?:string})=><b className={`pb-stack pb-face ${className}`}>
  {BRANDS.map((_,i)=><i key={i} data-face={i} data-on={on(i,active)}>{text}</i>)}</b>;
const FOOTBALL=<>
  <circle cx="32" cy="32" r="24"/>
  <path className="pb-fill" d="M32 24l7.6 5.5-2.9 9H27.3l-2.9-9z"/>
  <path d="M32 24v-7M39.6 29.5l6.7-2.1M36.7 38.5l4.1 5.6M27.3 38.5l-4.1 5.6M24.4 29.5l-6.7-2.1M32 17l-9.8-6.9M32 17l9.8-6.9M46.3 27.4l3.5-11.5M46.3 27.4l9.6 7.1M40.8 44.1L52.8 44M40.8 44.1L37 55.5M23.2 44.1L27 55.5M23.2 44.1L11.2 44M17.7 27.4l-9.6 7.1M17.7 27.4l-3.5-11.5"/>
</>;
const MATCHES:{teams:[string,string];odds:[string,string,string];move:[number,'up'|'down',string]}[]=[
  {teams:['Santos','Corinthians'],odds:['2.45','3.20','2.90'],move:[1,'up','3.35']},
  {teams:['São Paulo','Grêmio'],odds:['1.85','3.40','4.33'],move:[2,'down','4.10']},
  {teams:['Botafogo','Bahia'],odds:['1.72','3.60','4.75'],move:[0,'up','1.80']},
];
// Shots per quarter hour; the last quarter is still to come (63'). The peak is the accent bar.
const BARS=[45,78,30,100,56];
const TAB={
  home:<path d="M4.5 11L12 5l7.5 6v8a1 1 0 0 1-1 1H15v-5.5H9V20H5.5a1 1 0 0 1-1-1z"/>,
  search:<><circle cx="11" cy="11" r="6"/><path d="M19.5 19.5L15.4 15.4"/></>,
  live:<><rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="M10.5 9.6v4.8l4-2.4z"/></>,
  user:<><circle cx="12" cy="9" r="3.5"/><path d="M5.5 19.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5"/></>,
};
// The screen rises from the tile's lower edge; in the «Today» list one odd per match moves with each brand change and shows
// toned-down green (up) or red (down). The accent crosses from the last brand to the next in OKLCH (brand.css): a straight blend of
// opposite hues passes through grey.
const Design=()=>{
  const [ref,step]=useLoop<HTMLDivElement>(2400);
  const active=step%BRANDS.length,brand=BRANDS[active],last=BRANDS[step?(active+BRANDS.length-1)%BRANDS.length:active];
  // Two identical keyframes taking turns restart the blend on every step.
  const blend=step?(step%2?'pb-blend-a':'pb-blend-b'):'none';
  const moved=step%2===1;
  return <div ref={ref} className="pb-design" style={{...css({'--pb-from':last.color,'--pb-to':brand.color,'--pb-i':active}),animationName:blend}}>
    <div className="pb-app">
      <div className="pb-app__head">
        <b className="pb-stack pb-app__logo">{LOGOS.map((logo,i)=><svg key={i} viewBox="0 0 28 28" data-on={on(i,active)}>{logo}</svg>)}</b>
        <Faces text={t('Live','Лайв')} active={active} className="pb-app__title"/>
      </div>
      <div className="pb-app__top">
        <div className="pb-app__sport"><svg viewBox="0 0 64 64">{FOOTBALL}</svg></div>
        <div className="pb-app__card pb-app__live">
          <div className="pb-app__meta"><small>Brasileirão</small><b className="pb-app__clock"><i/>63'</b></div>
          <div className="pb-app__team"><i>A</i><b>Flamengo</b><Faces text="1" active={active}/></div>
          <div className="pb-app__team"><i>B</i><b>Palmeiras</b><Faces text="0" active={active}/></div>
          <div className="pb-app__odds"><b data-on=""><em>1</em>1.48</b><b><em>X</em>4.10</b><b><em>2</em>7.25</b></div>
        </div>
      </div>
      <div className="pb-app__bottom">
        <div className="pb-app__card pb-app__list">
          <div className="pb-app__row" data-head=""><b>{t('Today','Сегодня')}</b><small>1</small><small>X</small><small>2</small></div>
          {MATCHES.map(match=><div key={match.teams[0]} className="pb-app__row">
            <i className="pb-app__crests"><i/><i/></i>
            <b>{match.teams[0]}<small><i className="pb-app__dash"> – </i>{match.teams[1]}</small></b>
            {match.odds.map((odd,i)=>{
              const [at,dir,next]=match.move;
              if(i!==at)return <em key={i}>{odd}</em>;
              return <em key={i} data-move={!step||moved?dir:dir==='up'?'down':'up'}>{moved?next:odd}</em>;
            })}
          </div>)}
        </div>
        <div className="pb-app__card pb-app__chart">
          <div className="pb-app__cardhead"><b>{t('Shots','Удары')}</b><small>FLA</small></div>
          <div className="pb-app__bars">{BARS.map((h,i)=><i key={i} style={css({'--h':`${h}%`})} data-peak={h===100?'':undefined}/>)}<i data-next=""/></div>
          <div className="pb-app__axis">{['15','30','45','60','75','90'].map(x=><small key={x}>{x}</small>)}</div>
        </div>
      </div>
      <div className="pb-app__tabs">
        <i data-on=""><svg viewBox="0 0 24 24">{TAB.home}</svg></i>
        <i><svg viewBox="0 0 24 24">{TAB.search}</svg></i>
        <b className="pb-app__cta"><svg viewBox="0 0 24 24"><path d="M5 6.5h14v3.3a2.2 2.2 0 0 0 0 4.4v3.3H5v-3.3a2.2 2.2 0 0 0 0-4.4z"/><path d="M10 10.5h4M10 13.5h4"/></svg><em>1</em></b>
        <i><svg viewBox="0 0 24 24">{TAB.live}</svg></i>
        <i><svg viewBox="0 0 24 24">{TAB.user}</svg></i>
      </div>
    </div>
    <div className="pb-swatches">{BRANDS.map(item=><i key={item.color} style={css({'--c':item.color})}/>)}<b/></div>
  </div>;
};
// Home-screen blocks; two of them change places, as if dragged.
const Layout=()=><div className="pb-layout">
  {[t('Live now','Сейчас в лайве'),t('Welcome offer','Приветственное предложение'),t('Top leagues','Топ-лиги'),t('Casino','Казино')].map((label,i)=><div key={label} className="pb-layout__block" data-i={i}><i/>{label}</div>)}
</div>;
const Markets=()=><div className="pb-focus pb-focus--markets">
  <b className="pb-focus__word">{t('Your','Ваши')} <em>{t('markets.','рынки.')}</em></b>
  <div className="pb-tags">{[t('Football','Футбол'),t('Cricket','Крикет'),t('Volleyball','Волейбол'),'MMA','1X2',t('Both teams to score','Обе забьют')].map(tag=><b key={tag}>{tag}</b>)}</div>
</div>;
// Three greetings, one lit at a time (Boris 18.12: no tags under them, no glow).
const Languages=()=><div className="pb-focus pb-focus--langs">
  <b className="pb-focus__word">{['Hola.','Olá.','Hello.'].map((w,i)=><em key={w} style={{'--i':i} as React.CSSProperties}>{w}</em>)}</b>
</div>;
const VISUALS={design:Design,layout:Layout,markets:Markets,languages:Languages};

export function BrandBento({id,tiles,...head}:Head&{id?:string;body?:string;tiles:BrandTile[]}){
  return <section id={id} className="tp-section pp-brand" data-glow-weights="0.10,0.22">
    <div className="pp-brand__card">
      <SectionHead {...head}/>
      <div className="pp-brand__grid" data-entrance="">{tiles.map(tile=>{const Visual=VISUALS[tile.visual];return <article key={tile.title} className="pp-brand__tile" data-wide={tile.wide?'':undefined} data-visual={tile.visual}>
        <h3>{tile.title}</h3><p>{tile.body}</p>
        <div className="pp-brand__visual" aria-hidden="true"><Visual/></div>
      </article>;})}</div>
    </div>
  </section>;
}
