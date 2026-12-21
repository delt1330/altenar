// Пробная замена шрифтов на Aeonik. Старые объявления @font-face не тронуты:
// здесь те же имена семейств объявлены повторно и указывают на файлы Aeonik,
// поэтому поздние объявления перекрывают ранние. Откат — кнопка в подвале
// (или удалить этот файл и его импорты в четырёх точках входа).
const KEY='altenar-fonts';
const face=(family:string,file:string,weight:string)=>
  `@font-face{font-family:"${family}";src:url('/fonts/${file}.woff2') format('woff2');font-weight:${weight};font-display:swap}`;

const CSS=[
  // Light не используется: текст весом 300 идёт Regular.
  face('Inter','aeonik-pro-400','100 400'),
  face('Inter','aeonik-pro-500','500 600'),
  face('Inter','aeonik-pro-700','700 900'),
  face('Inter Heading','aeonik-pro-400','400'),
  // Весь моно-текст весом 300 (меню, кнопки, надписи над заголовками) идёт Regular, не Light.
  face('JetBrains Mono','aeonik-mono-trial-400','100 400'),
  face('JetBrains Mono','aeonik-mono-trial-500','500 900'),
  face('Roboto Mono','aeonik-mono-trial-400','400'),
  // Системное сглаживание macOS утолщает светлый текст на тёмном фоне.
  'html,body{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}',
].join('');

const style=document.createElement('style');
style.dataset.fontTrial='';
style.textContent=CSS;

const button=document.createElement('button');
button.type='button';
button.dataset.fontTrialToggle='';
button.setAttribute('role','switch');
button.style.cssText='display:inline-flex;align-items:center;gap:10px;padding:0;border:0;background:none;color:rgba(255,255,255,.6);font:400 12px/1 "JetBrains Mono",monospace;letter-spacing:.02em;text-transform:uppercase;cursor:pointer;white-space:nowrap';

const FAMILIES=/^["']?(Inter|Inter Heading|JetBrains Mono|Roboto Mono)["']?$/;

// Браузер не обязан предпочитать позднее объявление, когда диапазоны весов
// у старого и нового @font-face разные, поэтому старые правила снимаются.
function dropOld(){
  for(const sheet of Array.from(document.styleSheets)){
    if(sheet.ownerNode===style)continue;
    let rules:CSSRuleList;
    try{rules=sheet.cssRules;}catch{continue;}
    for(let i=rules.length-1;i>=0;i--){
      const rule=rules[i];
      if(rule instanceof CSSFontFaceRule&&FAMILIES.test(rule.style.getPropertyValue('font-family').trim()))sheet.deleteRule(i);
    }
  }
}

// Трекинг на сайте подобран под Inter (−2…−4%), с Aeonik он пересчитывается.
const SANS=/^["']?Inter( Heading)?["']?/;
const MONO=/^["']?(JetBrains Mono|Roboto Mono)["']?/;
// Шкала для Aeonik Pro снята с arcium.com (тот же шрифт): до 22px — 0,
// 22–47px — −1%, от 48px — −2%. В моно отрицательный трекинг обнуляется,
// положительный нигде не меняется.
const trackingFor=(size:number)=>size<22?0:size<48?-.01:-.02;
function retrack(){
  document.querySelectorAll<HTMLElement>('body *').forEach(el=>{
    const marked='trackFix' in el.dataset;
    if(!marked&&!Array.from(el.childNodes).some(node=>node.nodeType===3&&node.textContent?.trim()))return;
    const css=getComputedStyle(el);
    const sans=SANS.test(css.fontFamily);
    if(!sans&&!MONO.test(css.fontFamily))return;
    const current=parseFloat(css.letterSpacing)||0;
    if(!marked&&(current>0||(!sans&&current===0)))return;
    const size=parseFloat(css.fontSize);
    const value=((sans?trackingFor(size):0)*size).toFixed(3)+'px';
    if(marked&&el.style.letterSpacing===value)return;
    el.dataset.trackFix='';
    el.style.setProperty('letter-spacing',value,'important');
  });
}
let queued=0;
const queueRetrack=()=>{cancelAnimationFrame(queued);queued=requestAnimationFrame(retrack);};

const on=localStorage.getItem(KEY)!=='old';
document.documentElement.dataset.fonts=on?'aeonik':'old';
button.setAttribute('aria-checked',String(on));
button.setAttribute('aria-label','Aeonik fonts');
button.innerHTML=`<span style="position:relative;flex:none;width:32px;height:18px;border-radius:9px;background:${on?'#08b4ff':'rgba(255,255,255,.25)'}"><span style="position:absolute;top:2px;left:${on?16:2}px;width:14px;height:14px;border-radius:50%;background:#fff"></span></span>Aeonik`;
if(on){
  document.head.append(style);
  dropOld();
  new MutationObserver(dropOld).observe(document.head,{childList:true,subtree:true,characterData:true});
  addEventListener('load',dropOld);
  document.querySelectorAll('link[rel="stylesheet"]').forEach(link=>link.addEventListener('load',dropOld));
  const startTracking=()=>{
    retrack();
    new MutationObserver(queueRetrack).observe(document.body,{childList:true,subtree:true});
    addEventListener('resize',queueRetrack);
    addEventListener('load',queueRetrack);
    document.fonts.ready.then(queueRetrack);
  };
  if(document.body)startTracking();else addEventListener('DOMContentLoaded',startTracking);
}
// Откат и возврат — с перезагрузкой: снятые правила проще вернуть заново загруженной страницей.
button.addEventListener('click',()=>{localStorage.setItem(KEY,on?'old':'aeonik');location.reload();});
// На десктопе кнопка стоит под копирайтом, во второй строке нижнего ряда (Борис, 21.12); соцсети остаются справа в первой.
const layout=document.createElement('style');
layout.textContent="@media(min-width:1180px){[data-font-trial-toggle]{grid-column:1/3;grid-row:2;justify-self:start}[data-shared-footer] [data-name='footer__bottom'] .premium-footer-socials{grid-row:1}}";
document.head.append(layout);
// Кнопка живёт в нижнем ряду подвала, в разметке — перед соцсетями.
// Подвал собирается позже и может пересобраться, поэтому место ищется повторно.
const mount=()=>{
  if(button.isConnected)return;
  const bottom=document.querySelector('[data-shared-footer] [data-name="footer__bottom"]');
  const socials=bottom?.querySelector('.premium-footer-socials');
  if(bottom&&socials)bottom.insertBefore(button,socials);
};
const startMount=()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});};
if(document.body)startMount();else addEventListener('DOMContentLoaded',startMount);
