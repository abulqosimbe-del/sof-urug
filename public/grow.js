/* Urug'dan hosilgacha: makka o'sishi. Dunyo santimetrda, yer sathi y=0, kamera o'simlik bilan birga uzoqlashadi */
{
const $=i=>document.getElementById(i),cv=$('gc'),x=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),P=(t,a,b)=>C((t-a)/(b-a)),S=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,R=(a,b)=>a+rnd()*(b-a);
const key=(k,d)=>{if(d<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(d<=k[i][0])return mix(k[i-1][1],k[i][1],S(P(d,k[i-1][0],k[i][0])));return k[k.length-1][1]};
const ST=[[-2,'Ekish','Urug‘ taxminan 5 sm chuqurlikka tushadi va ustiga nam tuproq yopiladi.'],[2,'Urug‘ bo‘rtadi','Don namni shimib shishadi, ichida murtak uyg‘onadi.'],[4.5,'Ildiz otadi','Avval pastga asosiy ildiz, keyin yon ildizlar chiqadi.'],[8,'Nihol chiqadi','Yashil nish yerni yorib chiqib, birinchi bargini ochadi.'],[20,'Barg yozadi','5–6 ta barg chiqadi, ildiz yon tomonga tarqaladi.'],[45,'Bo‘yiga cho‘ziladi','Eng tez o‘sadigan davr. Suv va oziq eng ko‘p kerak bo‘ladi.'],[62,'Gullaydi','Tepada ro‘vak, poyada so‘ta va uning popugi paydo bo‘ladi.'],[85,'Don to‘ladi','So‘ta yo‘g‘onlashadi, doni sut-mum holatiga keladi.'],[110,'Silosga tayyor!','Poya, barg va so‘ta birga o‘riladi. Bo‘yi 3–4 metrga yetadi.']],N=ST.length-1;
const H=d=>key([[7,0],[9,5],[14,18],[20,42],[32,110],[45,215],[56,335],[64,380],[110,380]],d),SH=d=>key([[7,0],[9,1.6],[14,5],[20,12],[32,55],[45,155],[56,290],[64,345],[110,345]],d),DEP=d=>key([[2,0],[4.5,5],[8,14],[20,45],[45,95],[70,130],[110,140]],d),
 VH=d=>Math.exp(key([[-2,Math.log(19)],[3,Math.log(17)],[6,Math.log(21)],[9,Math.log(34)],[20,Math.log(105)],[45,Math.log(350)],[62,Math.log(520)],[110,Math.log(520)]],d)),GF=d=>key([[-2,.52],[5,.5],[9,.6],[20,.66],[45,.76],[62,.82],[110,.82]],d);
/* ildizlar, toshlar, barglar oldindan tuziladi */
const root=(t0,t1,a,len,w,n)=>{const p=[[0,0]];let q=a,X=0,Y=0;for(let i=0;i<22;i++){q+=R(-.28,.28)+(Math.PI/2-q)*.075;X+=Math.cos(q)*len/22;Y+=Math.sin(q)*len/22;p.push([X,Y])}const o={t0,t1,p,w,y0:-5.3,k:[]};if(n)for(let i=0;i<n;i++){const f=.12+.8*i/n,b=root(0,0,Math.PI/2+(i%2?1:-1)*R(.8,1.35),len*R(.12,.26)*(1.2-f),w*.45,0);o.k.push([f,b])}return o};
const RT=[root(2.1,34,Math.PI/2,120,.32,18),root(3.4,26,.5,60,.2,10),root(3.7,28,2.6,62,.2,10),root(4.4,30,1,72,.2,10)];
for(let i=0;i<20;i++){const s=i%2?1:-1,t=11+i*2.1,r=root(t,t+34,s>0?R(.12,.8):Math.PI-R(.12,.8),R(70,135),.42+i*.018,9);r.y0=-1.6+Math.min(3.5,i*.2);r.x0=s*Math.min(1.8,.3+i*.09);RT.push(r)}
const ROCK=[...Array(430)].map(()=>{const z=Math.exp(R(Math.log(.07),Math.log(4.2)));return{x:R(-1,1)*Math.max(16,z*150),y:-(z*.9+rnd()*z*58),z,r:R(0,3),s:R(.55,.95),c:rnd()}});
const LF=[[9,.012],[20,.02],[33,.035],[46,.06],[60,.1],[75,.16],[88,.23],[96,.31],[98,.39],[94,.47],[86,.55],[74,.63],[60,.71],[46,.785]].map(([L,h],i)=>({L,h,t:i<6?7.3+i*2.1:20+(i-6)*4.6,s:i%2?1:-1,a:R(.42,.62),f:[1,.82,.95,.7][i%4],w:R(0,6)}));
const CL=[...Array(5)].map((_,i)=>({x:i*.27+R(0,.1),y:R(.08,.3),z:R(.7,1.3)}));
let W=1,Hh=1,dpr=1,k=1,gx,gy,T=0;
const X=v=>gx+v*k,Y=v=>gy-v*k;
function leaf(bx,by,L,w,s,a,f,dry,sw,fade){
 if(L<.4)return;const ux=Math.cos(a)*f*s,uy=Math.sin(a),dr=.62+.25*C(L/90),p=[];
 for(let i=0;i<=12;i++){const t=i/12;p.push([bx+ux*L*t*(1-.1*t)+sw*t*t*L*.05,by+uy*L*t*1.15-dr*L*t*t*(1-.12*t)])}
 const up=[],lo=[];for(let i=0;i<=12;i++){const t=i/12,q=p[Math.min(12,i+1)],o=p[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],m=Math.hypot(dx,dy)||1,e=w*(.42+.58*Math.sin(Math.PI*Math.min(1,.18+t*.72)))*(1-t**5)*(1+.07*Math.sin(t*17+a*9));up.push([p[i][0]-dy/m*e*.62,p[i][1]+dx/m*e*.62]);lo.push([p[i][0]+dy/m*e*.5,p[i][1]-dx/m*e*.5])}
 const half=(e,c)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));for(let i=12;i>=0;i--)x.lineTo(X(e[i][0]),Y(e[i][1]));x.closePath();x.fillStyle=c;x.fill()};
 const col=(h,c,l)=>`hsl(${mix(h,44,dry)} ${mix(c,52,dry)}% ${mix(l,54,dry)}%)`;
 if(fade){half(up,col(118,26,fade+5));half(lo,col(122,28,fade));return}
 const g=x.createLinearGradient(X(p[0][0]),Y(p[0][1]),X(p[12][0]),Y(p[12][1]));g.addColorStop(0,col(108,52,30));g.addColorStop(.45,col(100,55,42));g.addColorStop(1,col(94,52,37));
 half(up,g);half(lo,col(122,56,24));x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.strokeStyle=col(84,58,68);x.lineWidth=Math.max(.7,w*k*.09);x.stroke()}
function cob(bx,by,s,d,t0,z,fade){
 const g=S(P(d,t0,t0+22));if(g<=0)return;const L=30*g*z,w=(2.4+2.6*S(P(d,t0+6,t0+30)))*Math.min(1,g*1.6)*z,o=S(P(d,92,108));
 x.save();x.translate(X(bx),Y(by));x.rotate(s*(.36+.1*o));x.scale(k,k);
 if(!fade){const sk=S(P(d,t0+2,t0+9));x.lineWidth=.3;x.lineCap='round';x.strokeStyle=`hsl(${mix(38,18,P(d,t0+10,t0+26))} ${mix(70,48,P(d,t0+10,t0+26))}% ${mix(70,28,P(d,t0+10,t0+26))}%)`;for(let i=-6;i<=6;i++){x.beginPath();x.moveTo(i*.12,-L*.93);x.quadraticCurveTo(i*.35,-L-5*sk,i*.95+Math.sin(T*1.4+i)*.3,-L-(6.5-Math.abs(i)*.75)*sk*(1-.35*o));x.stroke()}}
 const body=()=>{x.beginPath();x.moveTo(-w*.55,0);x.bezierCurveTo(-w*1.25,-L*.35,-w*.95,-L*.8,0,-L);x.bezierCurveTo(w*.95,-L*.8,w*1.25,-L*.35,w*.55,0);x.closePath()};
 if(o>0&&!fade){body();x.save();x.clip();x.fillStyle='#d98a08';x.fillRect(-w*1.4,-L,w*2.8,L);const rw=w*2/7;for(let r=0;r<30;r++)for(let c=-4;c<=4;c++){const xx=c*rw+(r%2?rw*.08:0),yy=-r*L/27-.6,sh=1-Math.abs(c)/5.4;x.beginPath();x.ellipse(xx,yy,rw*.47,L/58,0,0,7);x.fillStyle=`hsl(${42+c*c*.2} 96% ${34+sh*26}%)`;x.fill();x.beginPath();x.ellipse(xx-rw*.12,yy-L/170,rw*.17,L/190,0,0,7);x.fillStyle=`rgba(255,250,215,${.65*sh})`;x.fill()}x.restore()}
 const gr=(a,b)=>{const q=x.createLinearGradient(-w,0,w,0);q.addColorStop(0,a);q.addColorStop(.45,b);q.addColorStop(1,a);return q};
 const husk=(m,c1,c2)=>{x.save();x.rotate(m*o*.62);x.beginPath();x.moveTo(-w*.6,.5);if(m){const q=m*w;x.moveTo(0,.8);x.bezierCurveTo(q*1.5,-L*.28,q*(1.15+.9*o),-L*.72,q*(.05+1.5*o),-L*(1.03-.12*o));x.bezierCurveTo(q*(-.1+.35*o),-L*.7,-q*.15*(1-o),-L*.35,0,.8)}else{x.bezierCurveTo(-w*1.25,-L*.35*(1-o*.45),-w*.95,-L*.8*(1-o*.55),0,-L*(1.02-.62*o));x.bezierCurveTo(w*.95,-L*.8*(1-o*.55),w*1.25,-L*.35*(1-o*.45),w*.6,.5)}x.closePath();x.fillStyle=fade?`hsl(105 30% ${fade+8}%)`:gr(c1,c2);x.fill();if(!fade){x.strokeStyle='#2d6a2566';x.lineWidth=.12;x.stroke()}x.restore()};
 husk(-1,'#3f8a33','#79b84f');husk(1,'#377d2e','#6cae47');if(o<.98||fade)husk(0,'#4a9639','#97cc66');else husk(0,'#4a9639','#97cc66');x.restore()}
function plant(ox,d,z,fade,ph){
 const h=SH(d)*z;if(h<.15)return;const sw=Math.sin(T*.9+ph)*1+Math.sin(T*1.7+ph*2)*.4,bend=v=>sw*.022*v*v/380,dry=i=>C(P(d,88+i*2.4,118+i*2.4)*.95),bw=mix(.32,3.7,P(h,1,230)**.7)*z,FH=345*z,nh=l=>l.h*FH*C(h/(FH*(l.h*.9+.1)));
 const lv=LF.map((l,i)=>{const g=S(P(d,l.t,l.t+(i<6?8+i*1.4:15)));return{l,i,g,y:mix(h*.985,Math.min(h*.985,nh(l)),S(C(g*1.5)))}});
 const one=q=>{const{l,i,g,y}=q;if(g>.01)leaf(ox+bend(y),y,l.L*1.16*z*g,Math.max(.7,l.L*.098*z)*(.4+.6*g),l.s,mix(1.5,1.16-l.a*.34,g),l.f,dry(i),sw,fade)};
 lv.filter((_,i)=>i%4>1).forEach(one);
 /* poya */
 x.beginPath();for(let i=0;i<=10;i++){const y=h*i/10;x.lineTo(X(ox+bend(y)-bw*(1-.62*i/10)),Y(y))}for(let i=10;i>=0;i--){const y=h*i/10;x.lineTo(X(ox+bend(y)+bw*(1-.62*i/10)),Y(y))}x.closePath();
 if(fade)x.fillStyle=`hsl(112 26% ${fade+2}%)`;else{const g=x.createLinearGradient(X(ox-bw),0,X(ox+bw),0);g.addColorStop(0,'#3e7f2b');g.addColorStop(.35,'#93c45a');g.addColorStop(1,'#2c6424');x.fillStyle=g}x.fill();
 if(!fade&&h>40){x.strokeStyle='#2b5c1fbb';x.lineWidth=Math.max(.8,.5*k);for(const q of lv)if(q.i>2&&q.g>.3){const f=1-.62*q.y/h;x.beginPath();x.moveTo(X(ox+bend(q.y)-bw*f*1.12),Y(q.y));x.quadraticCurveTo(X(ox+bend(q.y)),Y(q.y-bw*.5),X(ox+bend(q.y)+bw*f*1.12),Y(q.y));x.stroke()}}
 /* ro'vak */
 const tg=S(P(d,53,64));if(tg>0){x.lineCap='round';const b=h*.985,tc=P(d,70,100);x.strokeStyle=fade?`hsl(48 34% ${fade+16}%)`:`hsl(${mix(56,40,tc)} ${mix(48,50,tc)}% ${mix(62,58,tc)}%)`;for(let i=-4;i<=4;i++){const L=(36-Math.abs(i)*3.2)*tg*z,a=i*.2,x0=ox+bend(b),y0=b+(4-Math.abs(i))*1.4*tg;x.lineWidth=Math.max(1,1.25*k*z);x.beginPath();x.moveTo(X(x0),Y(y0));x.quadraticCurveTo(X(x0+Math.sin(a)*L*.5),Y(y0+L*.72),X(x0+Math.sin(a*1.5)*L+sw*1.2),Y(y0+Math.cos(a*1.3)*L));x.stroke()}}
 lv.filter((_,i)=>i%4<=1).forEach(one);
 cob(ox+bw*.55+bend(h*.41),h*.4,1,d,60,1.75*z,fade);cob(ox-bw*.5+bend(h*.31),h*.3,-1,d,64,1.5*z,fade)}
function kernel(px,py,z,r){x.save();x.translate(X(px),Y(py));x.rotate(r);x.scale(k*z,k*z);x.beginPath();x.moveTo(-.2,.6);x.bezierCurveTo(-.62,.1,-.6,-.55,0,-.58);x.bezierCurveTo(.6,-.55,.62,.1,.2,.6);x.quadraticCurveTo(0,.72,-.2,.6);const g=x.createLinearGradient(-.4,-.5,.3,.7);g.addColorStop(0,'#ffd968');g.addColorStop(.5,'#f0980c');g.addColorStop(1,'#fff0c8');x.fillStyle=g;x.fill();x.strokeStyle='#7d4300';x.lineWidth=.05;x.stroke();x.beginPath();x.ellipse(0,.28,.17,.28,0,0,7);x.fillStyle='#fff5d6';x.fill();x.beginPath();x.ellipse(-.22,-.28,.09,.16,.5,0,7);x.fillStyle='#fffc';x.fill();x.restore()}
function roots(d){x.lineCap=x.lineJoin='round';
 const ln=(p,f,ox,oy,w,c)=>{const n=(p.length-1)*f,m=Math.floor(n);if(f<=0)return;let a=p[0];for(let i=1;i<=m+1&&i<p.length;i++){const u=i<=m?1:n-m,b=[mix(p[i-1][0],p[i][0],u),mix(p[i-1][1],p[i][1],u)];x.beginPath();x.moveTo(X(ox+a[0]),Y(oy-a[1]));x.lineTo(X(ox+b[0]),Y(oy-b[1]));x.strokeStyle=c;x.lineWidth=Math.max(.6,w*k*(1-.72*i/p.length));x.stroke();a=b}};
 for(const r of RT){const f=S(P(d,r.t0,r.t1))**.8;if(f<=0)continue;const th=.55+.9*P(d,8,60);for(const[q,b]of r.k)if(f>q){const i=Math.floor(q*22),s=r.p[i];ln(b.p,C((f-q)*3),(r.x0||0)+s[0],r.y0-s[1],b.w*th,'#d9bb8d')}ln(r.p,f,r.x0||0,r.y0,r.w*th*1.25,'#5b351755');ln(r.p,f,r.x0||0,r.y0,r.w*th,'#f3dfb8')}}
function draw(d){
 const v=VH(d),wide=W/Hh>1.25;k=Hh/v;gy=Hh*GF(d);gx=W*(wide?.56:.52);x.setTransform(dpr,0,0,dpr,0,0);
 let g=x.createLinearGradient(0,0,0,gy);const w=P(d,60,110);g.addColorStop(0,`hsl(${mix(207,204,w)} ${mix(64,58,w)}% ${mix(37,40,w)}%)`);g.addColorStop(.62,`hsl(${mix(200,192,w)} 62% 66%)`);g.addColorStop(1,`hsl(${mix(90,48,w)} ${mix(48,76,w)}% 84%)`);x.fillStyle=g;x.fillRect(0,0,W,gy+1);
 const su=((d+2)/18)%1,sx=W*(.46+.62*su),sy=gy*(.62-.44*Math.sin(su*Math.PI)),sr=Math.min(W,Hh)*.055;g=x.createRadialGradient(sx,sy,0,sx,sy,sr*5);g.addColorStop(0,'#fff6c9');g.addColorStop(.19,'#ffe37a');g.addColorStop(.21,'#ffe58a77');g.addColorStop(1,'#ffe58a00');x.fillStyle=g;x.fillRect(0,0,W,gy);
 x.fillStyle='#ffffffb8';for(const c of CL){const q=Math.min(W,900)*.09*c.z,cx=((c.x+T*.004*c.z+d*.004)%1.35-.17)*W,cy=gy*c.y;x.beginPath();x.ellipse(cx,cy,q,q*.24,0,0,7);x.ellipse(cx-q*.3,cy-q*.16,q*.42,q*.27,0,0,7);x.ellipse(cx+q*.22,cy-q*.2,q*.5,q*.33,0,0,7);x.fill()}
 /* uzoq dala */
 x.fillStyle=`hsl(${mix(96,70,w)} 36% ${mix(56,54,w)}%)`;x.beginPath();x.moveTo(0,gy);for(let i=0;i<=24;i++)x.lineTo(W*i/24,gy-Hh*.05-Math.sin(i*.8)*Hh*.008-Math.sin(i*.31+1)*Hh*.014);x.lineTo(W,gy+Hh*.02);x.lineTo(0,gy+Hh*.02);x.fill();
 if(d>9)for(const[o,z,f]of[[-205,.8,56],[-140,.84,54],[132,.83,55],[200,.8,56],[-78,.92,43],[74,.93,42]])plant(o,d,z,f,o);
 /* tuproq */
 g=x.createLinearGradient(0,gy,0,Hh);g.addColorStop(0,'#7b4a20');g.addColorStop(.12,'#69401d');g.addColorStop(1,'#3a2211');x.fillStyle=g;x.beginPath();x.moveTo(0,Hh);for(let i=0;i<=60;i++){const wx=W*i/60;x.lineTo(wx,gy+Math.sin(i*1.9)*Hh*.0035+Math.sin(i*.7+2)*Hh*.004)}x.lineTo(W,Hh);x.fill();
 x.save();x.beginPath();x.rect(0,gy+Hh*.004,W,Hh);x.clip();for(const r of ROCK){const z=r.z*k;if(z<1.1||z>46)continue;const px=X(r.x),py=Y(r.y);if(px<-60||px>W+60||py>Hh+60)continue;x.globalAlpha=C((z-1.1)/2)*C((46-z)/16)*.75;x.beginPath();x.ellipse(px,py,z,z*r.s,r.r,0,7);x.fillStyle=r.c>.72?'#a98a66':r.c>.4?'#8a5a2c':'#331c0c';x.fill();if(r.c>.72){x.beginPath();x.ellipse(px-z*.25,py-z*.25,z*.45,z*.25*r.s,r.r,0,7);x.fillStyle='#ffffff30';x.fill()}}x.globalAlpha=1;x.restore();
 const wet=Math.max(...[1,14,27,40,53,67,81].map(q=>P(d,q-1.5,q)*(1-P(d,q+2,q+8))));if(wet>0){g=x.createLinearGradient(0,gy,0,gy+(Hh-gy)*.85);g.addColorStop(0,`rgba(20,42,78,${.5*wet})`);g.addColorStop(1,'rgba(20,42,78,0)');x.fillStyle=g;x.fillRect(0,gy+Hh*.006,W,Hh-gy)}
 /* ekish chuquri */
 const cl=S(P(d,-.75,-.1));if(d<.3&&cl<1){x.globalAlpha=1-cl;x.beginPath();x.moveTo(X(-2.3),gy-1);x.quadraticCurveTo(X(-1.3),Y(-3),X(-.95),Y(-5.4));x.quadraticCurveTo(X(0),Y(-6.6),X(.95),Y(-5.4));x.quadraticCurveTo(X(1.3),Y(-3),X(2.3),gy-1);x.fillStyle='#2a170a';x.fill();x.globalAlpha=1}
 if(d<9){const m=C(1-P(d,5,9));x.globalAlpha=m;x.fillStyle='#7f4e23';for(const s of[-1,1]){x.beginPath();x.ellipse(X(s*mix(3.3,.9,cl)),gy+1,mix(1.5,1.9,cl)*k,mix(.95,.42,cl)*k,0,Math.PI,0);x.fill()}x.globalAlpha=1}
 roots(d);
 /* nish va urug' */
 const sp=S(P(d,3,7.6));if(sp>0&&d<40){const top=mix(-5,.6,sp);x.lineCap='round';x.beginPath();x.moveTo(X(0),Y(-5));x.quadraticCurveTo(X(.12),Y((top-5)/2),X(0),Y(top));x.lineWidth=k*mix(.34,1,P(d,8,30));x.strokeStyle=d<8?'#eef0b4':'#c9d89a';x.stroke();if(d>6.4&&d<11){x.beginPath();x.moveTo(X(0),Y(-.6));x.lineTo(X(0),Y(top+1.2*P(d,6.6,8.4)));x.strokeStyle='#8fc04a';x.stroke()}}
 if(d<26){const f=P(d,-1.95,-1.05),fy=mix(9,-5,f*f),sw=1+.18*P(d,.3,2.4);x.globalAlpha=1-P(d,15,26);kernel(0,d<-1.05?fy:-5-Math.abs(Math.sin(P(d,-1.05,-.7)*Math.PI))*-.5,sw*1.12,(1-f)*5+.25);x.globalAlpha=1}
 plant(0,d,1,0,0);
 /* tepalikcha */
 if(d>18){x.fillStyle='#6d431e';x.beginPath();x.ellipse(X(0),gy+Hh*.006,Math.min(16*P(d,18,45),16)*k,3.6*P(d,18,45)*k,0,Math.PI,0);x.fill()}
}
let u=0,play=false,vis=false,last=0,raf=0,cur=-1,was=false;const D=q=>{const i=Math.min(N-1,Math.floor(q)),f=q-i;return mix(ST[i][0],ST[i+1][0],i==0?f:f)};
const cm=v=>v>=100?(v/100).toFixed(1).replace('.',',')+' m':Math.round(v)+' sm';
const ui=()=>{const d=D(u);let i=0;ST.forEach((s,j)=>{if(d>=s[0]-(j>3?3:.4))i=j});$('gn').textContent=Math.max(0,Math.round(d));$('gh').textContent=cm(H(d));$('gd').textContent=cm(DEP(d));$('gr').value=u;$('gr').style.setProperty('--p',u/N*100+'%');$('gr').setAttribute('aria-valuetext',Math.max(0,Math.round(d))+'-kun, '+ST[i][1]);if(i!=cur){cur=i;$('gt').textContent=ST[i][1];$('gx').textContent=ST[i][2];document.querySelectorAll('#gs button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))}const l=play?'To‘xtatish':u>=N?'Qaytadan ko‘rish':'O‘sishini ko‘rish';if($('gp').textContent!=l)$('gp').textContent=l};
const paint=()=>{draw(D(u));ui()};
const loop=n=>{raf=0;if(!vis)return;const dt=Math.min(.05,(n-last)/1000);last=n;T+=RM?0:dt;if(play){u=Math.min(N,u+dt/2.7);if(u>=N)play=false}paint();if(!RM||play)raf=requestAnimationFrame(loop)};
const run=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}};
const size=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;W=b.width;Hh=b.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=Hh*dpr;paint()};
$('gs').innerHTML=ST.map((s,i)=>`<button data-i="${i}" aria-pressed="false">${i?s[0]<5?(i==1?'2':'4'):s[0]:'0'}-kun</button>`).join('');
$('gr').max=N;$('gr').addEventListener('input',e=>{play=false;was=true;u=+e.target.value;paint();run()});
$('gp').addEventListener('click',()=>{was=true;if(play)play=false;else{if(u>=N)u=0;play=true}ui();run()});
$('gs').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;was=true;play=false;const a=u,z=+b.dataset.i;if(RM){u=z;return paint()}const t0=performance.now(),go=n=>{const f=S(C((n-t0)/900));u=mix(a,z,f);if(!play&&f<1&&vis)requestAnimationFrame(go);else if(!play)u=z;ui()};requestAnimationFrame(go);run()});
const ro=new ResizeObserver(size);ro.observe(cv);
const io=new IntersectionObserver(e=>{const q=e[e.length-1];vis=q.isIntersecting;if(vis){if(q.intersectionRatio>.45&&!was&&!RM){was=true;play=true}run()}},{threshold:[0,.2,.5,.7]});io.observe(cv);
if(RM)u=N;size();window.__grow=q=>{was=true;play=false;u=q;paint()};
}
