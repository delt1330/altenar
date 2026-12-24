// Benefit visuals: one compact object per card, in a panel like the live ones (Boris 24.12) for the products' Benefits (Benefits in blocks.tsx, a Bento with look="object"; Boris
// 22.12, in the style of Figma ALTENAR.COM · Redesign › Bento 10350:29174). An object is simple enough to read at a glance next to
// the card's title, has almost no captions and no outlines, and answers the pointer; until then it plays on its own. The board's
// green and orange are the site's blue here; red marks a fault only. Demo states: no product figures.
// Shared parts first (the dial, the figure, the choice, the bars, the stages), then the objects page by page. Styles:
// benefit-visuals.css. The loop and the icons come from the panels (panel.tsx).
import React,{useEffect,useRef,useState,type PointerEvent,type ReactNode} from 'react';
import {PHONE_ICON,symbol} from './blocks';
import {Ball,Glyph,css,on,range,usePlay} from './panel';
import {LANG,t} from './lang';
import './benefit-visuals.css';

type Turn={turn?:number};
const PERSON=symbol('person.crop.circle.fill'),FLAG=(code:string)=>`/shared/flags/${code}.svg`;
const [FOOTBALL,HOCKEY,RUGBY,BASKETBALL]=[0,1,2,3];

/* ── Parts ── */
/** A loop through presets that the pointer takes over: set() while it moves, free() when it leaves. */
function useDial(presets:number[],ms=2200,turn=0,still=0){
  const {ref,step}=usePlay(presets.length,()=>ms,turn,still),[own,setOwn]=useState<number|null>(null),timer=useRef(0);
  return {ref,value:own??presets[step],set:(value:number)=>{clearTimeout(timer.current);setOwn(value);},free:()=>{clearTimeout(timer.current);timer.current=window.setTimeout(()=>setOwn(null),1600);}};
}
/** Where the pointer is in the element: 0…1 across and down. */
const spot=(e:PointerEvent)=>{const r=e.currentTarget.getBoundingClientRect(),in01=(v:number)=>Math.min(1,Math.max(0,v));return [in01((e.clientX-r.left)/r.width),in01((e.clientY-r.top)/r.height)];};
/** A Russian noun after a number: страна, страны, стран. */
const plural=(n:number,one:string,few:string,many:string)=>n%10===1&&n%100!==11?one:n%10>1&&n%10<5&&(n%100<10||n%100>20)?few:many;
const Figure=({value,unit}:{value:ReactNode;unit?:string})=><div className="bo-figure"><em key={String(value)}>{value}</em>{unit&&<small>{unit}</small>}</div>;
const Choice=({items,active,pick}:{items:ReactNode[];active:number;pick:(i:number)=>void})=><div className="bo-choice">{items.map((item,i)=><b key={i} data-on={on(i===active)} data-pick="" onPointerEnter={()=>pick(i)}>{item}</b>)}</div>;
/** A slider with named stops; the knob goes from one to the next. */
function Stages({items,turn}:{items:string[]}&Turn){
  const last=items.length-1,{ref,value,set,free}=useDial([...range(items.length),last],1500,turn,last);
  return <div ref={ref} className="bo bo-stages" style={css({'--at':value/last})}>
    <div data-pick="" onPointerMove={e=>set(Math.round(spot(e)[0]*last))} onPointerLeave={free}><i/><s><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></s></div>
    <div>{items.map((item,i)=><b key={item} data-on={on(i<=value)}>{item}</b>)}</div>
  </div>;
}

/* ── iGaming Platform ── */
/** Six systems become one. */
export function Consolidate({turn}:Turn){
  const {ref,step,pick}=usePlay(2,s=>s?3200:2000,turn,1),one=step===1;
  return <div ref={ref} className="bo bo-merge" data-on={on(one)}>
    <div className="bo-top"><Figure value={one?1:6} unit={one?t('system','система'):t('systems','систем')}/><Choice items={[t('Separate systems','Разные системы'),t('One platform','Одна платформа')]} active={step} pick={pick}/></div>
    <div className="bo-merge__row">{range(6).map(i=><i key={i} style={{borderRadius:!one?8:i===0?'8px 0 0 8px':i===5?'0 8px 8px 0':0}}/>)}</div>
  </div>;
}
/** The switch goes from by hand to automatic. */
export function Automatic({turn}:Turn){
  const {ref,step,pick}=usePlay(2,s=>s?3000:1600,turn,1);
  return <div ref={ref} className="bo bo-toggle" data-on={on(step===1)}>
    <div data-pick="" onPointerEnter={()=>pick(1-step)}><i/></div>
    <b key={step}>{step?t('Automatic','Автоматически'):t('By hand','Вручную')}</b>
  </div>;
}
/** Sports and casino meet, and in what they share stands the player. */
export function OnePlayer({turn}:Turn){
  const {ref,value,set,free}=useDial([53,30,30],1700,turn,1);
  return <div ref={ref} className="bo bo-venn" data-on={on(value<42)} style={css({'--apart':`${value}px`})} data-pick="" onPointerMove={e=>set(30+Math.round(Math.abs(spot(e)[0]-.5)*46))} onPointerLeave={free}>
    <i><i/></i><i/><b>{t('Sports','Ставки')}</b><b>{t('Casino','Казино')}</b><Glyph icon={PERSON}/>
  </div>;
}
/** What brings the revenue, ranked; one line at a time. Demo shares, no figures. */
export function Earnings({turn}:Turn){
  const lines:[string,number][]=[[t('Sportsbook','Спортсбук'),1],[t('Casino','Казино'),.72],[t('Live casino','Лайв-казино'),.44],[t('Retail','Точки'),.3]];
  const {ref,step,pick}=usePlay(lines.length,()=>1700,turn);
  return <div ref={ref} className="bo bo-rank">{lines.map(([name,share],i)=><div key={name} data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}><b>{name}</b><i style={css({'--share':share})}/></div>)}</div>;
}
/** One more country, and there is still room. */
export function Headroom({turn}:Turn){
  const {ref,value,set,free}=useDial([2,3,4,5],1500,turn,2),room=8;
  return <div ref={ref} className="bo bo-room" onPointerLeave={free}>
    <div><b data-pick="" onClick={()=>set(Math.max(1,value-1))}>−</b><Figure value={value} unit={LANG==='ru'?plural(value,'страна','страны','стран'):value===1?'country':'countries'}/><b data-pick="" onClick={()=>set(Math.min(room,value+1))}>+</b></div>
    <div className="bo-bars">{range(room).map(i=><i key={i} data-on={on(i<value)} data-pick="" onPointerEnter={()=>set(i+1)}/>)}</div>
  </div>;
}

/* ── Native Mobile App ── */
const FINGER='M14 41V32a18 18 0 0 1 36 0v5M20 47V32a12 12 0 0 1 24 0v12M26 51V32a6 6 0 0 1 12 0v17M32 32v21';
const FACE='M10 21v-4a7 7 0 0 1 7-7h4M43 10h4a7 7 0 0 1 7 7v4M54 43v4a7 7 0 0 1-7 7h-4M21 54h-4a7 7 0 0 1-7-7v-4M23 26v4M41 26v4M33 26v9h-2.5M24 42c5 4.5 11 4.5 16 0';
/** Three ways to sign in: the code fills, the finger and the face are read. */
export function Unlock({turn}:Turn){
  const {ref,step,pick}=usePlay(3,()=>2300,turn,2),way=(i:number)=>({'data-on':on(i===step),'data-pick':'',onPointerEnter:()=>pick(i)});
  return <div ref={ref} className="bo bo-unlock">
    <div {...way(0)}><div>{range(4).map(i=><i key={i} style={css({'--i':i})}/>)}</div></div>
    {[FINGER,FACE].map((path,i)=><div key={path} {...way(i+1)}><svg viewBox="0 0 64 64"><path d={path}/><path d={path} pathLength={1}/></svg></div>)}
  </div>;
}
/** The licensed countries are switched on one by one. */
export function Licences({turn}:Turn){
  const codes=['es','it','mt','gr','gb','ro'],{ref,step,pick}=usePlay(codes.length,s=>s===5?2600:900,turn,3);
  return <div ref={ref} className="bo bo-flags">{codes.map((code,i)=><div key={code} data-on={on(i<=step)} data-pick="" onPointerEnter={()=>pick(i)}><img src={FLAG(code)} alt="" loading="lazy" decoding="async"/></div>)}</div>;
}
/** The app goes through the review of one store, then of the other. */
export function Review({turn}:Turn){
  const {ref,step,pick}=usePlay(2,()=>3200,turn);
  return <div ref={ref} className="bo bo-review">
    <div key={step}><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="56" pathLength={1}/></svg><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1}/></svg></i></div>
    <Choice items={['App Store','Google Play']} active={step} pick={pick}/>
  </div>;
}
/** The new version arrives: the bar fills, the number turns. */
export function Update({turn}:Turn){
  const {ref,value,set,free}=useDial([0,.55,1,1],1200,turn,2),done=value>.96;
  return <div ref={ref} className="bo bo-update" data-on={on(done)}>
    <Figure value={done?'5.2':'5.1'} unit={done?t('installed','установлена'):t('update available','есть обновление')}/>
    <div data-pick="" style={css({'--at':value})} onPointerMove={e=>set(spot(e)[0])} onPointerLeave={free}><i/></div>
  </div>;
}
export const Launching=({turn}:Turn)=><Stages turn={turn} items={[t('Integration','Подключение'),t('Set-up','Настройка'),t('Launch','Запуск')]}/>;

/* ── Widgets Library ── */
const Mini=({sport,look}:{sport:number;look:string})=><div className="bo-mini" data-look={look}><Ball key={sport} sport={sport}/><div><i/><i/><i/></div></div>;
/** One choice changes the widgets of three brands, each in its own look. */
export function Brands({turn}:Turn){
  const sports=[FOOTBALL,BASKETBALL,HOCKEY],{ref,step,pick}=usePlay(3,()=>2200,turn);
  return <div ref={ref} className="bo bo-brands">
    <Choice items={sports.map(sport=><Ball key={sport} sport={sport}/>)} active={step} pick={pick}/>
    <div>{['white','blue','dark'].map((look,i)=><div key={look} style={css({'--i':i})}><Mini sport={sports[step]} look={look}/></div>)}</div>
  </div>;
}
/** The slider rounds the corners of a widget and turns its colour. */
export function Styling({turn}:Turn){
  const {ref,value,set,free}=useDial([.08,.5,.94],1900,turn,1),look=value<.34?'white':value<.67?'blue':'dark';
  return <div ref={ref} className="bo bo-style" style={css({'--at':value})}>
    <div className="bo-mini" data-look={look} style={{borderRadius:3+value*20}}><Ball sport={FOOTBALL}/><div>{range(3).map(i=><i key={i} style={{borderRadius:1+value*8}}/>)}</div></div>
    <div className="bo-slide" data-pick="" onPointerMove={e=>set(spot(e)[0])} onPointerLeave={free}><i/><s/></div>
  </div>;
}
/** The country picked, its sport comes first. */
export function Countries({turn}:Turn){
  const countries:[string,number][]=[['es',FOOTBALL],['gr',BASKETBALL],['gb',RUGBY]],{ref,step,pick}=usePlay(3,()=>2100,turn);
  return <div ref={ref} className="bo bo-country">
    <Ball key={step} sport={countries[step][1]}/>
    <Choice items={countries.map(([code])=><img key={code} src={FLAG(code)} alt="" loading="lazy" decoding="async"/>)} active={step} pick={pick}/>
  </div>;
}
/** Now, or at the time set. */
export function Schedule({turn}:Turn){
  const {ref,step,pick}=usePlay(2,()=>2600,turn,1);
  return <div ref={ref} className="bo bo-time"><Figure value={step?'20:00':t('Now','Сейчас')}/><Choice items={[t('Right away','Сразу'),t('Scheduled','По расписанию')]} active={step} pick={pick}/></div>;
}
/** An improvement spreads over every widget from where it starts. */
export function Rollout({turn}:Turn){
  const COLS=10,ROWS=6,starts=[0,COLS*ROWS-1,COLS*2+5],{ref,step}=usePlay(3,()=>3400,turn),[own,setOwn]=useState<number|null>(null),last=useRef(0);
  const from=own??starts[step],x=from%COLS,y=Math.floor(from/COLS);
  useEffect(()=>setOwn(null),[step]);
  return <div ref={ref} className="bo bo-grid"><div key={from}>{range(COLS*ROWS).map(i=>{const cx=i%COLS,cy=Math.floor(i/COLS);return <i key={i} data-pick="" style={css({'--d':`${Math.round(Math.hypot(cx-x,cy-y)*75)}ms`,'--m':`${Math.round((cx/(COLS-1)*.7+cy/(ROWS-1)*.3)*100)}%`})} onPointerEnter={()=>{if(performance.now()-last.current<700)return;last.current=performance.now();setOwn(i);}}/>;})}</div></div>;
}

/* ── Front-End API ── */
/** The load grows with the match, the capacity (the line) stays ahead of it. */
export function Load({turn}:Turn){
  const count=40,{ref,value,set,free}=useDial([.26,.54,.84],2200,turn,1),load=Math.min(.86,Math.max(.08,value)),limit=Math.min(1,load+.14);
  const what=load<.4?t('Usual day','Обычный день'):load<.7?t('Derby','Дерби'):t('Final','Финал');
  return <div ref={ref} className="bo bo-load">
    <Figure value={what}/>
    <div data-pick="" style={css({'--limit':limit})} onPointerMove={e=>set(spot(e)[0])} onPointerLeave={free}>
      <div className="bo-bars">{range(count).map(i=><i key={i} data-on={on(i<load*count)} data-room={on(i>=load*count&&i<limit*count)}/>)}</div>
      <s><small>{t('Capacity','Мощность')}</small></s>
    </div>
  </div>;
}
const SERVERS=[[12,24],[40,76],[55,18],[80,58],[92,14]];
/** The player moves, the nearest server answers. */
export function Nearest({turn}:Turn){
  const spots=[[30,46],[64,46],[86,90],[18,86]],{ref,step}=usePlay(spots.length,()=>1900,turn),[own,setOwn]=useState<number[]|null>(null),[x,y]=useGlide(own??spots[step],!!own);
  const far=([sx,sy]:number[])=>Math.hypot((sx-x)*1.6,sy-y),near=SERVERS.reduce((best,server,i)=>far(server)<far(SERVERS[best])?i:best,0);
  return <div ref={ref} className="bo bo-near" data-pick="" onPointerMove={e=>setOwn(spot(e).map(v=>4+v*92))} onPointerLeave={()=>setOwn(null)}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={x} y1={y} x2={SERVERS[near][0]} y2={SERVERS[near][1]}/></svg>
    {SERVERS.map(([sx,sy],i)=><i key={i} data-on={on(i===near)} style={{left:`${sx}%`,top:`${sy}%`}}><i/><i/></i>)}
    <div style={{left:`${x}%`,top:`${y}%`}}><Glyph icon={PERSON}/></div>
  </div>;
}
/** Eases a point to where it should be; follows the pointer at once. */
function useGlide(target:number[],direct:boolean){
  const [now,setNow]=useState(target),live=useRef(target);
  useEffect(()=>{
    if(direct||matchMedia('(prefers-reduced-motion: reduce)').matches){live.current=target;setNow(target);return;}
    let frame=0;const from=live.current,start=performance.now();
    const run=(time:number)=>{const k=Math.min(1,Math.max(0,(time-start)/900)),e=1-(1-k)**3;live.current=from.map((v,i)=>v+(target[i]-v)*e);setNow(live.current);if(k<1)frame=requestAnimationFrame(run);};
    frame=requestAnimationFrame(run);return()=>cancelAnimationFrame(frame);
  },[target[0],target[1],direct]);
  return now;
}
/** One server goes dark, the site keeps working. */
export function Failover({turn}:Turn){
  const {ref,step,pick}=usePlay(6,s=>s%2?2000:1100,turn,1),down=step%2?[1,0,2][(step-1)/2]:-1;
  return <div ref={ref} className="bo bo-servers">
    <div>{range(3).map(i=><div key={i} data-off={on(i===down)} data-pick="" onPointerEnter={()=>pick([3,1,5][i])}><i/><i/><i/></div>)}</div>
    <b><i/>{t('The site is up','Сайт работает')}</b>
  </div>;
}
/** Three configurations, one is chosen. */
export function Hosting({turn}:Turn){
  const {ref,step,pick}=usePlay(3,()=>1900,turn,1);
  return <div ref={ref} className="bo bo-host">{[1,2,6].map((parts,i)=><div key={parts} data-on={on(i===step)} data-parts={parts} data-pick="" onPointerEnter={()=>pick(i)}>{range(parts).map(n=><i key={n}/>)}</div>)}</div>;
}
export const Together=({turn}:Turn)=><Stages turn={turn} items={[t('Integration','Подключение'),t('Launch','Запуск'),t('Support','Поддержка')]}/>;

/* ── SSBT Monitoring ── */
/** Forty terminals: the dark ones come back one after the other. */
export function Uptime({turn}:Turn){
  const count=40,faults=[11,27,34],{ref,step,pick}=usePlay(5,s=>s>2?1800:1200,turn,3),down=faults.slice(Math.min(step,3));
  return <div ref={ref} className="bo bo-uptime">
    <Figure value={count-down.length} unit={t('of 40 terminals online','из 40 терминалов работают')}/>
    <div className="bo-bars">{range(count).map(i=>{const off=down.includes(i);return <i key={i} data-on={on(!off)} data-down={on(off)} data-pick={off?'':undefined} onPointerEnter={off?()=>pick(Math.min(step+1,3)):undefined}/>;})}</div>
  </div>;
}
/** The update comes through the air; nobody goes to the terminal. */
export function Remote({turn}:Turn){
  const {ref,step,pick}=usePlay(3,s=>[900,2000,2000][s],turn,2);
  return <div ref={ref} className="bo bo-remote" data-step={step} data-pick="" onPointerEnter={()=>pick(1)}>
    <svg viewBox="0 0 160 70">{[62,42,22].map((r,i)=><path key={r} style={css({'--i':i})} d={`M${80-r*.8} ${70-r*.6}A${r} ${r} 0 0 1 ${80+r*.8} ${70-r*.6}`}/>)}</svg>
    <div><div><i/><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1}/></svg></div><s/></div>
  </div>;
}
const PARTS:[string,string][]=[
  [t('Screen','Экран'),'M4 4h16v12H4zM9 20h6M12 16v4'],
  [t('Scanner','Сканер'),'M4 6v12M8 6v12M11 6v12M15 6v12M20 6v12'],
  [t('Bills','Купюры'),'M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M6.5 12h.01M17.5 12h.01'],
  [t('Card','Карта'),'M3 6h18v12H3zM3 10.5h18M7 14.5h3'],
  [t('Printer','Принтер'),'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z'],
  [t('Network','Сеть'),'M4 10a12 12 0 0 1 16 0M7 13.5a7.5 7.5 0 0 1 10 0M10 17a3 3 0 0 1 4 0'],
];
/** The check runs over the parts and stops at the faulty one. */
export function Diagnose({turn}:Turn){
  const fault=4,{ref,step,pick}=usePlay(fault+1,s=>s===fault?3200:520,turn,fault);
  return <div ref={ref} className="bo bo-parts">{PARTS.map(([name,path],i)=><div key={name} data-on={on(i===step)} data-fault={on(i===fault&&step===fault)} data-pick="" onPointerEnter={()=>pick(Math.min(i,fault))}><svg viewBox="0 0 24 24"><path d={path}/></svg><b>{name}</b></div>)}</div>;
}
/** Five shops, each at a level of its own, come to one. */
export function Levels({turn}:Turn){
  const own=[.34,.78,.52,.9,.24],{ref,value,set,free}=useDial([-1,.64,.64],1500,turn,1);
  return <div ref={ref} className="bo bo-levels" data-pick="" data-on={on(value>=0)} onPointerMove={e=>set(Math.min(.94,Math.max(.1,1-spot(e)[1])))} onPointerLeave={free}>{own.map((level,i)=><div key={i} style={css({'--at':value<0?level:value})}><i/><s/></div>)}</div>;
}
/** Terminals, the counter, reports and the app come together in one system. */
export function OneSystem({turn}:Turn){
  const {ref,step,pick}=usePlay(2,s=>s?3000:1500,turn,1),one=step===1,corners=['8px 0 0 0','0 8px 0 0','0 0 0 8px','0 0 8px 0'];
  return <div ref={ref} className="bo bo-join" data-on={on(one)} data-pick="" onPointerEnter={()=>pick(1)}><div>{[symbol('rectangle.3.group.fill'),symbol('banknote.fill'),symbol('chart.bar.xaxis'),PHONE_ICON].map((icon,i)=><i key={i} style={{borderRadius:one?corners[i]:8}}><Glyph icon={icon}/></i>)}</div></div>;
}
