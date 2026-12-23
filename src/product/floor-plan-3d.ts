// The hall in 3D (FloorPlan, events.tsx; Figma section-floor-plan 10416:39887). A real scene drawn on a 2D canvas, no 3D
// library: the plan's own SVG is read, its blocks are raised, and an orthographic camera looks at them. The flat view is the
// same scene seen from above (tilt 90°, turn 0), so the switch is one smooth camera move, never a swap of pictures (Boris, 23.12).
// The SVG marks its parts: [data-hall] the walls, [data-walkway] the blocks outside the hall and [data-way] the route,
// both hidden on the flat plan, [data-stand] our stand and its number; the other white shapes are blocks. A block
// with [data-label] is a named zone (WC, food, stage, lounge): tinted blue, its name written on the roof ("|" breaks the line).
// Light on purpose: every block has one height, so tops never hide each other and all are filled in one go — about a dozen
// fills a frame. Frames run only while the block is on screen.
type Point=[number,number];
type Zone={shape:Point[];lines:string[]};
type Scene={width:number;height:number;blocks:Point[][];zones:Zone[];hall:Point[];way:Point[];stand:Point[];number:string};
export type FloorPlan3D={show:(raised:boolean)=>void;dispose:()=>void};

const TURN=41*Math.PI/180,TILT=35.26*Math.PI/180,FLAT=Math.PI/2;
const BLOCK=13,WALL=11,WAY=BLOCK+1.5,DECK=BLOCK+5,ROOF=43; // heights, in plan units
const FLAT_FIT=1120/1200,RAISED_FIT=.98; // pixels in a plan unit for every 1200px of the canvas' width × width/plan width
const MOVE=1100,LAP=4200;
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v)),mix=(a:number,b:number,k:number)=>a+(b-a)*k;
const ease=(k:number)=>k*k*k*(k*(k*6-15)+10); // no speed and no jolt at either end

/** M L H V C Z in absolute coordinates, as Figma exports; curves become short lines. */
function points(d:string){
  const out:Point[]=[];let x=0,y=0;
  for(const [,cmd,rest] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)){
    const n=(rest.match(/-?\d*\.?\d+/g)??[]).map(Number);
    if(cmd==='H')for(const v of n)out.push([x=v,y]);
    else if(cmd==='V')for(const v of n)out.push([x,y=v]);
    else if(cmd==='C')for(let i=0;i<n.length;i+=6){
      const [x1,y1,x2,y2,x3,y3]=n.slice(i,i+6);
      for(let s=1;s<=10;s++){const t=s/10,u=1-t;out.push([u**3*x+3*u*u*t*x1+3*u*t*t*x2+t**3*x3,u**3*y+3*u*u*t*y1+3*u*t*t*y2+t**3*y3]);}
      x=x3;y=y3;
    }else for(let i=0;i<n.length;i+=2)out.push([x=n[i],y=n[i+1]]);
  }
  return out;
}
async function read(url:string):Promise<Scene>{
  const svg=new DOMParser().parseFromString(await (await fetch(url)).text(),'image/svg+xml').documentElement;
  const shapes=(selector:string)=>[...svg.querySelectorAll(selector)].map(path=>points(path.getAttribute('d')!));
  const [,,width,height]=svg.getAttribute('viewBox')!.split(' ').map(Number);
  return {width,height,blocks:shapes('[data-blocks] path:not([data-label]),[data-walkway] path'),
    zones:[...svg.querySelectorAll('[data-label]')].map(path=>({shape:clockwise(points(path.getAttribute('d')!)),lines:path.getAttribute('data-label')!.split('|')})),
    hall:shapes('[data-hall] path')[0],way:shapes('[data-way]')[0],stand:shapes('[data-stand] path')[0],number:svg.querySelector('[data-stand]')!.getAttribute('data-stand')!};
}
const rect=(x:number,y:number,w:number,h:number):Point[]=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
function rounded(x:number,y:number,w:number,h:number,r:number){
  const out:Point[]=[];
  ([[x+w-r,y+r,-90],[x+w-r,y+h-r,0],[x+r,y+h-r,90],[x+r,y+r,180]] as const).forEach(([cx,cy,from])=>{for(let i=0;i<=5;i++){const a=(from+i*18)*Math.PI/180;out.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}});
  return out;
}
/** Clockwise on screen (y down), so a side faces the camera when its outward normal points to it. */
const clockwise=(p:Point[])=>p.reduce((sum,[x,y],i)=>{const [nx,ny]=p[(i+1)%p.length];return sum+x*ny-nx*y;},0)<0?[...p].reverse():p;

export async function mountFloorPlan3D(canvas:HTMLCanvasElement,plan:string):Promise<FloorPlan3D>{
  const scene=await read(plan),ctx=canvas.getContext('2d')!;
  const blocks=scene.blocks.map(clockwise),corners=rect(0,0,scene.width,scene.height);
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  // The stand: a lit deck, two screens at the back, three posts, a white U of a roof, a desk at the front corner.
  const xs=scene.stand.map(p=>p[0]),ys=scene.stand.map(p=>p[1]),sx=Math.min(...xs),sy=Math.min(...ys)+3,size=Math.max(...xs)-sx;
  const deck=rounded(sx,sy,size,size+4,8);
  const roof=((x,y,w,a):Point[]=>clockwise([[x,y],[x+a,y],[x+a,y+w-a-5],[x+a+5,y+w-a],[x+w-a-5,y+w-a],[x+w-a,y+w-a-5],[x+w-a,y],[x+w,y],[x+w,y+w-9],[x+w-3,y+w-3],[x+w-9,y+w],[x+9,y+w],[x+3,y+w-3],[x,y+w-9]]))(sx+3,sy+3,50,13);
  const posts=[rect(sx+5,sy+5,6,6),rect(sx+44,sy+5,7,12),rect(sx+5,sy+40,12,7)];
  const desk=rounded(sx+43,sy+53,14,9,4);
  const lengths=scene.way.map((p,i)=>i?Math.hypot(p[0]-scene.way[i-1][0],p[1]-scene.way[i-1][1]):0);
  const total=lengths.reduce((a,b)=>a+b,0);

  // raise runs evenly to 0 (from above) or 1 (3D), lift is the same eased: a switch halfway turns back without a jump.
  let raised=true,raise=1,lift=1,last=0;
  let turn=TURN,tilt=TILT,visible=false,frame=0,w=0,h=0,dpr=1;
  // The camera of the frame being drawn.
  let cos=1,sin=0,sinT=1,cosT=0,scale=1,ox=0,oy=0;
  const at=(x:number,y:number,z=0):Point=>[ox+(x*cos-y*sin)*scale,oy+((x*sin+y*cos)*sinT-z*cosT)*scale];
  function aim(){
    lift=ease(raise);const a=turn*lift,t=mix(FLAT,tilt,lift);
    cos=Math.cos(a);sin=Math.sin(a);sinT=Math.sin(t);cosT=Math.cos(t);
    scale=mix(FLAT_FIT,RAISED_FIT,lift)*w/1200*(1120/scene.width);ox=oy=0;
    // Halfway, or turned by hand, the hall stands taller than the canvas: it steps back softly to stay whole.
    const ys=corners.map(([x,y])=>at(x,y)[1]);scale*=(1+((Math.max(...ys)-Math.min(...ys))/(h-16))**16)**(-1/16);
    const c=corners.map(([x,y])=>at(x,y)),mid=(i:0|1)=>(Math.min(...c.map(p=>p[i]))+Math.max(...c.map(p=>p[i])))/2;
    const dx=w/2-mid(0),dy=h/2-mid(1);ox=dx;oy=dy;
  }
  const trace=(shape:Point[],z:number,close=true)=>{shape.forEach(([x,y],i)=>{const p=at(x,y,z);if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});if(close)ctx.closePath();};
  const fill=(paint:string|CanvasGradient)=>{ctx.fillStyle=paint;ctx.fill();};
  const stroke=(paint:string,width:number)=>{ctx.strokeStyle=paint;ctx.lineWidth=width*scale;ctx.stroke();};
  /** Sides that face the camera: those looking down-left (0) and down-right (1) of the screen. */
  function sides(shapes:Point[][],low:number,high:number,paints:[string,string]){
    ([0,1] as const).forEach(side=>{
      ctx.beginPath();
      shapes.forEach(shape=>shape.forEach(([x,y],i)=>{
        const [nx,ny]=shape[(i+1)%shape.length],ex=nx-x,ey=ny-y; // outward normal of a clockwise edge: (ey,-ex)
        if(ey*sin-ex*cos<=1e-6||(ey*cos+ex*sin>0?1:0)!==side)return;
        const a=at(x,y,low),b=at(nx,ny,low),c=at(nx,ny,high),d=at(x,y,high);
        ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
      }));
      fill(paints[side]);
    });
  }
  function rim(shapes:Point[][],z:number,paint:string,width:number){
    ctx.beginPath();
    shapes.forEach(shape=>shape.forEach(([x,y],i)=>{
      const [nx,ny]=shape[(i+1)%shape.length];if((ny-y)*sin-(nx-x)*cos<=1e-6)return;
      const a=at(x,y,z),b=at(nx,ny,z);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
    }));
    stroke(paint,width);
  }
  const box=(shape:Point[],low:number,high:number,top:string,paints:[string,string])=>{sides([shape],low,high,paints);ctx.beginPath();trace(shape,high);fill(top);};
  /** A stretch of the route, in shares of its length. */
  function stretch(a:number,b:number){
    let gone=0,open=false;ctx.beginPath();
    for(let i=1;i<scene.way.length;i++){
      const len=lengths[i],s=clamp((a*total-gone)/len,0,1),e=clamp((b*total-gone)/len,0,1);gone+=len;
      if(e<=s)continue;
      const [x0,y0]=scene.way[i-1],[x1,y1]=scene.way[i],p=at(mix(x0,x1,s),mix(y0,y1,s),WAY),q=at(mix(x0,x1,e),mix(y0,y1,e),WAY);
      if(!open){ctx.moveTo(p[0],p[1]);open=true;}
      ctx.lineTo(q[0],q[1]);
    }
  }
  function draw(now:number){
    aim();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.lineCap='round';ctx.lineJoin='round';
    // Floor of the hall and of the walkway.
    ctx.beginPath();trace(rect(3,3,scene.width-4,scene.height-6),0);fill('rgba(3,7,13,.72)');
    // Blocks: sides, tops lit from the back, the near edge catching light.
    sides(blocks,0,BLOCK,['#0a111b','#0e1826']);
    const back=at(0,0),front=at(scene.width,scene.height),light=ctx.createLinearGradient(back[0],back[1],front[0],front[1]);
    light.addColorStop(0,'#22324b');light.addColorStop(.6,'#1b2838');light.addColorStop(1,'#131d2b');
    ctx.beginPath();blocks.forEach(shape=>trace(shape,BLOCK));fill(light);
    rim(blocks,BLOCK,'rgba(126,170,214,.3)',.9);
    // Named zones: the same height, lit blue.
    const named=scene.zones.map(zone=>zone.shape);
    sides(named,0,BLOCK,['#0d2a4d','#123a68']);
    ctx.beginPath();named.forEach(shape=>trace(shape,BLOCK));fill('#1f5288');stroke('rgba(110,190,255,.55)',1);
    // Glass walls of the hall with a lit top edge.
    const hall=scene.hall;
    ctx.beginPath();for(let i=1;i<hall.length;i++){const a=at(...hall[i-1]),b=at(...hall[i]),c=at(...hall[i],WALL),d=at(...hall[i-1],WALL);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();}
    fill('rgba(24,70,130,.3)');
    ctx.beginPath();trace(hall,0,false);stroke('rgba(60,110,170,.4)',.8);
    ctx.beginPath();trace(hall,WALL,false);stroke('rgba(110,165,215,.7)',1.3);
    // Light of the stand on what is around it.
    const heart=at(sx+size/2,sy+size/2,BLOCK),reach=118*scale;
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(heart[0],heart[1]);ctx.scale(1,mix(1,.62,lift));
    const halo=ctx.createRadialGradient(0,0,0,0,0,reach);halo.addColorStop(0,'rgba(0,150,255,.5)');halo.addColorStop(.45,'rgba(0,120,230,.18)');halo.addColorStop(1,'rgba(0,110,220,0)');
    ctx.fillStyle=halo;ctx.fillRect(-reach,-reach,reach*2,reach*2);ctx.restore();
    names();
    // The way: a soft glow of three strokes, the line, a light running to the stand.
    stretch(0,1);stroke('rgba(8,200,255,.07)',18);stroke('rgba(8,200,255,.12)',9);stroke('rgba(20,215,255,.3)',4.6);stroke('#3fe9ff',2);
    if(!still.matches){const head=(now%LAP)/LAP*1.25;for(let i=0;i<5;i++)if(head-.02*i-.02<1){stretch(clamp(head-.02*(i+1),0,1),clamp(head-.02*i,0,1));stroke(`rgba(235,254,255,${.95-.19*i})`,3.4-.4*i);}}
    stand();tag();
  }
  /** Names lie on the roofs, so they turn with the hall. */
  function names(){
    ctx.save();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    const font=(size:number)=>{ctx.font=`400 ${size}px Inter, Arial, sans-serif`;};
    scene.zones.forEach(({shape,lines})=>{
      const xs=shape.map(p=>p[0]),ys=shape.map(p=>p[1]),[x,y]=at((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,BLOCK),k=dpr*scale;
      ctx.setTransform(k*cos,k*sin*sinT,-k*sin,k*cos*sinT,x*dpr,y*dpr);
      // Larger in 3D, where the roof is seen at an angle; a name never fills more than .86 of its roof.
      let size=mix(12,17,lift);font(size);
      const wide=Math.max(...lines.map(line=>ctx.measureText(line).width)),room=(Math.max(...xs)-Math.min(...xs))*.86;
      if(wide>room)font(size*=room/wide);
      lines.forEach((line,i)=>ctx.fillText(line,0,(i-(lines.length-1)/2)*size*1.3+.5));
    });
    ctx.restore();
  }
  /** The stand's number faces the viewer: over the roof in 3D, beside the stand from above. */
  function tag(){
    const [x,y]=at(sx+size/2,sy+size/2,ROOF),W=48,H=28,left=x-W/2-mix(size/2*scale+W/2+8,0,lift),top=y-H/2-(34*scale+H/2)*lift;
    ctx.beginPath();ctx.roundRect(left,top,W,H,8);const paint=ctx.createLinearGradient(left,top,left+W,top+H);paint.addColorStop(0,'#018dff');paint.addColorStop(1,'#0bdaff');fill(paint);
    ctx.fillStyle='#000';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='400 14px Inter, Arial, sans-serif';ctx.fillText(scene.number,left+W/2,top+H/2+1);
  }
  function stand(){
    const dark:[string,string]=['#070b11','#0d141e'];
    ctx.beginPath();trace(deck,BLOCK-2);stroke('rgba(8,200,255,.22)',10);stroke('rgba(20,215,255,.4)',5);
    sides([deck],BLOCK-3,DECK,['#12c4ee','#25dcff']);
    ctx.beginPath();trace(deck,DECK);
    const a=at(sx,sy,DECK),b=at(sx+size,sy+size,DECK),floor=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);floor.addColorStop(0,'#1d5f86');floor.addColorStop(1,'#93a7b8');fill(floor);stroke('#5ff0ff',1.4);
    // Screens stand along the two far sides.
    ([[[sx+7,sy+44],[sx+7,sy+8]],[[sx+8,sy+6],[sx+47,sy+6]]] as [Point,Point][]).forEach(([p,q])=>{
      const low=at(...p,DECK),high=at(...p,ROOF-4),paint=ctx.createLinearGradient(low[0],low[1],high[0],high[1]);paint.addColorStop(0,'#0b56c8');paint.addColorStop(.6,'#1aa3ff');paint.addColorStop(1,'#0a2f78');
      ctx.beginPath();const c=at(...q,DECK),d=at(...q,ROOF-4);ctx.moveTo(low[0],low[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.lineTo(high[0],high[1]);ctx.closePath();fill(paint);
      ctx.beginPath();for(let i=1;i<4;i++){const z=mix(DECK,ROOF-4,i/4),m=at(...p,z),n=at(...q,z);ctx.moveTo(m[0],m[1]);ctx.lineTo(n[0],n[1]);}stroke('rgba(160,225,255,.35)',.7);
    });
    posts.forEach(post=>{
      box(post,DECK,ROOF-4,'#0b1119',dark);
      const near=post[2];ctx.beginPath();const p=at(...near,DECK),q=at(...near,ROOF-4);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);stroke('rgba(60,232,255,.9)',.9);
    });
    box(desk,DECK,DECK+9,'#f4f8fb',['#10161f','#1c2632']);
    box(roof,ROOF-4,ROOF+2,'#f3f6fa',['#10151d','#1b2430']);
  }

  function tick(now:number){
    frame=0;const goal=raised?1:0,step=still.matches?1:Math.min(50,now-last)/MOVE;last=now;
    raise=raise<goal?Math.min(goal,raise+step):Math.max(goal,raise-step);
    draw(now);if(!still.matches)request();
  }
  const request=()=>{if(!frame&&visible)frame=requestAnimationFrame(tick);};
  const resize=new ResizeObserver(()=>{w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);request();});
  resize.observe(canvas);
  const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();},{threshold:.2});
  seen.observe(canvas);
  // Dragging turns the hall within limits: the stand's far sides stay far. Vertical swipes still scroll the page.
  let grab:{x:number;y:number;turn:number;tilt:number}|null=null;
  const down=(e:PointerEvent)=>{if(e.button||!raised)return;grab={x:e.clientX,y:e.clientY,turn,tilt};canvas.setPointerCapture(e.pointerId);canvas.dataset.grabbed='';};
  const drag=(e:PointerEvent)=>{if(!grab)return;turn=clamp(grab.turn-(e.clientX-grab.x)*.004,TURN-.5,TURN+.5);tilt=clamp(grab.tilt+(e.clientY-grab.y)*.003,TILT-.16,TILT+.4);request();};
  const drop=()=>{grab=null;delete canvas.dataset.grabbed;};
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',drag);canvas.addEventListener('pointerup',drop);canvas.addEventListener('pointercancel',drop);
  return {
    show(next){
      if(next===raised)return;
      raised=next;drop();request();
    },
    dispose(){cancelAnimationFrame(frame);resize.disconnect();seen.disconnect();canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',drag);canvas.removeEventListener('pointerup',drop);canvas.removeEventListener('pointercancel',drop);},
  };
}
