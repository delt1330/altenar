import {byName as $} from './dom';
import './footer.css';
import './code-glow.css';
import {gamingPlatformUrl,mobileAppUrl,turnkeyProductUrl,frontEndApiUrl,widgetsLibraryUrl,ssbtMonitoringUrl,retailUrl,aboutUrl} from './routes';
import wordmarkSvg from './footer-wordmark.svg?raw';

// Sitemap shared by Home and Turnkey (Figma footer--sitemap-bleed). Pages keep their own markup slot;
// mountFooter replaces the columns and the bottom row so both pages render the same footer.
const SITEMAP:[string,string[]][]=[
  ['Solutions',['Turnkey Sportsbook','Retail / Landbased','White Label']],
  ['Products',['Sportsbook Front-End API','Sportsbook Front-End Widgets Library','Native Mobile App','SSBT Monitoring Software','iGaming Platform (AGP)']],
  ['Managed Services',['Integration','Migration','Implementation','Business Support','Risk & Trading','Client Success','Security']],
  ['Resources',['Clients & Cases','Blog','Events']],
  ['Company',['About Us','Territories of Expertise','Gambling Licences','Press & Media','Careers']],
];
const LINKS:Record<string,string>={'Turnkey Sportsbook':turnkeyProductUrl,'Retail / Landbased':retailUrl,'Sportsbook Front-End API':frontEndApiUrl,
  'Sportsbook Front-End Widgets Library':widgetsLibraryUrl,'Native Mobile App':mobileAppUrl,'SSBT Monitoring Software':ssbtMonitoringUrl,'iGaming Platform (AGP)':gamingPlatformUrl,'About Us':aboutUrl};
const SOCIALS:[string,string][]=[['LinkedIn','linkedin'],['X','x'],['Facebook','facebook'],['Telegram','telegram'],['Reddit','reddit'],['Instagram','instagram'],['YouTube','youtube']];
const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string,text?:string)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;};

function buildSitemap(nav:HTMLElement){
  nav.replaceChildren(...SITEMAP.map(([title,links])=>{
    const column=el('div');column.dataset.name='footer__column';
    const list=el('div');list.dataset.name='footer__links';
    list.append(...links.map(label=>{
      const href=LINKS[label];
      if(href){const a=el('a',undefined,label);a.href=href;return a;}
      return el('p',undefined,label);
    }));
    column.append(el('p',undefined,title),list);
    return column;
  }));
}

function buildBottom(bottom:HTMLElement){
  const copyright=bottom.querySelector(':scope > p');
  const policies=bottom.querySelector(':scope > :not(p)');
  const legal=el('div','premium-footer-legal');
  if(copyright)legal.append(copyright);
  if(policies)legal.append(policies);
  const socials=el('ul','premium-footer-socials');
  socials.append(...SOCIALS.map(([label,icon])=>{
    const item=el('li'),link=el('a');link.href='#';link.setAttribute('aria-label',label);
    const img=el('img');img.src=`/shared/footer/${icon}.svg`;img.alt='';img.width=21;img.height=21;
    link.append(img);item.append(link);return item;
  }));
  bottom.replaceChildren(legal,socials);
}

// Navigation and compliance content come from the page's footer slot.
export function mountFooter(footer: HTMLElement, assetRoot='/premium-media/footer-logos/'){
  if(footer.hasAttribute('data-shared-footer'))return;
  footer.setAttribute('data-shared-footer','');
  footer.classList.add('premium-footer');
  const slot=document.createElement('div');slot.className='premium-footer-underlay';footer.before(slot);slot.append(footer);
  const transition=document.createElement('div'); transition.className='premium-footer-transition'; transition.setAttribute('aria-hidden','true'); slot.prepend(transition);
  const logoNames=['IBIA','AGCO','Malta Gaming Authority','ISO 27001','Gambling Commission','ONJN','Hellenic Gaming Commission','Spelinspektionen','Spillemyndigheden','Western Cape Gambling and Racing Board','Peru Ministerio de Comercio Exterior y Turismo'];
  const logoFiles=['logo.png','logo-1.png','Mask Container.png','logo-2.png','Mask Container-1.png','logo-3.png','logo-4.png','logo-5.png','logo-6.png','logo-7.png','logo-8.png'];
  const dimensions=[[141,60],[311,60],[305,60],[60,60],[225,60],[63,60],[121,60],[85,60],[60,60],[229,60],[283,60]];
  const row=$('footer__logos-row',footer)!;row.replaceChildren(...logoFiles.map((file,i)=>{const img=document.createElement('img');img.src=assetRoot+file;img.alt=logoNames[i];img.width=dimensions[i][0]/2;img.height=30;img.style.width=`${dimensions[i][0]/2}px`;img.style.height='30px';return img;}));
  const nav=$('footer__nav',footer);if(nav)buildSitemap(nav);
  const bottom=$('footer__bottom',footer);if(bottom)buildBottom(bottom);
  const wordmark=el('div','premium-footer-wordmark');wordmark.setAttribute('aria-hidden','true');
  wordmark.innerHTML=wordmarkSvg;
  footer.prepend(wordmark);
  // Light runs once around every letter outline each time the wordmark scrolls into view (same comet as the menu on load).
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting){wordmark.removeAttribute('data-comet');return;}
    void wordmark.offsetWidth;wordmark.setAttribute('data-comet','');
  }),{threshold:.6}).observe(wordmark);
}
