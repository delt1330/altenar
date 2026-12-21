// Hero scene of the AGP page, 1:1 from Boris's prototype «Front-End API · hero», variant iGaming v3 (21.12): the tablet
// with an iGaming back office drawn in code (player, KPIs, live activity, betting trends) and three cards around it:
// Payment approval, KYC checklist, Revenue. Activity comes in every 2.2s, the trend bars move, deposits tick; the KYC
// checks fill in one by one, Continue is pressed, the payment turns Approved and the revenue line redraws, then again.
// Demo data: player, amounts and the chart are illustrative. With reduced motion the scene stands in its approved state.
import './hero-scene.css';
import {el,wait,reduced,sceneBox,quadTransform,TABLET,TABLET_SCREEN,TABLET_WIDTH,clipToTablet,fitStage} from '../product/hero-scene';

const FEED=[['Football','Single bet','$25.00'],['Slots','Spin','$2.00'],['Deposit','Card','$50.00'],['Tennis','Live bet','$12.50'],
  ['Roulette','Bet','$10.00'],['Basketball','Accumulator','$8.00'],['Withdrawal','Bank transfer','$120.00'],['Blackjack','Hand','$15.00']];
const CHECKS=['ID document','Proof of address','Selfie check','Source of funds','AML screening'];
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'];
const REVENUE=[400,560,520,880,700,960,820,1240,1080];
const money=(n:number)=>`$${n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;

const SCREEN=`
<aside class="g3-side"><i class="g3-logo"></i><i class="is-on"></i><i></i><i></i><i></i></aside>
<div class="g3-body">
  <header class="g3-top"><p class="g3-title">iGaming back office</p><div class="g3-top__right"><span class="g3-search">Search players</span><span class="g3-bell"><i></i></span><span class="g3-avatar"></span></div></header>
  <section class="g3-player"><span class="g3-player__pic"></span><div><p class="g3-mono">ID 222534563</p><p class="g3-player__name">Jordan Lee</p></div>
    <span class="g3-tag">VIP</span><span class="g3-tag g3-tag--ok">KYC verified</span></section>
  <section class="g3-kpis">
    <div class="g3-kpi"><p class="g3-dim">Deposits</p><p class="g3-kpi__v"><b class="g3-dep">$180.00</b></p><span class="g3-delta is-up">+10.0%</span></div>
    <div class="g3-kpi"><p class="g3-dim">Bonus balance</p><p class="g3-kpi__v"><b>$25.00</b></p><span class="g3-delta is-up">+50.0%</span></div>
    <div class="g3-kpi"><p class="g3-dim">Casino balance</p><p class="g3-kpi__v"><b class="g3-cas">$30.00</b></p><span class="g3-delta is-down">\u221212.0%</span></div>
  </section>
  <section class="g3-main">
    <div class="g3-panel g3-feed"><p class="g3-panel__head">Live activity <span class="g3-dim">Recent</span></p><ul class="g3-feed__list"></ul></div>
    <div class="g3-panel g3-trends"><p class="g3-panel__head">Betting trends <span class="g3-legend"><i></i>Sportsbook<i class="g3-legend--c"></i>Casino</span></p>
      <div class="g3-bars">${Array.from({length:12},()=>'<div class="g3-bar"><i></i><i></i></div>').join('')}</div></div>
  </section>
</div>
<i class="g3-glare" aria-hidden="true"></i>`;

export function mountAgpScene(){
  const art=sceneBox('agp');if(!art)return;
  art.dataset.g3='';
  const calm=reduced(),stage=el('div','s2-stage'),tablet=el('img','s2-tablet');
  tablet.src=TABLET.src;tablet.alt='';
  const screen=el('div','g3-screen',SCREEN);
  screen.style.transform=quadTransform(TABLET_SCREEN.w,TABLET_SCREEN.h,TABLET.screen);
  // The cards lie on the screen's plane and run past its edges.
  const plane=el('div','g3-plane');plane.style.transform=quadTransform(TABLET_SCREEN.w,TABLET_SCREEN.h,TABLET.screen);
  const cards=el('div','g3-cards');plane.append(cards);stage.append(tablet,clipToTablet(screen),plane);
  const pay=el('div','g3-card g3-card--pay',`<span class="g3-card__icon"></span><p class="g3-card__title">Payment approval</p>
    <span class="g3-pill" data-state="pending">Pending</span>
    <div class="g3-pay__rows"><div><p class="g3-dim">Withdrawal</p><p class="g3-pay__v">$190.00</p></div><div><p class="g3-dim">Method</p><p class="g3-pay__v">Card</p></div></div>
    <span class="g3-btn">Continue</span>`);
  const kyc=el('div','g3-card g3-card--kyc',`<p class="g3-card__title">KYC checklist</p><ul>${CHECKS.map(check=>`<li><span>${check}</span><i class="g3-check"></i></li>`).join('')}</ul>`);
  const step=300/(REVENUE.length-1),line=REVENUE.map((value,i)=>`${i?'L':'M'}${(i*step).toFixed(1)} ${(110-value/1400*110).toFixed(1)}`).join('');
  const revenue=el('div','g3-card g3-card--rev',`<p class="g3-card__title">Revenue <span class="g3-delta is-up">+18.4%</span></p>
    <svg viewBox="0 0 300 110" class="g3-chart" preserveAspectRatio="none"><defs><linearGradient id="g3-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0bdaff" stop-opacity=".35"/><stop offset="1" stop-color="#018dff" stop-opacity="0"/></linearGradient></defs>
      ${[0,1,2,3].map(i=>`<line x1="0" x2="300" y1="${(i*110/3).toFixed(1)}" y2="${(i*110/3).toFixed(1)}"/>`).join('')}
      <path class="g3-chart__area" d="${line}L300 110L0 110Z"/><path class="g3-chart__line" d="${line}" pathLength="1"/></svg>
    <p class="g3-months">${MONTHS.map(month=>`<span>${month}</span>`).join('')}</p>`);
  cards.append(pay,kyc,revenue);art.append(stage);
  fitStage(art,stage,TABLET.w,box=>Math.min(box.width,TABLET_WIDTH)/TABLET.w);

  const $=<T extends Element=HTMLElement>(selector:string,root:Element=screen)=>root.querySelector<T>(selector) as T;
  const feed=$('.g3-feed__list'),bars=[...screen.querySelectorAll<HTMLElement>('.g3-bar')],pill=$('.g3-pill',pay),button=$('.g3-btn',pay);
  const checks=[...kyc.querySelectorAll<HTMLElement>('li')],chart=$<SVGPathElement>('.g3-chart__line',revenue),deposits=$('.g3-dep'),casino=$('.g3-cas');
  let deposited=180,balance=30,next=0;
  const post=(animate=true)=>{
    const [title,kind,amount]=FEED[next++%FEED.length];
    const row=el('li','g3-row',`<span class="g3-row__ic"></span><div><p>${title}</p><p class="g3-dim">${kind} · now</p></div><b>${amount}</b>`);
    feed.prepend(row);
    if(animate)requestAnimationFrame(()=>row.classList.add('is-in'));else row.classList.add('is-in');
    feed.querySelectorAll('.g3-row .g3-dim').forEach((time,i)=>{if(i)time.textContent=`${time.textContent!.split(' · ')[0]} · ${i*12}s`;});
    while(feed.children.length>5)feed.lastElementChild!.remove();
  };
  const shuffleBars=()=>bars.forEach(bar=>{
    const [sportsbook,casinoBar]=bar.children as unknown as HTMLElement[];
    sportsbook.style.height=`${25+Math.random()*70}%`;casinoBar.style.height=`${20+Math.random()*60}%`;
  });
  for(let i=0;i<5;i++)post(false);
  shuffleBars();
  if(calm){
    pill.dataset.state='approved';pill.textContent='Approved';checks.forEach(check=>check.classList.add('is-on'));
    chart.style.strokeDashoffset='0';art.classList.add('is-ready');
    return;
  }
  art.classList.add('is-ready');
  setInterval(()=>post(),2200);
  setInterval(shuffleBars,1800);
  setInterval(()=>{
    deposited+=Math.round(Math.random()*40)+10;balance=Math.max(5,balance+(Math.random()<.5?-5:5));
    deposits.textContent=money(deposited);casino.textContent=money(balance);
    [deposits,casino].forEach(value=>{value.classList.remove('is-tick');void value.offsetWidth;value.classList.add('is-tick');});
  },3000);
  (async()=>{
    await wait(1000);
    for(;;){
      checks.forEach(check=>check.classList.remove('is-on'));
      for(const check of checks){await wait(380);check.classList.add('is-on');}
      await wait(400);button.classList.add('is-press');
      await wait(250);button.classList.remove('is-press');
      pill.dataset.state='approved';pill.textContent='Approved';
      chart.classList.remove('is-draw');chart.getBoundingClientRect();chart.classList.add('is-draw');
      await wait(3600);
      pill.dataset.state='pending';pill.textContent='Pending';
      await wait(1200);
    }
  })();
}
