// Test: Liquid Glass (glisse) behind the hero proof strip and the Local cards, on Sportsbook and the
// product pages. Off unless the URL has ?glisse. The glass is a layer under each card's content and takes
// the card's shape (border-radius: inherit); the card's own frosted fill is switched off (glisse.css).
import React from 'react';
import {createRoot} from 'react-dom/client';
import {Glass} from 'glisse';
import './glisse.css';

export const GLISSE=new URLSearchParams(location.search).has('glisse');

const HOSTS='.tp-hero .tp-proof, .tp-local .tp-disclosure';
const BACKDROPS='.tp-hero-art img, .tp-local .rd-interactive-globe';

/** Adds the glass layers once the cards exist; returns false while they don't (pages mount asynchronously). */
export function mountGlass(){
  if(!GLISSE)return true;
  const hosts=[...document.querySelectorAll<HTMLElement>(HOSTS)];
  // Wait for the cards and both backdrops: Sportsbook's globe mounts after its cards.
  if(!document.querySelector('.tp-hero .tp-proof')||!document.querySelector('.tp-local .tp-disclosure')||document.querySelectorAll(BACKDROPS).length<2)return false;
  document.documentElement.dataset.glisse='';
  // Glass bends what is marked as its backdrop in every browser (the hero art, the globe or its stand-in).
  document.querySelectorAll(BACKDROPS).forEach(el=>el.setAttribute('data-glisse-backdrop',''));
  hosts.forEach(host=>{
    if(host.querySelector(':scope>.pp-glass-layer'))return;
    // The Local cards get an inline blur when they rise into place; the glass replaces it.
    host.style.removeProperty('backdrop-filter');host.style.removeProperty('-webkit-backdrop-filter');
    // A span, so Turnkey's `.tp-proof>div` item rules don't apply; dark, as glisse follows the system theme.
    const layer=document.createElement('span');
    layer.className='pp-glass-layer';layer.dataset.theme='dark';layer.setAttribute('aria-hidden','true');
    host.prepend(layer);
    createRoot(layer).render(<Glass variant="regular" style={{width:'100%',height:'100%',borderRadius:'inherit'}}/>);
  });
  return true;
}

/** Adds the glass once the cards and backdrops exist and puts it back whenever the page re-renders them:
 *  the Turnkey bundle redraws its sections after mounting and drops anything added to them. */
export function whenGlassReady(){
  if(!GLISSE)return;
  let frame=0;
  const ensure=()=>{frame=0;mountGlass();};
  const observer=new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(ensure);});
  observer.observe(document.documentElement,{childList:true,subtree:true});
  ensure();
}
