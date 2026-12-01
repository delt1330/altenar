// Layout 6: chapters. Each item is a chapter — a large heading, a lead with its
// key words in white, then tiles of mixed sizes with one thought each. Lists become
// icon tiles; illustrations are stand-ins (dashed = no tile, glass = UI in a tile).
import React,{type ReactNode} from 'react';
import './chapters.css';

/** Words set in white inside the approved copy. Emphasis only: the text itself is unchanged. */
const EMPHASIS=[
  'Android and iOS','greater control over the mobile betting journey','fully-branded interface','mobile traffic at the heart of your growth strategy',
  'fast and frictionless user experience','discover events, explore markets and place their selections','repeat usage and sustained engagement',
  'full capabilities of a premium sportsbook','without switching between channels','local preferences and commercial objectives','more reasons to return',
  'more opportunities to bring them back','Targeted push notifications','reduce acquisition costs',
  'recognise and choose your sportsbook','shaped around your brand identity, target audience and regional priorities',
  'build trust and improve retention','passcodes, fingerprint recognition and Face ID','Geo-restriction capabilities',
  'more than developing the product','App Store and Google Play','Version notifications',
  'works with your wider sportsbook and gaming infrastructure','Flexible API connections','product and technical teams',
  'not operate as a separate channel','Shared player account and back-office infrastructure','lifetime value of your bettors',
];
const SPLIT=new RegExp(`(${EMPHASIS.map(p=>p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})`);
export const Em=({text}:{text:string})=><>{text.split(SPLIT).map((part,i)=>i%2?<em key={i}>{part}</em>:part)}</>;

const ICONS={
  phone:<><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></>,
  bolt:<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>,
  live:<><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/></>,
  user:<><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-5.5 7.5-5.5s6.500 1.500 7.500 5.500"/></>,
  calendar:<><rect x="3.5" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 2.500v4M16 2.500v4"/></>,
  chart:<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>,
  star:<path d="m12 3 2.700 5.600 6.100.800-4.500 4.200 1.200 6-5.500-3-5.500 3 1.200-6-4.500-4.200 6.100-.800z"/>,
  tag:<><path d="M3.500 12.500V4.500a1 1 0 0 1 1-1h8l8 8.500-8.500 8.500z"/><circle cx="8" cy="8" r="1.300"/></>,
  info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.500"/></>,
  refresh:<path d="M20 12a8 8 0 1 1-2.300-5.600M20 4v5h-5"/>,
  drop:<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>,
  layout:<><rect x="3.500" y="3.500" width="17" height="17" rx="2.500"/><path d="M3.500 9.500h17M9.500 9.500v11"/></>,
  sliders:<><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></>,
  globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.200 3 14.800 0 18M12 3c-3 3.200-3 14.800 0 18"/></>,
  shield:<path d="m12 3 7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6z"/>,
  link:<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>,
  store:<path d="M12 3.500v11M7.500 10.500l4.500 4.500 4.500-4.500M4.500 20.500h15"/>,
  bell:<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4"/>,
  code:<path d="M8.500 7.500 4 12l4.500 4.500M15.500 7.500 20 12l-4.500 4.500"/>,
  users:<><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.800-3.500 3.300-5 6.500-5s5.700 1.500 6.500 5M16 4.700a3.500 3.500 0 0 1 0 6.600M18.500 15.300c1.700.700 2.700 2.200 3 4.700"/></>,
  lock:<><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></>,
  pin:<><path d="M12 21.500s7-6.200 7-11.500a7 7 0 0 0-14 0c0 5.300 7 11.500 7 11.500z"/><circle cx="12" cy="10" r="2.500"/></>,
};
export type IconName=keyof typeof ICONS;
const Icon=({name}:{name:IconName})=><svg className="ch-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;

export type Tile={span:number;rows?:number}&({text:string;icon?:IconName}|{icons:IconName[];labels:string[];caption?:string}|{art:string;tile?:boolean});
export type Chapter={key:string;title:ReactNode;lead:string;tiles:Tile[]};

function TileView({tile}:{tile:Tile}){
  const style={gridColumn:`span ${tile.span}`,gridRow:tile.rows?`span ${tile.rows}`:undefined};
  if('art' in tile){
    const [kind,...what]=tile.art.split('\n');
    return <div className="ch-art" data-tile={tile.tile?'true':undefined} data-smooth="on" style={style} aria-hidden="true"><span>{kind}</span>{what.join(' ')}</div>;
  }
  if('icons' in tile)return <div className="ch-tile ch-tile--icons" data-smooth="on" style={style}>
    {tile.caption&&<p><Em text={tile.caption}/></p>}
    <ul style={{gridTemplateColumns:`repeat(${tile.span>6?tile.icons.length/(tile.icons.length>4?2:1):2},minmax(0,1fr))`}}>{tile.icons.map((name,i)=><li key={name}><Icon name={name}/>{tile.labels[i]}</li>)}</ul>
  </div>;
  return <div className="ch-tile ch-tile--text" data-smooth="on" style={style}>{tile.icon&&<Icon name={tile.icon}/>}<p><Em text={tile.text}/></p></div>;
}

/** Opening statement in the lead style. */
export const Intro=({text}:{text:string[]})=><section className="tp-section ch-intro" data-glow-weights="0.04,0.12">
  <div data-entrance="">{text.map(p=><p key={p} className="ch-lead"><Em text={p}/></p>)}</div>
</section>;

export const Chapters=({id,items}:{id:string;items:Chapter[]})=><div id={id}>
  {items.map((chapter,i)=><section key={chapter.key} className="tp-section ch" data-glow-weights={i%2?'0.06,0.16':'0.09,0.2'}>
    <header className="ch__head" data-entrance=""><h2>{chapter.title}</h2><p className="ch-lead"><Em text={chapter.lead}/></p></header>
    <div className="ch__grid" data-entrance="">{chapter.tiles.map((tile,n)=><TileView key={n} tile={tile}/>)}</div>
  </section>)}
</div>;
