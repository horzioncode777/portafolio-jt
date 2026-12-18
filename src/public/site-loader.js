(() => {
 const key='jt-portfolio-opened';
 let firstVisit=true;
 try{
  firstVisit=!sessionStorage.getItem(key)||performance.getEntriesByType('navigation')[0]?.type==='reload';
  sessionStorage.setItem(key,'1');
 }catch{}
 document.documentElement.classList.add('site-is-loading');
 if(!firstVisit)document.documentElement.classList.add('site-transition-loading');
 setTimeout(()=>{
  document.documentElement.classList.remove('site-is-loading','site-transition-loading');
  document.querySelector('.site-loader')?.remove();
 },firstVisit?1000:1000/6);
})();
