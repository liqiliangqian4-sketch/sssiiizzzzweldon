(() => {
  const dlg=document.querySelector('#lightbox'),img=document.querySelector('#lightboxImg'),title=document.querySelector('#lightboxTitle');
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-lightbox]');
    if(b){img.src=b.dataset.lightbox;img.alt=b.querySelector('img')?.alt||'';title.textContent=b.dataset.title||'';dlg.showModal();}
    if(e.target===dlg||e.target.closest('.lightbox .close'))dlg.close();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.open)dlg.close();});
})();
