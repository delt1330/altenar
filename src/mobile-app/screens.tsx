// Mobile App · Player experience (#player-experience, Tools with a phone): three app screens from the prototype «Player experience ·
// блок Mobile app» (Boris 24.12: replace the block with it). A plain dark betting app at real iOS sizes: Browse finds a match, picks
// a price and places the bet; Live turns the same match from pre-match to live, and the bet is cashed out; Push stacks notifications
// on the lock screen. Each screen plays its own short loop while it is the active step and in view (useLoop); with reduced motion it
// shows the settled state. Demo teams and prices, not product figures. Class prefix ph-; the glow theme paints p, span, li, label, a
// and button white with !important, so the screens use div, b, i, em and small only. Sizes in cqw of the screen: screens.css.
import './screens.css';
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {t} from '../product/lang';

const on=(value:boolean|undefined)=>value?'':undefined;

/** Steps through `times` (ms each) while the screen's .pp-screen is active and its section in view, from the first step each time. */
function useLoop(times:number[],still:number){
  const ref=useRef<HTMLDivElement>(null),[step,setStep]=useState(still);
  useEffect(()=>{
    const el=ref.current,screen=el?.closest('.pp-screen'),section=el?.closest('section');
    if(!el||!screen||!section||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let timer=0,seen=false,playing=false;
    const run=(index:number)=>{setStep(index);timer=window.setTimeout(run,times[index],(index+1)%times.length);};
    const sync=()=>{
      const next=seen&&screen.classList.contains('active');
      if(next===playing)return;
      playing=next;clearTimeout(timer);if(next)run(0);
    };
    const active=new MutationObserver(sync);active.observe(screen,{attributes:true,attributeFilter:['class']});
    const view=new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync();},{threshold:.15});view.observe(section);
    return()=>{active.disconnect();view.disconnect();clearTimeout(timer);};
  },[]);
  return [ref,step] as const;
}

/* ── Parts ── */
const ICONS={
  search:'M10.8 17.3a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.6 15.6l4.6 4.6',
  back:'M14.8 5.2L8 12l6.8 6.8',
  star:'M12 4l2.4 5 5.5.7-4 3.8 1 5.5-4.9-2.7L7.1 19l1-5.5-4-3.8 5.5-.7z',
  home:'M4 11l8-6.8 8 6.8v8.5h-5.5v-5.3h-5v5.3H4z',
  live:'M8.3 15.7a5.2 5.2 0 0 1 0-7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.5 18.5a9.2 9.2 0 0 1 0-13M18.5 5.5a9.2 9.2 0 0 1 0 13M12 13.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6',
  ticket:'M4 7.5h16v3a1.8 1.8 0 0 0 0 3.4v3H4v-3a1.8 1.8 0 0 0 0-3.4zM14 8v1.5M14 11.3v1.5M14 14.7v1.5',
  user:'M12 11.5a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM4.8 20c.6-3.7 3.5-5.7 7.2-5.7s6.6 2 7.2 5.7',
  check:'M6 12.5l4 4 8.2-9',
  close:'M7 7l10 10M17 7L7 17',
  shift:'M12 5l6.5 7h-3.6v6H9.1v-6H5.5z',
  del:'M9 6h10.5v12H9l-5-6zM12 9.7l4.6 4.6M16.6 9.7L12 14.3',
  torch:'M8.5 4h7v3l-1.8 2.7V20h-3.4V9.7L8.5 7zM8.5 7h7',
  camera:'M4 8.2h3.5L9 6h6l1.5 2.2H20V18.5H4zM12 16a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2',
  lock:'M7 11h10v8H7zM9 11V8.3a3 3 0 0 1 6 0V11',
};
export const Ico=({d,fill}:{d:keyof typeof ICONS;fill?:boolean})=><svg className={fill?'ph-ico ph-ico--fill':'ph-ico'} viewBox="0 0 24 24"><path d={ICONS[d]}/></svg>;

export type Team={name:string;a:string;b:string;cut:keyof typeof CUTS};
const CUTS={half:'M12 0h12v24H12z',band:'M9 0h6v24H9z',sash:'M-2 17L17-2l5 5L3 22z'};
const SHIELD='M12 2.5l8 2.3v6.7c0 5-3.3 8.3-8 10.3-4.7-2-8-5.3-8-10.3V4.8z';
const TEAMS={
  madrid:{name:t('Madrid','Мадрид'),a:'#f4f5f7',b:'#5b6cd9',cut:'sash'},
  milan:{name:t('Milan','Милан'),a:'#c8343d',b:'#16181d',cut:'band'},
  lisbon:{name:t('Lisbon','Лиссабон'),a:'#1f9d61',b:'#f4f5f7',cut:'half'},
  paris:{name:t('Paris','Париж'),a:'#27407f',b:'#d4454f',cut:'band'},
  munich:{name:t('Munich','Мюнхен'),a:'#d23b45',b:'#f4f5f7',cut:'half'},
  turin:{name:t('Turin','Турин'),a:'#f4f5f7',b:'#1b1d22',cut:'band'},
  madridB:{name:t('Madrid Women','Мадрид (ж)'),a:'#f4f5f7',b:'#5b6cd9',cut:'sash'},
  seville:{name:t('Seville','Севилья'),a:'#f4f5f7',b:'#d23b45',cut:'half'},
  vienna:{name:t('Vienna','Вена'),a:'#5a3b8c',b:'#f4f5f7',cut:'band'},
  prague:{name:t('Prague','Прага'),a:'#c8343d',b:'#f0c24b',cut:'sash'},
} satisfies Record<string,Team>;
let crests=0;
export function Crest({team}:{team:Team}){
  const [id]=useState(()=>`ph-c${crests++}`);
  return <svg className="ph-crest" viewBox="0 0 24 24"><clipPath id={id}><path d={SHIELD}/></clipPath><g clipPath={`url(#${id})`}><path d="M0 0h24v24H0z" fill={team.a}/><path d={CUTS[team.cut]} fill={team.b}/></g></svg>;
}

export const Status=({time='9:41'}:{time?:string})=><div className="ph-status"><b>{time}</b><i className="ph-status__r">
  <svg viewBox="0 0 18 12"><path d="M0 8h3v4H0zM5 5.5h3V12H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg>
  <svg viewBox="0 0 17 12"><path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10.3 10.3 0 0 0 8.5.7 10.3 10.3 0 0 0 1.3 3.6l1.2 1.2a8.6 8.6 0 0 1 6-2.4zm0 4c1.2 0 2.3.5 3.2 1.3l1.2-1.3a6.4 6.4 0 0 0-8.8 0l1.2 1.3c.9-.8 2-1.3 3.2-1.3zm2 2.6a3 3 0 0 0-4 0l2 2.2z"/></svg>
  <svg viewBox="0 0 27 13"><path d="M4 .5h16A3.5 3.5 0 0 1 23.5 4v5A3.5 3.5 0 0 1 20 12.5H4A3.5 3.5 0 0 1 .5 9V4A3.5 3.5 0 0 1 4 .5z" fill="none" stroke="currentColor" opacity=".4"/><path d="M4 2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2z"/></svg>
</i></div>;

const TABS=[['home',t('Home','Главная')],['live',t('Live','Лайв')],['ticket',t('My bets','Ставки')],['user',t('Account','Профиль')]] as const;
const Tabs=()=><div className="ph-tabs">{TABS.map(([icon,label],i)=><div key={icon} data-on={on(i===0)}><Ico d={icon}/><small>{label}</small></div>)}</div>;
const HomeBar=()=><i className="ph-homebar"/>;

/** A price; a new value remounts, so a moved one (up or down) plays its entrance. */
const Price=({k,v,sel,move}:{k:string;v:string;sel?:boolean;move?:'up'|'down'})=><div className="ph-price" data-on={on(sel)} data-move={move}><small>{k}</small><b key={v}>{v}</b></div>;
const Fixture=({a,b,time,odds,sel}:{a:Team;b:Team;time:string;odds:string[];sel?:number})=><div className="ph-fix">
  <div className="ph-fix__teams"><small>{time}</small><div><Crest team={a}/><b>{a.name}</b></div><div><Crest team={b}/><b>{b.name}</b></div></div>
  <div className="ph-fix__odds">{odds.map((odd,i)=><Price key={i} k={['1','X','2'][i]} v={odd} sel={sel===i}/>)}</div>
</div>;

const Keyboard=({show,hit}:{show:boolean;hit?:string})=><div className="ph-kb" data-on={on(show)}>
  {['qwertyuiop','asdfghjkl','zxcvbnm'].map((row,i)=><div key={row} className="ph-kb__row">
    {i===2&&<i className="ph-key ph-key--fn"><Ico d="shift" fill/></i>}
    {[...row].map(key=><b key={key} className="ph-key" data-hit={on(hit===key)}>{key}</b>)}
    {i===2&&<i className="ph-key ph-key--fn"><Ico d="del"/></i>}
  </div>)}
  <div className="ph-kb__row"><b className="ph-key ph-key--fn ph-key--123">123</b><b className="ph-key ph-key--space">{t('space','пробел')}</b><b className="ph-key ph-key--go">{t('search','найти')}</b></div>
</div>;

/* ── Screens ── */
const {madrid,milan,lisbon,paris,munich,turin,madridB,seville,vienna,prague}=TEAMS;

/** Mobile optimised: home → search «mad» → a price → the bet slip → the bet placed. */
export function ScreenBrowse(){
  const [ref,step]=useLoop([2600,650,320,320,700,1300,800,2000,350,3000],7);
  const search=step>=1,typed=['','m','ma','mad'][Math.min(Math.max(step-1,0),3)],slip=step>=7;
  const hint=t('Teams, leagues, players','Команды, лиги, игроки');
  return <div ref={ref} className="ph">
    <Status/>
    <div className="ph-home" data-off={on(search)}>
      <div className="ph-top"><b className="ph-brand"><i/>{t('Your brand','Ваш бренд')}</b><b className="ph-balance">€250.00</b></div>
      <div className="ph-search"><Ico d="search"/><small>{hint}</small></div>
      <div className="ph-chips"><b data-on="">{t('Football','Футбол')}</b><b>{t('Tennis','Теннис')}</b><b>{t('Basketball','Баскетбол')}</b><b>{t('Hockey','Хоккей')}</b></div>
      <div className="ph-live">
        <div className="ph-live__top"><b className="ph-badge"><i/>{t('Live','Лайв')} 38′</b><small>{t('Premier division','Высший дивизион')}</small></div>
        <div className="ph-live__row"><div><Crest team={lisbon}/><b>{lisbon.name}</b></div><b className="ph-live__score">1 – 1</b><div><Crest team={paris}/><b>{paris.name}</b></div></div>
        <div className="ph-row3"><Price k="1" v="2.60"/><Price k="X" v="2.90"/><Price k="2" v="3.10"/></div>
      </div>
      <div className="ph-h"><b>{t('Tonight','Сегодня вечером')}</b><small>{t('See all','Все')}</small></div>
      <div className="ph-group">
        <Fixture a={munich} b={turin} time="20:00" odds={['1.70','3.90','4.80']}/>
        <Fixture a={madrid} b={milan} time="20:45" odds={['1.85','3.60','4.20']}/>
        <Fixture a={seville} b={lisbon} time="21:00" odds={['2.40','3.30','2.95']}/>
        <Fixture a={vienna} b={prague} time="21:00" odds={['2.25','3.20','3.30']}/>
      </div>
      <Tabs/>
    </div>
    <div className="ph-find" data-on={on(search)}>
      <div className="ph-find__bar">
        <div className="ph-search ph-search--on"><Ico d="search"/>{typed?<b>{typed}<i className="ph-caret"/></b>:<small><i className="ph-caret"/>{hint}</small>}</div>
        <b className="ph-link">{t('Cancel','Отмена')}</b>
      </div>
      <div className="ph-find__res" data-on={on(step>=4)}>
        <div className="ph-h ph-h--s"><b>{t('Matches','Матчи')}</b></div>
        <div className="ph-group">
          <Fixture a={madrid} b={milan} time={t('Today, 20:45','Сегодня, 20:45')} odds={['1.85','3.60','4.20']} sel={step>=6?0:undefined}/>
          <Fixture a={seville} b={madrid} time={t('Sunday, 18:30','Воскресенье, 18:30')} odds={['3.70','3.50','1.95']}/>
          <Fixture a={madridB} b={paris} time={t('Sunday, 21:00','Воскресенье, 21:00')} odds={['2.10','3.40','3.05']}/>
        </div>
      </div>
      {step===6&&<i className="ph-tap ph-tap--price"/>}
      <Keyboard show={search&&step<5} hit={({2:'m',3:'a',4:'d'} as Record<number,string>)[step]}/>
    </div>
    <div className="ph-dim" data-on={on(slip)}/>
    <div className="ph-sheet" data-on={on(slip)}>
      <i className="ph-grab"/>
      {step===9
        ?<div className="ph-done"><i><Ico d="check"/></i><b>{t('Bet placed','Ставка принята')}</b><small>{t('Madrid to win · €10.00 at 1.85','Победа Мадрида · €10.00 на 1.85')}</small></div>
        :<>
          <div className="ph-sheet__head"><b>{t('Bet slip','Купон')}</b><i className="ph-x"><Ico d="close"/></i></div>
          <div className="ph-sel"><Crest team={madrid}/><div><b>{t('Madrid to win','Победа Мадрида')}</b><small>{t('Madrid – Milan · Today, 20:45','Мадрид – Милан · Сегодня, 20:45')}</small></div><b>1.85</b></div>
          <div className="ph-stake"><small>{t('Stake','Сумма')}</small><div><b>€5</b><b data-on="">€10</b><b>€20</b><b>€50</b></div></div>
          <div className="ph-cta" data-hit={on(step===8)}><b>{t('Place bet €10.00','Поставить €10.00')}</b><small>{t('Potential win €18.50','Возможный выигрыш €18.50')}</small></div>
        </>}
    </div>
    <HomeBar/>
  </div>;
}

const Market=({title,children}:{title:string;children:ReactNode})=><div className="ph-market"><div><b>{title}</b></div><div className="ph-row3">{children}</div></div>;

/** Pre-match and live: the same match goes live, scores, the prices move; the bet is cashed out. */
export function ScreenLive(){
  const [ref,step]=useLoop([2600,2200,2200,2600,400,2800],3);
  const live=step>0,goal=step>=2,late=step>=3,paid=step===5;
  // The value at each stage of the match: before it, live, after the goal, late in the game.
  const at=<T,>(before:T,start:T,scored:T,end:T)=>late?end:goal?scored:live?start:before;
  return <div ref={ref} className="ph ph--match">
    <Status/>
    <div className="ph-nav"><b className="ph-link"><Ico d="back"/>{t('Football','Футбол')}</b><b>{t('Madrid – Milan','Мадрид – Милан')}</b><Ico d="star"/></div>
    <div className="ph-seg" data-at={live?1:0}><b data-on={on(!live)}>{t('Pre-match','До матча')}</b><b data-on={on(live)}>{t('Live','Лайв')}</b></div>
    <div className="ph-score">
      <div><Crest team={madrid}/><b>{madrid.name}</b></div>
      <div className="ph-score__mid">{live
        ?<><b className="ph-score__n">{goal?1:0} – 0</b><b className="ph-badge"><i/>{at('','12','34','67')}′</b></>
        :<><b className="ph-score__n">20:45</b><small>{t('Today','Сегодня')}</small></>}</div>
      <div><Crest team={milan}/><b>{milan.name}</b></div>
      <div className="ph-time" data-on={on(live)}><i style={{width:`${at(13,13,38,74)}%`}}/>{goal&&<em style={{left:'36%'}}/>}</div>
      <small className="ph-score__ev">{live?goal?t('Goal, Madrid, 33′','Гол, Мадрид, 33′'):t('Kick-off, all markets open','Матч начался, ставки открыты'):t('Premier division · Round 17','Высший дивизион · 17-й тур')}</small>
    </div>
    <div className="ph-markets">
      <Market title={t('Match result','Исход матча')}>
        <Price k={madrid.name} v={at('1.85','1.90','1.38','1.22')} sel move={goal?'down':undefined}/>
        <Price k={t('Draw','Ничья')} v={at('3.60','3.40','4.40','5.50')} move={goal?'up':undefined}/>
        <Price k={milan.name} v={at('4.20','4.10','7.80','11.00')} move={goal?'up':undefined}/>
      </Market>
      {live
        ?<Market key="next" title={t('Next goal','Следующий гол')}>
          <Price k={madrid.name} v={late?'2.60':'1.95'} move={late?'up':undefined}/>
          <Price k={t('No goal','Не будет')} v={late?'2.20':'6.50'} move={late?'down':undefined}/>
          <Price k={milan.name} v={late?'3.75':'2.55'} move={late?'up':undefined}/>
        </Market>
        :<Market key="both" title={t('Both teams to score','Обе забьют')}><Price k={t('Yes','Да')} v="1.80"/><Price k={t('No','Нет')} v="1.95"/></Market>}
      <Market title={t('Total goals','Тотал голов')}><Price k={t('Over 2.5','Больше 2.5')} v={late?'2.85':'1.90'}/><Price k={t('Under 2.5','Меньше 2.5')} v={late?'1.40':'1.90'}/></Market>
    </div>
    <div className="ph-bet">
      <div><small>{t('Your bet','Ваша ставка')}</small><b>{t('Madrid to win · €10.00','Победа Мадрида · €10.00')}</b></div>
      <b className="ph-bet__go" data-live={on(live)} data-hit={on(step===4)} data-done={on(paid)}>{paid?t('€15.20 in balance','€15.20 на балансе'):live?`${t('Cash out','Кэшаут')} ${at('','€9.70','€13.40','€15.20')}`:t('Accepted','Принята')}</b>
    </div>
    <Tabs/>
    <HomeBar/>
  </div>;
}

const NOTES=[
  {title:t('Kick-off in 15 minutes','Начало через 15 минут'),text:t('Madrid – Milan, 20:45','Мадрид – Милан, 20:45'),ago:t('1h ago','1 ч назад')},
  {title:t('Goal! Madrid 1 – 0 Milan','Гол! Мадрид 1 – 0 Милан'),text:t('Bet on the next goal','Ставьте на следующий гол'),ago:t('23m ago','23 мин назад')},
  {title:t('Lisbon play tomorrow','Завтра играет Лиссабон'),text:t('Your team, prices are open','Ставки уже открыты'),ago:t('4m ago','4 мин назад')},
  {title:t('Your weekend boost','Повышенный коэффициент'),text:t('+15% on your next accumulator','+15% к следующему экспрессу'),ago:t('now','сейчас')},
];
/** Push notifications: they arrive on the lock screen one by one, the newest on top. */
export function ScreenPush(){
  const [ref,step]=useLoop([1100,1500,1500,1500,4200],4);
  return <div ref={ref} className="ph ph--lock">
    <Status time=""/>
    <div className="ph-lock"><Ico d="lock" fill/><b>{t('Saturday 19 December','Суббота, 19 декабря')}</b><b className="ph-clock">9:41</b></div>
    <div className="ph-notes">{NOTES.map((note,i)=><div key={note.title} className="ph-note" data-on={on(i<step)} style={{'--y':Math.max(step-1-i,0)} as CSSProperties}>
      <i className="ph-app"/><div><b>{note.title}</b><small>{note.text}</small></div><em>{note.ago}</em>
    </div>)}</div>
    <div className="ph-quick"><i><Ico d="torch"/></i><i><Ico d="camera"/></i></div>
    <HomeBar/>
  </div>;
}
