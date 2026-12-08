/* общий каталог: поиск + фильтр + подгрузка */
(function(){const G={};(window.GROUPS||[]).forEach(g=>G[g[0]]=g[2]);let shown=24,res=[];
function apply(reset){if(reset)shown=24;const q=$('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean),g=$('#grp').value,s=$('#sort').value;
 res=PRODUCTS.filter(p=>(!g||p[7].some(c=>G[g].includes(c)))&&q.every(w=>(p[9]+' '+p[2]).toLowerCase().includes(w)));
 if(s=='pa')res.sort((a,b)=>(a[3]||1e12)-(b[3]||1e12));if(s=='pd')res.sort((a,b)=>b[3]-a[3]);
 $('#all-list').innerHTML=res.length?res.slice(0,shown).map(p=>cardHTML(p)).join(''):'<div class="empty">Ничего не найдено. <a style="text-decoration:underline" data-wa="Здравствуйте! Ищу оборудование: '+$('#q').value+'">Спросите менеджера в WhatsApp</a> — изготовим под заказ.</div>';
 bindWa($('#all-list'));$('#found').textContent='Найдено: '+res.length;$('#more').style.display=res.length>shown?'':'none'}
$('#q').addEventListener('input',()=>apply(1));$('#grp').addEventListener('change',()=>apply(1));$('#sort').addEventListener('change',()=>apply(1));
$('#more').addEventListener('click',()=>{shown+=24;apply()});apply(1)})();
