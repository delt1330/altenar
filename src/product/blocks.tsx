// Product-page blocks. Markup follows the Turnkey sections (tp-*, rd-*), so the
// Turnkey stylesheet and src/shared supply layout, spacing and type. Only what
// Turnkey has no equivalent for is styled in kit.css (pp-*).
import React,{type ReactNode} from 'react';
import {ButtonSplit} from '../Design';
import './kit.css';

export type Cta={label:string;target:string;primary?:boolean};
export type Copy={title:string;body:string[];list?:string[]};

export const Gradient=({children}:{children:ReactNode})=><span className="premium-gradient" data-gradient-filled="true">{children}</span>;

/** Heading in two lines, the second in the site gradient (as every Turnkey section title). */
const Title=({lead,accent}:{lead:string;accent?:string})=><>{lead}{accent&&<><br/><Gradient>{accent}</Gradient></>}</>;

/** Stand-in for an illustration that sits on the page without a tile. Swap `src` for the real asset. */
export function artSlot(label:string,width=800,height=800,at=.5){
  const lines=label.split('\n'),y=height*at-(lines.length-1)*17;
  const text=lines.map((line,i)=>`<text x="50%" y="${y+i*34}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="${i?20:24}" fill="rgba(255,255,255,${i?.55:.85})">${line.replace(/&/g,'&amp;')}</text>`).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect x="2" y="2" width="${width-4}" height="${height-4}" rx="32" fill="rgba(8,180,255,.05)" stroke="rgba(8,180,255,.6)" stroke-width="2" stroke-dasharray="10 10"/>${text}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Stand-in for a glass tile with UI inside (Turnkey's .rd-placeholder). */
export const TileSlot=({label}:{label:string})=><div className="rd-placeholder pp-tile-slot" aria-hidden="true"><span>{label}</span></div>;

/** Split button from Home; kit wiring in the page turns .pp-cta into a working control. */
export const CtaButton=({label,target,primary}:Cta)=><span className="pp-cta" data-target={target} data-primary={primary?'true':undefined}><ButtonSplit style="White Accent" label={label}/></span>;
export const CtaRow=({items,className}:{items:Cta[];className:string})=><div className={`${className} pp-cta-row`}>{items.map(item=><CtaButton key={item.label} {...item}/>)}</div>;

const Paragraphs=({text,className}:{text:string[];className?:string})=><>{text.map(p=><p key={p} className={className}>{p}</p>)}</>;
const Checks=({items}:{items?:string[]})=>items?<ul className="rd-local-list">{items.map(item=><li key={item}>{item}</li>)}</ul>:null;

export function SectionHead({eyebrow,lead,accent,body,draft}:{eyebrow:string;lead:string;accent?:string;body?:string[];draft?:boolean}){
  return <div className="tp-section-head" data-entrance="" data-copy-draft={draft?'true':undefined}>
    <p className="tp-eyebrow">{eyebrow}</p>
    <h2><Title lead={lead} accent={accent}/></h2>
    {body&&<Paragraphs text={body} className="tp-body"/>}
  </div>;
}

/** Hero: centred copy with CTAs, product art below (Turnkey hero). */
export function Hero({eyebrow,lead,accent,body,ctas,art}:{eyebrow:string;lead:string;accent:string;body:string;ctas:Cta[];art:string}){
  return <section className="tp-hero tp-section" data-name="section-hero" data-glow-weights="0.15,0.34">
    <div className="tp-hero-copy" data-entrance="now">
      <p className="tp-eyebrow">{eyebrow}</p>
      <h1><span className="rd-hero-line">{lead}</span><span className="rd-hero-line premium-gradient" data-gradient-filled="true">{accent}</span></h1>
      <p className="tp-body">{body}</p>
      <CtaRow className="tp-hero-cta" items={ctas}/>
    </div>
    <div className="tp-hero-art" data-entrance="media"><img src={artSlot(art,1520,1280)} alt=""/></div>
  </section>;
}

/** Large centred statement between sections. */
export const Statement=({text}:{text:string[]})=><section className="tp-section pp-statement" data-glow-weights="0.04,0.12">
  <div className="pp-statement__text" data-entrance=""><Paragraphs text={text}/></div>
</section>;

/** Pinned stage that steps through items on scroll (Turnkey "The tools to engage players"). */
export function Steps({id,eyebrow,lead,accent,draft,items}:{id:string;eyebrow:string;lead:string;accent:string;draft?:boolean;items:(Copy&{nav:string;art:string})[]}){
  return <section className="rd-tools pp-steps" id={id} data-glow-weights="0.08,0.18">
    <div className="rd-sticky">
      <header data-copy-draft={draft?'true':undefined}><p className="tp-eyebrow">{eyebrow}</p><h2>{lead}<br/><span>{accent}</span></h2></header>
      <div className="rd-grid">
        <nav aria-label={eyebrow}>{items.map(item=><button key={item.nav} type="button">{item.nav}</button>)}</nav>
        <div className="rd-art">{items.map(item=><img key={item.nav} src={artSlot(item.art)} alt=""/>)}</div>
        <div className="rd-copy">{items.map(item=><div key={item.nav}><h3>{item.title}</h3><Paragraphs text={item.body} className="tp-body"/><Checks items={item.list}/></div>)}</div>
      </div>
    </div>
  </section>;
}

/** Glass card rows: copy on one side, a UI tile on the other, alternating (Turnkey Technology card). */
export function CardRows({eyebrow,lead,accent,draft,rows}:{eyebrow:string;lead:string;accent:string;draft?:boolean;rows:(Copy&{tile:string})[]}){
  return <section className="tp-section pp-rows" data-glow-weights="0.10,0.22">
    <SectionHead eyebrow={eyebrow} lead={lead} accent={accent} draft={draft}/>
    <div className="pp-rows__list">{rows.map((row,i)=><div key={row.title} className="tp-intro-components pp-row" data-flip={i%2?'true':undefined} data-smooth="on" data-entrance="">
      <div className="pp-row__copy"><h3>{row.title}</h3><Paragraphs text={row.body} className="tp-body"/><Checks items={row.list}/></div>
      <TileSlot label={row.tile}/>
    </div>)}</div>
  </section>;
}

/** Two glass cards over one large backdrop illustration (Turnkey Local market, backdrop in place of the globe). */
export function BackdropCards({eyebrow,lead,accent,draft,art,cards}:{eyebrow:string;lead:string;accent:string;draft?:boolean;art:string;cards:Copy[]}){
  return <section className="tp-section tp-local pp-backdrop" data-glow-weights="0.06,0.16">
    <SectionHead eyebrow={eyebrow} lead={lead} accent={accent} draft={draft}/>
    <div className="tp-local-reference-card" data-smooth="on">
      <img className="pp-backdrop__art" src={artSlot(art,1400,900,.07)} alt=""/>
      <div className="tp-disclosure-list" aria-label={eyebrow}>{cards.map(card=><article key={card.title} className="tp-disclosure" data-open="true" data-smooth="on">
        <h3><button type="button" aria-expanded="true"><span>{card.title}</span></button></h3>
        <div className="tp-disclosure-body"><div><Paragraphs text={card.body}/></div><Checks items={card.list}/></div>
      </article>)}</div>
    </div>
  </section>;
}

/** Copy beside an illustration without a tile. */
export function Split({eyebrow,lead,accent,body,art}:{eyebrow:string;lead:string;accent:string;body:string[];art:string}){
  return <section className="tp-section pp-split" data-glow-weights="0.05,0.14">
    <div className="pp-split__copy" data-entrance=""><p className="tp-eyebrow">{eyebrow}</p><h2><Title lead={lead} accent={accent}/></h2><Paragraphs text={body} className="tp-body"/></div>
    <div className="pp-split__art" data-entrance="media"><img src={artSlot(art,1000,760)} alt=""/></div>
  </section>;
}

/** Closing call to action before Contact. */
export function Closing({eyebrow,lead,accent,body,ctas}:{eyebrow:string;lead:string;accent:string;body:string[];ctas:Cta[]}){
  return <section className="tp-section pp-closing" data-glow-weights="0.10,0.24">
    <SectionHead eyebrow={eyebrow} lead={lead} accent={accent} body={body}/>
    <CtaRow className="tp-growth-cta" items={ctas}/>
  </section>;
}
