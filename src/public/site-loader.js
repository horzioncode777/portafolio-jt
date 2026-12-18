(() => {
 const key='jt-portfolio-opened';
 let show=true;
 try{
  show=!sessionStorage.getItem(key)||performance.getEntriesByType('navigation')[0]?.type==='reload';
  sessionStorage.setItem(key,'1');
 }catch{}
 if(!show)return;
 document.documentElement.classList.add('site-is-loading');
 setTimeout(()=>{
  document.documentElement.classList.remove('site-is-loading');
  document.querySelector('.site-loader')?.remove();
 },1000);
})();
