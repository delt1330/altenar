import {setupGlow} from './glow/setup';
import {setupHeroMotion} from './hero-motion';
import React,{useLayoutEffect} from 'react';
import OriginalDesign from '../Design';
import {adaptDesign} from './design';
import {setupPremiumMotion} from './motion';
import {setupSmoothScroll} from './smooth-scroll';
import {setupBlockReveal} from './block-reveal';

// The approved component tree stays the source of interactive content.
// This route's child layout effect runs before the existing page controllers.
export default function PremiumDesign(){
  useLayoutEffect(()=>{adaptDesign();const disposeMotion=setupPremiumMotion(),disposeGlow=setupGlow(),disposeHero=setupHeroMotion(),disposeScroll=setupSmoothScroll(),disposeBlocks=setupBlockReveal();return()=>{disposeBlocks();disposeScroll();disposeHero();disposeGlow();disposeMotion();};},[]);
  return <OriginalDesign/>;
}
