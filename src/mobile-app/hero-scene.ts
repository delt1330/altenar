// Hero scene of the Mobile App page, 1:1 from Boris's prototype «Front-End API · hero», variant Mobile app (21.12): the
// two phone renders with a sportsbook app drawn in code on each screen (iOS behind, Android in front). Odds tick, picks
// go into the bet slip, the brands change in turn (four demo skins) and push notifications drop in. Demo data: teams,
// odds and amounts are illustrative. With reduced motion the screens stand still.
import './hero-scene.css';
import {el,wait,reduced,sceneBox,quadTransform,fitStage,type Quad} from '../product/hero-scene';

const STAGE={w:1348,h:1578},SCREEN={w:390,h:844};
const QUADS:Record<'back'|'front',Quad>={
  back:[[57.27,24.8],[567.13,69.49],[750.86,1266.33],[232.09,1308.16]],
  front:[[725.71,223.79],[1220.5,212.42],[969.05,1541.76],[479.39,1448.05]],
};
const SKINS=[{id:'nova',brand:'NOVABET',mode:'dark'},{id:'kick',brand:'KICKLINE',mode:'light'},{id:'ember',brand:'EMBER',mode:'dark'},{id:'fern',brand:'FERNPLAY',mode:'dark'}];
type Skin=typeof SKINS[number];
const MATCHES=[{a:'Team A',b:'Team B',time:'Today 20:45',odds:[2.1,3.4,3.25]},{a:'Team C',b:'Team D',time:'Today 21:00',odds:[1.85,3.6,4.1]},{a:'Team E',b:'Team F',time:'Tomorrow 18:30',odds:[2.45,3.2,2.8]}];
const PUSHES=['Live now: Team A vs Team B','Odds boost on tonight\u2019s match','Your bet won: +$48.20'];
const odd=(n:number)=>n.toFixed(2);

type OS='ios'|'android';
function statusBar(os:OS){
  const icons='<span class="nma-sb__icons"><i class="nma-ic-signal"></i><i class="nma-ic-wifi"></i><i class="nma-ic-battery"></i></span>';
  return os==='ios'
    ?`<div class="nma-sb nma-sb--ios"><span class="nma-sb__time">9:41</span><i class="nma-island"></i>${icons}</div>`
    :`<div class="nma-sb nma-sb--android"><span class="nma-sb__time">12:30</span><i class="nma-punch"></i>${icons}</div>`;
}
function app(os:OS,skin:Skin){
  return `${statusBar(os)}
  <header class="nma-head"><b class="nma-brand">${skin.brand}</b><span class="nma-balance">$240.50</span></header>
  <nav class="nma-chips"><span class="is-on">Live</span><span>Football</span><span>Tennis</span><span>Basketball</span></nav>
  <section class="nma-live">
    <div class="nma-live__top"><span class="nma-badge"><i></i>Live 67\u2019</span><span class="nma-dim">Premier division</span></div>
    <div class="nma-live__teams"><span>Team A</span><b>1 : 0</b><span>Team B</span></div>
    <div class="nma-odds">${([['1',1.72],['X',3.9],['2',4.6]] as const).map(([pick,value])=>`<button class="nma-odd"><span>${pick}</span><b>${odd(value)}</b></button>`).join('')}</div>
  </section>
  <p class="nma-section">Upcoming</p>
  <section class="nma-list">${MATCHES.map(match=>`<div class="nma-row"><div><p class="nma-row__teams">${match.a} \u2013 ${match.b}</p><p class="nma-dim">${match.time}</p></div>
    <div class="nma-odds nma-odds--sm">${match.odds.map(value=>`<button class="nma-odd"><b>${odd(value)}</b></button>`).join('')}</div></div>`).join('')}</section>
  <div class="nma-slip"><span>Bet slip · <b class="nma-slip__n">2</b></span><span>Win <b class="nma-slip__win">$48.20</b></span></div>
  <nav class="nma-tabs"><i class="is-on"></i><i></i><i></i><i></i></nav>`;
}

export function mountMobileScene(){
  const art=sceneBox('mobile');if(!art)return;
  art.dataset.nma='';
  const calm=reduced(),stage=el('div','nma-stage'),phones=el('img','nma-phones'),front=el('img','nma-front');
  phones.src='/mobile-app/hero-phones.webp';phones.alt='';
  front.src='/mobile-app/hero-front.webp';front.alt='';
  const phone=(os:OS,quad:Quad,skin:number)=>{
    const host=el('div',`nma-screen nma-screen--${os}`);
    host.style.transform=quadTransform(SCREEN.w,SCREEN.h,quad);
    const layer=el('div',`nma-app nma-skin--${SKINS[skin].id} is-in`,app(os,SKINS[skin]));
    const push=el('div','nma-push','<i class="nma-push__icon"></i><div><p class="nma-push__app"></p><p class="nma-push__text"></p></div>');
    host.append(layer,push);
    return {host,os,skin,layer,push};
  };
  // Back to front: the phones render, the iPhone's screen, the Android phone's body, its screen.
  const ios=phone('ios',QUADS.back,0),android=phone('android',QUADS.front,1);
  stage.append(phones,ios.host,front,android.host);art.append(stage);
  fitStage(art,stage,STAGE.w,box=>Math.min(box.width/STAGE.w,box.height/STAGE.h));
  art.classList.add('is-ready');
  if(calm)return;
  // Odds tick up or down on both phones.
  setInterval(()=>{
    for(const device of [ios,android]){
      const values=[...device.layer.querySelectorAll<HTMLElement>('.nma-odd b')],value=values[Math.floor(Math.random()*values.length)];
      if(!value)continue;
      const up=Math.random()<.5;
      value.textContent=odd(Math.max(1.05,+value.textContent!+(up?.05:-.05)));
      const button=value.closest('.nma-odd')!;
      button.classList.remove('is-up','is-down');void (button as HTMLElement).offsetWidth;button.classList.add(up?'is-up':'is-down');
    }
  },900);
  // A pick goes into the bet slip on one of the phones.
  setInterval(()=>{
    const device=Math.random()<.5?ios:android,picks=[...device.layer.querySelectorAll('.nma-list .nma-odd')];
    picks.forEach(pick=>pick.classList.remove('is-picked'));picks[Math.floor(Math.random()*picks.length)]?.classList.add('is-picked');
    const count=device.layer.querySelector('.nma-slip__n')!,win=device.layer.querySelector('.nma-slip__win')!,slip=device.layer.querySelector<HTMLElement>('.nma-slip')!;
    count.textContent=String(2+Math.floor(Math.random()*3));win.textContent=`$${(30+Math.random()*60).toFixed(2)}`;
    slip.classList.remove('is-bump');void slip.offsetWidth;slip.classList.add('is-bump');
  },2600);
  // The brands change in turn, the new skin fading in over the old one.
  const reskin=(device:typeof ios)=>{
    device.skin=(device.skin+2)%SKINS.length;
    const layer=el('div',`nma-app nma-skin--${SKINS[device.skin].id}`,app(device.os,SKINS[device.skin]));
    device.host.insertBefore(layer,device.push);requestAnimationFrame(()=>layer.classList.add('is-in'));
    const old=device.layer;device.layer=layer;setTimeout(()=>old.remove(),900);
  };
  const notify=async(device:typeof ios,text:string)=>{
    device.push.querySelector('.nma-push__app')!.textContent=SKINS[device.skin].brand;
    device.push.querySelector('.nma-push__text')!.textContent=text;
    device.push.classList.add('is-on');await wait(2600);device.push.classList.remove('is-on');
  };
  (async()=>{
    await wait(2200);
    for(let n=0;;n++){
      reskin(n%2?android:ios);
      await wait(2000);
      if(n%2===0)notify(n%4===0?android:ios,PUSHES[n/2%PUSHES.length]);
      await wait(2400);
    }
  })();
}
