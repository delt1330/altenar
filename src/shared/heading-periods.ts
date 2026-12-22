// Headings and card titles end with a full stop on every page (Figma, ALTENAR.COM · Redesign).
// The copy comes from three places (Home's Figma export, the Turnkey bundle, the product-page data), so
// the stop is added in the DOM: to the last text of each heading that doesn't already end in punctuation.
// The Turnkey bundle redraws its sections after mounting, so new headings are picked up as they appear.
const HEADINGS=[
  'h1','h2','h3','h4','.premium-heading',
  '[data-name="benefit-card"] p:first-of-type', // Home: "Partnership that performs" cards
  '[data-node-id="4001:111760"]',              // Home: hero title (a paragraph in the Figma export)
].join(',');
const SKIP=[
  '[data-name="navbar--sketch-a"]','[data-name="footer--window"]','.glow-contact-dock','nav',
  '[data-name="faq-item__header"]',               // FAQ questions end with "?"
  '[data-name="contact__panel"] form,[data-name="contact__group"]', // form steps
  '[data-name="section-news"]',                   // news headlines are article titles
  '.solution-panel',                              // Home Solutions: the product name is a name
  '[data-proper-name]',                           // events and people: a name is a name
  '[aria-hidden="true"]',
].join(',');
const ENDS=/[.?!…:;,]$/;

function lastText(el:Element):Text|null{
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.textContent!.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
  let last:Text|null=null;for(let n=walker.nextNode();n;n=walker.nextNode())last=n as Text;
  return last;
}

function punctuate(el:Element){
  if(el.closest(SKIP))return;
  // Only the outermost heading: a heading inside another one is part of it.
  if(el.parentElement?.closest(HEADINGS))return;
  const text=lastText(el);if(!text)return;
  const value=text.textContent!.replace(/\s+$/,'');
  if(!value||ENDS.test(value)||/\d%?$/.test(value))return;
  text.textContent=value+'.';
}

export function mountHeadingPeriods(){
  const run=()=>document.querySelectorAll(HEADINGS).forEach(punctuate);
  let frame=0;
  new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;run();});})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
  run();
}
