/* фильтр/сортировка/поиск в списке */
(function(){const list=$('#list');if(!list)return;const cards=[...list.children];const orig=cards.slice();
const data=new Map(cards.map(c=>{const p=P[c.dataset.id]||[];return [c,{t:((p[9]||p[1]||'')+' '+(p[2]||'')).toLowerCase(),p:p[3]||0}]}));
function apply(){const q=$('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean),s=$('#sort').value;
 let arr=orig.filter(c=>q.every(w=>data.get(c).t.includes(w)));
 if(s=='pa')arr.sort((a,b)=>(data.get(a).p||1e12)-(data.get(b).p||1e12));if(s=='pd')arr.sort((a,b)=>data.get(b).p-data.get(a).p);if(s=='n')arr.sort((a,b)=>data.get(a).t.localeCompare(data.get(b).t,'ru'));
 cards.forEach(c=>c.style.display='none');arr.forEach(c=>{c.style.display='';list.appendChild(c)});
 $('#found').textContent=arr.length+' '+(arr.length%10==1&&arr.length%100!=11?'товар':(arr.length%10>=2&&arr.length%10<=4&&(arr.length%100<10||arr.length%100>=20)?'товара':'товаров'));
 let e=$('#emptyMsg');if(!arr.length){if(!e){e=document.createElement('div');e.id='emptyMsg';e.className='empty';e.innerHTML='Ничего не найдено. Попробуйте другой запрос или <a style="text-decoration:underline" data-wa="Здравствуйте! Ищу оборудование: '+$('#q').value+'">спросите менеджера в WhatsApp</a>.';list.appendChild(e);bindWa(e)}}else e&&e.remove()}
$('#q').addEventListener('input',apply);$('#sort').addEventListener('change',apply);
if(location.hash.startsWith('#q-')){$('#q').value=decodeURIComponent(location.hash.slice(3)).replace(/-/g,' ');apply()}})();
