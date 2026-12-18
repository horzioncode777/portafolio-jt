(() => {
 const root=document.querySelector('.featured-carousel');
 if(!root)return;
 const track=root.querySelector('.featured-track');
 const cards=[...track.querySelectorAll('.project-card')];
 const position=root.querySelector('.featured-position');
 const progress=root.querySelector('.featured-progress>span');
 const toggle=root.querySelector('.featured-toggle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,last=0,frame=0,timer=0,drag=null,suppressClick=false,hover=false,inView=false,paused=reduced.matches;
 const step=()=>cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;
 function sync(){
  const distance=Math.max(1,step());
  const max=Math.max(0,track.scrollWidth-track.clientWidth);
  last=Math.ceil(max/distance-.01);
  index=track.scrollLeft>=max-2?last:Math.min(last,Math.round(track.scrollLeft/distance));
  position.textContent=`${String(index+1).padStart(2,'0')} / ${String(last+1).padStart(2,'0')}`;
  progress.style.width=`${100/(last+1)}%`;
  progress.style.transform=`translateX(${index*100}%)`;
  const center=track.scrollLeft+track.clientWidth/2;
  const closest=cards.reduce((best,card)=>Math.abs(card.offsetLeft-cards[0].offsetLeft+card.offsetWidth/2-center)<Math.abs(best.offsetLeft-cards[0].offsetLeft+best.offsetWidth/2-center)?card:best,cards[0]);
  cards.forEach(card=>card.classList.toggle('is-spotlight',card===closest));
 }
 function schedule(){
  clearTimeout(timer);
  if(!paused&&!reduced.matches&&!hover&&!drag&&inView&&!document.hidden&&!root.contains(document.activeElement)&&last>0){
   timer=setTimeout(()=>{go(index+1);schedule();},6500);
  }
 }
 function go(next){
  const target=(next+last+1)%(last+1);
  track.scrollTo({left:Math.min(target*step(),track.scrollWidth-track.clientWidth),behavior:reduced.matches?'instant':'smooth'});
 }
 function updateToggle(){
  toggle.setAttribute('aria-pressed',String(paused));
  toggle.setAttribute('aria-label',paused?'Reanudar carrusel de proyectos':'Pausar carrusel de proyectos');
  toggle.querySelector('.featured-pause-icon').hidden=paused;
  toggle.querySelector('.featured-play-icon').hidden=!paused;
 }
 root.querySelector('.featured-prev').addEventListener('click',()=>{go(index-1);schedule();});
 root.querySelector('.featured-next').addEventListener('click',()=>{go(index+1);schedule();});
 toggle.addEventListener('click',()=>{paused=!paused;updateToggle();schedule();});
 track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(sync);schedule();},{passive:true});
 track.addEventListener('keydown',event=>{
  if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
  event.preventDefault();
  go(event.key==='Home'?0:event.key==='End'?last:index+(event.key==='ArrowRight'?1:-1));
 });
 // Native touch scrolling keeps vertical page navigation and pinch zoom available.
 track.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='mouse'||event.button!==0)return;
  suppressClick=false;drag={id:event.pointerId,x:event.clientX,left:track.scrollLeft,moved:false};schedule();
 });
 track.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const distance=event.clientX-drag.x;
  if(!drag.moved&&Math.abs(distance)>7){drag.moved=true;track.setPointerCapture(event.pointerId);track.classList.add('is-dragging');}
  if(drag.moved){event.preventDefault();track.scrollLeft=drag.left-distance;}
 });
 function finish(event){
  if(!drag||event.pointerId!==drag.id)return;
  const moved=drag.moved;drag=null;
  track.classList.remove('is-dragging');
  if(track.hasPointerCapture(event.pointerId))track.releasePointerCapture(event.pointerId);
  if(moved){suppressClick=true;sync();go(index);}
  schedule();
 }
 track.addEventListener('pointerup',finish);
 track.addEventListener('pointercancel',finish);
 track.addEventListener('lostpointercapture',finish);
 track.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}},true);
 track.addEventListener('dragstart',event=>event.preventDefault());
 root.addEventListener('mouseenter',()=>{hover=true;schedule();});
 root.addEventListener('mouseleave',()=>{hover=false;if(drag&&!drag.moved)drag=null;schedule();});
 root.addEventListener('focusin',schedule);
 root.addEventListener('focusout',()=>requestAnimationFrame(schedule));
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{if(reduced.matches)paused=true;updateToggle();schedule();});
 new ResizeObserver(()=>{sync();schedule();}).observe(track);
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();},{threshold:.25}).observe(root);
 root.classList.add('is-enhanced');sync();updateToggle();
})();
