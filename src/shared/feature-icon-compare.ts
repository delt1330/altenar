// Features Overview on Sportsbook: a small switch between the accepted icons
// (default) and the previous set, for comparison. The choice is a root
// attribute read by sportsbook-feature-icons.css and is kept for the tab.
const KEY='altenar-feature-icons';
export function mountFeatureIconCompare(){
  const shell=document.querySelector<HTMLElement>('.tp-features .tp-feature-shell');
  if(!shell)return false;
  if(shell.querySelector('.feature-icon-compare'))return true;
  const root=document.documentElement;
  const bar=document.createElement('div');
  bar.className='feature-icon-compare';bar.setAttribute('role','group');bar.setAttribute('aria-label','Icon set');
  const buttons=(['new','old'] as const).map(set=>{
    const button=document.createElement('button');
    button.type='button';button.textContent=set==='new'?'New icons':'Old';
    button.addEventListener('click',()=>apply(set));
    bar.append(button);return [set,button] as const;
  });
  const apply=(set:'new'|'old')=>{
    if(set==='old')root.dataset.featureIcons='old';else delete root.dataset.featureIcons;
    buttons.forEach(([name,button])=>button.setAttribute('aria-pressed',String(name===set)));
    try{sessionStorage.setItem(KEY,set);}catch{}
  };
  let saved:string|null=null;try{saved=sessionStorage.getItem(KEY);}catch{}
  apply(saved==='old'?'old':'new');
  if(getComputedStyle(shell).position==='static')shell.style.position='relative';
  shell.append(bar);
  return true;
}
