(() => {
 const menuButton=document.querySelector('.menu-toggle');
 const menu=document.getElementById('navigation');
 const close=()=>{menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Deschide meniul');document.body.classList.remove('menu-open');};
 menuButton?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Închide meniul':'Deschide meniul');document.body.classList.toggle('menu-open',open);});
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
 const copy=document.querySelector('[data-copy-email]');const toast=document.getElementById('toast');let toastTimer;
 copy?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('rubin.gpb@gmail.com');toast.textContent='Adresa de email a fost copiată.';}catch{toast.textContent='Email: rubin.gpb@gmail.com';}toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2900);});
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}})},{threshold:.08,rootMargin:'0px 0px -20px 0px'});
   document.querySelectorAll('.principle,.exp-card,.intro-content,.rgpb-content,.method-flow>div,.perspective-grid,.contact-grid').forEach(x=>{x.classList.add('reveal');observer.observe(x)});
 }
})();
