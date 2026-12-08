import './sportsbook-glows.css';
import './code-glow.css';

// Floor glows under the Technology and Features Overview cards. The glow layer lives in <body> right before
// #glow-background (the dynamic gradient), so the gradient paints above the glows and the cards above both.
// Each glow is centred on the bottom edge of its card; positions follow layout changes.
// needShell:false (product pages without Features Overview) mounts the Technology glow alone.
type Target={glow:HTMLElement;bottom:()=>number|null};

export function mountSectionGlows({needShell=true}:{needShell?:boolean}={}){
  const background=document.getElementById('glow-background');
  const platform=document.querySelector<HTMLElement>('.tp-platform'),shell=document.querySelector<HTMLElement>('.tp-feature-shell');
  if(!background||!platform||(needShell&&!shell))return false;
  const layer=document.createElement('div');layer.className='tp-section-glows';layer.setAttribute('aria-hidden','true');
  background.before(layer);
  const make=()=>{const glow=document.createElement('div');glow.className='tp-section-glow';layer.append(glow);return glow;};
  // Layout position, not the drawn one: a card still rising in its entrance (translate) would put the glow too low.
  const pageY=(el:HTMLElement)=>{let y=el.offsetHeight;for(let n:HTMLElement|null=el;n;n=n.offsetParent as HTMLElement|null)y+=n.offsetTop;return y;};
  const targets:Target[]=[
    // The Technology card is the section's ::before; its bottom inset comes from the stylesheet.
    {glow:make(),bottom:()=>platform.isConnected?pageY(platform)-(parseFloat(getComputedStyle(platform,'::before').bottom)||0):null},
    ...(shell?[{glow:make(),bottom:()=>shell.isConnected?pageY(shell):null}]:[]),
  ];
  let frame=0;
  const place=()=>{frame=0;targets.forEach(({glow,bottom})=>{const y=bottom();glow.hidden=y===null;if(y!==null)glow.style.top=`${Math.round(y)}px`;});};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(place);};
  const sizes=new ResizeObserver(schedule);
  [document.body,platform,shell].forEach(el=>el&&sizes.observe(el));
  const main=document.querySelector('.tp-main');if(main)sizes.observe(main);
  window.addEventListener('resize',schedule);
  document.fonts.ready.then(schedule);
  place();
  return true;
}
