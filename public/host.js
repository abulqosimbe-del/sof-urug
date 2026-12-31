/* Vercel nusxasi uchun ulanish: sahifadagi baza chaqiruvlarini /api/db ga yo'naltiradi */
{
const api=async b=>{const r=await fetch('/api/db',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'net'),{code:j.error,status:r.status});return j};
let site=null,subs=[],lt=null;
const sn=(id,v)=>({id,exists:!!v,data:()=>v,metadata:{fromCache:false}}),many=o=>({docs:Object.entries(o||{}).map(([i,v])=>sn(i,v)),metadata:{fromCache:false}});
const tell=()=>subs.forEach(f=>f());
const first=fetch('/api/db').then(r=>r.ok?r.json():null).catch(()=>null).then(d=>{site=d||{products:{},config:{}};tell()});
let leadCb=null,leadErr=null;
const pull=async()=>{if(!leadCb)return;try{leadCb(many((await api({op:'leads'})).leads))}catch(e){if(e.status==401){const f=leadErr;leadCb=leadErr=null;clearInterval(lt);f&&f(e)}}};
const wr=async(op,path,data)=>{await api({op,path,data});const[c,i]=path.split('/');if(c=='leads')return pull();if(c=='config')site.config=data;else if(op=='add'){site=await(await fetch('/api/db?t='+Date.now())).json()}else if(op=='delete')delete site.products[i];else site.products[i]=data;tell()};
const sub=(g,cb)=>{const f=()=>site&&cb(g());subs.push(f);first.then(f);return()=>{subs=subs.filter(x=>x!=f)}};
const db={doc:p=>({set:d=>wr('set',p,d),update:d=>wr('update',p,d),delete:()=>wr('delete',p),onSnapshot:cb=>sub(()=>sn('site',Object.keys(site.config||{}).length?site.config:null),cb)}),
collection:c=>({add:d=>wr('add',c,d),onSnapshot:(cb,er)=>{if(c!='leads')return sub(()=>many(site.products),cb);leadCb=cb;leadErr=er;pull();clearInterval(lt);lt=setInterval(()=>{if(!document.hidden)pull()},60000);return()=>{leadCb=null}}})};
window.SGHOST={api,stop(){leadCb=null;clearInterval(lt)}};
window.claude={use:async n=>n=='db'?db:n=='downloads'?{save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}}:null};
}
