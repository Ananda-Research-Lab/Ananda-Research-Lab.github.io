(() => {
  document.querySelectorAll('.gallery-toggle').forEach(button=>button.addEventListener('click',()=>{
    const gallery=button.closest('.project-gallery');
    const groups=[...gallery.querySelectorAll('.gallery-section, .gallery-grid')];
    const collapse=groups.some(group=>!group.hidden);
    groups.forEach(group=>{group.hidden=collapse});
    button.setAttribute('aria-expanded',String(!collapse));
    button.textContent=collapse?'Expand gallery':'Collapse gallery';
  }));
  const dialog=document.querySelector('.gallery-dialog');
  if(!dialog)return;
  const image=dialog.querySelector('img'), caption=dialog.querySelector('p');
  let opener=null;
  document.querySelectorAll('.gallery-image').forEach(button=>button.addEventListener('click',()=>{opener=button;image.src=button.dataset.full;image.alt=button.querySelector('img').alt;caption.textContent=button.closest('figure').querySelector('figcaption').textContent;dialog.showModal();dialog.querySelector('.gallery-close').focus()}));
  dialog.querySelector('.gallery-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{image.removeAttribute('src');if(opener)opener.focus()});
})();
