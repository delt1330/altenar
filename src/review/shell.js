// Comments beside the page. In this mode the tab holds a shell: the page itself lives in a frame next to the list, so its
// own window is narrower and everything measured from the window (vw, fixed blocks, scroll animations) stays right.
// vite.config.js inlines this first in every page: it stops the page before anything loads and puts the shell in
// its place. The address stays the page's own; app.ts, running inside the frame, draws the tool here and sizes the frame.
(function(){
  try{
    if(window!==window.top||!JSON.parse(sessionStorage.getItem('altenar-review-view')||'{}').dock)return;
  }catch(e){return;}
  window.stop();
  var doc=document.documentElement;
  doc.setAttribute('data-review-shell','');
  // Built node by node: a head or body tag spelled out here would catch the bundler's own insertions.
  var style=document.createElement('style'),head=document.createElement('head'),body=document.createElement('body');
  style.textContent='html,body{margin:0;height:100%;overflow:hidden;background:#05070b}iframe{position:fixed;left:0;top:0;width:100%;height:100%;border:0;transform-origin:0 0}';
  head.append(style);doc.replaceChildren(head,body);
  var frame=document.createElement('iframe');
  frame.id='altenar-review-page';frame.allow='autoplay; fullscreen; clipboard-write';frame.src=location.href;
  body.append(frame);
})();
