/* Relief 3D : les blocs marqués .tilt (et la carte de révision) s'inclinent sous la souris ou le doigt, avec un reflet. */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const SEL='.tilt,#rcard,.hero';const MAX=7;let el=null,raf=0,px=0,py=0;
  const off=()=>window.REVUI?.get?.().motion==='off';
  function apply(){raf=0;if(!el)return;const r=el.getBoundingClientRect(),x=(px-r.left)/r.width,y=(py-r.top)/r.height;
    if(x<-.1||x>1.1||y<-.1||y>1.1){reset();return}
    el.style.transform=`perspective(900px) rotateX(${((.5-y)*MAX).toFixed(2)}deg) rotateY(${((x-.5)*MAX).toFixed(2)}deg) scale(1.01)`;
    el.style.setProperty('--gx',(x*100).toFixed(1)+'%');el.style.setProperty('--gy',(y*100).toFixed(1)+'%');el.style.setProperty('--go',1)}
  function reset(){if(!el)return;const e=el;e.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)';e.style.transform='';e.style.setProperty('--go',0);setTimeout(()=>{if(e!==el)e.style.transition=''},500);el=null}
  function move(e){if(off())return;const t=e.target.closest?.(SEL);if(t!==el){reset();el=t;if(el)el.style.transition='transform .12s ease-out'}if(!el)return;px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(apply)}
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e)},{passive:true});
  addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')move(e)},{passive:true});
  addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()},{passive:true});
  addEventListener('pointercancel',reset,{passive:true});
  document.addEventListener('mouseleave',reset);addEventListener('scroll',()=>{if(el&&!matchMedia('(hover:hover)').matches)reset()},{passive:true});
})();
