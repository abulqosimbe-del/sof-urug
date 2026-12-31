import shutil,re,os
S='../site';shutil.rmtree('public',ignore_errors=True);shutil.copytree(S,'public')
for f in('ears2.jpg','rows.jpg','ruler.jpg'):
    if os.path.exists('public/img/'+f): os.remove('public/img/'+f)
shutil.copy('host.js','public/host.js')
p='public/index.html';s=open(p).read()
def R(s,a,b):
    assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Dalada sinalgan makka va piyoz urug‘lari: Maximus F1, KSC 703, Kizilkaya, Roxy, Sochi, Bereket. Natijalar, videolar va onlayn buyurtma."><meta property="og:title" content="Sof Gold Seeds"><meta property="og:description" content="Dalada sinalgan makka va piyoz urug‘lari"><meta property="og:type" content="website">',s)
s=re.sub(r'<script type="module">const h=self\.claude\?\.hot.*?</script>\n?','',s,flags=re.S)
s=R(s,'<div id="site">','<script src="host.js"></script><div id="site">')
s=R(s,'Formani to‘ldiring, tugma matnni nusxalaydi. Uni Instagramda bizga yuboring yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling.','Formani to‘ldirib yuboring, sizga qo‘ng‘iroq qilamiz. Raqamingiz faqat shu buyurtma uchun ishlatiladi.')
s=R(s,'<button id="cp">Buyurtmani tayyorlash</button>','<button id="cp">Buyurtmani yuborish</button>')
s=R(s,'<div class="f"><div class="two"><label for="b-n">','<div class="f"><input id="b-w" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px"><div class="two"><label for="b-n">')
s=R(s,"let ok=false;try{await navigator","""const cp=$('cp');cp.disabled=true;$('st').textContent='Yuborilmoqda…';
try{const v=i=>$(i).value.trim();await SGHOST.api({op:'order',name:v('b-n'),phone:v('b-p'),prod:$('b-u').value,qty:v('b-m'),region:v('b-v'),web:$('b-w').value});$('st').textContent='Buyurtmangiz qabul qilindi. Tez orada qo‘ng‘iroq qilamiz.';for(const i of['b-n','b-p','b-m','b-v'])$(i).value='';msg();cp.disabled=false;return}catch{cp.disabled=false}
let ok=false;try{await navigator""")
s=R(s,"ok?'Nusxalandi. Endi Instagramda joylab yuboring.':'Matn belgilandi, uni qo‘lda nusxalang.'","ok?'Hozir yuborilmadi. Buyurtma matni nusxalandi, uni Instagramda yuboring yoki qo‘ng‘iroq qiling.':'Hozir yuborilmadi. Bizga qo‘ng‘iroq qiling.'")
i=s.index("/* Sayt egasi va muharrirlar kiritgan");j=s.index("}catch{}});",i);s=s[:i]+s[j+len("}catch{}"):]
open(p,'w').write(s)
p='public/admin.js';s=open(p).read()
s=R(s,"async function enter(){","""const H=window.SGHOST,why=e=>({bad:'Login yoki parol noto‘g‘ri.',code:'Bir martalik kod noto‘g‘ri.',many:'Urinish ko‘p bo‘ldi. 10 daqiqadan keyin qayta kiring.',weak:'Parol kamida 8 ta belgi bo‘lsin.'}[e.code]||'Ulanib bo‘lmadi, qayta urinib ko‘ring.');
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
async function OLD(){""")
i=s.index("async function OLD(){");j=s.index("/* ---- panel ---- */");s=s[:i]+s[j:]
s=R(s,"seen('');open=false;login()","open=false;subbed=false;loaded=false;L=[];H.stop();H.api({op:'logout'}).catch(()=>{}).finally(login)")
s=R(s,"()=>{clearTimeout(slow);subbed=false;err='Aloqa uzildi. Sahifani yangilang.';live()}","()=>{clearTimeout(slow);subbed=false;open=false;loaded=false;$('dg')?.close();login();$('l-e').textContent='Kirish muddati tugadi, qayta kiring.'}")
i=s.index("const m=$('w-e');if(await hash");j=s.index("toast('Parol almashtirildi')}catch(e){fail(e)}}",i)
s=s[:i]+"const m=$('w-e'),l=$('w-l').value.trim();try{await H.api({op:'password',old:$('w-o').value,login:l,password:$('w-p').value});auth={login:l};m.textContent='';$('w-o').value=$('w-p').value='';toast('Parol almashtirildi')}catch(x){m.textContent=x.code=='bad'?'Hozirgi parol noto‘g‘ri.':why(x)}}"+s[j+len("toast('Parol almashtirildi')}catch(e){fail(e)}}"):]
for k in("const seen=","const hash=","const mkAuth="):
    i=s.index(k);j=s.index("\n",i);s=s[:i]+s[j+1:]
assert 'crypto.' not in s and 'seen(' not in s
open(p,'w').write(s)
