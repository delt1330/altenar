// Hero scenes drawn in code over device renders, 1:1 from Boris's prototype «Front-End API · hero» (claude.ai artifact,
// 21.12): what the four scenes share. Each page builds its own scene in src/<page>/hero-scene.ts on the box Hero renders
// for scene="…" (blocks.tsx); hero-scene.css places the box. Screens are drawn flat at their own size and mapped onto the
// device's screen corners with a matrix3d, so their text stays sharp.
import './hero-scene.css';

export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
export function el<K extends keyof HTMLElementTagNameMap>(tag:K,className:string,html=''){
  const node=document.createElement(tag);node.className=className;if(html)node.innerHTML=html;return node;
}
export type Quad=[number,number][];

/** CSS matrix3d that maps a w × h box onto a quad (corners from top left, clockwise), by solving the homography. */
export function quadTransform(w:number,h:number,to:Quad){
  const from=[[0,0],[w,0],[w,h],[0,h]],rows:number[][]=[],rhs:number[]=[];
  for(let i=0;i<4;i++){
    const [x,y]=from[i],[u,v]=to[i];
    rows.push([x,y,1,0,0,0,-u*x,-u*y]);rhs.push(u);
    rows.push([0,0,0,x,y,1,-v*x,-v*y]);rhs.push(v);
  }
  for(let col=0;col<8;col++){
    let pivot=col;
    for(let r=col+1;r<8;r++)if(Math.abs(rows[r][col])>Math.abs(rows[pivot][col]))pivot=r;
    [rows[col],rows[pivot]]=[rows[pivot],rows[col]];[rhs[col],rhs[pivot]]=[rhs[pivot],rhs[col]];
    for(let r=0;r<8;r++){
      if(r===col)continue;
      const f=rows[r][col]/rows[col][col];
      for(let c=col;c<8;c++)rows[r][c]-=f*rows[col][c];
      rhs[r]-=f*rhs[col];
    }
  }
  const [a,b,c,d,e,f,g,k]=rhs.map((value,i)=>value/rows[i][i]);
  return `matrix3d(${[a,d,0,g,b,e,0,k,0,0,1,0,c,f,0,1].map(n=>+n.toFixed(8)).join(',')})`;
}

/** Tablet render (SSBT, AGP): 1512 × 1299, its screen corners and the mask that clips the screen to the glass. */
export const TABLET={
  src:'/shared/hero/tablet.webp',mask:'/shared/hero/tablet-screen-mask.png',w:1512,h:1299,
  screen:[[90.25,70.52],[1327.56,199.52],[1464.38,1106.27],[209.89,1216.39]] as Quad,
};
/** The flat size the tablet screens are drawn at, and the tablet's width in the hero. */
export const TABLET_SCREEN={w:960,h:720},TABLET_WIDTH=660;

/** Wraps a tablet screen in the layer clipped by the tablet's screen mask. */
export function clipToTablet(screen:HTMLElement){
  const clip=el('div','s2-clip');clip.style.setProperty('--s2-mask',`url("${TABLET.mask}")`);clip.append(screen);return clip;
}

/** Keeps a stage of `width` px scaled into the art box and centred; `scale` gives the factor for the box. */
export function fitStage(art:HTMLElement,stage:HTMLElement,width:number,scale:(box:DOMRect)=>number){
  const fit=()=>{
    const box=art.getBoundingClientRect();if(!box.width)return;
    const k=scale(box);stage.style.transform=`translate(${(box.width-width*k)/2}px,0px) scale(${k})`;
  };
  fit();new ResizeObserver(fit).observe(art);
}

/** The art box floats 14px up and down (hero-scene.css) and grows by 3% over the first 900px scrolled. */
export function floatArt(hero:HTMLElement,art:HTMLElement){
  if(reduced())return;
  art.classList.add('pp-scene-float');
  let frame=0;
  const tick=()=>{
    frame=0;
    const box=hero.getBoundingClientRect();if(box.bottom<0)return;
    art.style.scale=(1+Math.min(Math.max(0,-box.top),900)/900*.03).toFixed(4);
  };
  addEventListener('scroll',()=>{frame||=requestAnimationFrame(tick);},{passive:true});tick();
}

/** The scene box Hero renders for scene="…", with the float started; null when the page has none. */
export function sceneBox(name:string){
  const art=document.querySelector<HTMLElement>(`.tp-hero .tp-hero-art[data-scene="${name}"]`);
  if(art)floatArt(art.closest<HTMLElement>('.tp-hero')!,art);
  return art;
}
