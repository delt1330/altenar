// Solutions hover hints (turnkey-stack.ts, glow/retail.ts) sit above the layer they describe. A raised top
// layer would carry its hint over the section heading, so the hint stops 12px below it.
export function keepBelowHeading(tooltip:HTMLElement,canvas:HTMLElement,top:number){
  const heading=canvas.closest('.premium-solutions')?.querySelector('.section-heading');
  if(!heading)return top;
  const floor=heading.getBoundingClientRect().bottom+12-canvas.getBoundingClientRect().top+tooltip.offsetHeight;
  return Math.max(top,floor);
}
