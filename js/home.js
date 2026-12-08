/* MAF PRO — главная */
const cities=['Алматы','Астана','Шымкент','Тараз','Актобе','Атырау','Актау','Караганда','Жезказган','Павлодар','Кокшетау','Костанай','Усть-Каменогорск','Семей','Кызылорда','Петропавловск','Талдыкорган','Уральск','Конаев'];
if($('#mq'))$('#mq').innerHTML=[...cities,...cities].map(c=>`<span>${c}</span>`).join('');
if($('#cities'))$('#cities').innerHTML=cities.map((c,i)=>`<span class="${i?'':'hq'}">${i?'':'★ '}${c}</span>`).join('');

/* hits */
const HITS=window.HITS||[];
function renderHits(f='all'){const list=HITS.map(id=>P[id]).filter(Boolean).filter(p=>f=='all'||(f=='s'&&p[3]<1e6)||(f=='m'&&p[3]>=1e6&&p[3]<3e6)||(f=='l'&&p[3]>=3e6));
  $('#prods').innerHTML=list.map(p=>cardHTML(p)).join('')}
if($('#prods')){renderHits();$('#pbar').addEventListener('click',e=>{const b=e.target.closest('.pill');if(!b)return;$$('#pbar .pill').forEach(x=>x.classList.toggle('on',x==b));renderHits(b.dataset.f)})}

/* quiz */
const steps=$$('.q-step'),ans={};let qi=0;
function qShow(){steps.forEach((s,i)=>s.classList.toggle('on',i==qi));$('#qbar').style.width=((qi+1)/steps.length*100)+'%';
  $('#qn').textContent=qi<4?`Вопрос ${qi+1} из 4`:'Последний шаг';$('#qBack').style.visibility=qi?'visible':'hidden';$('#qNext').textContent=qi==4?'Получить подборку в WhatsApp':'Далее →'}
if(steps.length){
steps.forEach((s,i)=>s.querySelectorAll('.q-opt').forEach(o=>o.onclick=()=>{s.querySelectorAll('.q-opt').forEach(x=>x.classList.remove('sel'));o.classList.add('sel');ans[s.dataset.q]=o.textContent.trim().replace(/^\S+\s*/,'');setTimeout(()=>{if(qi==i&&qi<4){qi++;qShow()}},280)}));
$('#qBack').onclick=()=>{if(qi>0){qi--;qShow()}};
$('#qNext').onclick=()=>{
  if(qi<4){if(!ans[steps[qi].dataset.q]){toast('Выберите вариант ответа');return}qi++;qShow();return}
  const n=$('#qName').value.trim(),p=$('#qPhone').value.trim();if(p.replace(/\D/g,'').length<11){toast('Укажите телефон');$('#qPhone').focus();return}
  const t=`Здравствуйте! Прошёл подбор площадки на сайте.\nОбъект: ${ans['Объект']}\nТип: ${ans['Тип']}\nПлощадь: ${ans['Площадь']}\nБюджет: ${ans['Бюджет']}\nИмя: ${n||'—'}\nТелефон: ${p}`;
  window.open(waUrl(t),'_blank')||(location.href=waUrl(t));toast('Открываем WhatsApp…')};
qShow();}

/* reviews */
const revs=[
 ['Марат Кудайбергенов','Атырау','Заказывали детский игровой комплекс в Алматы. Работа выполнена профессионально, справились в срок, все детали качественные и аккуратные. Помогли с доставкой — нашли транспортную компанию и отправили. Ещё раз спасибо!'],
 ['Виктор','Павлодар','Среди множества компаний, делающих МАФ в Алматы, быстро приняли запрос и прислали выгодное предложение. Менеджер всё объяснил, дал советы и нарисовал проект по моим эскизам. Молодцы, ребята!'],
 ['Мансур','Атырауская область','Заказывали уличные тренажёры для посёлка, остались довольны сотрудничеством. Всё сделали качественно, в срок и установили. Отличная работа, спасибо компании MAF PRO!'],
 ['Акнур','Алматинская область','Алматы облысы, Жамбыл ауылының мектебіне арнайы жасалған тренажерлар. Maf-pro ұжымына жақсы жасалған жұмыс үшін алғысымды білдіргім келеді. Көп рахмет!'],
 ['Дидар','Усть-Каменогорск','Молодцы, очень хорошая работа! Жители нашего двора довольны и благодарны, дети в восторге! Спасибо!'],
 ['Жансая Дукеева','Семей','Өте сапалы товар. Балаларға қатты ұнады. Рахмет! Жұмыстарыңыз алға баса берсін!'],
];
if($('#revs')){$('#revs').innerHTML=revs.map(r=>`<div class="rev"><div class="stars">★★★★★</div><p>${r[2]}</p><div class="rev-who"><span class="ava">${r[0][0]}</span><div><b>${r[0]}</b><span>${r[1]}</span></div></div></div>`).join('');
const rs=d=>$('#revs').scrollBy({left:d*($('.rev').offsetWidth+20),behavior:'smooth'});$('#rp').onclick=()=>rs(-1);$('#rn').onclick=()=>rs(1);}
observe();bindWa();

/* hero stage */
(function(){const st=$('#stage');if(!st)return;const items=$$('#stage .item'),dots=$$('#dots button'),T=window.HERO_TAGS||[];let k=0,tm;
function go(n){k=(n+items.length)%items.length;items.forEach((e,i)=>e.classList.toggle('on',i==k));dots.forEach((e,i)=>e.classList.toggle('on',i==k));
 if(T[k]){$('#tagT').textContent=T[k][0];$('#tagP').textContent=T[k][1];$('#tagc').href=T[k][2]}}
const auto=()=>{clearInterval(tm);tm=setInterval(()=>go(k+1),4200)};dots.forEach(d=>d.onclick=()=>{go(+d.dataset.k);auto()});auto();
if(matchMedia('(pointer:fine)').matches){st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 items.forEach(i=>i.querySelector('img').style.transform=`translate(${x*-18}px,${y*-12}px) rotateY(${x*6}deg)`);$('#stage .floor').style.transform=`translate(calc(-50% + ${x*10}px),calc(-50% + ${y*6}px))`});
 st.addEventListener('mouseleave',()=>{items.forEach(i=>i.querySelector('img').style.transform='');$('#stage .floor').style.transform=''})}})();
/* drag-scroll strip */
(function(){const s=$('#strip');if(!s)return;let d=false,x0,l0,moved=false;s.addEventListener('mousedown',e=>{d=true;moved=false;x0=e.pageX;l0=s.scrollLeft;s.style.scrollSnapType='none'});
addEventListener('mouseup',()=>{d=false;s.style.scrollSnapType=''});s.addEventListener('mousemove',e=>{if(!d)return;const dx=e.pageX-x0;if(Math.abs(dx)>4)moved=true;s.scrollLeft=l0-dx});
s.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true)})();
