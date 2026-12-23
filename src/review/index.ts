// Review comments on every page of the site: vite.config.js adds this script to each HTML, pages never import it.
// Loaded once the DOM is ready and the main thread is idle (not on window load: Home's media keeps that ~8 s away).
// The tool stays tucked behind the left edge (app.ts).
const load=()=>import('./app').then(m=>m.startReview()).catch(error=>console.warn('Review tool failed to load',error));
if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:2000});else setTimeout(load,800);
export {};
