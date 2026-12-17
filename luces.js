(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let lit, timer;
 function off(){
  clearTimeout(timer);
  lit?.classList.remove('encendida');
  lit=null;
 }
 function light(el,e){
  if(!el){off();return}
  if(el!==lit){off();lit=el;lit.classList.add('encendida')}
  const r=el.getBoundingClientRect();
  const clamp=n=>Math.max(10,Math.min(90,n))+'%';
  el.style.setProperty('--lx',!e||still.matches?'50%':clamp(100*(e.clientX-r.left)/r.width));
  el.style.setProperty('--ly',!e||still.matches?'40%':clamp(100*(e.clientY-r.top)/r.height));
 }
 const cells=[...document.querySelectorAll('footer .pile>div')];
 document.querySelectorAll('.face,.carton,.gift .mini i,footer .pile>div').forEach(el=>{
  const glow=document.createElement('span');
  glow.className='luz';glow.setAttribute('aria-hidden','true');el.append(glow);
 });
 function aim(e){
  const target=e.target;
  if(!(target instanceof Element))return;
  if(target.closest('.reveal')){
   light(cells.find(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}),e);return
  }
  const icon=target.closest('summary')?.querySelector('.carton,.mini i');
  light(icon||target.closest('.face')||target.closest('.parcel')?.querySelector('.selected'),icon?null:e);
 }
 document.addEventListener('pointermove',aim,{passive:true});
 document.addEventListener('pointerdown',aim,{passive:true});
 document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')timer=setTimeout(off,450)});
 document.addEventListener('pointercancel',off);
 document.documentElement.addEventListener('pointerleave',off);
 window.addEventListener('blur',off);
 window.addEventListener('scroll',off,{passive:true});
 document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))light(e.target.closest('summary')?.querySelector('.carton,.mini i')||e.target.closest('.face')||(e.target.matches('.reveal')?cells.at(-1):null))});
 document.addEventListener('focusout',off);
})();
