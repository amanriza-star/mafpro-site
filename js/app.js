/* MAF PRO — общие скрипты сайта */
const WA='77016655656';
const R=document.body.dataset.r||'';
const waUrl=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const fmt=n=>Math.round(n).toLocaleString('ru-RU').replace(/,/g,' ')+' ₸';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function imgHTML(src,alt=''){alt=String(alt).replace(/"/g,'&quot;');if(src&&src[0]=='@'){const [n,x,y]=src.slice(1).split(',').map(Number);return `<span class="ph" role="img" aria-label="${alt}" style="background-image:url(${R}a/${n}.jpg);background-position:${(x*100/7).toFixed(4)}% ${(y*100/7).toFixed(4)}%"></span>`}return `<img src="${R}${src}" alt="${alt}" loading="lazy">`}
const plink=p=>window.PREVIEW?`${R}p.html#${p[0]}`:`${R}product/${p[6]}.html`;
const P={}; (window.PRODUCTS||[]).forEach(p=>P[p[0]]=p); // [id,title,sku,price,priceold,img,slug,cats]

function bindWa(root=document){root.querySelectorAll('[data-wa]').forEach(a=>{a.href=waUrl(a.dataset.wa);a.target='_blank';a.rel='noopener'})}
let tt;function toast(t){const el=$('#toast');if(!el)return;el.querySelector('span').textContent=t;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),1800)}

/* header + menu */
const hdr=$('#hdr');
if(hdr&&!hdr.classList.contains('solid')){const f=()=>hdr.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',f,{passive:true});f()}
const MI=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="'+d+'"/></svg>';
const setMenu=o=>{$('#mnav')?.classList.toggle('on',o);document.body.classList.toggle('menu-open',o);const bg=$('#burger');if(bg)bg.innerHTML=MI(o?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h10')};
$('#burger')?.addEventListener('click',()=>setMenu(!$('#mnav').classList.contains('on')));
$$('#mnav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* cart (смета) */
let cart={};
try{cart=JSON.parse(localStorage.getItem('mafcart')||'{}')}catch(e){}
Object.keys(cart).forEach(k=>{if(!P[k])delete cart[k]});
const saveCart=()=>{try{localStorage.setItem('mafcart',JSON.stringify(cart))}catch(e){}};
function renderCart(){
  const ids=Object.keys(cart).filter(k=>cart[k]>0),cnt=ids.reduce((s,k)=>s+cart[k],0);
  const cc=$('#cartCount');if(cc){cc.textContent=cnt;cc.classList.toggle('on',cnt>0)}
  const list=$('#cartList');if(!list)return;
  let total=0,noPrice=false;
  list.innerHTML=ids.length?ids.map(id=>{const p=P[id];if(!p[3])noPrice=true;total+=p[3]*cart[id];
    return `<div class="ci"><a href="${plink(p)}" class="ci-img">${imgHTML(p[5])}</a><div><b>${p[1]}</b><small>${p[2]?p[2]+' · ':''}${p[3]?fmt(p[3]):'цена по запросу'}</small>
    <div class="qty"><button data-q="-1" data-id="${id}">−</button><b>${cart[id]}</b><button data-q="1" data-id="${id}">+</button></div></div>
    <button class="ci-del" data-del="${id}" aria-label="Удалить">×</button></div>`}).join('')
    :'<div class="dr-empty"><div style="font-size:44px">📋</div><p style="margin-top:10px">Смета пока пуста.<br>Добавляйте товары из каталога кнопкой «В смету».</p><a class="btn btn-dark" style="margin-top:20px" href="'+R+'catalog.html">Открыть каталог</a></div>';
  $('#cartTotal').textContent=fmt(total)+(noPrice?' +':'');
  const txt='Здравствуйте! Хочу получить КП по смете с сайта:\n'+ids.map((id,i)=>{const p=P[id];return `${i+1}. ${p[9]||p[1]}${p[2]&&!(p[9]||p[1]).includes(p[2])?' ('+p[2]+')':''} — ${cart[id]} шт.${p[3]?' × '+fmt(p[3]):''}`}).join('\n')+`\nИтого оборудование: ${fmt(total)}\nПрошу рассчитать доставку и монтаж.`;
  const s=$('#cartSend');s.href=waUrl(txt);s.target='_blank';s.rel='noopener';s.classList.toggle('off',!ids.length);
}
const openCart=o=>{$('#drawer')?.classList.toggle('on',o);$('#ovl')?.classList.toggle('on',o)};
$('#cartOpen')?.addEventListener('click',()=>openCart(true));
$('#cartClose')?.addEventListener('click',()=>openCart(false));
$('#ovl')?.addEventListener('click',()=>openCart(false));
const PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>';
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');
  if(a){e.preventDefault();const id=a.dataset.add;if(!P[id])return;cart[id]=(cart[id]||0)+1;saveCart();renderCart();
    const html=a.innerHTML;a.classList.add('done');a.innerHTML='✓ В смете';toast('Добавлено в смету');setTimeout(()=>{a.classList.remove('done');a.innerHTML=html},1300)}
  const q=e.target.closest('[data-q]');if(q&&q.closest('#cartList')){cart[q.dataset.id]=Math.max(0,cart[q.dataset.id]+ +q.dataset.q);saveCart();renderCart()}
  const d=e.target.closest('[data-del]');if(d){delete cart[d.dataset.del];saveCart();renderCart()}
});
renderCart();

/* product card html (used by catalog/home) */
const RULER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>';
function cardHTML(p,extra=''){const [id,t,sku,price,po,img,slug,cats,dims,full]=p;
  return `<article class="prod">
  <a class="prod-img" href="${plink(p)}">${extra}${po>price&&price?'<span class="tag">−'+Math.round((1-price/po)*100)+'%</span>':''}${imgHTML(img,full||t)}</a>
  <div class="prod-body">${sku?`<span class="prod-sku">${sku}</span>`:''}<h3><a href="${plink(p)}">${t}</a></h3><div class="prod-dims">${dims?RULER+dims:'&nbsp;'}</div>
  <div class="prod-foot"><span class="price">${price?fmt(price):'<small>Цена по запросу</small>'}${po>price&&price?`<s>${fmt(po)}</s>`:''}</span><button class="add" data-add="${id}" aria-label="В смету">${PLUS}<span>В смету</span></button></div></div></article>`}

/* phone mask */
$$('input[inputmode=tel]').forEach(i=>i.addEventListener('input',()=>{let d=i.value.replace(/\D/g,'');if(d[0]=='8')d='7'+d.slice(1);if(d&&d[0]!='7')d='7'+d;d=d.slice(0,11);
  let r='+7';if(d.length>1)r+=' ('+d.slice(1,4);if(d.length>=4)r+=') '+d.slice(4,7);if(d.length>=7)r+='-'+d.slice(7,9);if(d.length>=9)r+='-'+d.slice(9,11);i.value=d?r:''}));

/* lead form */
$('#leadForm')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
  if(!String(f.get('name')||'').trim()){toast('Укажите имя');return} if(String(f.get('phone')||'').replace(/\D/g,'').length<11){toast('Укажите телефон');return}
  const t=`Заявка с сайта MAF PRO\nИмя: ${f.get('name')}\nТелефон: ${f.get('phone')}\nНужно: ${f.get('type')}\nКомментарий: ${f.get('msg')||'—'}`;
  window.open(waUrl(t),'_blank')||(location.href=waUrl(t));toast('Открываем WhatsApp…')});

/* reveal + counters */
const count=el=>{const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',from=to>1900?to-30:0,t0=performance.now(),D=1600;
  const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=pre+Math.round(from+(to-from)*e).toLocaleString('ru-RU').replace(/,/g,' ')+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -30px 0px'});
function observe(root=document){root.querySelectorAll('.rv:not(.in), .stat b').forEach(el=>io.observe(el))}
observe();
bindWa();
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
