/* Boshqaruv paneli: kirish, lidlar, urug'lar, sozlamalar. Ma'lumot: leads/*, products/*, config/site, private/auth */
{
const $=i=>document.getElementById(i),A=$('adm'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ST={new:'Yangi',call:'Bog‘lanildi',deal:'Kelishildi',sold:'Sotildi',lost:'Rad etildi'},SRC=['Sayt','Instagram','Telegram','Telefon','Do‘kon','Tanish'];
const nf=n=>Number(n||0).toLocaleString('ru-RU').replace(/\u00a0/g,' '),day=d=>{const x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`},dm=s=>s?s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4):'',when=t=>dm(day(t))+' '+new Date(t).toTimeString().slice(0,5);
let db,user,owner=false,L=[],loaded=false,err='',tab='home',open=false,subbed=false,auth=null,tries=0,F={q:'',s:'',p:''};
const toast=m=>{let t=$('toast');t.textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>t.textContent='',3500)};
const fail=e=>toast(e?.code=='quota_exceeded'?'Joy to‘lgan, eski lidlarni o‘chiring.':'Saqlanmadi. Internetni tekshirib, qayta bosing.');
const names=()=>SG.all().map(p=>p.n);

/* ---- kirish ---- */
const card=h=>{A.innerHTML=`<div class="lock">${h}</div><div id="toast" role="status"></div>`};
const back='<a class="btn txt" href="#top">Saytga qaytish</a>',lg='<img src="img/logo.png" alt="Sof Gold Seeds">';
const pw=(id,l,ac)=>`<label for="${id}">${l}<input id="${id}" type="password" autocomplete="${ac}" required minlength="8"></label>`;
const H=window.SGHOST,why=e=>({bad:'Login yoki parol noto‘g‘ri.',code:'Bir martalik kod noto‘g‘ri.',many:'Urinish ko‘p bo‘ldi. 10 daqiqadan keyin qayta kiring.',weak:'Parol kamida 8 ta belgi bo‘lsin.'}[e.code]||'Ulanib bo‘lmadi, qayta urinib ko‘ring.');
async function enter(){
 card(`<div>${lg}<p>Yuklanmoqda…</p>${back}</div>`);owner=true;db=await SG.db;
 try{const m=await H.api({op:'me'});if(location.hash!='#admin')return;auth={login:m.login};if(m.in)return start();m.setup?setup():login()}
 catch{card(`<div>${lg}<h1>Ulanib bo‘lmadi</h1><p>Birozdan keyin qayta urinib ko‘ring.</p><button id="again">Qayta urinish</button>${back}</div>`);$('again').onclick=enter}
}
function setup(){
 card(`<form id="sf">${lg}<h1>Login va parol yarating</h1><label for="s-c">Bir martalik kod<input id="s-c" required autocomplete="off"></label><label for="s-l">Login<input id="s-l" autocomplete="username" required></label>${pw('s-p','Parol','new-password')}${pw('s-q','Parolni takrorlang','new-password')}<p class="err" id="s-e" role="alert"></p><button id="s-b">Saqlash va kirish</button>${back}</form>`);
 $('sf').onsubmit=async e=>{e.preventDefault();if($('s-p').value!=$('s-q').value)return $('s-e').textContent='Ikki parol bir xil emas.';$('s-b').disabled=true;const l=$('s-l').value.trim();try{await H.api({op:'setup',code:$('s-c').value.trim(),login:l,password:$('s-p').value});auth={login:l};start()}catch(x){$('s-e').textContent=why(x);$('s-b').disabled=false}};
}
function login(){
 card(`<form id="lgf">${lg}<h1>Boshqaruv paneli</h1><label for="l-l">Login<input id="l-l" autocomplete="username" required></label>${pw('l-p','Parol','current-password')}<p class="err" id="l-e" role="alert"></p><button id="l-b">Kirish</button>${back}</form>`);
 $('lgf').onsubmit=async e=>{e.preventDefault();$('l-b').disabled=true;const l=$('l-l').value.trim();try{await H.api({op:'login',login:l,password:$('l-p').value});auth={login:l};start()}catch(x){$('l-e').textContent=why(x);$('l-b').disabled=false;$('l-p').value=''}};
}
/* ---- panel ---- */
const TABS={home:'Umumiy',leads:'Lidlar',goods:'Urug‘lar',conf:'Sozlamalar'};
function start(){
 open=true;
 A.innerHTML=`<header class="ah"><div><img src="img/mark.png" alt=""><b>Boshqaruv</b><a class="btn" id="a-site" href="#top" style="min-height:44px;background:#ffffff1f;color:#fff;font-size:15px">Saytni ko‘rish</a><button id="a-out">Chiqish</button></div><div class="at" role="tablist">${Object.entries(TABS).map(([k,v])=>`<button role="tab" data-t="${k}">${v}</button>`).join('')}</div></header><main class="am" id="am"></main><dialog id="dg"></dialog><div id="toast" role="status"></div>`;
 $('a-out').onclick=()=>{open=false;subbed=false;loaded=false;L=[];H.stop();H.api({op:'logout'}).catch(()=>{}).finally(login)};
 A.querySelector('.at').onclick=e=>{const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;draw()}};
 if(!subbed){subbed=true;const slow=setTimeout(()=>{if(!loaded){err='Lidlar hali yuklanmadi. Internetni tekshiring.';live()}},10000);
  db.collection('leads').onSnapshot(s=>{L=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.at-a.at);if(!s.metadata.fromCache||L.length){loaded=true;err='';clearTimeout(slow)}live()},()=>{clearTimeout(slow);subbed=false;open=false;loaded=false;$('dg')?.close();login();$('l-e').textContent='Kirish muddati tugadi, qayta kiring.'})}
 draw();
}
const live=()=>{if(!open)return;if(tab=='home')home();if(tab=='leads'&&$('rows'))rows();badge()};
const badge=()=>{const b=A.querySelector('[data-t=leads]');if(b){const n=L.filter(x=>x.st=='new').length;b.textContent='Lidlar'+(n?` (${n} yangi)`:'')}};
function draw(){A.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t==tab));({home,leads,goods,conf})[tab]();badge()}
const wait=()=>`<div class="empty"><b>${err||'Yuklanmoqda…'}</b></div>`;

function home(){
 const m=$('am');if(!loaded)return m.innerHTML='<h2>Umumiy holat</h2>'+wait();
 const td=day(Date.now()),mon=td.slice(0,7),due=L.filter(x=>x.next&&x.next<=td&&!['sold','lost'].includes(x.st)),sold=L.filter(x=>x.st=='sold'&&day(x.soldAt||x.at).startsWith(mon));
 const bars=(o,lab)=>{const e=Object.entries(o),mx=Math.max(1,...e.map(x=>x[1]));return e.map(([k,v])=>`<div class="br"><span>${esc(lab?lab[k]:k)}</span><i style="width:${v/mx*100}%"></i><em>${v}</em></div>`).join('')};
 const cnt=f=>L.reduce((o,x)=>(o[f(x)]=(o[f(x)]||0)+1,o),{}),top=o=>Object.fromEntries(Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,6)),by=cnt(x=>x.st);
 const ds=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return day(d)}),dc=ds.map(d=>L.filter(x=>day(x.at)==d).length),dx=Math.max(1,...dc);
 m.innerHTML=`<h2>Umumiy holat</h2><div class="k"><div class="hot"><b>${by.new||0}</b><span>yangi lid javob kutyapti</span></div><div><b>${due.length}</b><span>bugun bog‘lanish kerak</span></div><div><b>${sold.length}</b><span>shu oyda sotildi</span></div><div><b>${nf(sold.reduce((a,x)=>a+(+x.sum||0),0))}</b><span>so‘m, shu oydagi savdo</span></div></div>
 ${L.length?`${due.length?`<h3>Bugun bog‘laning</h3>${due.slice(0,6).map(x=>`<div class="pr" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(x.name||'Ismsiz')}</b><small>${esc(x.prod)} · ${esc(x.phone)}</small></div><button data-id="${esc(x.id)}">Ochish</button></div>`).join('')}`:''}
 <div class="g2"><div><h3>Holati bo‘yicha</h3>${bars(Object.fromEntries(Object.keys(ST).map(k=>[k,by[k]||0])),ST)}</div><div><h3>Oxirgi 14 kun</h3><div class="days">${dc.map((v,i)=>`<div title="${dm(ds[i])}: ${v}">${v||''}<i style="height:${v/dx*105}px"></i>${ds[i].slice(8)}</div>`).join('')}</div></div><div><h3>Urug‘ bo‘yicha</h3>${bars(top(cnt(x=>x.prod||'Tanlanmagan')))}</div><div><h3>Qayerdan keldi</h3>${bars(top(cnt(x=>x.src||'Sayt')))}</div></div>`:none()}`;
}
const none=()=>`<div class="empty"><h3>Hali lid yo‘q</h3><p>Mijoz Instagramda yozsa yoki qo‘ng‘iroq qilsa, shu yerga qo‘shing. Saytdagi tayyor buyurtma matnini shundoq joylab qo‘ysangiz, maydonlar o‘zi to‘ladi.</p><button data-add>Birinchi lidni qo‘shish</button></div>`;

function leads(){
 $('am').innerHTML=`<div class="hd" style="margin:0"><h2>Lidlar</h2><button data-add>Lid qo‘shish</button></div><div class="tl"><input id="q" type="search" placeholder="Ism, telefon yoki tuman" aria-label="Qidirish" value="${esc(F.q)}"><select id="fs" aria-label="Holati"><option value="">Barcha holatlar</option>${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${F.s==k?'selected':''}>${v}</option>`).join('')}</select><select id="fp" aria-label="Urug‘"><option value="">Barcha urug‘lar</option>${names().map(n=>`<option ${F.p==n?'selected':''}>${esc(n)}</option>`).join('')}</select><button class="sec" id="cc">Jadvalni nusxalash</button><button class="sec" id="cd" hidden>CSV yuklash</button></div><div id="rows"></div>`;
 $('q').oninput=e=>{F.q=e.target.value;rows()};$('fs').onchange=e=>{F.s=e.target.value;rows()};$('fp').onchange=e=>{F.p=e.target.value;rows()};
 $('cc').onclick=()=>navigator.clipboard.writeText(csv('\t')).then(()=>toast('Nusxalandi. Excel yoki Google Sheets’ga joylang.'),()=>toast('Nusxalab bo‘lmadi.'));
 claude.use('downloads').then(d=>{const b=$('cd');if(!d||!b)return;b.hidden=false;b.onclick=()=>d.save({filename:`sof-urug-lidlar-${day(Date.now())}.csv`,data:'\ufeff'+csv(',')}).catch(()=>{})});
 rows();
}
const pick=()=>{const q=F.q.trim().toLowerCase(),n=q.replace(/\D/g,'');return L.filter(x=>(!F.s||x.st==F.s)&&(!F.p||x.prod==F.p)&&(!q||[x.name,x.region,x.note,x.prod].join(' ').toLowerCase().includes(q)||n.length>2&&String(x.phone).replace(/\D/g,'').includes(n)))};
const csv=s=>[['Sana','Ism','Telefon','Urug‘','Miqdori','Manzil','Manba','Holati','Summa','Keyingi aloqa','Izoh'],...pick().map(x=>[when(x.at),x.name,x.phone,x.prod,x.qty,x.region,x.src,ST[x.st],x.sum,dm(x.next),x.note])].map(r=>r.map(c=>{c=String(c??'');if(/^[=@\-]|^\+(?!\d[\d ()-]*$)/.test(c))c="'"+c;return s==','?`"${c.replace(/"/g,'""')}"`:c.replace(/[\t\n]/g,' ')}).join(s)).join('\n');
function rows(){
 const r=$('rows');if(!r)return;if(r.contains(document.activeElement)&&document.activeElement.tagName=='SELECT')document.activeElement.blur();
 if(!loaded)return r.innerHTML=wait();if(!L.length)return r.innerHTML=none();
 const a=pick(),td=day(Date.now());
 r.innerHTML=a.length?a.slice(0,200).map(x=>`<div class="ld"><div><b>${esc(x.name||'Ismsiz')}</b><small>${when(x.at)} · ${esc(x.src)}</small></div><div><b>${esc(x.prod)}</b><small>${esc([x.qty,x.region].filter(Boolean).join(' · '))}</small></div><div><a href="tel:${esc(String(x.phone).replace(/[^\d+]/g,''))}">${esc(x.phone)}</a>${x.next?`<small class="${x.next<=td&&!['sold','lost'].includes(x.st)?'late':''}">Aloqa: ${dm(x.next)}</small>`:''}</div><select data-st="${esc(x.id)}" class="st-${esc(x.st)}" aria-label="Holati">${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${x.st==k?'selected':''}>${v}</option>`).join('')}</select><button class="sec" data-id="${esc(x.id)}">Ochish</button></div>`).join('')+(a.length>200?`<p class="lead">Birinchi 200 tasi ko‘rsatildi, jami ${a.length}. Qidiruvdan foydalaning.</p>`:''):'<div class="empty"><b>Bunday lid topilmadi</b></div>';
}
const setSt=async(x,st)=>{const n=Date.now(),u={st,hist:[...(x.hist||[]),{t:n,s:st}].slice(-40)};if(st=='sold')u.soldAt=n;await db.doc('leads/'+x.id).update(u)};

/* ---- lid oynasi ---- */
const parse=t=>{const g=k=>(t.match(new RegExp('^\\s*'+k+'\\s*:\\s*(.+)$','im'))||[])[1]?.replace(/^…$/,'').trim()||'';const u=g('Urug.?'),ph=g('Telefon')||(t.match(/\+?\d[\d\s()-]{7,}\d/)||[''])[0];return{name:g('Ism'),phone:ph,qty:g('Miqdori'),region:g('Manzil'),prod:names().find(n=>(u||t).toLowerCase().includes(n.toLowerCase()))||''}};
function lead(x){
 const d=$('dg'),N=!x;x=x||{st:'new',src:'Instagram'};const o=(a,v)=>a.map(n=>`<option ${n==v?'selected':''}>${esc(n)}</option>`).join('');
 const pn=[...names(),'Maslahat kerak'];if(x.prod&&!pn.includes(x.prod))pn.push(x.prod);
 d.innerHTML=`<form id="df"><h3>${N?'Yangi lid':esc(x.name||'Ismsiz')}</h3>${N?`<label for="d-x">Mijoz xabarini joylang<textarea id="d-x" placeholder="Instagramdan kelgan matn. Ism, telefon va urug‘ o‘zi ajratiladi."></textarea></label>`:''}<div class="two"><label for="d-n">Ism<input id="d-n" value="${esc(x.name)}"></label><label for="d-p">Telefon<input id="d-p" type="tel" required value="${esc(x.phone)}"></label></div><div class="two"><label for="d-u">Urug‘<select id="d-u">${o(pn,x.prod)}</select></label><label for="d-q">Miqdori yoki maydoni<input id="d-q" value="${esc(x.qty)}"></label></div><div class="two"><label for="d-r">Viloyat, tuman<input id="d-r" value="${esc(x.region)}"></label><label for="d-s">Qayerdan keldi<select id="d-s">${o(SRC,x.src)}</select></label></div><div class="two"><label for="d-t">Holati<select id="d-t">${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${k==x.st?'selected':''}>${v}</option>`).join('')}</select></label><label for="d-d">Keyingi aloqa<input id="d-d" type="date" value="${esc(x.next)}"></label></div><label for="d-m">Savdo summasi, so‘m<input id="d-m" inputmode="numeric" value="${x.sum?nf(x.sum):''}"></label><label for="d-z">Izoh<textarea id="d-z">${esc(x.note)}</textarea></label>${x.hist?.length?`<ul class="hs">${x.hist.slice().reverse().slice(0,8).map(h=>`<li>${when(h.t)}: ${ST[h.s]||''}</li>`).join('')}</ul>`:''}<div class="fa"><button>Saqlash</button><button type="button" class="sec" id="d-c">Yopish</button>${N?'':'<button type="button" class="bad" id="d-del">O‘chirish</button>'}</div></form>`;
 d.showModal();$('d-c').onclick=()=>d.close();
 if(N)$('d-x').oninput=e=>{const p=parse(e.target.value);for(const[k,i]of[['name','d-n'],['phone','d-p'],['qty','d-q'],['region','d-r'],['prod','d-u']])if(p[k])$(i).value=p[k];if(/buyurtma qilmoqchiman/.test(e.target.value))$('d-s').value='Instagram'};
 else $('d-del').onclick=async e=>{const b=e.target;if(!b.dataset.y){b.dataset.y=1;b.textContent='Rostdan o‘chirilsinmi?';return}try{await db.doc('leads/'+x.id).delete();d.close();toast('Lid o‘chirildi')}catch(e){fail(e)}};
 $('df').onsubmit=async e=>{e.preventDefault();const b=e.submitter,n=Date.now(),st=$('d-t').value,v={name:$('d-n').value.trim(),phone:$('d-p').value.trim(),prod:$('d-u').value,qty:$('d-q').value.trim(),region:$('d-r').value.trim(),src:$('d-s').value,st,next:$('d-d').value,sum:+$('d-m').value.replace(/\D/g,'')||0,note:$('d-z').value.trim()};
  if(N||st!=x.st){v.hist=[...(x.hist||[]),{t:n,s:st}].slice(-40);if(st=='sold')v.soldAt=n}
  if(b)b.disabled=true;try{N?await db.collection('leads').add({...v,at:n}):await db.doc('leads/'+x.id).update(v);d.close();toast('Saqlandi')}catch(e){fail(e);if(b)b.disabled=false}};
}

/* ---- urug'lar ---- */
function goods(){$('am').innerHTML=`<div class="hd" style="margin:0 0 16px"><h2>Urug‘lar</h2><button id="g-a">Urug‘ qo‘shish</button></div>${SG.all().map(p=>`<div class="pr"><img src="${p.i?`img/${esc(p.i)}.webp`:'img/mark.png'}" alt=""><div><b>${esc(p.n)}</b><small>${p.price?nf(p.price)+' so‘m / '+esc(p.unit||'qop'):'Narxi kiritilmagan'} · ${SG.STOCK[p.stock||'']}${p.hidden?' · Saytda yashirilgan':''}</small></div><button class="sec" data-g="${esc(p.id)}">Tahrirlash</button></div>`).join('')}`;$('g-a').onclick=()=>good()}
function good(p){
 const N=!p,d=$('dg');p=p||{k:'kungaboqar',f:[]};
 d.innerHTML=`<form id="gf"><h3>${N?'Yangi urug‘':esc(p.n)}</h3><div class="two"><label for="g-n">Nomi<input id="g-n" required value="${esc(p.n)}"></label><label for="g-k">Turi<select id="g-k">${Object.entries(SG.KIND).map(([k,v])=>`<option value="${k}" ${k==p.k?'selected':''}>${v}</option>`).join('')}</select></label></div><label for="g-s">Qisqa tavsif<input id="g-s" value="${esc(p.s)}"></label><div class="two"><label for="g-p">Narxi, so‘m<input id="g-p" inputmode="numeric" value="${p.price?nf(p.price):''}"></label><label for="g-u">Narx birligi<select id="g-u">${['qop','paket','kg'].map(u=>`<option ${u==(p.unit||(p.k=='piyoz'?'paket':'qop'))?'selected':''}>${u}</option>`).join('')}</select></label></div><label for="g-t">Ombordagi holati<select id="g-t">${Object.entries(SG.STOCK).map(([k,v])=>`<option value="${k}" ${k==(p.stock||'')?'selected':''}>${v}</option>`).join('')}</select></label><label for="g-f">Afzalliklari, har biri yangi qatorda<textarea id="g-f">${esc((p.f||[]).join('\n'))}</textarea></label><label class="ck" for="g-h"><input id="g-h" type="checkbox" ${p.hidden?'':'checked'}>Saytda ko‘rsatish</label><div class="fa"><button>Saqlash</button><button type="button" class="sec" id="g-c">Yopish</button>${!N&&!p.i?'<button type="button" class="bad" id="g-d">O‘chirish</button>':''}</div></form>`;
 d.showModal();$('g-c').onclick=()=>d.close();if($('g-d'))$('g-d').onclick=async e=>{const b=e.target;if(!b.dataset.y){b.dataset.y=1;b.textContent='Rostdan o‘chirilsinmi?';return}try{await db.doc('products/'+p.id).delete();d.close();toast('O‘chirildi')}catch(e){fail(e)}};
 $('gf').onsubmit=async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;const v={n:$('g-n').value.trim(),k:$('g-k').value,s:$('g-s').value.trim(),price:+$('g-p').value.replace(/\D/g,'')||0,unit:$('g-u').value,stock:$('g-t').value,f:$('g-f').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,6),hidden:!$('g-h').checked};try{N?await db.collection('products').add(v):await db.doc('products/'+p.id).set(v);d.close();toast('Saqlandi, sayt yangilandi')}catch(e){fail(e);if(b)b.disabled=false}};
}

/* ---- sozlamalar ---- */
function conf(){
 const c=SG.conf;$('am').innerHTML=`<h2>Sozlamalar</h2><form class="set" id="cf"><label for="k-b">E’lon (saytning eng tepasida chiqadi)<input id="k-b" maxlength="120" placeholder="masalan, Yangi partiya keldi" value="${esc(c.banner)}"></label><label for="k-t">Telefon<input id="k-t" type="tel" required value="${esc(c.phone)}"></label><label for="k-a">Manzil<input id="k-a" placeholder="Do‘kon yoki ombor manzili" value="${esc(c.addr)}"></label><label for="k-w">Ish vaqti<input id="k-w" value="${esc(c.hours)}"></label><div><button>Saqlash</button></div></form>${owner?`<h3>Login va parolni almashtirish</h3><form class="set" id="pf"><label for="w-l">Login<input id="w-l" autocomplete="username" required value="${esc(auth.login)}"></label>${pw('w-o','Hozirgi parol','current-password')}${pw('w-p','Yangi parol','new-password')}<p class="err" id="w-e" role="alert"></p><div><button>Almashtirish</button></div></form>`:''}`;
 $('cf').onsubmit=async e=>{e.preventDefault();try{await db.doc('config/site').set({banner:$('k-b').value.trim(),phone:$('k-t').value.trim(),addr:$('k-a').value.trim(),hours:$('k-w').value.trim()});toast('Saqlandi, sayt yangilandi')}catch(e){fail(e)}};
 if(owner)$('pf').onsubmit=async e=>{e.preventDefault();const m=$('w-e'),l=$('w-l').value.trim();try{await H.api({op:'password',old:$('w-o').value,login:l,password:$('w-p').value});auth={login:l};m.textContent='';$('w-o').value=$('w-p').value='';toast('Parol almashtirildi')}catch(x){m.textContent=x.code=='bad'?'Hozirgi parol noto‘g‘ri.':why(x)}};
}
SG.onchange=()=>{if(open&&tab=='goods')goods()};
A.addEventListener('click',e=>{const t=e.target.closest('[data-id],[data-add],[data-g]');if(!t)return;if(t.dataset.g)return good(SG.all().find(p=>p.id==t.dataset.g));if(t.dataset.id)return lead(L.find(x=>x.id==t.dataset.id));lead()});
A.addEventListener('change',async e=>{const s=e.target.closest('[data-st]');if(!s)return;const x=L.find(x=>x.id==s.dataset.st),v=s.value;s.blur();try{await setSt(x,v);toast('Holati: '+ST[v])}catch(e){fail(e);rows()}});

const route=()=>{const on=location.hash=='#admin';$('site').hidden=on;A.hidden=!on;if(on){scrollTo(0,0);open?draw():enter()}else if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView()};
addEventListener('hashchange',route);if(location.hash=='#admin')route();
}
