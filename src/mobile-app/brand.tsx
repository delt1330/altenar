// Mobile App · «Your brand. Your mobile sportsbook.»: the shared Bento, four tiles, each showing the app itself in thin phone outlines cut by
// the edge of the tile (Boris 22.12: lighter and neater, in the manner of his «Bento blocks»; he picked «Screens» out of three looks).
// The ideas: one screen in three brands; the blocks of the home screen change places; the greeting changes its language; each country has
// its own sport first. The tiles move one after another; what the visitor points at holds. Demo data.
import React,{type JSX,type ReactNode} from 'react';
import {Bento,type Head} from '../product/blocks';
import {BALLS} from '../product/balls';
import {Ball,Odds,css,on,usePlay} from '../product/panel';
import {t} from '../product/lang';
import './brand.css';

type Visual='design'|'layout'|'markets'|'languages';
export type BrandTile={title:string;body:string;visual:Visual;wide?:boolean};

const PERIOD=()=>3200;
const BLOCKS=[t('Welcome bonus','Бонус новичку'),t('Live now','Матчи в лайве'),t('Top leagues','Топ-лиги'),t('Casino','Казино')];
const HELLO:[string,string,string][]=[['Hola','Español','Apostar'],['Olá','Português','Apostar já'],['Hello','English','Place bet']];
// order: the place of each sport of BALLS in the country.
const COUNTRIES:[string,number[]][]=[[t('Brazil','Бразилия'),[0,3,2,1]],[t('Canada','Канада'),[2,0,3,1]],[t('South Africa','ЮАР'),[1,3,0,2]]];

/** The home screen's blocks: the last one is carried over the others to the top. */
const Blocks=({step}:{step:number})=><div className="bv-list">{BLOCKS.map((name,i)=>{const at=(i+step)%4;return <div key={name} data-on={on(!at)} style={css({'--at':at})}><b>{name}</b><i/></div>;})}</div>;
/** A piece of the app in one of three brands: its colour, font and corners. */
const Sample=({brand}:{brand:number})=><div className="bv-sample" data-brand={brand}>
  <div><i/><b>{t('Your brand','Ваш бренд')}</b><em>€120.40</em></div>
  <div><b>Flamengo – Palmeiras</b><Odds items={['1.48','4.10','7.25']} at={0}/></div>
  <div><small>{t('Stake','Сумма')}</small><em>€10</em><b>{t('Place bet','Поставить')}</b></div>
</div>;

const Phone=({lit=true,pick,children}:{lit?:boolean;pick?:()=>void;children:ReactNode})=><div className="bv-phone" data-on={on(lit)} data-pick={pick&&''} onPointerEnter={pick}><i/>{children}</div>;
/** One screen in three brands. */
const Design=()=>{const {ref,step,pick}=usePlay(3,PERIOD,0);return <div ref={ref} className="bv bv-phones">{[0,1,2].map(n=><Phone key={n} lit={n===step} pick={()=>pick(n)}><Sample brand={n}/></Phone>)}</div>;};
const Layout=()=>{const {ref,step}=usePlay(1e6,PERIOD,1);return <div ref={ref} className="bv bv-phones"><Phone><Blocks step={step}/></Phone></div>;};
const Languages=()=>{const {ref,step}=usePlay(3,PERIOD,2),[hello,name,bet]=HELLO[step];return <div ref={ref} className="bv bv-phones"><Phone><div key={hello} className="bv-greeting"><small>{name}</small><em>{hello}</em><b>{bet}</b></div></Phone></div>;};
const Markets=()=>{
  const {ref,step,pick}=usePlay(3,PERIOD,3);
  return <div ref={ref} className="bv bv-phones">{COUNTRIES.map(([name,order],n)=><Phone key={name} lit={n===step} pick={()=>pick(n)}><small>{name}</small><div className="bv-order">{BALLS.map(([sport],i)=><div key={sport} style={{order:order[i]}} data-on={on(!order[i])}><Ball sport={i}/><b>{sport}</b></div>)}</div></Phone>)}</div>;
};

const VISUALS:Record<Visual,()=>JSX.Element>={design:Design,layout:Layout,languages:Languages,markets:Markets};
export function BrandBento({id='brand',tiles,...head}:Head&{id?:string;body?:string;tiles:BrandTile[]}){
  return <Bento id={id} {...head} tiles={tiles.map(({visual,...tile})=>{const Drawn=VISUALS[visual];return {...tile,kind:visual,visual:<Drawn/>};})}/>;
}
