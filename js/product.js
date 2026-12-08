(function(){const img=$('#ppImg');$$('.pp-thumbs button').forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.src;$$('.pp-thumbs button').forEach(x=>x.classList.toggle('on',x==b))}));
$('#ppMain')?.addEventListener('click',()=>{const z=$('#zoom');z.querySelector('img').src=img.src;z.classList.add('on')});
$('#zoom')?.addEventListener('click',()=>$('#zoom').classList.remove('on'));document.addEventListener('keydown',e=>{if(e.key=='Escape')$('#zoom')?.classList.remove('on')})})();
