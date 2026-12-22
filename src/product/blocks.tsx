// Sportsbook (Turnkey) sections as React components for product pages.
// Each one repeats the markup the Turnkey bundle renders on /Sportsbook/ — same tags,
// classes and nesting — so the Turnkey stylesheet and src/shared give it the same
// alignment, spacing, type and mobile layout. Only the content is passed in.
// Do not restyle these per page: a difference both pages need goes into the shared CSS,
// one page's difference goes in as an explicit option.
//   Hero      — .tp-hero: title, lead, CTAs, art, proof strip (.tp-proof)
//   Platform  — .tp-platform "Technology": numbered rows beside an illustration that follows the open row
//   Local     — .tp-local "Local market": two glass cards over a large backdrop (the globe's place)
//   Tools     — .rd-tools "The tools to engage players": nav · art · copy per step, on click; pin: steps by scroll (Mobile)
//   Accordion — section head over an accordion beside a large picture that follows the open item (Figma, Turnkey: More ways to grow)
//   PlatformSteps    — stepper (no pin, steps on click): items on a growing track, a UI panel per step beside a back panel (AGP prototype, rule 3)
//   IntegrationBento — the AGP bento: a tall tile, a wide or normal ones and the lead with chips, each with a live illustration
//   Benefits  — a list of rows that slide in with the scroll (Figma AGP section-benefits; ethiack «Core Highlights»)
//   Features  — .tp-features "Features Overview": icon tiles, optional tabs; shell="light" for the light glass card
//   Cards     — section head over a grid of glass cards (Figma, Product / Mobile App: Integration, Launch)
//   Platform, Features and Cards take an optional closing `note` under their content.
//   Faq       — Home's FAQ section (layout in shared/faq.css); only the heading and questions change
//   EventFeatured, EventList, TeamGrid (Exhibitions) and their Chips, Select and ArrowSlant live in events.tsx
//   Closing   — centred heading with CTAs (no Turnkey equivalent; built from its section head)
import React,{useEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {ButtonSplit} from '../Design';
import {GlowFaqItem} from '../premium/glow/faq';
import '../shared/sportsbook-feature-icons.css';
import '../shared/hero-proof.css';
import '../shared/sportsbook-platform-icons.css';
import './kit.css';
import './bento.css';
import './integration-bento.css';

export type Cta={label:string;target:string;primary?:boolean};

export type Head={eyebrow:string;lead:string;accent?:string;draft?:boolean};

export const Gradient=({children}:{children:ReactNode})=><span className="premium-gradient" data-gradient-filled="true">{children}</span>;
const draftMark=(draft?:boolean)=>draft?'true':undefined;

/** Stand-in image for an illustration, drawn at the real asset's size. Swap the src for the real file. */
export function artSlot(label:string,width=800,height=800){
  const lines=label.split('\n'),size=Math.round(Math.min(width,height)/22),y=height/2-(lines.length-1)*size*.7;
  const text=lines.map((line,i)=>`<text x="50%" y="${y+i*size*1.4}" text-anchor="middle" dominant-baseline="middle" font-family="Inter,Arial,sans-serif" font-size="${i?size*.8:size}" fill="rgba(255,255,255,${i?.55:.85})">${line.replace(/&/g,'&amp;')}</text>`).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect x="2" y="2" width="${width-4}" height="${height-4}" rx="24" fill="rgba(8,180,255,.05)" stroke="rgba(8,180,255,.6)" stroke-width="2" stroke-dasharray="10 10"/>${text}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A real asset (a path from the site root), a picture already made (a data: URI, e.g. artSlot at its own size) or, until
 *  there is one, a label for a stand-in drawn at the given size. */
const artSrc=(art:string,width?:number,height?:number)=>/^(\/|data:)/.test(art)?art:artSlot(art,width,height);

/** A filled symbol (any PNG/SVG with alpha, e.g. public/shared/sf-symbols) painted with the site's icon gradient. */
export const Icon=({src}:{src:string})=><svg className="tp-icon tp-soft-icon" viewBox="0 0 256 256" aria-hidden="true" data-icon-name="app-feature" style={{'--feature-icon':`url(${src})`} as CSSProperties}/>;

/** Home's split button; the page wires .pp-cta into a working control. */
export const CtaButton=({label,target,primary}:Cta)=><span className="pp-cta" data-target={target} data-primary={primary?'true':undefined}><ButtonSplit style="White Accent" label={label}/></span>;
export const CtaRow=({items,className}:{items:Cta[];className:string})=><div className={`${className} pp-cta-row`}>{items.map(item=><CtaButton key={item.label} {...item}/>)}</div>;

/** Section heading as in Platform and Local: eyebrow, two-line title (second line in the gradient), lead.
 *  inline: a short title on one line (Exhibitions). */
export const SectionHead=({eyebrow,lead,accent,body,draft,inline}:Head&{body?:string;inline?:boolean})=><div className="tp-section-head" data-entrance="" data-copy-draft={draftMark(draft)}>
  <p className="tp-eyebrow">{eyebrow}</p>
  <h2>{lead}{accent&&<>{inline?' ':<br/>}<Gradient>{accent}</Gradient></>}</h2>
  {body&&<p className="tp-body">{body}</p>}
</div>;

/** A closing line under a section's content (Figma, Mobile App: 72px below, centred). */
const Note=({text}:{text?:string})=>text?<p className="tp-body pp-platform-note" data-entrance="">{text}</p>:null;

export type Proof={icon:string;text:string};
/** artLayers: the art as stacked pictures of one size, back to front, each rising on its own (kit.ts, mountHeroLayers). */
/** code: fragments of mono lines typed over the hero's sides (kit.ts, mountCodeBackdrop); each fragment is a list of lines.
 *  sub: a blue mono line under the lead (Figma, Mobile App).
 *  artFit 'wide': a landscape render 1233 × 822 (Figma, AGP 18.12) with the strip's glass over its lower part.
 *  artFit 'square': the copy higher up, a square render 900 × 900 tucked under the CTA and the strip over its middle, its top
 *  on the first screen (Figma, Turnkey 9910:6726; desktop only, kit.css «Turnkey»).
 *  props: a wider picture of themed objects behind the art layers, rising with them as the back layer (Mobile App). */
// Platform glyphs for the hero tags (monochrome, currentColor).
const GLYPHS:Record<string,string>={
  apple:'M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.32-3.5zM14.19 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.08 1.96-.49 2.56-1.21z',
  android:'M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22A11.4 11.4 0 0 0 12 8.1c-1.77 0-3.43.39-4.92 1.04L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z',
};
export type HeroTag={label:string;glyph?:keyof typeof GLYPHS};
/** A strip name always on two lines (Boris 20.12: every name in the proof strips): broken at the space that leaves the two
 *  lines closest in length, in either language. A one-word name stays one line. */
function twoLines(text:string){
  const words=text.split(' ');
  if(words.length<2)return text;
  let best=1,diff=Infinity;
  for(let i=1;i<words.length;i++){
    const d=Math.abs(words.slice(0,i).join(' ').length-words.slice(i).join(' ').length);
    if(d<diff){diff=d;best=i;}
  }
  return <>{words.slice(0,best).join(' ')}<br/>{words.slice(best).join(' ')}</>;
}

/** Hero. `sub` is a short caps line under the lead; `tags` lists items as pills (Mobile: iOS, Android with platform glyphs). */
/** screen: a UI drawn in code over the art (AGP's tablet until 20.12, now a render), so its text stays sharp and
 *  translated. The page's own component places it on the device; the layer covers the art box. */
/** scene: an animated scene from Boris's hero prototype (21.12) instead of the art: an empty box (data-art-fit="scene")
 *  that the page fills from its hero-scene.ts; src/product/hero-scene.css places it between the copy and the strip. */
/** card: a card under the copy instead of the art, the CTAs and the strip (Exhibitions: EventFeatured); such a hero may go
 *  without the eyebrow and with a one-line title (Figma 10333:59998). Its styles are in events.css. */
export function Hero({eyebrow,lead,accent,body,sub,tags,ctas,art='',artLayers,proof,proofDraft,artFit,code,screen,scene,card}:Omit<Head,'eyebrow'>&{eyebrow?:string;body:string;card?:ReactNode;sub?:string;tags?:HeroTag[];ctas?:Cta[];art?:string;artLayers?:string[];proof?:Proof[];proofDraft?:boolean;artFit?:'phone'|'wide'|'square';code?:string[][];screen?:ReactNode;scene?:'api'|'ssbt'|'agp'|'mobile'}){
  // Phone variant (Figma, Mobile App): the phones come after the strip and run under the next section.
  const fit=card?'card':scene?'scene':artFit;
  const artNode=card
    ?<div className="pp-hero-card" data-entrance="">{card}</div>
    :scene
    ?<div className="tp-hero-art" aria-hidden="true" data-scene={scene}/>
    :artLayers
    ?<div className="tp-hero-art" aria-hidden="true" data-layers={artLayers.length}>{artLayers.map(src=><img key={src} src={src} alt=""/>)}</div>
    :<div className="tp-hero-art" aria-hidden="true" data-entrance="media"><img src={artSrc(art,1600,1600)} alt=""/>{screen&&<div className="pp-hero-screen">{screen}</div>}</div>;
  return <section className="tp-hero tp-section" data-name="section-hero" data-glow-weights="0.15,0.34" data-art-fit={fit}>
    {code&&<div className="pp-code" aria-hidden="true" data-pool={JSON.stringify(code)}/>}
    <div className="tp-hero-copy" data-entrance="now">
      {eyebrow&&<p className="tp-eyebrow">{eyebrow}</p>}
      <h1><span className="rd-hero-line">{lead}</span>{accent&&<span className="rd-hero-line premium-gradient" data-gradient-filled="true">{accent}</span>}</h1>
      <p className="tp-body">{body}</p>
      {sub&&<p className="pp-hero-sub">{sub}</p>}
      {tags&&<ul className="pp-hero-tags">{tags.map(tag=><li key={tag.label}>{tag.glyph&&<svg viewBox="0 0 24 24" aria-hidden="true"><path d={GLYPHS[tag.glyph]}/></svg>}{tag.label}</li>)}</ul>}
      {ctas&&<CtaRow className="tp-hero-cta" items={ctas}/>}
    </div>
    {fit!=='phone'&&artNode}
    {proof&&<div className="tp-proof" data-count={proof.length} data-smooth="on" data-entrance="" data-copy-draft={draftMark(proofDraft)}>{proof.map(item=><div key={item.text}><Icon src={item.icon}/><span>{twoLines(item.text)}</span></div>)}</div>}
    {fit==='phone'&&artNode}
  </section>;
}

export type Step={title:string;body:string;art:string;icon?:string};
/** glass="edge": the card as glass with a thin blue-gradient outline (Mobile App, Your brand), instead of the menu glass. */
/** plain: the rows without numbers and icons (Figma, Turnkey 18.12); the open row is marked by a bar on the left. */
/** bare: the illustration stands on the card itself, without the placeholder frame, fill and glow, at the column's width (Figma Turnkey). */
export function Platform({id,steps,note,glass,plain,bare,...head}:Head&{id?:string;body?:string;steps:Step[];note?:string;glass?:'edge';plain?:boolean;bare?:boolean}){
  const [open,setOpen]=useState(0);
  return <section id={id} className="tp-section tp-platform" data-glass={glass} data-plain={plain?'':undefined} data-art={bare?'bare':undefined} data-glow-weights="0.10,0.22">
    <SectionHead {...head}/>
    <div className="tp-component-rows"><div className="tp-intro-components" data-smooth="on" data-entrance="">
      <div className="tp-disclosure-list" aria-label={head.eyebrow}>{steps.map((step,i)=><article key={step.title} className="tp-disclosure" data-open={i===open}>
        <h3><button type="button" aria-expanded={i===open} data-step={plain?undefined:String(i+1).padStart(2,'0')} data-step-icon={step.icon&&!plain?'':undefined} style={step.icon?{'--step-icon':`url(${step.icon})`} as CSSProperties:undefined} data-smooth="on" onClick={()=>setOpen(i)}><span>{step.title}</span></button></h3>
        <div className="tp-disclosure-body" inert={i!==open}><div><p>{step.body}</p></div></div>
      </article>)}</div>
      <div className="rd-placeholder tp-platform-illustrations" aria-hidden="true" data-smooth={bare?undefined:'on'}>{steps.map((step,i)=><img key={step.title} src={artSrc(step.art,584,303)} alt="" hidden={i!==open}/>)}</div>
    </div></div>
    <Note text={note}/>
  </section>;
}

/** Platform's glass card holding two free slots (quote on the left, case on the right). */
export function PlatformSlots({slots,...head}:Head&{body?:string;slots:[string,string]}){
  return <section className="tp-section tp-platform" data-glow-weights="0.05,0.14">
    <SectionHead {...head}/>
    <div className="tp-component-rows"><div className="tp-intro-components" data-smooth="on" data-entrance="">
      {slots.map(slot=><div key={slot} className="rd-placeholder tp-platform-illustrations" aria-hidden="true" data-smooth="on"><img src={artSlot(slot,584,303)} alt=""/></div>)}
    </div></div>
  </section>;
}

/** A list item is plain text or a link (href: a page of the site, from the root). */
export type ListItem=string|{label:string;href:string};
export type Card={title:string;body:string[];list?:ListItem[]};
/** globe: Turnkey's interactive globe (public/shared/globe.js, loaded by the page) instead of the art.
 *  still: the cards side by side at one height, as Figma draws them (Turnkey 9910:6813): no stagger, no rise on scroll
 *  (page.ts leaves them out of mountRisingCards); the cards keep their own opaque surface (Boris 20.12). */
export function Local({art,globe,still,cards,...head}:Head&{body?:string;art?:string;globe?:boolean;still?:boolean;cards:Card[]}){
  return <section className="tp-section tp-local" data-glow-weights="0.1,0.22" data-cards={still?'still':undefined}>
    <SectionHead {...head}/>
    <div className={`tp-local-reference-card${globe?'':' shared-globe-host has-interactive-globe'}`} data-ui-globe={globe?'':undefined} data-smooth="on" data-entrance="media">
      {!globe&&<div className="rd-interactive-globe" aria-hidden="true"><img src={artSlot(art??'Backdrop',880,880)} alt=""/></div>}
      <div className="tp-disclosure-list" aria-label={head.eyebrow}>{cards.map(card=><article key={card.title} className="tp-disclosure" data-open="true" data-smooth="on">
        <h3><button type="button" aria-expanded="true"><span>{card.title}</span></button></h3>
        <div className="tp-disclosure-body"><div>{card.body.map(p=><p key={p}>{p}</p>)}</div>{card.list&&<ul className="rd-local-list">{card.list.map(li=>typeof li==='string'?<li key={li}>{li}</li>:<li key={li.label}><a href={li.href}>{li.label}</a></li>)}</ul>}</div>
      </article>)}</div>
    </div>
  </section>;
}

/** screen: an app screen built in HTML (demo data) shown inside the phone frame instead of a picture (Mobile App:
 *  phone-player.webp carries generated text). */
export type ToolStep={nav:string;title:string;body:string;art?:string;screen?:ReactNode};
/** screenSwitch 'inner' (Mobile App): the phone stays and only the interface inside it changes. .rd-art gets
 *  data-screen-switch="inner": kit.css keeps the step screens opaque and without a frame of their own, and the screens
 *  animate their own content on .active (the page's styles draw the frame and the background under the active screen:
 *  src/mobile-app/screens.css). Without it the screens crossfade, as before. */
/** pin (Mobile App, Boris 21.12): on desktop the row is pinned while the page scrolls through the items one by one
 *  (kit.ts, mountScrollSteps and fitPhoneStage); without it the block scrolls by and the items switch on click. */
export function Tools({id,eyebrow,lead,accent,body,draft,items,artFit,screenSwitch,pin}:Head&{id?:string;body?:string;items:ToolStep[];artFit?:'phone';screenSwitch?:'inner';pin?:boolean}){
  return <section id={id} className="rd-tools" data-glow-weights="0.08,0.18" data-art-fit={artFit} data-pin={pin?'':undefined}>
    <div className="rd-sticky">
      <header data-copy-draft={draftMark(draft)}><p className="tp-eyebrow">{eyebrow}</p><h2>{lead}{accent&&<><br/><span>{accent}</span></>}</h2>{body&&<p className="tp-body">{body}</p>}</header>
      <div className="rd-grid">
        <nav aria-label={eyebrow}>{items.map(item=><button key={item.nav} type="button">{item.nav}</button>)}</nav>
        {items.some(item=>item.screen)
          ?<div className="rd-art" data-screens="" data-screen-switch={screenSwitch} aria-hidden="true">{items.map(item=><div key={item.nav} className="pp-screen"><div className="pp-screen__ui">{item.screen}</div></div>)}</div>
          :<div className="rd-art">{items.map(item=><img key={item.nav} src={artSrc(item.art??item.title,1000,1000)} alt=""/>)}</div>}
        <div className="rd-copy">{items.map(item=><div key={item.nav}><h3>{item.title}</h3><p className="tp-body">{item.body}</p></div>)}</div>
      </div>
    </div>
  </section>;
}

/** tray (with stack): the tray's outline in the render, px of the picture: its left and right edge, the top of its side and
 *  its bottom at the front corner. The stack docks the trays by it, side on side (kit.ts mountAccordionStack). */
export type AccordionItem={title:string;body:string;art:string;tray?:[number,number,number,number]};
/** One item open at a time (the first at the start); the picture beside the list follows the open item.
 *  stack: all the pictures show as one stack, collapsed at rest; pointing at a picture or at an item spreads them and lights
 *  that picture, and the list opens its item, as Home's Turnkey stack does (Figma, Turnkey 9910:6959; kit.css «Turnkey»,
 *  kit.ts mountAccordionStack). At rest the list is closed too, on desktop: no item open at the start, and all close when
 *  the pointer leaves the block (kit.ts sends pp-accordion:close; Boris 21.12). */
export function Accordion({id,items,stack,...head}:Head&{id?:string;body?:string;items:AccordionItem[];stack?:boolean}){
  const [open,setOpen]=useState(()=>stack&&matchMedia('(min-width: 1024px)').matches?-1:0);
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=section.current;if(!stack||!el)return;
    const close=()=>setOpen(-1);el.addEventListener('pp-accordion:close',close);return()=>el.removeEventListener('pp-accordion:close',close);
  },[stack]);
  return <section ref={section} id={id} className="tp-section pp-accordion" data-glow-weights="0.08,0.18" data-art={stack?'stack':undefined}>
    <SectionHead {...head}/>
    <div className="pp-accordion__grid" data-entrance="">
      <div className="pp-accordion__list" aria-label={head.eyebrow}>{items.map((item,i)=><article key={item.title} className="pp-accordion__item" data-open={i===open}>
        <h3><button type="button" aria-expanded={i===open} onClick={()=>setOpen(i)}><span>{item.title}</span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button></h3>
        <div className="pp-accordion__body" inert={i!==open}><div><p>{item.body}</p></div></div>
      </article>)}</div>
      <div className="pp-accordion__art" aria-hidden="true">{items.map((item,i)=><img key={item.title} src={artSrc(item.art,1000,1000)} alt="" data-active={i===open} data-tray={stack&&item.tray?item.tray.join(' '):undefined} style={stack?{'--i':i,'--n':items.length} as CSSProperties:undefined}/>)}</div>
    </div>
  </section>;
}

/* ── Pinned stepper (Platform, rule 3). Markup and layout from the AGP prototype (agp-platform), behaviour in kit.ts
   (mountPlatformSteps). Each step brings its own panel (demo data); the back panel lists the steps and marks the active one,
   or shows a screen of its own (`screen`), where elements with data-mark="<step indexes>" light up for those steps. */
export type PlatformStep={title:string;body:string;panel:ReactNode;link?:{label:string;href:string}};
export type BackPanel={title:string;sub:ReactNode;items?:string[]}|{screen:ReactNode};
/** stage: the art's geometry from Figma, in design px: the art's size, then [width, left, top] of the back panel and of the
 *  front panels. Used with a back `screen`, which shows in full with the front panel over its corner (Figma Turnkey 10101:60035,
 *  Widgets 9910:5646, SSBT 9911:8143). The scene scales down as a whole in a narrower column (mountPlatformSteps); below 768px
 *  only the front panel shows, at the column's width. */
export type Stage={w:number;h:number;back:[number,number,number];front:[number,number,number]};
/** No frame or glass card around the block on any page (Boris 20.12): the heading scrolls by, the list and the art pin.
 *  device 'phone': the front panels are narrow app screens (Figma, Mobile App 18.12).
 *  device 'pair': each panel is a pair, a code card in front of the screen it builds (Figma, Front-end API: «code + screen»).
 *  device 'object': each panel is a 3D object on its own, without the glass (Retail, variant A: «с 3дшками»).
 *  A step can end with a link (Retail: «SSBT Monitoring Software →»). */
export function PlatformSteps({id,steps,back,device,stage,...head}:Head&{id?:string;body?:string;steps:PlatformStep[];back?:BackPanel;device?:'phone'|'pair'|'object';stage?:Stage}){
  const screen=back&&'screen' in back;
  const geometry=stage?{'--art-w':`${stage.w}px`,'--art-h':`${stage.h}px`,'--back-w':`${stage.back[0]}px`,'--back-x':`${stage.back[1]}px`,'--back-y':`${stage.back[2]}px`,'--front-w':`${stage.front[0]}px`,'--front-x':`${stage.front[1]}px`,'--front-y':`${stage.front[2]}px`} as CSSProperties:undefined;
  const backNode=back&&('screen' in back
    ?<div className="pp-ui pp-ui--back" data-screen="">{back.screen}</div>
    :<div className="pp-ui pp-ui--back">
      <p className="pp-ui__title">{back.title}</p>
      <p className="pp-ui__sub">{back.sub}</p>
      <ol className="pp-ui__modules">{(back.items??steps.map(step=>step.title)).map((item,i)=><li key={item} className={i===0?'active':undefined}><span>{String(i+1).padStart(2,'0')}</span>{item}</li>)}</ol>
    </div>);
  const panels=<div className="pp-steps__panels">{steps.map((step,i)=><div key={step.title} className="pp-ui pp-ui--front" data-active={i===0}>{step.panel}</div>)}</div>;
  // The heading scrolls by and only the stage (list and art) is pinned, so the stage fits between the menu and the contact
  // dock (kit.ts).
  return <section id={id} className="pp-steps" data-glow-weights="0.10,0.22" data-count={steps.length} data-entrance-own="">
    <div className="pp-steps__head"><SectionHead {...head}/></div>
    <div className="pp-steps__sticky"><div className="pp-steps__card">
      <div className="pp-steps__stage" data-entrance="">
        <div className="pp-steps__nav">
          <div className="pp-steps__track" aria-hidden="true"><span className="pp-steps__bar"/></div>
          <ol className="pp-steps__list">{steps.map((step,i)=><li key={step.title} className="pp-steps__item" data-active={i===0}>
            <button type="button" className="pp-steps__title" aria-expanded={i===0}>{step.title}</button>
            <div className="pp-steps__body"><div><p>{step.body}</p>{step.link&&<a className="pp-steps__link" href={step.link.href}>{step.link.label}</a>}</div></div>
          </li>)}</ol>
        </div>
        <div className="pp-steps__art" aria-hidden="true" data-demo="" data-back={back?(screen?'screen':''):undefined} data-device={device} data-stage={stage?'':undefined} style={geometry}>
          {stage?<div className="pp-steps__scene">{backNode}{panels}</div>:<>{backNode}{panels}</>}
        </div>
      </div>
    </div></div>
  </section>;
}

/** A 3D object as a step's panel (device 'object'). */
export const UiObject=({src}:{src:string})=><img className="pp-ui__object" src={artSrc(src,880,600)} alt=""/>;

/* ── Tabs of points (Retail, Local market; Figma 10265:76645, Boris 21.12): one card under the heading, mono tabs at its top;
   each tab has its title and lead on the left and three points with an icon on the right. Switching tabs, the points' titles
   and texts rise into place (Figma motion: from 50px, expo out); the card itself enters with the page's entrance. The panels
   share one grid cell, so the card keeps the tallest tab's height and the page below doesn't jump. */
export type TabStepsTab={label:string;title:string;body:string;items:{icon:string;title:string;body:string}[]};
export function TabSteps({id,tabs,...head}:Head&{id?:string;body?:string;tabs:TabStepsTab[]}){
  const [tab,setTab]=useState(0),[turns,setTurns]=useState(0);
  const pick=(i:number)=>{if(i===tab)return;setTab(i);setTurns(n=>n+1);};
  return <section id={id} className="tp-section pp-tabsteps" data-glow-weights="0.06,0.16">
    <SectionHead {...head}/>
    <div className="pp-tabsteps__body" data-entrance="">
      <div className="pp-tabsteps__card" data-switched={turns?'':undefined}>
        <div className="pp-tabsteps__tabs" role="tablist" aria-label={head.eyebrow}>{tabs.map((item,i)=><button key={item.label} type="button" role="tab" aria-selected={i===tab} tabIndex={i===tab?0:-1} onClick={()=>pick(i)}>{item.label}</button>)}</div>
        <div className="pp-tabsteps__panels">{tabs.map((item,i)=><div key={item.label} className="pp-tabsteps__panel" role="tabpanel" aria-label={item.label} hidden={i!==tab}>
          <div className="pp-tabsteps__intro"><h3>{item.title}</h3><p>{item.body}</p></div>
          {/* A new key each time the tab opens, so its points mount again and play their rise. */}
          <ul key={i===tab?`on-${turns}`:'off'} className="pp-tabsteps__points">{item.items.map((point,j)=><li key={point.title} style={{'--i':j} as CSSProperties}>
            <Icon src={point.icon}/><div><h4>{point.title}</h4><p>{point.body}</p></div>
          </li>)}</ul>
        </div>)}</div>
      </div>
    </div>
  </section>;
}

/* UI panel parts for the steps (demo data). */
export const UiTabs=({items,active=0}:{items:string[];active?:number})=><div className="pp-ui__tabs">{items.map((item,i)=>i===active?<b key={item}>{item}</b>:<span key={item}>{item}</span>)}</div>;
export const UiRow=({meta,label,value,plus}:{meta:string;label:string;value:string;plus?:boolean})=><div className="pp-ui__row"><div><span className="pp-ui__meta">{meta}</span><span className="pp-ui__label">{label}</span></div><span className="pp-ui__value" data-plus={plus?'':undefined}>{value}</span></div>;
/** A code card in front of the screen it builds (device 'pair'). The JSON is demo data: keys, strings and numbers get their own classes (kit.css: keys in the accent, values white). */
const jsonLine=(line:string)=>line.split(/("(?:[^"\\]|\\.)*"\s*:|"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?)/).map((part,i)=>i%2?<span key={i} className={part.endsWith(':')?'pp-json-k':part.startsWith('"')?'pp-json-s':'pp-json-n'}>{part}</span>:part);
export const UiPair=({label,json,children}:{label:string;json:string;children:ReactNode})=><div className="pp-pair">
  <div className="pp-ui pp-pair__screen">{children}</div>
  <div className="pp-ui pp-pair__code"><div className="pp-pair__bar"><i/><i/><i/><span>{label}</span></div><pre>{json.trim().split('\n').map((line,i)=><React.Fragment key={i}>{jsonLine(line)}{'\n'}</React.Fragment>)}</pre></div>
</div>;
/** Pills for the page and device a panel shows (Figma, Widgets configuration: the first on, light). */
export const UiPills=({items,on=0}:{items:string[];on?:number})=><div className="pp-ui__pills">{items.map((item,i)=><span key={item} data-on={i===on?'':undefined}>{item}</span>)}</div>;
/** Widget placement grid (Figma: Turnkey 10101:60067, Widgets 9910:5646): columns of zones, a column's zones share its
 *  height; one or two zones in a column are centred. `on` lights a zone for good; in a back panel `mark` lists the step
 *  indexes that light it (mountPlatformSteps). */
export type UiZone={label:string;on?:boolean;mark?:string};
export const UiZones=({title,pills,columns}:{title:string;pills:string[];columns:UiZone[][]})=><>
  <p className="pp-ui__title pp-ui__title--lg">{title}</p>
  <UiPills items={pills}/>
  <div className="pp-ui__zones" style={{'--cols':columns.length} as CSSProperties}>{columns.map((column,i)=><div key={i} data-rows={column.length}>{column.map(zone=><span key={zone.label} className={zone.on?'active':undefined} data-mark={zone.mark}>{zone.label}</span>)}</div>)}</div>
</>;
/** Sports with their icons in a row (Figma, Turnkey 10101:60040). */
export const UiSports=({items}:{items:[string,string][]})=><div className="pp-ui__sports">{items.map(([icon,label])=><span key={label}><img src={`/shared/ui/sport-${icon}.svg`} alt=""/>{label}</span>)}</div>;
/** A titled block of a sportsbook screen (Top Leagues, Live Now, Betslip); `live` adds the blue LIVE mark. */
export const UiBlock=({title,live,on,children}:{title:string;live?:string;on?:boolean;children?:ReactNode})=><div className="pp-ui__block" data-on={on?'':undefined}>
  <div className="pp-ui__block-head"><span>{title}</span>{live&&<b>{live}</b>}</div>{children}
</div>;
/** An empty bet slip: the receipt icon over two blank lines (Figma, Turnkey 10101:60062). */
export const UiEmptySlip=()=><div className="pp-ui__slip"><img src="/shared/ui/empty-betslip.svg" alt=""/><i/><i/></div>;
/** Odds buttons (label over price); `on` marks the chosen one. */
export const UiOdds=({items,on}:{items:[string,string][];on?:number})=><div className="pp-ui__odds" data-count={items.length}>{items.map(([label,price],i)=><span key={label} data-on={i===on?'':undefined}><small>{label}</small>{price}</span>)}</div>;
/** A match: competition and clock, two teams with the score, odds. `compact`: the event card of Figma (Turnkey 10101:60058,
 *  Widgets 9911:10726): a letter crest before each team, the live minute in blue, prices without the 1 X 2 labels. */
export const UiMatch=({meta,clock,home,away,score,odds,on,compact}:{meta:string;clock?:string;home:string;away:string;score?:[number,number];odds:[string,string][];on?:number;compact?:boolean})=><div className="pp-ui__match" data-compact={compact?'':undefined}>
  <div className="pp-ui__match-head"><span className="pp-ui__meta">{meta}</span>{clock&&<span className="pp-ui__live">{clock}</span>}</div>
  <div className="pp-ui__team">{compact&&<i aria-hidden="true">{home[0]}</i>}<span>{home}</span>{score&&<b>{score[0]}</b>}</div>
  <div className="pp-ui__team">{compact&&<i aria-hidden="true">{away[0]}</i>}<span>{away}</span>{score&&<b>{score[1]}</b>}</div>
  <UiOdds items={odds} on={on}/>
</div>;
export const UiCheck=({label,status,wait}:{label:string;status:string;wait?:boolean})=><div className="pp-ui__check" data-tone={wait?'wait':'ok'}><span className="pp-ui__dot" aria-hidden="true"/><span className="pp-ui__label">{label}</span><span className="pp-ui__status">{status}</span></div>;

/* ── Integration bento (Boris 21.12: every integration block as AGP's «New brand or established? AGP fits both.», the bento of
   the AGP prototype). Three columns on the 1200 field, two rows: a tall tile on the left; with three illustrated tiles a wide
   one on the top right and a normal one under it, with four three normal ones; the last cell is the lead (the summary) with
   its chips. Each tile carries its title, its text and a live illustration of the page (visual; kind names it for the
   page's styles). The visuals follow the UI illustration theme of Figma 9914:13592 (--ui-* in kit.css): near-black
   panels with a thin light outline, white rows at .05–.10, no glow; the accent only on the core, the active item and one
   value. Their loops run only while they are on screen (useTicker) and stand still with reduced motion. Everything in them
   is demo data. Styles: integration-bento.css; each page styles its own visuals. */
export type IntegrationTile={title:string;body:string;size:'tall'|'wide'|'small';kind:string;visual:ReactNode};
export type IntegrationChip={label:string;icon:string};
/** An icon for a chip or a glyph: an SF Symbol from /shared/sf-symbols, painted as a mask. */
export const symbol=(name:string)=>`url("/shared/sf-symbols/${name}.png")`;
/** A phone glyph (the AGP prototype's «Native app»; no SF Symbol of its own in the set). */
export const PHONE_ICON='url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M9.2%201.5h5.6c2%200%203.2%201.2%203.2%203.2v14.6c0%202-1.2%203.2-3.2%203.2H9.2C7.2%2022.5%206%2021.3%206%2019.3V4.7C6%202.7%207.2%201.5%209.2%201.5zm1.3%202.2a.8.8%200%200%200%200%201.6h3a.8.8%200%200%200%200-1.6z%22%2F%3E%3C%2Fsvg%3E")';
/** A browser-window glyph («Web»). */
export const WEB_ICON='url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5%203h14a3%203%200%200%201%203%203v12a3%203%200%200%201-3%203H5a3%203%200%200%201-3-3V6a3%203%200%200%201%203-3zm-1%206v9a1%201%200%200%200%201%201h14a1%201%200%200%200%201-1V9zm2.5-3.6a1.1%201.1%200%201%200%200%202.2%201.1%201.1%200%200%200%200-2.2zm3.4%200a1.1%201.1%200%201%200%200%202.2%201.1%201.1%200%200%200%200-2.2z%22%2F%3E%3C%2Fsvg%3E")';
export const Glyph=({icon,className}:{icon:string;className?:string})=><i className={className?`ib-glyph ${className}`:'ib-glyph'} style={{'--icon':icon} as CSSProperties}/>;
const reducedMotion=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/** A loop of `count` steps, one every `ms`, that runs while its element is at least a third on screen and carries on
 *  where it stopped; with reduced motion it stays on `still`. */
export function useTicker(count:number,ms:number,still=count-1){
  const ref=useRef<HTMLDivElement>(null);
  const [step,setStep]=useState(()=>reducedMotion()?still:0);
  useEffect(()=>{
    const el=ref.current;
    if(!el||reducedMotion())return;
    let timer=0;
    const tick=()=>{setStep(k=>(k+1)%count);timer=window.setTimeout(tick,ms);};
    const io=new IntersectionObserver(([entry])=>{clearTimeout(timer);if(entry.isIntersecting)timer=window.setTimeout(tick,ms);},{threshold:.35});
    io.observe(el);
    return()=>{io.disconnect();clearTimeout(timer);};
  },[count,ms]);
  return [ref,step] as const;
}
/** A hub (AGP «Established operators», Mobile «Flexible API connections»): a core joined by dashed links to the modules on
 *  each side; a dot runs along each link in turn. Two or three modules a side, every bubble as wide as the longest
 *  (Boris 21.12; integration-bento.css). */
export function Hub({core,left,right}:{core:ReactNode;left:string[];right:string[]}){
  const rows=left.length===2?[58,142]:[34,100,166];
  const link=(side:'l'|'r',y:number)=>side==='l'?`M70 ${y}C108 ${y} 104 100 112 100`:`M210 ${y}C172 ${y} 176 100 168 100`;
  return <div className="ib-hub">
    <svg className="ib-hub__links" viewBox="0 0 280 200" width="280" height="200">{rows.map(y=><g key={y}><path d={link('l',y)}/><path d={link('r',y)}/></g>)}</svg>
    {rows.map((y,i)=><React.Fragment key={y}>
      <i className="ib-spark" style={{offsetPath:`path('${link('l',y)}')`,animationDelay:`${i*.8}s`}}/>
      <i className="ib-spark" style={{offsetPath:`path('${link('r',y)}')`,animationDelay:`${.4+i*.8}s`}}/>
    </React.Fragment>)}
    <div className="ib-hub__core">{core}</div>
    {([['l',left],['r',right]] as const).map(([side,labels])=>labels.map((label,i)=><b key={label} className={`ib-pill ib-pill--${side}`} style={{top:rows[i]}}>
      {[...left,...right].map(text=><i key={text} data-on={text===label?'':undefined}>{text}</i>)}
    </b>))}
  </div>;
}
/** closing: the text of the last tile, over the chips (the heading's first line is `lead`, as in every Head). */
export function IntegrationBento({id,tiles,closing,chips,...head}:Head&{id?:string;body?:string;tiles:IntegrationTile[];closing:string;chips:IntegrationChip[]}){
  return <section id={id} className="pp-ibento" data-glow-weights="0.06,0.16" data-entrance-own="">
    <SectionHead {...head}/>
    <div className="ib-grid" data-entrance="">
      {tiles.map(tile=><article key={tile.title} className="ib-tile" data-size={tile.size} data-kind={tile.kind}>
        <div className="ib-text"><h3>{tile.title}</h3><p>{tile.body}</p></div>
        <div className="ib-art" aria-hidden="true">{tile.visual}</div>
      </article>)}
      <article className="ib-tile ib-tile--lead">
        <h3 className="ib-lead">{closing}</h3>
        <ul className="ib-chips">{chips.map(chip=><li key={chip.label}><Glyph icon={chip.icon}/>{chip.label}</li>)}</ul>
      </article>
    </div>
  </section>;
}

/* ── Benefits (rule 5): rows under the heading; each row's content slides in from 25px right with the scroll and back
   (shared/panel-rise.ts, scrubRows). The row's glass stays put, only [data-row-content] moves. */
export type Benefit={icon:string;title:string;body:string;link?:{label:string;href:string}};
/** One look on every page, as on AGP (Boris 21.12: SSBT lost its side-by-side variant). A row can end with a link
 *  (SSBT: «Retail Sportsbook →»). */
export function Benefits({id,items,...head}:Head&{id?:string;body?:string;items:Benefit[]}){
  return <section id={id} className="tp-section pp-benefits" data-glow-weights="0.06,0.16" data-entrance-own="">
    <SectionHead {...head}/>
    <ul className="pp-benefits__list" data-scroll-rows="">{items.map(item=><li key={item.title} className="pp-benefit">
      <div data-row-content=""><Icon src={item.icon}/><div><h3>{item.title}</h3><p>{item.body}</p>{item.link&&<a className="pp-benefit__link" href={item.link.href}>{item.link.label}</a>}</div></div>
    </li>)}</ul>
  </section>;
}

export type Feature={icon:string;title:string;text?:string};
export type FeatureGroup={label:string;items:Feature[]};
/** shell="light": the card in light glass, as the menu cards and FAQ items (Figma 18.12, product pages). */
export function Features({id,eyebrow,lead,accent,body,note,draft,itemsDraft,groups,shell}:Head&{id?:string;body?:string;note?:string;itemsDraft?:boolean;groups:FeatureGroup[];shell?:'light'}){
  const [tab,setTab]=useState(0);
  // After the first tab click the shown panel's tiles fade up with a stagger (kit.css «Features tabs»); not before, so the
  // scroll entrance keeps the first reveal.
  const [switched,setSwitched]=useState(false);
  return <section id={id} className="tp-section tp-features" data-glow-weights="0.06,0.13">
    <div className="tp-feature-shell" data-smooth="on" data-entrance="" data-shell={shell}>
      <header className="tp-feature-header" data-copy-draft={draftMark(draft)}><div>
        <p className="tp-eyebrow">{eyebrow}</p>
        <h2>{lead}{accent&&<> <Gradient>{accent}</Gradient></>}</h2>
        {body&&<p className="tp-body">{body}</p>}
      </div></header>
      {groups.length>1&&<nav className="tp-feature-tabs" role="tablist" aria-label={eyebrow}>{groups.map((group,i)=><button key={group.label} type="button" role="tab" aria-selected={i===tab} tabIndex={i===tab?0:-1} onClick={()=>{setTab(i);setSwitched(true);}}>{group.label}</button>)}</nav>}
      <div className="tp-feature-panels" data-switched={switched||undefined}>{groups.map((group,i)=><div key={group.label} className="tp-feature-panel" role={groups.length>1?'tabpanel':undefined} hidden={i!==tab}><div className="tp-apple-grid" data-count={group.items.length} data-copy-draft={draftMark(itemsDraft)}>{group.items.map((item,j)=><article key={item.title} className="tp-feature-tile" style={{'--i':j} as CSSProperties}>
        <Icon src={item.icon}/>
        <h4>{item.title}</h4>
        {item.text&&<p className="tp-feature-description">{item.text}</p>}
      </article>)}</div></div>)}</div>
      <Note text={note}/>
    </div>
  </section>;
}

/** Glass cards under a section head, row by row (Figma: Integration 3 across; Launch 2 + 1 over 3 across).
 *  A row's cards share its width by `span` (default 1 each). */
export type GridCard={title:string;body:string;span?:number;art?:string;link?:{label:string;href:string}};
export function Cards({id,rows,note,...head}:Head&{id?:string;body?:string;note?:string;rows:GridCard[][]}){
  return <section id={id} className="tp-section pp-cards" data-glow-weights="0.06,0.16">
    <SectionHead {...head}/>
    <div className="pp-cards__grid" data-entrance="">{rows.map((row,r)=><div key={r} className="pp-cards__row" style={{gridTemplateColumns:`repeat(${row.reduce((n,card)=>n+(card.span??1),0)},minmax(0,1fr))`}}>
      {row.map(card=><article key={card.title} className="pp-card" data-smooth="on" style={card.span?{gridColumn:`span ${card.span}`}:undefined}><div><h3>{card.title}</h3><p>{card.body}</p>{card.link&&<a className="pp-steps__link" href={card.link.href}>{card.link.label}</a>}</div>{card.art&&<img className="pp-card__art" src={artSrc(card.art,426,404)} alt="" aria-hidden="true"/>}</article>)}
    </div>)}</div>
    <Note text={note}/>
  </section>;
}

/** Bento (Mobile App «Your brand», Boris 18.12; Retail «More than a terminal», 21.12): tiles on three columns, wide + normal,
 *  normal + wide; each carries its title, its whole text and a visual under them: a live illustration of the page (visual,
 *  kind names it for the page's styles) or an object render (art). No frame around the block. Styles: bento.css. */
export type BentoTile={title:string;body:string;wide?:boolean;kind?:string;visual?:ReactNode;art?:string};
export function Bento({id,tiles,...head}:Head&{id?:string;body?:string;tiles:BentoTile[]}){
  return <section id={id} className="tp-section pp-bento" data-glow-weights="0.10,0.22">
    <SectionHead {...head}/>
    <div className="pp-bento__grid" data-entrance="">{tiles.map(tile=><article key={tile.title} className="pp-bento__tile" data-wide={tile.wide?'':undefined} data-visual={tile.kind}>
      <h3>{tile.title}</h3><p>{tile.body}</p>
      <div className="pp-bento__visual" aria-hidden="true">{tile.art?<img className="pp-bento__art" src={artSrc(tile.art,720,720)} alt="" loading="lazy" decoding="async"/>:tile.visual}</div>
    </article>)}</div>
  </section>;
}

export function Closing({ctas,...head}:Head&{body?:string;ctas:Cta[]}){
  return <section className="tp-section pp-closing" data-glow-weights="0.10,0.24">
    <SectionHead {...head}/>
    <CtaRow className="tp-growth-cta" items={ctas}/>
  </section>;
}

/** Home's FAQ section. Lives outside .tp-main, as on Home. Typography finds the heading by position, so the (hidden) eyebrow and lead stay.
 *  accent: the heading's second phrase, in the gradient (Figma: «Questions? Answers.»).
 *  No FAQ line over the heading on any page (Boris, 21.12; Figma, Turnkey 9910:6887): it stays in the markup, hidden (faq.css).
 *  open: the index of the question open at the start (Figma, Turnkey: the first). */
export type Question={q:string;a:string};
export const Faq=({title,accent,items,open}:{title:string;accent?:string;items:Question[];open?:number})=><div className="d0 d1 d658 d67 d68 d549 d611 d6 d13 d73" data-name="section-faq">
  <div className="d9 d0 d1 d116 d66 d112 d67 d659 d117 d68 d6" data-name="faq__aside">
    <p className="d7 d8 d87 d61 d88 d6 d13 d89 d110 d91 d17 d18">FAQ</p>
    <p className="d92 d93 d11 d97 d161 d6 d13 d198 d95 d99 d96 d164 premium-heading">{title}{accent&&<> <Gradient>{accent}</Gradient></>}</p>
    <p className="d100 d101 d11 d62 d161 d6 d13 d102 d110 d91 d16 d164"/>
  </div>
  <div className="d118 d616 d119 d0 d1 d116 d66 d67 d117 d68 d6" data-name="faq__list">
    {items.map((item,i)=><GlowFaqItem key={item.q} className={`d118 d119 d120 d0 d1 d66${i?'':' d123'} d67 d121 d6 d13 d73`} question={item.q} answer={item.a} state={i===open?'Expanded':undefined}/>)}
  </div>
</div>;
