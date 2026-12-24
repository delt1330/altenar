// Local market as a scroll scene (LeadCards with the globe, Sportsbook and Retail; the prototype «Local advantage», variant Swap;
// Boris 24.12). The screen is pinned (kit.css, .pp-leads__pin) and one progress, in viewport heights, drives it both ways: the globe
// rises to the menu, grows and turns while the heading leaves, the first card comes up over it, then every next card takes its
// place. Desktop only; on a low screen and with reduced motion the cards stand in a column.
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const part=(x:number,from:number,to:number)=>clamp((x-from)/(to-from));
const out=(x:number)=>1-(1-x)**3;
const inOut=(x:number)=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;

// The timeline, in viewport heights before PACE: the first card enters, then a swap every EVERY, each SWAP long, and the last
// card holds for HOLD. PEEK: how far a covered card looks out above the next one, px.
const PACE=.86,FIRST=.36,SWAPS=1.68,SWAP=.62,EVERY=1.27,HOLD=.65,PEEK=24;
const TURN=38; // degrees of the globe per viewport height

declare global{interface Window{altenarGlobe?:{angle:number}}}

export function mountLeadScene(section:HTMLElement){
  const scene=section.querySelector<HTMLElement>('.pp-leads__scene'),head=section.querySelector<HTMLElement>('.tp-section-head'),globe=section.querySelector<HTMLElement>('.pp-leads__globe');
  const cards=[...section.querySelectorAll<HTMLElement>('.pp-lead')],count=cards.length;
  if(!scene||!head||!globe||!count)return;
  const parts=cards.map(card=>[...card.querySelectorAll<HTMLElement>('h3,.pp-lead__intro p,.pp-lead__tiles li')]);
  const swapAt=(i:number)=>SWAPS+(i-1)*EVERY;
  const length=((count>1?swapAt(count-1)+SWAP:1)+HOLD)*PACE;
  const fits=matchMedia('(min-width:1024px) and (min-height:680px) and (prefers-reduced-motion:no-preference)');
  const set=(el:HTMLElement,name:string,value:string)=>el.style.setProperty(name,value);
  let on=false,frame=0,now=0,screen=0,height=0,slot=0,globeFrom=0,globeTo=0,turned:number|undefined;

  const measure=()=>{
    screen=innerHeight;
    cards.forEach(card=>card.style.removeProperty('--ls-h'));
    height=Math.max(...cards.map(card=>card.offsetHeight));
    cards.forEach(card=>set(card,'--ls-h',`${height}px`));
    const nav=document.querySelector<HTMLElement>('[data-name^="navbar"]'),menu=nav?nav.offsetTop+nav.offsetHeight:98;
    const room=screen-110-menu,top=menu+Math.max(24,(screen-menu)*.07); // 110: the contact dock
    set(section,'--ls-head',`${top}px`);set(section,'--ls-length',String(length));
    globeFrom=top+head.offsetHeight+40;globeTo=menu+20;
    slot=menu+Math.max(PEEK*(count-1)+16,(room-height)*.7);
    set(section,'--ls-slot',`${slot}px`);
  };
  const draw=()=>{
    const at=now/PACE,leave=inOut(part(at,.22,.72)),rise=inOut(part(at,.22,1));
    set(section,'--ls-head-o',(1-leave).toFixed(4));set(section,'--ls-head-y',`${(-110*leave).toFixed(1)}px`);
    set(section,'--ls-globe-y',`${mix(globeFrom,globeTo,rise).toFixed(1)}px`);set(section,'--ls-globe-s',mix(1,1.14,rise).toFixed(4));
    set(section,'--ls-fade',`${mix(globe.offsetHeight,Math.min(globe.offsetHeight,(slot+height*.8-globeTo)/1.14),rise).toFixed(1)}px`);
    const below=screen-slot+40,entered=cards.map((_,i)=>out(i?part(at,swapAt(i),swapAt(i)+SWAP):part(at,FIRST,1)));
    cards.forEach((card,i)=>{
      const next=entered[i+1]??0,over=entered.slice(i+1).reduce((sum,t)=>sum+t,0);
      set(card,'--ls-y',`${(below*(1-entered[i])-PEEK*over).toFixed(1)}px`);
      set(card,'--ls-s',(1-.06*over).toFixed(4));set(card,'--ls-content',clamp(1-next*1.7).toFixed(4));
      card.style.pointerEvents=next>.5?'none':'';
      const start=i?swapAt(i)+.12:.52;
      parts[i].forEach((el,n)=>{const from=start+(n<2?n*.05:.1+(n-2)*.11);set(el,'--ls-in',out(part(at,from,from+.34)).toFixed(4));});
    });
    const live=window.altenarGlobe,turn=now*TURN;
    if(live&&turned!==undefined&&turn!==turned)live.angle=(live.angle+turn-turned+360)%360;
    turned=turn;
  };
  const target=()=>Math.max(0,Math.min(length,-scene.getBoundingClientRect().top/screen));
  const tick=()=>{
    const goal=target(),rest=goal-now;
    now=Math.abs(rest)<6e-4?goal:now+rest*.16;draw();
    frame=now===goal?0:requestAnimationFrame(tick);
  };
  const schedule=()=>{if(on&&!frame)frame=requestAnimationFrame(tick);};
  const setup=()=>{
    on=fits.matches;section.toggleAttribute('data-scene-on',on);
    if(!on){cards.forEach(card=>{card.style.pointerEvents='';});return;}
    measure();now=target();draw();
  };
  // Keyboard: focus on a tile's link brings its card.
  cards.forEach((card,i)=>card.addEventListener('focusin',event=>{
    if(!on||!(event.target as HTMLElement).matches(':focus-visible'))return;
    scrollTo({top:scrollY+scene.getBoundingClientRect().top+(i?swapAt(i)+1.02:1.3)*PACE*screen});
  }));
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',setup);
  fits.addEventListener('change',setup);document.fonts?.ready.then(setup);addEventListener('load',setup);
  setup();
}
