// Hero scene of the SSBT Monitoring page, 1:1 from Boris's prototype «Front-End API · hero», variant SSBT v2 (21.12): the
// tablet with a live monitoring screen drawn in code (clock, terminals online, open alerts, a software update rolling out
// row by row, an alert feed) and the alert card beside the tablet. Alerts come and resolve in turn; the update loops
// v4.3 → v4.5. Demo data: shops, terminals and counts are illustrative. With reduced motion the screen stands still.
import './hero-scene.css';
import {el,wait,reduced,sceneBox,quadTransform,TABLET,TABLET_SCREEN,TABLET_WIDTH,clipToTablet,fitStage} from '../product/hero-scene';

const ALERTS=[{level:'warn',text:'Paper low',short:'Paper low'},{level:'fault',text:'Terminal offline',short:'Offline'},{level:'warn',text:'Bill acceptor jam',short:'Bill jam'}];
const ROWS=[{shop:'Shop 14',id:'T-03',seen:'2s'},{shop:'Shop 08',id:'T-01',seen:'4s'},{shop:'Shop 21',id:'T-02',seen:'1s'},{shop:'Shop 33',id:'T-04',seen:'3s'},
  {shop:'Shop 05',id:'T-02',seen:'2s'},{shop:'Shop 17',id:'T-01',seen:'5s'},{shop:'Shop 26',id:'T-03',seen:'1s'},{shop:'Shop 11',id:'T-02',seen:'2s'},{shop:'Shop 40',id:'T-01',seen:'3s'}];
const VERSIONS=['v4.3','v4.4','v4.5'];
const count=(n:number)=>n.toLocaleString('en-US');

const SCREEN=`
<header class="s2-top">
  <div><p class="s2-mono">Terminal network</p><p class="s2-title">SSBT monitoring</p></div>
  <div class="s2-top__right"><span class="s2-live"><i></i>Live</span><span class="s2-clock s2-mono">18:42:07</span></div>
</header>
<section class="s2-kpis">
  <div class="s2-kpi"><p class="s2-mono">Terminals online</p><p class="s2-kpi__value"><b class="s2-online">1,286</b><span>/ 1,290</span></p><div class="s2-meter"><i style="width:99.7%"></i></div></div>
  <div class="s2-kpi"><p class="s2-mono">Open alerts</p><p class="s2-kpi__value"><b class="s2-open">0</b><span class="s2-open-note">All clear</span></p><div class="s2-dots">${'<i></i>'.repeat(24)}</div></div>
  <div class="s2-kpi"><p class="s2-mono">Software update</p><p class="s2-kpi__value"><b class="s2-ver">v4.3</b><span class="s2-upd-state">Deploying</span><span class="s2-pct">0%</span></p><div class="s2-meter s2-meter--upd"><i></i></div></div>
</section>
<section class="s2-main">
  <div class="s2-panel s2-table">
    <div class="s2-row s2-row--head s2-mono"><span>Shop</span><span>Terminal</span><span>Status</span><span>Version</span><span>Seen</span></div>
    ${ROWS.map((row,i)=>`<div class="s2-row" data-row="${i}"><span>${row.shop}</span><span class="s2-mono">${row.id}</span><span><em class="s2-pill" data-level="ok">Online</em></span><span class="s2-mono s2-rowver">v4.2</span><span class="s2-mono s2-dim">${row.seen}</span></div>`).join('')}
  </div>
  <div class="s2-panel s2-feed"><p class="s2-mono s2-feed__head">Alerts</p><ul class="s2-feed__list"></ul></div>
</section>
<i class="s2-glare" aria-hidden="true"></i>`;

export function mountSsbtScene(){
  const art=sceneBox('ssbt');if(!art)return;
  art.dataset.ssbt2='';
  const calm=reduced(),stage=el('div','s2-stage'),tablet=el('img','s2-tablet');
  tablet.src=TABLET.src;tablet.alt='';
  const screen=el('div','s2-screen',SCREEN);
  screen.style.transform=quadTransform(TABLET_SCREEN.w,TABLET_SCREEN.h,TABLET.screen);
  stage.append(tablet,clipToTablet(screen));
  // The alert card lies on the screen's plane, beside the tablet.
  const pop=el('div','s2-pop','<i class="s2-pop__icon"></i><div><p class="s2-pop__title">Paper low</p><p class="s2-mono s2-pop__where">Shop 14 · T-03</p></div>');
  const plane=el('div','s2-plane');plane.style.transform=quadTransform(TABLET_SCREEN.w,TABLET_SCREEN.h,TABLET.screen);
  const cards=el('div','s2-cards');cards.append(pop);plane.append(cards);stage.append(plane);art.append(stage);
  fitStage(art,stage,TABLET.w,box=>Math.min(box.width,TABLET_WIDTH)/TABLET.w);

  const $=<T extends Element=HTMLElement>(selector:string)=>screen.querySelector<T>(selector) as T;
  const clock=$('.s2-clock'),online=$('.s2-online'),open=$('.s2-open'),openNote=$('.s2-open-note'),dots=[...screen.querySelectorAll<HTMLElement>('.s2-dots i')];
  const pct=$('.s2-pct'),state=$('.s2-upd-state'),version=$('.s2-ver'),meter=$('.s2-meter--upd i'),rows=[...screen.querySelectorAll<HTMLElement>('.s2-row[data-row]')],feed=$('.s2-feed__list');
  const popTitle=pop.querySelector<HTMLElement>('.s2-pop__title')!,popWhere=pop.querySelector<HTMLElement>('.s2-pop__where')!;
  let terminals=1286,alerts=0;
  const setAlerts=(n:number)=>{alerts=n;open.textContent=String(n);openNote.textContent=n?'Needs attention':'All clear';open.closest('.s2-kpi')!.classList.toggle('is-alert',n>0);};
  const tickClock=()=>{clock.textContent=new Date(Date.UTC(2026,11,20,18,42,7)+(performance.now()|0)).toISOString().slice(11,19);};
  const post=(level:string,title:string,where:string)=>{
    const item=el('li','s2-alert',`<i class="s2-alert__dot"></i><div><p class="s2-alert__title">${title}</p><p class="s2-mono s2-dim">${where}</p></div><span class="s2-mono s2-dim s2-alert__time">now</span>`);
    item.dataset.level=level;feed.prepend(item);requestAnimationFrame(()=>item.classList.add('is-in'));
    while(feed.children.length>5)feed.lastElementChild!.remove();
    return item;
  };
  [['Update deployed','Shop 05 · T-02','4m'],['Resolved · Paper low','Shop 26 · T-03','9m'],['Back online','Shop 40 · T-01','14m']].reverse().forEach(([title,where,time])=>{
    const item=post('ok',title,where);item.querySelector('.s2-alert__time')!.textContent=time;item.classList.add('is-in','is-old');
  });
  if(calm){
    tickClock();pct.textContent='100%';meter.style.width='100%';state.textContent='Deployed';screen.classList.add('is-deployed');
    rows.forEach(row=>row.querySelector('.s2-rowver')!.textContent='v4.3');art.classList.add('is-ready');
    return;
  }
  art.classList.add('is-ready');tickClock();setInterval(tickClock,1000);
  const blink=()=>dots.forEach(dot=>dot.classList.toggle('is-on',Math.random()<.85));
  setInterval(()=>{terminals=Math.max(1284,Math.min(1290,terminals+(Math.random()<.5?-1:1)));online.textContent=count(terminals);blink();},2000);blink();

  // Software update: the meter fills over 7s (ease in-out) and the rows switch to the new version as it passes them.
  (async()=>{
    await wait(900);
    for(let n=0;;n++){
      const to=VERSIONS[n%VERSIONS.length],from=n?VERSIONS[(n-1)%VERSIONS.length]:'v4.2';
      version.textContent=to;state.textContent='Deploying';screen.classList.remove('is-deployed');
      rows.forEach(row=>{row.querySelector('.s2-rowver')!.textContent=from;});
      const start=performance.now();let done=0;
      await new Promise<void>(resolve=>{
        const step=(now:number)=>{
          const t=Math.min(1,(now-start)/7000),eased=t<.5?2*t*t:1-(-2*t+2)**2/2;
          meter.style.width=`${eased*100}%`;pct.textContent=`${Math.round(eased*100)}%`;
          for(const reach=Math.floor(eased*rows.length);done<reach;done++){
            const cell=rows[done].querySelector<HTMLElement>('.s2-rowver')!;
            cell.textContent=to;cell.classList.remove('is-flip');void cell.offsetWidth;cell.classList.add('is-flip');
          }
          if(t<1)requestAnimationFrame(step);else resolve();
        };
        requestAnimationFrame(step);
      });
      state.textContent='Deployed';screen.classList.add('is-deployed');await wait(3000);
    }
  })();
  // Alerts: one of the first five rows raises an alert, the card shows it, then it resolves.
  (async()=>{
    await wait(2600);
    let last=-1;
    for(let n=0;;n++){
      let i=Math.floor(Math.random()*5);if(i===last)i=(i+1)%5;last=i;
      const row=rows[i],alert=ALERTS[n%ALERTS.length],where=`${ROWS[i].shop} · ${ROWS[i].id}`,pill=row.querySelector<HTMLElement>('.s2-pill')!;
      row.dataset.level=alert.level;pill.dataset.level=alert.level;pill.textContent=alert.short;
      const item=post(alert.level,alert.text,where);
      setAlerts(alerts+1);pop.dataset.level=alert.level;popTitle.textContent=alert.text;popWhere.textContent=where;pop.classList.add('is-on');
      await wait(3600);
      row.dataset.level='ok';pill.dataset.level='ok';pill.textContent='Online';item.dataset.level='ok';
      item.querySelector('.s2-alert__title')!.textContent=alert.level==='fault'?'Back online':`Resolved · ${alert.text}`;
      setAlerts(Math.max(0,alerts-1));pop.dataset.level='ok';popTitle.textContent=alert.level==='fault'?'Back online':'Resolved';
      await wait(1800);pop.classList.remove('is-on');setTimeout(()=>{delete row.dataset.level;},600);
      await wait(2600);
    }
  })();
}
