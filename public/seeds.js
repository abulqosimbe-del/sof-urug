/* Qopga teginganda: og'zi yirtiladi, ag'dariladi, urug'i yerga to'kiladi */
{
const RM=matchMedia('(prefers-reduced-motion:reduce)'),C=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,b)=>C((t-a)/(b-a)),io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2,R=(a,b)=>a+Math.random()*(b-a);
const KIND={makka:{n:120,s:[13,17],g:1},piyoz:{n:190,s:[8,11],g:.75},kungaboqar:{n:120,s:[14,18],g:1.05},boshqa:{n:130,s:[10,14],g:.9}},cache={};
/* bitta urug' rasmi, 3 xil ko'rinishda */
function sprite(k,v){
 const id=k+v;if(cache[id])return cache[id];const c=document.createElement('canvas'),z=64;c.width=c.height=z;const x=c.getContext('2d');x.translate(32,32);x.lineJoin='round';
 if(k=='makka'){const w=v==1?17:21;x.beginPath();x.moveTo(-w*.55,25);x.quadraticCurveTo(-w*1.25,2,-w,-14);x.quadraticCurveTo(-w*.8,-26,0,-25);x.quadraticCurveTo(w*.8,-26,w,-14);x.quadraticCurveTo(w*1.25,2,w*.55,25);x.quadraticCurveTo(0,31,-w*.55,25);const g=x.createLinearGradient(-14,-26,10,30);g.addColorStop(0,'#ffd65a');g.addColorStop(.45,'#f59d0c');g.addColorStop(.8,'#e07f00');g.addColorStop(1,'#fff0c4');x.fillStyle=g;x.fill();x.strokeStyle='#8a4a00';x.lineWidth=2.5;x.stroke();if(v!=1){x.beginPath();x.ellipse(0,11,7,11,0,0,7);x.fillStyle='#fff3cf';x.fill()}x.beginPath();x.ellipse(-8,-13,4,7,.5,0,7);x.fillStyle='#ffffffb0';x.fill()}
 else if(k=='kungaboqar'){x.beginPath();x.moveTo(0,-29);x.quadraticCurveTo(17,-4,11,18);x.quadraticCurveTo(0,32,-11,18);x.quadraticCurveTo(-17,-4,0,-29);x.fillStyle='#23211f';x.fill();x.save();x.clip();x.strokeStyle='#eee8da';x.lineWidth=v==1?3:4;for(const q of[-9,0,9]){x.beginPath();x.moveTo(q*.2,-29);x.quadraticCurveTo(q*1.6,0,q,30);x.stroke()}x.restore();x.strokeStyle='#fff5';x.lineWidth=1.5;x.stroke()}
 else{const d=k=='piyoz';x.beginPath();if(v==1){x.moveTo(-20,-8);x.lineTo(-2,-22);x.lineTo(20,-6);x.lineTo(14,18);x.lineTo(-12,20)}else{x.moveTo(-21,6);x.quadraticCurveTo(-16,-20,6,-21);x.quadraticCurveTo(25,-12,19,9);x.quadraticCurveTo(4,26,-21,6)}x.closePath();const g=x.createLinearGradient(-15,-20,12,22);g.addColorStop(0,d?'#5b5a63':'#c08a4a');g.addColorStop(.5,d?'#1d1c22':'#8f5d24');g.addColorStop(1,d?'#0b0a0e':'#6b4216');x.fillStyle=g;x.fill();x.strokeStyle=d?'#00000088':'#4d2e0c';x.lineWidth=2;x.stroke();x.beginPath();x.ellipse(-6,-9,5,3,-.6,0,7);x.fillStyle='#ffffff66';x.fill()}
 return cache[id]=c}
function pour(host,img,kind){
 if(host.dataset.on||!img.complete||!img.naturalWidth)return;host.dataset.on=1;
 const K=KIND[kind]||KIND.boshqa,hb=host.getBoundingClientRect(),ib=img.getBoundingClientRect(),W=hb.width,H=hb.height,w=ib.width,h=ib.height,cx=ib.left-hb.left+w/2,cy=ib.top-hb.top+h/2,small=Math.min(1,W/340),fl=H-6,dir=cx>W*.6?-1:1,cut=.1;
 const cv=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;cv.className='sc';const x=cv.getContext('2d');
 const mk=clip=>{const e=img.cloneNode();e.alt='';e.removeAttribute('loading');e.className='sb';e.style.cssText=`left:${cx-w/2}px;top:${cy-h/2}px;width:${w}px;height:${h}px;clip-path:${clip}`;return e};
 const bag=mk(`polygon(0 ${cut*100}%,8% ${cut*100-1.4}%,17% ${cut*100+1}%,27% ${cut*100-1.6}%,38% ${cut*100+.8}%,50% ${cut*100-1.2}%,61% ${cut*100+1}%,72% ${cut*100-1.5}%,83% ${cut*100+.8}%,92% ${cut*100-1}%,100% ${cut*100}%,100% 100%,0 100%)`),top=mk(`inset(0 0 ${100-cut*100-.6}% 0)`),mouth=document.createElement('i');mouth.className='sm';mouth.style.cssText=`width:${w*.8}px;height:${h*.055}px;left:${cx-w*.4}px;top:${cy-h/2+h*(cut-.03)}px`;
 const S=[],bins=Math.ceil(W/5),ht=new Float32Array(bins+1),hAt=q=>ht[C(Math.round(q/5),0,bins)];let t0=0,last=0,made=0,settle=false,out=0;
 const spawn=(mx,my,vx,vy,n)=>{for(let i=0;i<n&&made<K.n;i++,made++)S.push({x:mx+R(-1,1)*w*.16,y:my+R(-6,6),vx:vx+R(-55,55),vy:vy+R(-30,70),r:R(0,6.3),w:R(-9,9),z:R(...K.s)*(.7+.3*small)*(W>600?1.25:1),p:sprite(kind,made%3),b:0,on:0})};
 const step=dt=>{for(const s of S){if(s.on){if(out){s.vy+=1500*dt;s.y+=s.vy*dt}continue}s.vy+=1350*K.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.w*dt;if(s.x<s.z/2){s.x=s.z/2;s.vx=Math.abs(s.vx)*.4}if(s.x>W-s.z/2){s.x=W-s.z/2;s.vx=-Math.abs(s.vx)*.4}
  const g=fl-hAt(s.x)-s.z*.3;if(s.y>=g){if(s.b<2&&s.vy>140){s.y=g;s.vy*=-R(.18,.34);s.vx*=.6;s.w*=.6;s.b++;continue}
   let i=C(Math.round(s.x/5),0,bins);for(let n=0;n<26;n++){const l=i?ht[i-1]:1e9,r=i<bins?ht[i+1]:1e9,m=Math.min(l,r);if(m<ht[i]-2.4)i+=l<r||(l==r&&Math.random()<.5)?-1:1;else break}
   s.x+=(C(i*5,s.z/2,W-s.z/2)-s.x);s.y=fl-ht[i]-s.z*.3;const up=s.z*s.z*.5/15;for(let q=-1;q<2;q++)if(i+q>=0&&i+q<=bins)ht[i+q]+=up/(q?3.4:2.2);s.on=1;s.vy=0}}};
 const draw=()=>{x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);for(const s of S){x.setTransform(d,0,0,d,s.x*d,s.y*d);x.rotate(s.r);x.drawImage(s.p,-s.z*.75,-s.z*.75,s.z*1.5,s.z*1.5)}};
 const end=()=>{for(const e of[bag,top,mouth,cv])e.remove();img.style.visibility='';delete host.dataset.on};
 if(RM.matches){host.append(cv);spawn(cx,cy,0,0,K.n);for(let i=0;i<240;i++)step(1/60);draw();setTimeout(end,3500);return}
 host.append(mouth,bag,top,cv);img.style.visibility='hidden';
 const sc=Math.min(.74,(W*.86)/h),lift=H*.5-cy-h*.04;
 const frame=now=>{if(!host.isConnected)return;if(!t0)t0=last=now;const t=(now-t0)/1000,dt=Math.min(.034,(now-last)/1000);last=now;
  const hop=Math.sin(P(t,0,.42)*Math.PI),sh=t<.42?Math.sin(t*46)*3.2*P(t,0,.15):0,go=io(P(t,.5,1.05)),bk=back(P(t,2.55,3.15)),q=t<2.5?go:1-bk,jig=t>.95&&t<2.5?Math.sin(t*34)*2.4:0;
  const a=(q*124*dir+sh+jig),k=1-(1-sc)*q,ox=-dir*W*.1*q,oy=lift*q-hop*h*.07-H*.1*q,rad=a*Math.PI/180;
  bag.style.transform=`translate(${ox}px,${oy}px) rotate(${a}deg) scale(${k*(1-.03*hop)},${k*(1+.04*hop)})`;
  const ty=-h*(.5-cut),ux=-Math.sin(rad)*ty*k,uy=Math.cos(rad)*ty*k,mx=cx+ox+ux,my=cy+oy+uy;
  mouth.style.transform=`translate(${mx-cx}px,${my-cy+h*(.5-cut)}px) rotate(${a}deg) scale(${k})`;mouth.style.opacity=P(t,.42,.5);
  const f=P(t,.42,1.15),re=back(P(t,6.1,6.5));top.style.opacity=t<6.1?1-P(t,.85,1.15):P(t,6.1,6.2);top.style.transform=t<.42?bag.style.transform:t<6.1?`translate(${-dir*f*w*.75}px,${-f*h*.42+f*f*h*.5}px) rotate(${-dir*f*250}deg)`:`translateY(${-(1-re)*h*.3}px)`;
  if(t>.44&&t<.6)spawn(cx,cy-h*(.5-cut),R(-90,90),-330,2);
  if(t>.86&&t<2.4){const go2=Math.ceil((K.n-14)*P(t,.86,2.3))+14;spawn(mx,my,dir*Math.sin(rad*dir)*150,60,Math.max(0,go2-made))}
  if(t>5.3)out=1;const m=Math.max(1,Math.round(dt/.0085));for(let i=0;i<m;i++)step(dt/m);draw();
  t<6.6?requestAnimationFrame(frame):end()};
 requestAnimationFrame(frame)}
const st=document.createElement('style');st.textContent=`.pic,.hp{position:relative;overflow:hidden}.pic{cursor:pointer;-webkit-tap-highlight-color:transparent}.hp img{cursor:pointer}.pic>img:not(.sb){transition:transform .25s}@media(hover:hover){.pic:hover>img:not(.sb){transform:rotate(-3deg) scale(1.04)}}.pic:focus-visible{outline-offset:-5px;outline-color:#fff}.pic .sb,.hp .sb{position:absolute;margin:0;max-width:none;right:auto;bottom:auto;pointer-events:none;will-change:transform;z-index:4;filter:none}.sm{position:absolute;z-index:3;border-radius:50%;background:#241505;pointer-events:none;opacity:0}.sc{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}`;document.head.append(st);
document.addEventListener('click',e=>{const p=e.target.closest('.pic[data-seed]');if(p)return pour(p,p.querySelector('img'),p.dataset.seed);const h=e.target.closest('.hp img[data-seed]');if(h)pour(h.parentNode,h,h.dataset.seed)});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches?.('.pic[data-seed]')){e.preventDefault();e.target.click()}});
}
