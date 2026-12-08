// Sportsbook (Turnkey) sections as React components for product pages.
// Each one repeats the markup the Turnkey bundle renders on /Sportsbook/ — same tags,
// classes and nesting — so the Turnkey stylesheet and src/shared give it the same
// alignment, spacing, type and mobile layout. Only the content is passed in.
// Do not restyle these per page: a difference both pages need goes into the shared CSS,
// one page's difference goes in as an explicit option.
//   Hero      — .tp-hero: title, lead, CTAs, art, proof strip (.tp-proof)
//   Platform  — .tp-platform "Technology": numbered rows beside an illustration that follows the open row
//   Local     — .tp-local "Local market": two glass cards over a large backdrop (the globe's place)
//   Tools     — .rd-tools "The tools to engage players": pinned stage, nav · art · copy per step
//   Features  — .tp-features "Features Overview": icon tiles, optional tabs
//   Cards     — section head over a grid of glass cards (Figma, Product / Mobile App: Integration, Launch)
//   Platform, Features and Cards take an optional closing `note` under their content.
//   Faq       — Home's FAQ section (layout in shared/faq.css); only the heading and questions change
//   Closing   — centred heading with CTAs (no Turnkey equivalent; built from its section head)
import React,{useState,type CSSProperties,type ReactNode} from 'react';
import {ButtonSplit} from '../Design';
import {GlowFaqItem} from '../premium/glow/faq';
import '../shared/sportsbook-feature-icons.css';
import '../shared/hero-proof.css';
import '../shared/sportsbook-platform-icons.css';
import './kit.css';

export type Cta={label:string;target:string;primary?:boolean};

type Head={eyebrow:string;lead:string;accent?:string;draft?:boolean};

export const Gradient=({children}:{children:ReactNode})=><span className="premium-gradient" data-gradient-filled="true">{children}</span>;
const draftMark=(draft?:boolean)=>draft?'true':undefined;

/** Stand-in image for an illustration, drawn at the real asset's size. Swap the src for the real file. */
export function artSlot(label:string,width=800,height=800){
  const lines=label.split('\n'),size=Math.round(Math.min(width,height)/22),y=height/2-(lines.length-1)*size*.7;
  const text=lines.map((line,i)=>`<text x="50%" y="${y+i*size*1.4}" text-anchor="middle" dominant-baseline="middle" font-family="Inter,Arial,sans-serif" font-size="${i?size*.8:size}" fill="rgba(255,255,255,${i?.55:.85})">${line.replace(/&/g,'&amp;')}</text>`).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect x="2" y="2" width="${width-4}" height="${height-4}" rx="24" fill="rgba(8,180,255,.05)" stroke="rgba(8,180,255,.6)" stroke-width="2" stroke-dasharray="10 10"/>${text}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A real asset (a path from the site root) or, until there is one, a labelled stand-in. */
const artSrc=(art:string,width?:number,height?:number)=>art.startsWith('/')?art:artSlot(art,width,height);

/** A filled symbol (any PNG/SVG with alpha, e.g. public/shared/sf-symbols) painted with the site's icon gradient. */
export const Icon=({src}:{src:string})=><svg className="tp-icon tp-soft-icon" viewBox="0 0 256 256" aria-hidden="true" data-icon-name="app-feature" style={{'--feature-icon':`url(${src})`} as CSSProperties}/>;

/** Home's split button; the page wires .pp-cta into a working control. */
export const CtaButton=({label,target,primary}:Cta)=><span className="pp-cta" data-target={target} data-primary={primary?'true':undefined}><ButtonSplit style="White Accent" label={label}/></span>;
export const CtaRow=({items,className}:{items:Cta[];className:string})=><div className={`${className} pp-cta-row`}>{items.map(item=><CtaButton key={item.label} {...item}/>)}</div>;

/** Section heading as in Platform and Local: eyebrow, two-line title (second line in the gradient), lead. */
export const SectionHead=({eyebrow,lead,accent,body,draft}:Head&{body?:string})=><div className="tp-section-head" data-entrance="" data-copy-draft={draftMark(draft)}>
  <p className="tp-eyebrow">{eyebrow}</p>
  <h2>{lead}{accent&&<><br/><Gradient>{accent}</Gradient></>}</h2>
  {body&&<p className="tp-body">{body}</p>}
</div>;

/** A closing line under a section's content (Figma, Mobile App: 72px below, centred). */
const Note=({text}:{text?:string})=>text?<p className="tp-body pp-platform-note" data-entrance="">{text}</p>:null;

export type Proof={icon:string;text:string};
/** artLayers: the art as stacked pictures of one size, back to front, each rising on its own (kit.ts, mountHeroLayers). */
export function Hero({eyebrow,lead,accent,body,ctas,art,artLayers,proof,proofDraft,artFit}:Head&{accent:string;body:string;ctas:Cta[];art:string;artLayers?:string[];proof?:Proof[];proofDraft?:boolean;artFit?:'phone'}){
  // Phone variant (Figma, Mobile App): the phones come after the strip and run under the next section.
  const artNode=artLayers
    ?<div className="tp-hero-art" aria-hidden="true" data-layers={artLayers.length}>{artLayers.map(src=><img key={src} src={src} alt=""/>)}</div>
    :<div className="tp-hero-art" aria-hidden="true" data-entrance="media"><img src={artSrc(art,1600,1600)} alt=""/></div>;
  return <section className="tp-hero tp-section" data-name="section-hero" data-glow-weights="0.15,0.34" data-art-fit={artFit}>
    <div className="tp-hero-copy" data-entrance="now">
      <p className="tp-eyebrow">{eyebrow}</p>
      <h1><span className="rd-hero-line">{lead}</span><span className="rd-hero-line premium-gradient" data-gradient-filled="true">{accent}</span></h1>
      <p className="tp-body">{body}</p>
      <CtaRow className="tp-hero-cta" items={ctas}/>
    </div>
    {artFit!=='phone'&&artNode}
    {proof&&<div className="tp-proof" data-count={proof.length} data-smooth="on" data-entrance="" data-copy-draft={draftMark(proofDraft)}>{proof.map(item=><div key={item.text}><Icon src={item.icon}/><span>{item.text}</span></div>)}</div>}
    {artFit==='phone'&&artNode}
  </section>;
}

export type Step={title:string;body:string;art:string;icon?:string};
/** glass="edge": the card as glass with a thin blue-gradient outline (Mobile App, Your brand), instead of the menu glass. */
export function Platform({id,steps,note,glass,...head}:Head&{id?:string;body?:string;steps:Step[];note?:string;glass?:'edge'}){
  const [open,setOpen]=useState(0);
  return <section id={id} className="tp-section tp-platform" data-glass={glass} data-glow-weights="0.10,0.22">
    <SectionHead {...head}/>
    <div className="tp-component-rows"><div className="tp-intro-components" data-smooth="on" data-entrance="">
      <div className="tp-disclosure-list" aria-label={head.eyebrow}>{steps.map((step,i)=><article key={step.title} className="tp-disclosure" data-open={i===open}>
        <h3><button type="button" aria-expanded={i===open} data-step={String(i+1).padStart(2,'0')} data-step-icon={step.icon?'':undefined} style={step.icon?{'--step-icon':`url(${step.icon})`} as CSSProperties:undefined} data-smooth="on" onClick={()=>setOpen(i)}><span>{step.title}</span></button></h3>
        <div className="tp-disclosure-body" inert={i!==open}><div><p>{step.body}</p></div></div>
      </article>)}</div>
      <div className="rd-placeholder tp-platform-illustrations" aria-hidden="true" data-smooth="on">{steps.map((step,i)=><img key={step.title} src={artSrc(step.art,584,303)} alt="" hidden={i!==open}/>)}</div>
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

export type Card={title:string;body:string[];list?:string[]};
export function Local({art,cards,...head}:Head&{body?:string;art:string;cards:Card[]}){
  return <section className="tp-section tp-local" data-glow-weights="0.1,0.22">
    <SectionHead {...head}/>
    <div className="tp-local-reference-card shared-globe-host has-interactive-globe" data-smooth="on" data-entrance="media">
      <div className="rd-interactive-globe" aria-hidden="true"><img src={artSlot(art,880,880)} alt=""/></div>
      <div className="tp-disclosure-list" aria-label={head.eyebrow}>{cards.map(card=><article key={card.title} className="tp-disclosure" data-open="true" data-smooth="on">
        <h3><button type="button" aria-expanded="true"><span>{card.title}</span></button></h3>
        <div className="tp-disclosure-body"><div>{card.body.map(p=><p key={p}>{p}</p>)}</div>{card.list&&<ul className="rd-local-list">{card.list.map(li=><li key={li}>{li}</li>)}</ul>}</div>
      </article>)}</div>
    </div>
  </section>;
}

export type ToolStep={nav:string;title:string;body:string;art:string};
export function Tools({id,eyebrow,lead,accent,body,draft,items,artFit}:Head&{id?:string;body?:string;items:ToolStep[];artFit?:'phone'}){
  return <section id={id} className="rd-tools" data-glow-weights="0.08,0.18" data-art-fit={artFit}>
    <div className="rd-sticky">
      <header data-copy-draft={draftMark(draft)}><p className="tp-eyebrow">{eyebrow}</p><h2>{lead}{accent&&<><br/><span>{accent}</span></>}</h2>{body&&<p className="tp-body">{body}</p>}</header>
      <div className="rd-grid">
        <nav aria-label={eyebrow}>{items.map(item=><button key={item.nav} type="button">{item.nav}</button>)}</nav>
        <div className="rd-art">{items.map(item=><img key={item.nav} src={artSrc(item.art,1000,1000)} alt=""/>)}</div>
        <div className="rd-copy">{items.map(item=><div key={item.nav}><h3>{item.title}</h3><p className="tp-body">{item.body}</p></div>)}</div>
      </div>
    </div>
  </section>;
}

export type Feature={icon:string;title:string;text?:string};
export type FeatureGroup={label:string;items:Feature[]};
export function Features({id,eyebrow,lead,accent,body,note,draft,itemsDraft,groups}:Head&{id?:string;body?:string;note?:string;itemsDraft?:boolean;groups:FeatureGroup[]}){
  const [tab,setTab]=useState(0);
  return <section id={id} className="tp-section tp-features" data-glow-weights="0.06,0.13">
    <div className="tp-feature-shell" data-smooth="on" data-entrance="">
      <header className="tp-feature-header" data-copy-draft={draftMark(draft)}><div>
        <p className="tp-eyebrow">{eyebrow}</p>
        <h2>{lead}{accent&&<> <Gradient>{accent}</Gradient></>}</h2>
        {body&&<p className="tp-body">{body}</p>}
      </div></header>
      {groups.length>1&&<nav className="tp-feature-tabs" role="tablist" aria-label={eyebrow}>{groups.map((group,i)=><button key={group.label} type="button" role="tab" aria-selected={i===tab} tabIndex={i===tab?0:-1} onClick={()=>setTab(i)}>{group.label}</button>)}</nav>}
      <div className="tp-feature-panels">{groups.map((group,i)=><div key={group.label} className="tp-feature-panel" role={groups.length>1?'tabpanel':undefined} hidden={i!==tab}><div className="tp-apple-grid" data-count={group.items.length} data-copy-draft={draftMark(itemsDraft)}>{group.items.map(item=><article key={item.title} className="tp-feature-tile">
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
export type GridCard={title:string;body:string;span?:number;art?:string};
export function Cards({id,rows,note,...head}:Head&{id?:string;body?:string;note?:string;rows:GridCard[][]}){
  return <section id={id} className="tp-section pp-cards" data-glow-weights="0.06,0.16">
    <SectionHead {...head}/>
    <div className="pp-cards__grid" data-entrance="">{rows.map((row,r)=><div key={r} className="pp-cards__row" style={{gridTemplateColumns:`repeat(${row.reduce((n,card)=>n+(card.span??1),0)},minmax(0,1fr))`}}>
      {row.map(card=><article key={card.title} className="pp-card" data-smooth="on" style={card.span?{gridColumn:`span ${card.span}`}:undefined}><div><h3>{card.title}</h3><p>{card.body}</p></div>{card.art&&<img className="pp-card__art" src={artSrc(card.art,426,404)} alt="" aria-hidden="true"/>}</article>)}
    </div>)}</div>
    <Note text={note}/>
  </section>;
}

export function Closing({ctas,...head}:Head&{body?:string;ctas:Cta[]}){
  return <section className="tp-section pp-closing" data-glow-weights="0.10,0.24">
    <SectionHead {...head}/>
    <CtaRow className="tp-growth-cta" items={ctas}/>
  </section>;
}

/** Home's FAQ section. Lives outside .tp-main, as on Home. Typography finds the heading by position, so the (hidden) eyebrow and lead stay. */
export type Question={q:string;a:string};
export const Faq=({title,items}:{title:string;items:Question[]})=><div className="d0 d1 d658 d67 d68 d549 d611 d6 d13 d73" data-name="section-faq">
  <div className="d9 d0 d1 d116 d66 d112 d67 d659 d117 d68 d6" data-name="faq__aside">
    <p className="d7 d8 d87 d61 d88 d6 d13 d89 d110 d91 d17 d18">FAQ</p>
    <p className="d92 d93 d11 d97 d161 d6 d13 d198 d95 d99 d96 d164 premium-heading">{title}</p>
    <p className="d100 d101 d11 d62 d161 d6 d13 d102 d110 d91 d16 d164"/>
  </div>
  <div className="d118 d616 d119 d0 d1 d116 d66 d67 d117 d68 d6" data-name="faq__list">
    {items.map((item,i)=><GlowFaqItem key={item.q} className={`d118 d119 d120 d0 d1 d66${i?'':' d123'} d67 d121 d6 d13 d73`} question={item.q} answer={item.a}/>)}
  </div>
</div>;
