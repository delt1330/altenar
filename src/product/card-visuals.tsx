// Card visuals: the live panel in a Bento tile, for the blocks that answer «what does it give» (AGENTS.md, the visualization rule).
// The look is Boris's «Bento blocks», Dark (22.12): one near-black panel at the foot of the tile with a piece of a real interface
// in it: rows of 5% white, grey captions, large values in regular weight, white switches, blue only on the active detail. The
// Retail and SSBT panels are his, one to one; Sportsbook's and AGP's are made of the same parts. A visual plays while its card is
// on screen, one card after another; what the visitor points at holds for a while. With reduced motion it stands still. Demo data.
// The panel and its parts (rows, switches, the loop): panel.tsx.
import React from 'react';
import {PHONE_ICON,WEB_ICON,symbol} from './blocks';
import {BALLS} from './balls';
import {css,on,range,usePlay,Segments,Row,Switch,HeadLine,Ball,Glyph,Url} from './panel';
import {t} from './lang';
import './card-visuals.css';

const [FOOTBALL,HOCKEY,RUGBY,BASKETBALL]=[0,1,2,3];

/* ── Sportsbook, «More ways to grow» ── */
/** Every player gets an offer of their own: three players, what each of them likes and the offer that answers it. */
export function Offer({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2400,turn);
  const players=[
    {who:t('New player','Новичок'),likes:t('First day on the site','Первый день на сайте'),value:'€10',what:t('Risk-free bet','Безрисковая ставка')},
    {who:t('Regular','Постоянный игрок'),likes:t('Bets on football','Ставит на футбол'),value:'2.40',was:'2.10',what:t('Boosted odds','Повышенный коэффициент')},
    {who:'VIP',likes:t('Builds accumulators','Собирает экспрессы'),value:'+15%',what:t('Accumulator bonus','Бонус на экспресс')},
  ];
  return <div ref={ref} className="cv-trio">{players.map((player,i)=><div key={player.who} className="cv cv-player" data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}>
    <div className="cv-player__who"><i><Glyph icon={symbol('person.crop.circle.fill')}/></i><div><b>{player.who}</b><small>{player.likes}</small></div></div>
    <div className="cv-player__offer"><small>{player.what}</small><div><em className="cv-value">{player.value}</em>{player.was&&<s>{player.was}</s>}</div></div>
  </div>)}</div>;
}
/** What the players follow goes to the top: the last row is carried over the others to the first place, exactly as in Mobile App
 *  «Layout and content» (Boris 22.12; brand.tsx, Layout). */
export function Priority({turn}:{turn?:number}){
  const {ref,step}=usePlay(1e6,()=>3200,turn);
  return <div ref={ref} className="cv cv-priority"><small>{t('Top of your site','Наверху вашего сайта')}</small><div>{[FOOTBALL,BASKETBALL,HOCKEY,RUGBY].map((sport,i)=>{const at=(i+step)%4;return <div key={sport} data-on={on(!at)} style={css({'--at':at})}><Ball sport={sport}/><b>{BALLS[sport][0]}</b><i/></div>;})}</div></div>;
}
/** The front page changes while you watch: the banner is retyped and goes live. */
export function LiveEdit({turn}:{turn?:number}){
  const {ref,step}=usePlay(4,s=>s%2?1500:2600,turn);
  const banners=[{title:t('Cup final','Финал кубка'),sport:FOOTBALL},{title:t('Local derby','Местное дерби'),sport:BASKETBALL}];
  const editing=step%2===1,banner=banners[Math.ceil(step/2)%2];
  return <div ref={ref} className="cv cv-edit" data-editing={on(editing)}>
    <HeadLine name={<Url>your-site.com</Url>} state={editing?t('Editing','Правка'):t('Live','На сайте')} tone={editing?'busy':undefined}/>
    <div className="cv-edit__banner"><small>{t('Tonight','Сегодня')}</small><b key={banner.title}>{[...banner.title].map((char,i)=><i key={i} style={css({'--i':i})}>{char}</i>)}</b><Ball key={banner.sport} sport={banner.sport}/></div>
    <div className="cv-edit__page"><i/><i/><i/></div>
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
    {/* The places stay, what stands in them changes. */}
    <div className="cv-grow__parts"><small>{t('Already running','Уже работает')}</small><small>{t('You add','Вы добавляете')}</small>{ways[step][1].map(([name,icon],i)=><div key={i} data-new={on(i===2)}><div key={name}><Glyph icon={icon}/><b>{name}</b></div></div>)}</div>
  </div>;
}

/* ── Retail, «Behind the terminal» ── */
/** The match, its official data coming in, and the bets it feeds, rolling by. */
const EVENTS=[['64′',t('Shot on target · Benfica','Удар в створ · Бенфика')],['66′',t('Corner · Porto','Угловой · Порту')],['67′',t('Goal · Benfica','Гол · Бенфика')],['68′',t('Yellow card · Porto','Жёлтая карточка · Порту')]];
const MARKETS:[string,string[]][]=[
  [t('Match result','Исход матча'),['1.42','4.60','7.80']],[t('Next goal','Следующий гол'),['1.85','3.20','2.40']],[t('Total goals 3.5','Тотал 3.5'),['1.66','2.15']],[t('Both teams to score','Обе забьют'),['1.72','2.05']],
  [t('Corners 10.5','Угловые 10.5'),['1.90','1.90']],[t('Cards 4.5','Карточки 4.5'),['2.10','1.70']],[t('Goal before 75′','Гол до 75′'),['2.75']],[t('Half-time / full-time','Тайм / матч'),['1.95']],
];
export function Feed({turn}:{turn?:number}){
  const {ref,step}=usePlay(EVENTS.length+2,()=>1300,turn,EVENTS.length),shown=Math.min(step+1,EVENTS.length);
  return <div ref={ref} className="cv cv-feed">
    <div className="cv-feed__side">
      <div className="cv-feed__match"><small><i className="cv-live"/>{t('Live','Лайв')} · 68′</small><b>{t('Benfica','Бенфика')}<em key={String(step>1)}>{step>1?2:1}</em></b><b>{t('Porto','Порту')}<em>1</em></b></div>
      <div className="cv-feed__count"><em className="cv-value">214</em><small>{t('markets on this match','вариантов ставок на матч')}</small></div>
      <div className="cv-feed__events"><small>{t('Official data feed','События матча')}</small>{EVENTS.slice(Math.max(0,shown-3),shown).reverse().map(([min,text])=><div key={min}><em>{min}</em><b>{text}</b></div>)}</div>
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
    <small>{t('max liability per event','максимум на одно событие')}</small>
    <div style={css({'--limit':limit})}>{shops.map(([name,...loads])=>{const load=loads[step%2];return <div key={name} data-on={on(load>limit-.08)}><b>{name}</b><i style={css({'--load':load})}/></div>;})}<s data-on={on(step===3)}/></div>
    <small>{t('Managed by Altenar traders','Рисками управляют трейдеры Altenar')}</small>
  </div>;
}
/** A night in support: noticed, taken, solved; the hour stays marked in the day's strip. */
export function Support({turn}:{turn?:number}){
  const {ref,step}=usePlay(6,()=>1200,turn,4),solved=step>1;
  const log:[string,string,'alert'|'busy'|undefined][]=[['03:12',t('Printer not responding','Принтер не отвечает'),'alert'],['03:13',t('Engineer assigned','Инженер на связи'),'busy'],['03:19',t('Fixed remotely','Починили удалённо'),undefined]];
  return <div ref={ref} className="cv cv-support">
    <HeadLine name={<b>{t('Shop 07 · Terminal 3','Точка 07 · Терминал 3')}</b>} state={solved?t('Online','Работает'):t('Alert','Сбой')} tone={solved?undefined:'alert'}/>
    <div className="cv-support__log">{log.map(([time,text,tone],i)=><div key={time} data-on={on(i<=step)} data-tone={tone}><em>{time}</em><i/><b>{text}</b></div>)}</div>
    <div className="cv-support__day"><div>{range(24).map(hour=><i key={hour} data-tone={hour===3?(solved?'solved':'alert'):undefined}/>)}</div><div>{['00','06','12','18','24'].map(hour=><small key={hour}>{hour}</small>)}</div></div>
  </div>;
}
/** Each place gets its own set-up: three venues, their favourite sports and their rules. */
export function Venues({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2400,turn),football=BALLS[FOOTBALL][0],stake=t('Max stake','Макс. ставка'),check=t('Age check','Проверка 18+'),hours=t('Hours','Часы');
  const venues:{kind:string;city:string;sports:string[];rules:[string,string][]}[]=[
    {kind:t('Betting shop','Букмекерский клуб'),city:t('São Paulo','Сан-Паулу'),sports:[football,t('Volleyball','Волейбол'),'MMA'],rules:[[stake,'R$ 2,000'],[check,t('At the counter','На кассе')],[hours,'09:00–23:00']]},
    {kind:t('Casino floor','Зал казино'),city:t('Lima','Лима'),sports:[football,t('Tennis','Теннис'),BALLS[BASKETBALL][0]],rules:[[stake,'S/ 5,000'],[check,t('At the entrance','На входе')],[hours,'24/7']]},
    {kind:t('Bar corner','Уголок в баре'),city:t('Bogotá','Богота'),sports:[football,t('Cycling','Велоспорт'),t('Boxing','Бокс')],rules:[[stake,'COP 400,000'],[check,t('At the terminal','В терминале')],[hours,'12:00–02:00']]},
  ];
  return <div ref={ref} className="cv-trio">{venues.map((venue,i)=><div key={venue.city} className="cv cv-venue" data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}>
    <div><small>{venue.kind}</small><b>{venue.city}</b></div>
    <div>{venue.sports.map((sport,n)=><b key={sport}><em>{n+1}</em>{sport}</b>)}</div>
    <div>{venue.rules.map(([name,value])=><div key={name}><small>{name}</small><b>{value}</b></div>)}</div>
  </div>)}</div>;
}

/* ── SSBT Monitoring, «Network control» ── */
/** One standard, applied to every terminal: the campaign changes, the button is pressed, a wave runs through the network. */
export function NetworkPanel({turn}:{turn?:number}){
  const {ref,step}=usePlay(14,()=>1000,turn,5),round=Math.floor(step/7),phase=step%7,sending=phase===2||phase===3,wave=sending||phase===4;
  const campaign=[t('Derby week','Неделя дерби'),t('Winter cup','Зимний кубок')][(round+(phase>0?1:0))%2];
  return <div ref={ref} className="cv cv-net">
    <div className="cv-net__set">
      <small>{t('Network standard','Настройки сети')}</small>
      <Row name={t('Max stake','Макс. ставка')}><em>€500</em></Row>
      <Row name={t('Cash out','Кэшаут')}><Switch value/></Row>
      <Row name={t('Promotion','Акция')} hot={phase===1}><em key={campaign}>{campaign}</em></Row>
      <Row name={t('Software','Версия программы')}><em>4.12</em></Row>
      <b className="cv-button" data-on={on(phase===2)}>{t('Apply to all terminals','Применить ко всем')}</b>
    </div>
    <div className="cv-net__map">
      <HeadLine name={<small>{t('Network · 248 terminals','Сеть · 248 терминалов')}</small>} state={sending?t('Updating…','Обновляем…'):phase>3?t('248 of 248 updated','Обновлены все 248'):t('Up to date','Всё обновлено')} tone={sending?'busy':undefined}/>
      <div key={wave?round:'rest'} data-wave={on(wave)}>{range(32).map(i=><i key={i} style={css({'--d':`${i%8*110+Math.floor(i/8)*60}ms`})}><i/></i>)}</div>
    </div>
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
    <HeadLine name={<div className="cv-shop__name"><b>{t('Shop 014','Точка 014')}</b><small>{t('Harbour Street','Портовая улица')}</small></div>} state={t('Open','Открыта')}/>
    <div className="cv-shop__hours">
      <div><small>{t('Opening hours','Часы работы')}</small><em data-on={on(step===1)}>10:00–{late?'00':'22'}:00</em></div>
      <i style={css({'--to':late?'100%':`${22/24*100}%`})}/>
      <div>{['00','06','12','18','24'].map(hour=><small key={hour}>{hour}</small>)}</div>
    </div>
    <Row name={t('Daily limit','Лимит на день')} hot={step===2}><em key={String(step>1)}>{step>1?'€1,500':'€1,000'}</em></Row>
    <div className="cv-row cv-shop__promo" data-on={on(promo)}><i><Glyph icon={symbol('sparkles')}/></i><div><b>{t('Derby night','Вечер дерби')}</b><small>{t('Fri · 18:00–23:00','Пт · 18:00–23:00')}</small></div><Switch value={promo}/></div>
  </div>;
}
/** One terminal and its parts: the one under the pointer lights up in the drawing and in the list. */
export function TerminalPanel({turn}:{turn?:number}){
  const parts:{id:string;name:string;note:string;tone?:'alert'|'off'}[]=[
    {id:'screen',name:t('Main screen','Основной экран'),note:t('Touch · online','Сенсорный · работает')},
    {id:'second',name:t('Second screen','Второй экран'),note:t('Promo loop · 32″','Реклама · 32″')},
    {id:'reader',name:t('Barcode scanner','Сканер штрихкодов'),note:t('Ready','Готов')},
    {id:'bills',name:t('Bill acceptor','Купюроприёмник'),note:t('Cassette 64% full','Заполнен на 64%')},
    {id:'printer',name:t('Ticket printer','Принтер купонов'),note:t('Paper 18% · alert below 20%','Осталось 18% бумаги'),tone:'alert'},
    {id:'card',name:t('Card reader','Оплата картой'),note:t('Off on this terminal','Выключена на терминале'),tone:'off'},
  ];
  const {ref,step,pick}=usePlay(parts.length,()=>1300,turn,4),hot=(id:string)=>on(parts[step].id===id);
  return <div ref={ref} className="cv cv-term">
    <div className="cv-term__draw">
      <div className="cv-term__second" data-hot={hot('second')}><i/><i/></div>
      <div className="cv-term__body"><div className="cv-term__screen" data-hot={hot('screen')}><i/><i/><i/><i/></div><div className="cv-term__parts">{['reader','card','bills','printer'].map(id=><i key={id} data-part={id} data-hot={hot(id)}/>)}</div></div>
      <i className="cv-term__base"/>
    </div>
    <div className="cv-term__list"><small>{t('Terminal T-0412 · components','Терминал T-0412 · устройства')}</small>{parts.map((part,i)=><div key={part.id} data-tone={part.tone} data-hot={hot(part.id)} data-pick="" onPointerEnter={()=>pick(i)}><i/><div><b>{part.name}</b><small>{part.note}</small></div></div>)}</div>
  </div>;
}

/* ── iGaming Platform, benefits ── */
/** The same work on five separate systems and on one. */
export function OneSystem({turn}:{turn?:number}){
  const {ref,step}=usePlay(2,s=>s?3800:900,turn,1);
  return <div ref={ref} className="cv cv-one" data-on={on(step===1)}><small>{t('Separate systems','Отдельные системы')}</small><div>{['PAM','CMS','CRM','PSP','BI'].map(name=><b key={name}>{name}</b>)}</div><small>{t('One platform','Одна платформа')}</small><div><b>AGP</b></div></div>;
}
/** Tasks switch to automatic one by one. */
export function Automate({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(5,s=>s===4?3000:s?650:1000,turn,4);
  return <div ref={ref} className="cv cv-auto"><HeadLine name={<small>{t('Runs on its own','Работает само')}</small>} state={t(`${step} of 4`,`${step} из 4`)}/>{[t('Import player data','Перенос данных'),t('Match payments','Сверка платежей'),t('Build reports','Сбор отчётов'),t('Update segments','Группы игроков')].map((name,i)=><div key={name} data-pick="" onPointerEnter={()=>pick(i+1)}><Row name={name}><Switch value={i<step}/></Row></div>)}</div>;
}
/** One profile per player: how much of the play is sports, how much is casino. */
export function Profiles({turn}:{turn?:number}){
  const {ref,step,pick}=usePlay(3,()=>2200,turn);
  return <div ref={ref} className="cv cv-profiles"><div className="cv-head"><small>{t('Sports','Ставки')}</small><small>{t('Casino','Казино')}</small></div>{([['JL','Jordan Lee',.72],['MK','Maria Kim',.38],['AR','Alex Rey',.55]] as [string,string,number][]).map(([who,name,share],i)=><div key={who} data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}><em>{who}</em><div><b>{name}</b><div><i style={css({'--share':share})}/><i style={css({'--share':1-share})}/></div></div></div>)}</div>;
}
/** Where the revenue comes from: one bar in parts, the picked part named. Demo shares, no figures. */
export function Shares({turn}:{turn?:number}){
  const parts:[string,number][]=[[t('Sportsbook','Спортсбук'),38],[t('Casino','Казино'),27],[t('Live casino','Лайв-казино'),16],[t('Retail','Точки'),19]];
  const {ref,step,pick}=usePlay(parts.length,()=>1900,turn);
  return <div ref={ref} className="cv cv-shares"><small>{t('Revenue by product','Выручка по продуктам')}</small><em key={step} className="cv-value">{parts[step][0]}</em><div>{parts.map(([name,share],i)=><i key={name} style={css({'--share':share})} data-on={on(i===step)} data-pick="" onPointerEnter={()=>pick(i)}/>)}</div></div>;
}
/** Room for more: products join the same platform one by one. */
export function Expand({turn}:{turn?:number}){
  const {ref,step}=usePlay(3,s=>s===2?3000:1300,turn,2);
  const products:[string,string][]=[[t('Sportsbook','Спортсбук'),symbol('sportscourt.fill')],[t('Casino','Казино'),symbol('gamecontroller.fill')],[t('Mobile app','Приложение'),PHONE_ICON],[t('Retail','Точки'),symbol('building.2.fill')]];
  return <div ref={ref} className="cv cv-expand"><small>{t('On your platform','На вашей платформе')}</small>{products.map(([name,icon],i)=><div key={name} data-on={on(i<2+step)} data-new={on(step>0&&i===1+step)}><Glyph icon={icon}/><b>{name}</b></div>)}</div>;
}
