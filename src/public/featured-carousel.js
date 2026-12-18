(() => {
 const root=document.querySelector('.featured-carousel');
 if(!root)return;
 const track=root.querySelector('.featured-track');
 const originals=[...track.querySelectorAll('.project-card')];
 if(originals.length<2)return;
 const count=originals.length;
 originals.forEach((card,i)=>{card.dataset.projectIndex=i;});
 // Identical buffers on both sides let touch, drag and arrow navigation loop seamlessly.
 function clone(card){
  const copy=card.cloneNode(true);
  copy.dataset.loopCopy='true';copy.setAttribute('aria-hidden','true');copy.tabIndex=-1;
  return copy;
 }
 track.prepend(...originals.map(clone));track.append(...originals.map(clone));
 const cards=[...track.querySelectorAll('.project-card')];
 const position=root.querySelector('.featured-position');
 const progress=root.querySelector('.featured-progress>span');
 const toggle=root.querySelector('.featured-toggle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,timer=0,settleTimer=0,rebaseFrame=0,drag=null,suppressClick=false,hover=false,inView=false,paused=reduced.matches;
 let index=0,previousStep=0;
 const step=()=>cards[1].offsetLeft-cards[0].offsetLeft;
 const cycle=()=>count*step();
 const mod=value=>((value%count)+count)%count;
 function jump(left){
  cancelAnimationFrame(rebaseFrame);
  track.classList.add('is-rebasing');
  track.scrollTo({left,behavior:'instant'});
  rebaseFrame=requestAnimationFrame(()=>{track.classList.remove('is-rebasing');});
 }
 function sync(){
  const distance=step();if(distance<=0)return;
  index=mod(Math.round(track.scrollLeft/distance)-count);
  const label=`${String(index+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}`;
  if(position.textContent!==label)position.textContent=label;
  progress.style.width=`${100/count}%`;progress.style.transform=`translateX(${index*100}%)`;
  const center=track.scrollLeft+track.clientWidth/2;
  const closest=cards.reduce((best,card)=>Math.abs(card.offsetLeft-cards[0].offsetLeft+card.offsetWidth/2-center)<Math.abs(best.offsetLeft-cards[0].offsetLeft+best.offsetWidth/2-center)?card:best,cards[0]);
  cards.forEach(card=>card.classList.toggle('is-spotlight',card.dataset.projectIndex===closest.dataset.projectIndex));
 }
 function normalize(){
  if(drag)return;
  const width=cycle();if(!width)return;
  let left=track.scrollLeft;
  while(left<width-.5)left+=width;
  while(left>=2*width-.5)left-=width;
  if(Math.abs(left-track.scrollLeft)>.5)jump(left);
  sync();
 }
 function schedule(){
  clearTimeout(timer);
  if(!paused&&!reduced.matches&&!hover&&!drag&&inView&&!document.hidden&&!root.contains(document.activeElement)){
   timer=setTimeout(()=>{move(1);schedule();},6500);
  }
 }
 function scrollToCard(physicalIndex){
  track.scrollTo({left:physicalIndex*step(),behavior:reduced.matches?'instant':'smooth'});
 }
 function move(direction){
  normalize();
  scrollToCard(Math.round(track.scrollLeft/step())+direction);
 }
 function updateToggle(){
  toggle.setAttribute('aria-pressed',String(paused));
  toggle.setAttribute('aria-label',paused?'Reanudar carrusel de proyectos':'Pausar carrusel de proyectos');
  toggle.querySelector('.featured-pause-icon').hidden=paused;
  toggle.querySelector('.featured-play-icon').hidden=!paused;
 }
 root.querySelector('.featured-prev').addEventListener('click',()=>{move(-1);schedule();});
 root.querySelector('.featured-next').addEventListener('click',()=>{move(1);schedule();});
 toggle.addEventListener('click',()=>{paused=!paused;updateToggle();schedule();});
 track.addEventListener('scroll',()=>{
  cancelAnimationFrame(frame);frame=requestAnimationFrame(sync);
  clearTimeout(settleTimer);settleTimer=setTimeout(normalize,160);schedule();
 },{passive:true});
 track.addEventListener('scrollend',normalize);
 track.addEventListener('keydown',event=>{
  if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
  event.preventDefault();
  if(event.key==='Home'||event.key==='End')scrollToCard(count+(event.key==='Home'?0:count-1));
  else move(event.key==='ArrowRight'?1:-1);
 });
 // Native touch scrolling preserves vertical page navigation and pinch zoom.
 track.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='mouse'||event.button!==0)return;
  normalize();suppressClick=false;drag={id:event.pointerId,x:event.clientX,left:track.scrollLeft,moved:false};schedule();
 });
 track.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const distance=event.clientX-drag.x;
  if(!drag.moved&&Math.abs(distance)>7){drag.moved=true;track.setPointerCapture(event.pointerId);track.classList.add('is-dragging');}
  if(drag.moved){
   event.preventDefault();track.scrollLeft=drag.left-distance;
   const width=cycle();
   if(track.scrollLeft<step()||track.scrollLeft>width*2.5){
    const shift=track.scrollLeft<width?width:-width;
    track.scrollLeft+=shift;drag.left+=shift;
   }
  }
 });
 function finish(event){
  if(!drag||event.pointerId!==drag.id)return;
  const moved=drag.moved;drag=null;track.classList.remove('is-dragging');
  if(track.hasPointerCapture(event.pointerId))track.releasePointerCapture(event.pointerId);
  if(moved){suppressClick=true;scrollToCard(Math.round(track.scrollLeft/step()));}
  schedule();
 }
 track.addEventListener('pointerup',finish);track.addEventListener('pointercancel',finish);track.addEventListener('lostpointercapture',finish);
 track.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}},true);
 track.addEventListener('dragstart',event=>event.preventDefault());
 root.addEventListener('mouseenter',()=>{hover=true;schedule();});
 root.addEventListener('mouseleave',()=>{hover=false;if(drag&&!drag.moved)drag=null;schedule();});
 root.addEventListener('focusin',schedule);root.addEventListener('focusout',()=>requestAnimationFrame(schedule));
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{if(reduced.matches)paused=true;updateToggle();schedule();});
 new ResizeObserver(()=>{
  const currentStep=step();
  if(currentStep&&Math.abs(currentStep-previousStep)>.5){jump((count+index)*currentStep);previousStep=currentStep;}
  const cardHeight=originals[0].offsetHeight;
  root.style.setProperty('--featured-card-center',`${track.offsetTop+18+cardHeight/2}px`);
  sync();schedule();
 }).observe(track);
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();},{threshold:.25}).observe(root);
 root.classList.add('is-enhanced');jump(cycle());sync();updateToggle();
})();
