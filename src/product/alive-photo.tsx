// A portrait that comes alive while the pointer is on its card ([data-alive-host]): the film plays once and holds its last
// frame, leaving the card brings the photo back.
// The film is an H.264 video with two pictures one above the other: the colours (already multiplied by the alpha) and the
// alpha itself. It starts from the photo and stands on it one to one. A film with room around the figure (an object that
// leaves the photo) is drawn larger than the photo, `filmSize`: both stand on the bottom edge, centred.
// Every browser plays such a file, while video with real transparency needs a separate format for Safari.
import React,{useEffect,useRef} from 'react';

const VERTEX='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FRAGMENT=`precision mediump float;varying vec2 v;uniform sampler2D film;
void main(){float a=clamp((texture2D(film,vec2(v.x,.5+v.y*.5)).r-.02)/.96,0.,1.);vec3 c=texture2D(film,vec2(v.x,min(v.y*.5,.499))).rgb;gl_FragColor=vec4(min(c,vec3(a)),a);}`;

function painter(canvas:HTMLCanvasElement){
  const gl=canvas.getContext('webgl',{premultipliedAlpha:true});
  if(!gl)return null;
  const program=gl.createProgram()!;
  for(const [type,source] of [[gl.VERTEX_SHADER,VERTEX],[gl.FRAGMENT_SHADER,FRAGMENT]] as const){
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const corner=gl.getAttribLocation(program,'p');
  gl.enableVertexAttribArray(corner);gl.vertexAttribPointer(corner,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const [key,value] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,key,value);
  return (video:HTMLVideoElement)=>{
    if(canvas.width!==video.videoWidth){canvas.width=video.videoWidth;canvas.height=video.videoHeight/2;gl.viewport(0,0,canvas.width,canvas.height);}
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,video);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  };
}

export function AlivePhoto({photo,film,size,filmSize=size}:{photo:string;film:string;size:[number,number];filmSize?:[number,number]}){
  const root=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const box=root.current!,host=box.closest<HTMLElement>('[data-alive-host]')??box;
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    const video=document.createElement('video');
    video.muted=true;video.playsInline=true;video.preload='none';video.src=film;
    let paint:ReturnType<typeof painter>|undefined,over=false,frame=0;
    // The photo gives way only once a frame of the film is on the canvas.
    const draw=()=>{
      if(!over)return;
      if(!video.seeking&&video.readyState>=2){paint!(video);box.setAttribute('data-playing','');}
      if(!video.ended)frame=requestAnimationFrame(draw);
    };
    const enter=(event:PointerEvent)=>{
      if(event.pointerType==='touch'||still.matches)return;
      paint??=painter(canvas.current!);
      if(!paint)return;
      over=true;video.currentTime=0;
      video.play().catch(()=>{});
      cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);
    };
    const leave=()=>{over=false;cancelAnimationFrame(frame);video.pause();box.removeAttribute('data-playing');};
    // The file is fetched when the card comes near the screen, so the first hover starts at once.
    const near=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){near.disconnect();if(!still.matches)video.preload='auto';}},{rootMargin:'400px'});
    near.observe(host);
    host.addEventListener('pointerenter',enter);host.addEventListener('pointerleave',leave);
    return()=>{leave();near.disconnect();host.removeEventListener('pointerenter',enter);host.removeEventListener('pointerleave',leave);video.removeAttribute('src');video.load();};
  },[film]);
  return <div ref={root} className="pp-team__alive">
    <img src={photo} width={size[0]} height={size[1]} loading="lazy" alt=""/>
    <canvas ref={canvas} style={{width:filmSize[0],height:filmSize[1]}} aria-hidden="true"/>
  </div>;
}
