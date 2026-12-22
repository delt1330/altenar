// Card visuals: the live panel in a Bento tile on the solutions (Sportsbook «More ways to grow», Retail «Behind the terminal») and
// SSBT «Network control» (AGENTS.md, the visualization rule). The look is Boris's «Bento blocks», Dark (22.12), cleaned up by his
// notes: one near-black panel with a piece of a real interface in it, only the parts the card's text speaks of, no outlines inside,
// blue only on the active detail. A visual plays while its card is on screen, one card after another; what the visitor points at
// holds for a while. With reduced motion it stands still. Demo data. The panel and its parts (rows, switches, the loop): panel.tsx.
// The products' benefits are drawn in another way: benefit-visuals.tsx.
import React from 'react';
import {PHONE_ICON,WEB_ICON,symbol} from './blocks';
import {BALLS} from './balls';
import {css,on,range,usePlay,Segments,Row,Switch,HeadLine,Ball,Glyph,Mark,Url} from './panel';
import {t} from './lang';
import './card-visuals.css';

const [FOOTBALL,HOCKEY,RUGBY,BASKETBALL]=[0,1,2,3];

/* ── Sportsbook, «More ways to grow» ── */
/** Every player gets an offer of their own: three players and the offer each of them sees. */
export function Offer({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2400,turn);
  const players=[
    {who:t('New player','Новичок'),value:'€10',what:t('Risk-free bet','Безрисковая ставка')},
    {who:t('Regular','Постоянный игрок'),value:'2.40',was:'2.10',what:t('Boosted odds','Повышенный коэффициент')},
    {who:'VIP',value:'+15%',what:t('Accumulator bonus','Бонус на экспресс')},
  ];
  return <div ref={ref} className="cv-trio">{players.map((player,i)=><div key={player.who} className="cv cv-player" data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}>
    <div><Glyph icon={symbol('person.crop.circle.fill')}/><b>{player.who}</b></div>
    <div><em className="cv-value">{player.value}</em>{player.was&&<s>{player.was}</s>}</div>
    <b>{player.what}</b>
  </div>)}</div>;
}
/** What the players follow goes to the top: the last row is carried over the others to the first place, as Boris picked
 *  it (Boris 22.12). */
export function Priority({turn}:{turn?:number}){
  const {ref,step}=usePlay(1e6,()=>3200,turn);
  return <div ref={ref} className="cv cv-priority"><div>{[FOOTBALL,BASKETBALL,HOCKEY,RUGBY].map((sport,i)=>{const at=(i+step)%4;return <div key={sport} data-on={on(!at)} style={css({'--at':at})}><Ball sport={sport}/><b>{BALLS[sport][0]}</b><i/></div>;})}</div></div>;
}
/** The site changes under the hand: the cursor picks another match and the banner is that match at once. */
export function LiveEdit({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2200,turn);
  const banners:[string,number][]=[[t('Cup final','Финал кубка'),FOOTBALL],[t('Local derby','Местное дерби'),BASKETBALL],[t('Playoffs','Плей-офф'),HOCKEY]],[title,sport]=banners[step];
  return <div ref={ref} className="cv cv-edit" style={css({'--at':step})}>
    <Url>your-site.com</Url>
    <div className="cv-edit__banner"><b key={title}>{title}</b><Ball key={sport} sport={sport}/></div>
    <div className="cv-edit__pick">{banners.map(([name,ball],i)=><div key={name} data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}><Ball sport={ball}/></div>)}<svg viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.2 1.6L9.6 18.8z"/></svg></div>
  </div>;
}
/** Whatever you already have, the new part joins it: three ways to grow, each two things in place and one added. */
export function Grow({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>3000,turn),flag=symbol('flag.fill');
  const ways:[string,[string,string][]][]=[
    [t('New market','Новая страна'),[[t('Peru','Перу'),flag],[t('Brazil','Бразилия'),flag],[t('Colombia','Колумбия'),flag]]],
    [t('Existing operation','Действующий бизнес'),[[t('Website','Сайт'),WEB_ICON],[t('Mobile app','Приложение'),PHONE_ICON],[t('Retail','Точки'),symbol('building.2.fill')]]],
    [t('Casino','Казино'),[[t('Slots','Слоты'),symbol('gamecontroller.fill')],[t('Live casino','Лайв-казино'),symbol('person.2.fill')],[t('Sportsbook','Спортсбук'),symbol('sportscourt.fill')]]],
  ];
  return <div ref={ref} className="cv cv-grow">
    <Segments items={ways.map(([name])=>name)} active={step} pick={pick}/>
    {/* Two things in place, the third joins them. */}
    <div className="cv-grow__parts">{ways[step][1].map(([name,icon],i)=><div key={i} data-new={on(i===2)}><div key={name}><Glyph icon={icon}/><b>{name}</b>{i===2&&<Mark value/>}</div></div>)}</div>
  </div>;
}

/* ── Retail, «Behind the terminal» ── */
/** The match and the bets it feeds, rolling by. */
const MARKETS:[string,string[]][]=[
  [t('Match result','Исход матча'),['1.42','4.60','7.80']],[t('Next goal','Следующий гол'),['1.85','3.20','2.40']],[t('Total goals 3.5','Тотал 3.5'),['1.66','2.15']],[t('Both teams to score','Обе забьют'),['1.72','2.05']],
  [t('Corners 10.5','Угловые 10.5'),['1.90','1.90']],[t('Cards 4.5','Карточки 4.5'),['2.10','1.70']],[t('Goal before 75′','Гол до 75′'),['2.75']],[t('Half-time / full-time','Тайм / матч'),['1.95']],
];
export function Feed({turn}:{turn?:number}){
  const {ref,step}=usePlay(7,()=>1300,turn);
  return <div ref={ref} className="cv cv-feed">
    <div className="cv-feed__side">
      <div className="cv-feed__match"><small><i className="cv-live"/>{t('Live','Лайв')} · 68′</small><b>{t('Benfica','Бенфика')}<em>2</em></b><b>{t('Porto','Порту')}<em>1</em></b></div>
      <div className="cv-feed__count"><em className="cv-value">214</em><small>{t('markets on this match','вариантов ставок на матч')}</small></div>
    </div>
    <div className="cv-feed__markets"><div>{[0,1].map(copy=><div key={copy}>{MARKETS.map(([name,odds],row)=><div key={name}><b>{name}</b>{odds.map((price,i)=><em key={i} data-on={on((row+i+step)%7===0)}>{price}</em>)}</div>)}</div>)}</div></div>
  </div>;
}
/** One limit for the whole network: the line moves, the shops close to it light up. */
export function Limit({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,2),raised=step>2,limit=raised?.86:.76;
  const shops:[string,number,number][]=[[t('Shop 03','Точка 03'),.46,.52],[t('Shop 07','Точка 07'),.71,.64],[t('Casino Norte','Казино Норте'),.58,.69],[t('Shop 11','Точка 11'),.33,.41],[t('Kiosk 02','Киоск 02'),.62,.55]];
  return <div ref={ref} className="cv cv-limit">
    <small>{t('Trading limit · whole network','Лимит для всей сети')}</small>
    <em key={String(raised)} className="cv-value">{raised?'€25,000':'€20,000'}</em>
    <div style={css({'--limit':limit})}>{shops.map(([name,...loads])=>{const load=loads[step%2];return <div key={name} data-on={on(load>limit-.08)}><b>{name}</b><i style={css({'--load':load})}/></div>;})}<s data-on={on(step===3)}/></div>
  </div>;
}
/** A night in support: noticed, taken, solved. */
export function Support({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,4),solved=step>1;
  const log:[string,string,'alert'|'busy'|undefined][]=[['03:12',t('Printer not responding','Принтер не отвечает'),'alert'],['03:13',t('Engineer assigned','Инженер на связи'),'busy'],['03:19',t('Fixed remotely','Починили удалённо'),undefined]];
  return <div ref={ref} className="cv cv-support">
    <HeadLine name={<b>{t('Terminal 3','Терминал 3')}</b>} state={solved?t('Online','Работает'):t('Alert','Сбой')} tone={solved?undefined:'alert'}/>
    <div className="cv-support__log">{log.map(([time,text,tone],i)=><div key={time} data-on={on(i<=step)} data-tone={tone}><i/><b>{text}</b><em>{time}</em></div>)}</div>
  </div>;
}
/** Each place gets its own set-up: three venues and what is different in each. */
export function Venues({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2400,turn),top=t('First sport','Главный спорт'),check=t('Age check','Проверка 18+'),hours=t('Hours','Часы работы');
  const venues:{kind:string;city:string;rules:[string,string][]}[]=[
    {kind:t('Betting shop','Букмекерский клуб'),city:t('São Paulo','Сан-Паулу'),rules:[[top,BALLS[FOOTBALL][0]],[check,t('At the counter','На кассе')],[hours,'09:00–23:00']]},
    {kind:t('Casino floor','Зал казино'),city:t('Lima','Лима'),rules:[[top,t('Tennis','Теннис')],[check,t('At the entrance','На входе')],[hours,'24/7']]},
    {kind:t('Bar corner','Уголок в баре'),city:t('Bogotá','Богота'),rules:[[top,t('Cycling','Велоспорт')],[check,t('At the terminal','В терминале')],[hours,'12:00–02:00']]},
  ];
  return <div ref={ref} className="cv-trio">{venues.map((venue,i)=><div key={venue.city} className="cv cv-venue" data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}>
    <div><b>{venue.city}</b><small>{venue.kind}</small></div>
    <div>{venue.rules.map(([name,value])=><div key={name}><small>{name}</small><b>{value}</b></div>)}</div>
  </div>)}</div>;
}

/* ── SSBT Monitoring, «Network control» ── */
/** One standard, applied to every terminal: the campaign changes, the button is pressed, a wave runs through the network. */
export function NetworkPanel({turn}:{turn?:number}){
  const {ref,step}=usePlay(14,()=>1000,turn,5),round=Math.floor(step/7),phase=step%7,wave=phase>1&&phase<5;
  const campaign=[t('Derby week','Неделя дерби'),t('Winter cup','Зимний кубок')][(round+(phase>0?1:0))%2];
  return <div ref={ref} className="cv cv-net">
    <div className="cv-net__set">
      <Row name={t('Max stake','Макс. ставка')}><em>€500</em></Row>
      <Row name={t('Cash out','Кэшаут')}><Switch value/></Row>
      <Row name={t('Promotion','Акция')} hot={phase===1}><em key={campaign}>{campaign}</em></Row>
      <b className="cv-button" data-on={on(phase===2)}>{t('Apply to all terminals','Применить ко всем')}</b>
    </div>
    <div className="cv-net__map" key={wave?round:'rest'} data-wave={on(wave)}>{range(32).map(i=><i key={i} style={css({'--d':`${i%8*110+Math.floor(i/8)*60}ms`})}><i/></i>)}</div>
  </div>;
}
/** A region keeps its own rules; a new one is added with rules of its own. */
export function RegionPanel({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(6,()=>1400,turn,1),active=Math.floor(step/2),football=BALLS[FOOTBALL][0];
  const regions=[
    {name:t('North','Север'),stake:'€200',live:false,sports:[football,BALLS[HOCKEY][0]]},
    {name:t('South','Юг'),stake:'€500',live:true,sports:[football,t('Tennis','Теннис'),t('Racing','Скачки')]},
    {name:t('East','Восток'),stake:'€300',live:true,sports:[football,BALLS[BASKETBALL][0]]},
  ],region=regions[active];
  return <div ref={ref} className="cv cv-region">
    <Segments items={regions.map(item=>item.name)} active={active} pick={i=>pick(i*2)}/>
    <div key={active} className="cv-region__set">
      <div><small>{t('Max stake','Макс. ставка')}</small><em className="cv-value">{region.stake}</em></div>
      <Row name={t('Live betting','Ставки в лайве')}><Switch value={region.live}/></Row>
      <div className="cv-tags">{region.sports.map(sport=><b key={sport}>{sport}</b>)}</div>
    </div>
  </div>;
}
/** One shop: it stays open later, takes a higher limit and gets a promotion of its own. */
export function ShopPanel({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1100,turn,4),late=step>0,promo=step>2;
  return <div ref={ref} className="cv cv-shop">
    <div className="cv-row cv-shop__hours" data-hot={on(step===1)}><div><b>{t('Opening hours','Часы работы')}</b><em>10:00–{late?'00':'22'}:00</em></div><i style={css({'--to':late?'100%':`${22/24*100}%`})}/></div>
    <Row name={t('Daily limit','Лимит на день')} hot={step===2}><em key={String(step>1)}>{step>1?'€1,500':'€1,000'}</em></Row>
    <Row name={t('Derby night','Акция «Вечер дерби»')} hot={step===3}><Switch value={promo}/></Row>
  </div>;
}
/** One terminal and its parts: the one under the pointer lights up in the drawing and in the list. */
export function TerminalPanel({turn}:{turn?:number}){
  const parts:{id:string;name:string;note?:string;tone?:'alert'|'off'}[]=[
    {id:'screen',name:t('Main screen','Основной экран')},
    {id:'second',name:t('Second screen','Второй экран')},
    {id:'reader',name:t('Barcode scanner','Сканер штрихкодов')},
    {id:'bills',name:t('Bill acceptor','Купюроприёмник')},
    {id:'printer',name:t('Ticket printer','Принтер купонов'),note:t('Low paper','Мало бумаги'),tone:'alert'},
    {id:'card',name:t('Card reader','Оплата картой'),note:t('Off','Выключена'),tone:'off'},
  ];
  const {ref,step,pick}=usePlay(parts.length,()=>1300,turn,4),hot=(id:string)=>on(parts[step].id===id);
  return <div ref={ref} className="cv cv-term">
    <div className="cv-term__draw">
      <div className="cv-term__second" data-hot={hot('second')}/>
      <div className="cv-term__body"><div className="cv-term__screen" data-hot={hot('screen')}><i/><i/><i/></div><div className="cv-term__parts">{['reader','card','bills','printer'].map(id=><i key={id} data-part={id} data-hot={hot(id)}/>)}</div></div>
      <i className="cv-term__base"/>
    </div>
    <div className="cv-term__list">{parts.map((part,i)=><div key={part.id} data-tone={part.tone} data-hot={hot(part.id)} data-pick="" onPointerEnter={()=>pick(i)}><b>{part.name}</b>{part.note&&<small>{part.note}</small>}</div>)}</div>
  </div>;
}
