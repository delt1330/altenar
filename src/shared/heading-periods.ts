// One rule for full stops in headings, for every page and both languages (Boris, 22.12):
//   big (hero, section headings)            one phrase   → a name, no full stop:              «Exhibitions», «Features overview»
//                                           two and more → a full stop after each one:        «One API. The whole betting journey.»
//   small (cards, tiles, steps, list items) never a full stop; two thoughts are joined by a comma: «Quick to find, quick to bet»
// A question keeps its «?». Leads, descriptions and Home's statement are text and keep their usual punctuation.
// The copy follows the rule itself; this is the safety net for headings that come from Home's Figma export and the data.
// Sections may redraw after mounting, so new headings are picked up as they appear.
const HEADINGS=[
  'h1','h2','h3','h4','.premium-heading',
  '[data-name="benefit-card"] p:first-of-type', // Home: "Partnership that performs" cards
  '[data-node-id="4001:111760"]',              // Home: hero title (a paragraph in the Figma export)
].join(',');
const SMALL='h3,h4,[data-name="benefit-card"] p';
const SKIP=[
  '[data-name="navbar--sketch-a"]','[data-name="footer--window"]','.glow-contact-dock','nav',
  '[data-name="faq-item__header"]',               // FAQ questions end with "?"
  '[data-name="statement__plate"]',               // Home: the statement is a sentence, not a heading
  '[data-name="contact__panel"] form,[data-name="contact__group"]', // form steps
  '[data-name="section-news"]',                   // news headlines are article titles
  '.solution-panel',                              // Home Solutions: the product name is a name
  '[data-proper-name]',                           // events and people: a name is a name
  '[aria-hidden="true"]',
].join(',');
const ENDS=/[.?!…:;,]$/;
// The end of a phrase with another one after it. The two lines of a heading are often joined without a space («One API.The whole…»).
const MORE_THAN_ONE=/[.?!…](?:\s+\S|(?=\p{Lu}))/u;

function lastText(el:Element):Text|null{
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.textContent!.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
  let last:Text|null=null;for(let n=walker.nextNode();n;n=walker.nextNode())last=n as Text;
  return last;
}

function punctuate(el:Element){
  if(el.closest(SKIP))return;
  // Only the outermost heading: a heading inside another one is part of it.
  if(el.parentElement?.closest(HEADINGS))return;
  const heading=el.textContent!.trim(),text=lastText(el);if(!heading||!text)return;
  const value=text.textContent!.replace(/\s+$/,'');
  if(!el.matches(SMALL)&&MORE_THAN_ONE.test(heading)){if(!ENDS.test(heading))text.textContent=value+'.';}
  else if(/[^.]\.$/.test(heading))text.textContent=value.slice(0,-1);
}

export function mountHeadingPeriods(){
  const run=()=>document.querySelectorAll(HEADINGS).forEach(punctuate);
  let frame=0;
  new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;run();});})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
  run();
}
