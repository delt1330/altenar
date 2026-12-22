// Mobile App · Player experience (#player-experience, Tools with screenSwitch="inner"): three app screens for the one static
// phone (Boris 18.12: «телефон статичен, при прокрутке внутри меняется плавно с эффектами интерфейсы»). Style of the Figma
// phone 10112:64217 (a two-column dashboard of tiles of different sizes, a match video, a tab bar) in the UI illustration
// theme of Figma 9914:13592 (Boris 20.12; tokens --ui-* in kit.css): a near-black app surface, tiles and rows in white at
// .05–.10, no outlines, glow or gradients; colour only in the one blue accent (the active tab, live minutes, the chosen
// price, the featured sport, the bar and line that matter, the primary action's text); up/down as small toned-down text.
// The match video is footage: its pitch and players keep their colours. Demo data inside the mock-ups, not product figures. Class prefix pv-. The glow theme paints p, span, li, label, a and
// button white with !important, so the screens use div, b, i, em, small and strong only.
// Motion, CSS only (screens.css: transform, opacity, stroke-dashoffset, one easing). When a screen's .pp-screen gets .active
// (kit.ts, mountScrollSteps) its tiles come in one after another (--i) and the details play: lines draw, bars grow, the video
// plays, odds move, notifications arrive. When it loses .active its tiles leave upwards one after another, quickly, before
// the next screen's come in from below. Status bar, tab bar and the background do not move, so the phone reads as one device
// whose interface changes. The first screen waits until the phone is on screen (data-in on .rd-art, set in main.tsx).
// Reduced motion: nothing moves, the screens switch.
import './screens.css';
import React from 'react';
import {t} from '../product/lang';

type Style=React.CSSProperties&Record<`--${string}`,string|number>;
const S=(i:number,extra:Record<string,string|number>={})=>({'--i':i,...extra} as Style);
const f=(n:number)=>Number(n.toFixed(2));
// The entrance classes; a still copy (the app behind the notifications on Push) has none, so it shows as it is.
const inn=(still?:boolean,mod='')=>still?'':` pv-in${mod}`;

// Icons: 24 × 24, drawn with a 1.6 stroke unless filled.
const RING='M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0';
const BALL=(()=>{
  const v=[...Array(5)].map((_,k)=>{const a=-Math.PI/2+k*2*Math.PI/5;return[12+3.7*Math.cos(a),12+3.7*Math.sin(a),12+9*Math.cos(a),12+9*Math.sin(a)];});
  return `${RING}M${v.map(p=>`${f(p[0])} ${f(p[1])}`).join('L')}Z${v.map(p=>`M${f(p[0])} ${f(p[1])}L${f(p[2])} ${f(p[3])}`).join('')}`;
})();
const GEAR=(()=>{
  const pts:string[]=[];
  for(let k=0;k<8;k++){const a=k*Math.PI/4;[[a-.27,6.9],[a-.15,9.2],[a+.15,9.2],[a+.27,6.9]].forEach(([b,r])=>pts.push(`${f(12+r*Math.cos(b))} ${f(12+r*Math.sin(b))}`));}
  return `M${pts.join('L')}ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0`;
})();
const I={
  menu:'M4 7h16M4 12h16M4 17h11',
  back:'M14.5 5.5L8 12l6.5 6.5',
  star:'M12 3.8l2.5 5.2 5.6.7-4.1 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.7z',
  plus:'M12 6.5v11M6.5 12h11',
  home:'M3.8 10.6L12 4l8.2 6.6V20h-5.6v-5.4H9.4V20H3.8z',
  search:'M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13zM15.4 15.4L20 20',
  slip:'M6 3.8h12a1.2 1.2 0 0 1 1.2 1.2v15.2l-2.4-1.5-2.4 1.5-2.4-1.5-2.4 1.5-2.4-1.5-2.4 1.5V5A1.2 1.2 0 0 1 6 3.8zM8.6 9h6.8M8.6 12.6h4.4',
  bell:'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
  chevron:'M10 7l5 5-5 5',
  play:'M9 6.6v10.8l8.6-5.4z',
  pause:'M8.5 6.5v11M15.5 6.5v11',
  full:'M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15',
  clock:'M12 7.5V12l3 2',
  bolt:'M13 3L5.5 13.5H11L10 21l8-11h-5.6z',
  gift:'M4.5 10.5h15v3h-15zM6 13.5h12V20H6zM12 10.5V20M12 10.5c-1-3.4-5.4-4.4-5.4-1.6 0 1.6 2.6 1.6 5.4 1.6zM12 10.5c1-3.4 5.4-4.4 5.4-1.6 0 1.6-2.6 1.6-5.4 1.6z',
  // the padlock open: the phone is unlocked and the notifications are pulled down over the app
  unlock:'M7.6 10.8V7.9a4.4 4.4 0 0 1 8.5-1.6M6.2 10.8h11.6v9H6.2z',
  torch:'M8 3.5h8v3.2l-2 3V20.5h-4V9.7l-2-3zM8 6.7h8M12 13.2v2.6',
  camera:'M3.8 8.3h3.6l1.6-2.3h6l1.6 2.3h3.6v11H3.8zM15.4 13.5a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
  basketball:`${RING}M3 12h18M12 3v18M5.7 5.6c3.1 3.3 3.1 9.5 0 12.8M18.3 5.6c-3.1 3.3-3.1 9.5 0 12.8`,
  tennis:`${RING}M5.2 6.2c3.9 2.6 3.9 9 0 11.6M18.8 6.2c-3.9 2.6-3.9 9 0 11.6`,
  // one stick (shaft, heel, blade) and a puck beside it
  hockey:'M15.6 3.2L8.9 16.9a1.9 1.9 0 0 1-1.7 1.1H3.4M14.4 18.3a3 1.3 0 1 0 6 0a3 1.3 0 1 0-6 0M14.4 18.3v1.3a3 1.3 0 0 0 6 0v-1.3',
  esports:'M7.4 7.5h9.2a4 4 0 0 1 3.9 3.1l1.1 5a2.5 2.5 0 0 1-4.3 2.2l-2.1-2.5H8.8l-2.1 2.5a2.5 2.5 0 0 1-4.3-2.2l1.1-5a4 4 0 0 1 3.9-3.1zM8 10.2v3.6M6.2 12h3.6M15.6 11h.01M17.6 13h.01',
};
const Ico=({d,fill}:{d:string;fill?:boolean})=><svg viewBox="0 0 24 24" aria-hidden="true" className={fill?'pv-fill':undefined}><path d={d}/></svg>;

const Root=({kind,children}:{kind:string;children:React.ReactNode})=><div className={`pv pv--${kind}`}>{children}</div>;

// Status bar, tab bar and home indicator are the same on every screen: they switch without being seen (screens.css).
const Status=({lock}:{lock?:boolean})=><div className="pv-status pv-fixed">
  <b>{lock?'':'9:41'}</b>
  <i className="pv-status__icons"><i className="pv-signal"><i/><i/><i/><i/></i><svg className="pv-wifi" viewBox="0 0 16 12" aria-hidden="true"><path d="M1.6 4.6a9.2 9.2 0 0 1 12.8 0M3.9 7a5.9 5.9 0 0 1 8.2 0M6.3 9.4a2.5 2.5 0 0 1 3.4 0"/></svg><i className="pv-battery"><i/></i></i>
</div>;
const Tabbar=({still}:{still?:boolean})=><div className={`pv-tabbar${still?'':' pv-fixed'}`}>
  <i data-on=""><Ico d={I.home} fill/></i><i><Ico d={I.search}/></i><i><Ico d={I.slip}/></i><i><Ico d={I.bell}/></i><i><Ico d={GEAR}/></i>
</div>;

// Live video: a broadcast view drawn in CSS (stands under floodlights, LED boards, a striped pitch in perspective, players).
const PLAYERS:[number,number,string][]=[
  [30,63,'#e2342c'],[41,71,'#2f62e6'],[47,59,'#2f62e6'],[53,79,'#e2342c'],[58,66,'#e2342c'],
  [64,57,'#2f62e6'],[70,73,'#2f62e6'],[77,62,'#e2342c'],[21,76,'#2f62e6'],[87,68,'#e2342c'],[11,61,'#e2342c'],
];
const Scene=()=><div className="pv-video__scene">
  <i className="pv-video__stands"/>
  <div className="pv-video__pan">
    <i className="pv-video__pitch"/>
    <i className="pv-video__boards"/>
    <div className="pv-video__players">{PLAYERS.map(([x,y,c],k)=><i key={k} style={{left:`${x}%`,top:`${y}%`,'--c':c,'--s':f(.72+(y-50)/50*1.1)} as Style}/>)}<b className="pv-video__ball"/></div>
  </div>
  <i className="pv-video__lights"/>
</div>;
const ScoreTag=()=><div className="pv-video__top">
  <b className="pv-live">LIVE</b><small>67′</small>
  <b className="pv-video__score"><i/>ARS 2–1 CHE<i/></b>
</div>;
// The play button shows for a moment as the screen comes in and fades as playback starts (the controls show pause).
const Video=({i,still}:{i:number;still?:boolean})=><div className={`pv-video${inn(still)}`} style={S(i)}>
  <Scene/>
  <ScoreTag/>
  <b className="pv-play"><Ico d={I.play} fill/></b>
  <div className="pv-video__controls">
    <Ico d={I.pause}/>
    <div className="pv-progress" style={{'--from':.6,'--to':.7} as Style}><i/><b><i/></b></div>
    <small>67:12</small>
    <Ico d={I.full}/>
  </div>
</div>;

// Momentum of the live match (minute 0–67 of 90). Demo data.
const smooth=(pts:[number,number][])=>{
  let d=`M${pts[0][0]} ${pts[0][1]}`;
  for(let k=0;k<pts.length-1;k++){
    const p0=pts[k-1]??pts[k],p1=pts[k],p2=pts[k+1],p3=pts[k+2]??p2;
    d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
const MOMENTUM:[number,number][]=[[0,.3],[6,.4],[12,.32],[18,.52],[23,.74],[28,.48],[34,.38],[40,.6],[45,.44],[50,.54],[56,.76],[62,.62],[67,.84]];
const chart=(w:number,h:number,span:number)=>{
  const pts=MOMENTUM.map(([m,v])=>[f(m*w/span),f(h-2-v*(h-6))] as [number,number]),line=smooth(pts),end=pts[pts.length-1];
  return {line,area:`${line}L${end[0]} ${h}L0 ${h}Z`,end};
};
const BIG=chart(80,40,90),MINI=chart(60,22,67);

const SPORTS:{[k:string]:string}={football:BALL,tennis:I.tennis,basketball:I.basketball,hockey:I.hockey,esports:I.esports};
// Live now by sport: 18 events in all (the count tile).
const LIVE:[string,number][]=[['football',7],['tennis',5],['basketball',3],['hockey',2],['esports',1]];

const MATCHES:[string,string,string,[string,string,string],number?][]=[
  [t('LaLiga · 21:00','Ла Лига · 21:00'),t('Real Madrid','Реал Мадрид'),t('Sevilla','Севилья'),['1.55','4.20','5.75'],0],
  [t('Serie A · 20:45','Серия А · 20:45'),t('Inter','Интер'),t('Milan','Милан'),['2.05','3.40','3.60']],
  [t('Ligue 1 · 21:00','Лига 1 · 21:00'),t('PSG','ПСЖ'),t('Marseille','Марсель'),['1.38','5.00','7.50']],
];
const Matches=({i,still}:{i:number;still?:boolean})=><div className={`pv-card pv-matches${inn(still)}`} style={S(i)}>
  <div className="pv-cardhead"><b>{t('Top matches','Топ-матчи')}</b><small>{t('See all','Все')}</small><Ico d={I.chevron}/></div>
  {MATCHES.map(([meta,home,away,odds,on],k)=><div key={meta} className={`pv-match${inn(still)}`} style={S(i+.8+k*.7)}>
    <div className="pv-match__teams"><small>{meta}</small><div><b>{home}</b></div><div><b>{away}</b></div></div>
    <div className="pv-odds">{odds.map((odd,n)=><div key={n} className="pv-odd" data-on={on===n?'':undefined}><small>{['1','X','2'][n]}</small><b>{odd}</b></div>)}</div>
  </div>)}
</div>;

// Odds that moved in the last minutes: down in a toned-down red, up in a toned-down green, small.
const MOVES:[string,string,string,'up'|'down'][]=[
  [t('Arsenal','Арсенал'),'1.44','0.06','down'],[t('Sevilla','Севилья'),'5.75','0.25','up'],[t('Milan','Милан'),'3.60','0.15','up'],[t('Marseille','Марсель'),'7.50','0.30','up'],
];

const Slip=({i,pick,odd,still}:{i:number;pick:string;odd:string;still?:boolean})=><div className={`pv-slip${inn(still,' pv-in--rise')}`} style={S(i)}>
  <b className="pv-slip__n">1</b>
  <div className="pv-slip__txt"><b>{t('Bet slip','Купон')}</b><small>{pick} · {odd}</small></div>
  <b className="pv-slip__go">{t('Place bet','Поставить')}</b>
</div>;

/** The app's home as a two-column dashboard: the live match, sports, top matches with a pick, live events by sport, odds
 *  moves, the bet slip. Browse shows it; Push keeps a still, blurred copy behind the notifications. */
const Dash=({still}:{still?:boolean})=><>
  <div className={`pv-head${inn(still)}`} style={S(0)}>
    <i className="pv-btn"><Ico d={I.menu}/></i>
    <b className="pv-brand"><i className="pv-logo"/>Brand</b>
    <b className="pv-balance"><em>€250.00</em><i><Ico d={I.plus}/></i></b>
  </div>
  <div className="pv-top">
    <div className="pv-stack">
      <div className={`pv-card pv-tile pv-mini${inn(still)}`} style={S(1)} data-c="">
        <div className="pv-mini__head"><small>{t('Momentum','Давление')}</small><small>67′</small></div>
        <svg viewBox="0 0 60 22" preserveAspectRatio="none" aria-hidden="true">
          <path className="pv-area" d={MINI.area}/>
          <path className="pv-line" d={MINI.line} pathLength={1}/>
        </svg>
      </div>
      <div className={`pv-card pv-tile pv-count${inn(still)}`} style={S(1.5)}>
        <small><i className="pv-dot"/>{t('Live now','В лайве')}</small>
        <div className="pv-count__n"><b className="pv-roll"><i><em>17</em><em>18</em></i></b><small>{t('events','матчей')}</small></div>
      </div>
    </div>
    <Video i={1.2} still={still}/>
  </div>
  <div className="pv-mid">
    <div className="pv-sportcol">
      <div className={`pv-card pv-sportbig${inn(still)}`} style={S(2.2)} data-c="">
        <i className="pv-sportbig__icon"><Ico d={BALL}/></i>
        <b>{t('Football','Футбол')}</b><small>{t('7 live','7 в лайве')}</small>
      </div>
      <div className="pv-sportgrid">{(['basketball','tennis','hockey','esports'] as const).map((key,k)=><i key={key} className={`pv-sportsm${inn(still)}`} style={S(2.8+k*.4)}><Ico d={SPORTS[key]}/></i>)}</div>
    </div>
    <Matches i={2.5} still={still}/>
  </div>
  <div className="pv-low">
    <div className={`pv-card pv-bysport${inn(still)}`} style={S(5.2)} data-c="">
      <div className="pv-cardhead"><b>{t('Live by sport','Лайв по видам')}</b></div>
      <div className="pv-bars pv-bars--sport">{LIVE.map(([key,v],k)=><div key={key} style={{'--h':v/7,'--b':k} as Style} data-on={k?undefined:''}><em><b>{v}</b><i/></em><i className="pv-bars__ico"><Ico d={SPORTS[key]}/></i></div>)}</div>
    </div>
    <div className={`pv-card pv-moves${inn(still)}`} style={S(5.8)} data-c="">
      <div className="pv-cardhead"><b>{t('Odds moves','Коэффициенты')}</b></div>
      <div className="pv-moves__list">{MOVES.map(([name,odd,delta,dir],k)=><div key={name} className={`pv-move${inn(still)}`} style={S(6.3+k*.5)} data-move={dir}><small>{name}</small><b>{odd}</b><em><i className="pv-arrow"/>{delta}</em></div>)}</div>
    </div>
  </div>
  <Slip i={8.4} pick={t('Real Madrid','Реал Мадрид')} odd="1.55" still={still}/>
</>;

/** Mobile optimised — «Quick to find. Quick to bet.»: the app's home. */
export const ScreenBrowse=()=><Root kind="browse">
  <Status/>
  <Dash/>
  <Tabbar/>
</Root>;

// Attacks per 15 minutes; the last bar is the current period, 60–67′, still running (the accent). Demo data.
const ATTACKS:[string,number,boolean?][]=[['15′',9],['30′',12],['45′',7],['60′',14],['67′',4,true]];

const Pick=({name,odd,from,move,on}:{name:string;odd:string;from?:string;move?:'up'|'down';on?:boolean})=><div className="pv-pick" data-on={on?'':undefined} data-move={move}>
  <small>{name}</small>
  {from?<b className="pv-tick"><i className="pv-arrow"/><i className="pv-tick__col"><em>{from}</em><em>{odd}</em></i></b>:<b>{odd}</b>}
</div>;

/** Pre-match and live — «Pre-match to live. One app.»: the switch slides to Live, the match comes alive. */
export const ScreenLive=()=><Root kind="live">
  <Status/>
  <div className="pv-head pv-in" style={S(0)}>
    <i className="pv-btn"><Ico d={I.back}/></i>
    <div className="pv-title"><b>{t('Premier League','Премьер-лига')}</b><small>{t('Matchday 17','17-й тур')}</small></div>
    <i className="pv-btn"><Ico d={I.star}/></i>
  </div>
  <div className="pv-seg pv-in" style={S(1)}><b>{t('Pre-match','До матча')}</b><b><i className="pv-dot"/>{t('Live','Лайв')}</b></div>
  <div className="pv-card pv-score pv-in" style={S(2)} data-c="">
    <div className="pv-score__row">
      <div className="pv-team"><b className="pv-crest">ARS</b><b>{t('Arsenal','Арсенал')}</b></div>
      <div className="pv-score__mid"><b className="pv-score__num">2<em>:</em>1</b><small className="pv-score__min"><i className="pv-dot"/>{t('Live','Лайв')} · 67′</small></div>
      <div className="pv-team"><b className="pv-crest">CHE</b><b>{t('Chelsea','Челси')}</b></div>
    </div>
    <div className="pv-score__events"><small>{t('Saka','Сака')} 23′ · {t('Havertz','Хаверц')} 58′</small><small>{t('Palmer','Палмер')} 41′</small></div>
  </div>
  <div className="pv-duo">
    <div className="pv-card pv-chart pv-in" style={S(3)} data-c="">
      <div className="pv-cardhead"><b>{t('Momentum','Давление')}</b></div>
      <svg viewBox="0 0 80 40" preserveAspectRatio="none" aria-hidden="true">
        <path className="pv-grid" d="M0 10.5H80M0 20.5H80M0 30.5H80"/>
        <path className="pv-area" d={BIG.area}/>
        <path className="pv-now" d={`M${BIG.end[0]} 2V40`}/>
        <path className="pv-line" d={BIG.line} pathLength={1}/>
        <circle className="pv-end" cx={BIG.end[0]} cy={BIG.end[1]} r="2.2"/>
      </svg>
      <div className="pv-axis"><small>0′</small><small>45′</small><small>90′</small></div>
    </div>
    <div className="pv-card pv-attacks pv-in" style={S(3.6)} data-c="">
      <div className="pv-cardhead"><b>{t('Attacks','Атаки')}</b></div>
      <div className="pv-bars">{ATTACKS.map(([label,v,now],k)=><div key={label} style={{'--h':v/14,'--b':k} as Style} data-now={now?'':undefined}><em><b>{v}</b><i/></em><small>{now&&<i className="pv-dot"/>}{label}</small></div>)}</div>
    </div>
  </div>
  <div className="pv-card pv-markets pv-in" style={S(4.6)} data-c="">
    <div className="pv-cardhead"><b>{t('Live markets','Ставки в лайве')}</b><small>{t('Updated now','Только что')}</small></div>
    <div className="pv-market"><small>{t('Match result','Исход матча')}</small><div className="pv-row3">
      <Pick name={t('Arsenal','Арсенал')} from="1.50" odd="1.44" move="down"/><Pick name={t('Draw','Ничья')} from="4.20" odd="4.50" move="up"/><Pick name={t('Chelsea','Челси')} odd="7.00"/>
    </div></div>
    <div className="pv-market"><small>{t('Next goal','Следующий гол')}</small><div className="pv-row3">
      <Pick name={t('Arsenal','Арсенал')} odd="2.10" on/><Pick name={t('No goal','Нет гола')} odd="3.25"/><Pick name={t('Chelsea','Челси')} odd="2.60"/>
    </div></div>
    <div className="pv-market"><small>{t('Total goals','Тотал голов')}</small><div className="pv-row3 pv-row3--two">
      <Pick name={t('Over 3.5','Больше 3.5')} odd="1.95"/><Pick name={t('Under 3.5','Меньше 3.5')} odd="1.85"/>
    </div></div>
  </div>
  <Slip i={7} pick={t('Next goal: Arsenal','Следующий гол: Арсенал')} odd="2.10"/>
  <Tabbar/>
</Root>;

// Push: the notifications pulled down over the app (iOS style: the app blurred behind, the date and a large clock, torch and
// camera). A bell heads them and rings as the newest arrives; they come one by one, the newest on top with a picture of the
// live match, the oldest on a stack of earlier ones.
const NOTES:[string,string,string,string,boolean?][]=[
  [I.bolt,t('Next goal market is open','Можно поставить на следующий гол'),t('Arsenal 2–1 Chelsea, 67′. Who scores next?','«Арсенал» — «Челси» 2:1, 67′. Кто забьёт следующим?'),t('now','сейчас'),true],
  [I.clock,t('Kick-off in 15 minutes','Начало через 15 минут'),t('Real Madrid v Sevilla. Markets are open.','«Реал Мадрид» — «Севилья». Ставки открыты.'),t('5m ago','5 мин назад')],
  [I.gift,t('Your weekend offer','Предложение на выходные'),t('A boosted Premier League accumulator is waiting.','Вас ждёт экспресс на АПЛ с повышенным коэффициентом.'),t('1h ago','1 ч назад')],
];

/** Push notifications — «Bring players back»: the notifications come down over the app one by one. */
export const ScreenPush=()=><Root kind="push">
  <div className="pv-wall pv-in pv-in--fade" style={S(0)} aria-hidden="true"><div className="pv-wall__app"><Dash still/><Tabbar still/></div></div>
  <Status lock/>
  <div className="pv-lock pv-in pv-in--drop" style={S(1)}>
    <i className="pv-lock__glyph"><Ico d={I.unlock}/></i>
    <b className="pv-lock__date">{t('Saturday 19 December','Суббота, 19 декабря')}</b>
    <b className="pv-lock__time">9:41</b>
  </div>
  <div className="pv-notes">
    <div className="pv-notes__head pv-in" style={S(1.6)}><i className="pv-bell"><Ico d={I.bell}/></i><b>{t('Notifications','Уведомления')}</b><small>{NOTES.length}</small></div>
    {NOTES.map(([icon,title,text,time,media],k)=><div key={title} className={`pv-note pv-drop${k===NOTES.length-1?' pv-note--stack':''}`} style={S(NOTES.length-1-k)}>
      <i className="pv-note__logo"><i className="pv-logo"/><i className="pv-note__icon"><Ico d={icon}/></i></i>
      <div className="pv-note__top"><small>BRAND</small><small>{time}</small></div>
      <b>{title}</b>
      <div className="pv-note__text">{text}</div>
      {media&&<div className="pv-note__media"><Scene/><ScoreTag/></div>}
    </div>)}
  </div>
  <div className="pv-lockbar pv-in pv-in--fade" style={S(2)}><i><Ico d={I.torch}/></i><i><Ico d={I.camera}/></i></div>
  <i className="pv-home pv-fixed"/>
</Root>;
