// Solutions hover hints (turnkey-stack.ts, glow/retail.ts) sit above the layer they describe. A raised top
// layer would carry its hint over the product tabs, so the hint stops 12px below the tabs' line.
export function keepBelowTabs(tooltip:HTMLElement,canvas:HTMLElement,top:number){
  const tabs=canvas.closest('.premium-solutions')?.querySelector('.solution-nav');
  if(!tabs)return top;
  const floor=tabs.getBoundingClientRect().bottom+12-canvas.getBoundingClientRect().top+tooltip.offsetHeight;
  return Math.max(top,floor);
}
