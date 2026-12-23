// The Sully Rooms (42): nine blocks of rooms, joined only by crawl spaces he does not fit in. His store is in one of them
LV[42]={N:144,S:4,tint:[.9,1,.78],strip:5.2,fog:.016};
try{SM.rs=localStorage.getItem('shift-sully-rs')|0;SM.den=(localStorage.getItem('shift-sully-den')??-1)|0}catch{}
const sign1=v=>v<0?-1:1,saveR=()=>{try{localStorage.setItem('shift-sully-rs',SM.rs);localStorage.setItem('shift-sully-den',SM.den);localStorage.setItem('shift-sully-fl',5)}catch{}},CL=[1,47,93,139],DN=[[49,49],[95,49],[49,95],[95,95]];
function roomsBuild(){if(!SM.rs)SM.rs=7;seed=SM.rs;L.doors=[];L.ic=[];L.goal='';L.sts=[];L.sw=[];L.gate=[];L.fake=[];LO=1;const N=L.N,I=xf(0,0,0),blk=(x,z,r)=>L.circ.push([x,z,r]),DR=[],low=(x,z,ic=[.52,.7,.44])=>{const i=z*N+x;L.T[i]=0;L.H[i]=.95;L.C[i]=1;L.St[i]=7;L.Fs[i]=0;L.Cs[i]=2;L.ic[i]=ic};
/* the crawl spaces: eight long low halls that cross each other */
for(const a of CL)for(let z=1;z<143;z++)for(let q=0;q<4;q++){low(a+q,z);low(z,a+q)}
for(const a of CL)for(let z=6;z<139;z+=3)for(const v of[0,1])if(R()<.62&&!CL.some(c=>z>c-2&&z<c+5)){const q=a+ri(1,2),x=v?z:q,y=v?q:z;L.T[y*N+x]=1}
for(const a of CL)for(let z=9;z<139;z+=13)for(const v of[0,1]){const x=v?z:a+2,y=v?a+2:z;L.lights.push([x,y,R()<.25?1:0,.95,0,0]);box(I,x,.93,y,.5,.03,.16,[1,.98,.8],4,0,0)}
for(const a of CL)for(let i=0;i<34;i++)for(const v of[0,1]){const z=2+R()*138,q=a+.3+R()*3.4,x=v?z:q,y=v?q:z;if(tile(floor(x),floor(y))===1)continue;const c=pick(CDY);R()<.7?ell(I,x,.05,y,.07,.045,.05,c,10,7,5):quad([[x-.1,.012,y-.07],[x+.1,.012,y-.05],[x+.09,.012,y+.08],[x-.11,.012,y+.06]],[0,1,0],c,10)}
// four dens where the halls cross. you can stand up. he can not come
DN.forEach(([x,z],n)=>{rct(x-2,z-2,x+1,z+1,i=>{L.T[i]=0;L.H[i]=1.95;L.C[i]=2;L.St[i]=7;L.Fs[i]=3;L.Cs[i]=2;L.ic[i]=[.96,.72,.78]});L.lights.push([x,z,0,2.2,0,0]);KT.rug2(xf(x,0,z),2.6,2.6);for(let i=0;i<7;i++){const a=i*.9;ell(I,x+cos(a)*1.7,1.85,z+sin(a)*1.7,.05,.06,.05,CDY[i%5],4,7,5)}lolly(xf(x-1.6,0,z-1.6,.7),.75,CDY[n],.24);cupc(xf(x+1.6,0,z+1.6),.4,CDY[(n+2)%5]);gift(xf(x+1.55,0,z-1.55,.4),.4,CDY[(n+3)%5]);sign(xf(x,1.5,z-1.97,PI),.9,.24,'nolook')});
/* the blocks */
const sd=pick([5,7,8]);L.sd=sd;const near=(x,z,r)=>DR.some(d=>hyp(d[0]-x,d[1]-z)<r),op=(x,z)=>tile(x,z)===0;let X0=0,Z0=0;const AT=[];
for(let d=0;d<9;d++){const ox=6+46*(d%3),oz=6+46*(d/3|0),ic=[[.78,.84,.5],[.98,.76,.82],[.74,.86,.94],[.96,.86,.6],[.6,.82,.62],[.78,.9,.68],[.86,.78,.94],[.42,.5,.38],[.84,.74,.58]][d],fs=[0,1,3,1,0,7,5,0,2][d],lv=[],sp=[];
 if(d===sd){X0=ox+20;Z0=oz+15;continue}
 const split=(a,b,c,e)=>{const w=c-a+1,h=e-b+1;if(max(w,h)<=ri(11,15)||max(w,h)<13){lv.push([a,b,c,e]);return}if(w>=h){const q=ri(a+6,c-6);sp.push([1,q,b,e]);split(a,b,q-1,e);split(q+1,b,c,e)}else{const q=ri(b+6,e-6);sp.push([0,q,a,c]);split(a,b,c,q-1);split(a,q+1,c,e)}};split(ox,oz,ox+39,oz+39);
 for(const[a,b,c,e]of lv){const h=pick([2.7,3,3,3.4,4.2]);cut(a,b,c,e,h,d===0||R()<.12?0:d===6?4:7,fs,2,shade(ic,.9+R()*.2));const dk=R()<(d===7?.5:.12);for(let u=(c-a>9?a+3.5:(a+c+1)/2);u<c;u+=6)if(!dk)lit4(u,(b+e+1)/2,h,2.1,R()<.18?1:0,1.6,.5)}
 for(const[v,q,b,e]of sp){const P=(p,o=0)=>v?[q+o,p]:[p,q+o],ok=p=>op(...P(p,1))&&op(...P(p,-1)),c=[];for(let p=b;p<e;p++)if(ok(p)&&ok(p+1))c.push(p);for(let n=e-b>22?2:1;n--&&c.length;){const p=pick(c);for(const k of[p,p+1]){const[x,z]=P(k),i=z*N+x;L.T[i]=0;L.H[i]=2.4;L.St[i]=7;L.Fs[i]=fs;L.Cs[i]=2;L.ic[i]=shade(ic,.7);L.C[i]=0;DR.push([x+.5,z+.5])}}
  for(let n=e-b>16?2:1;n--;){const m=[];for(let p=b;p<=e;p++)if(ok(p)&&!near(P(p)[0]+.5,P(p)[1]+.5,2.6))m.push(p);if(m.length){const[x,z]=P(pick(m));low(x,z);DR.push([x+.5,z+.5])}}}
 AT.push([d,ox,oz,ic,lv])}
/* his store, and the car park it brought with it */
{const X=X0,Z=Z0,ox=X-20,oz=Z-15,W=[.72,.86,.66];cut(ox,Z,ox+39,oz+39,21,0,4,0);cut(X-1,oz+13,X,oz+14,3,7,1,2,W);cut(ox+3,oz+1,ox+36,oz+12,4.8,7,1,2,W);sulFront(X,Z,false,4.8,16.4);for(const[x,p,f]of[[0,3.4,0],[-7,2.4,0],[7,2.4,0],[-14,1.8,1],[14,1.8,0]])L.lights.push([X+x,Z+3,f,p,0,0]);for(const x of[-12,0,12])for(const z of[12,20])L.lights.push([X+x,Z+z,0,1.6,0,0]);
 for(const[x,z,y,c,dn]of[[-11,12,2,[.2,.34,.26],.5],[10,15,-1.9,[.36,.2,.22],.45],[-3,19,.4,[.3,.28,.22],1]]){car(xf(X+x,-dn,Z+z,y,.03,.05),c,x>0?1:0);for(const q of[-1.3,0,1.3])blk(X+x-sin(y)*q,Z+z+cos(y)*q,1)}
 for(let u=ox+7;u<ox+36;u+=6.5)lit4(u,oz+7,4.8,2.2,R()<.2?1:0,2,.5);L.store=[ox+3,oz+1,ox+37,oz+14.2];L.pc=[X+13,oz+3.4];desk40(X+13,oz+3.2,0+PI);
 box(I,X-5,.55,oz+5,7,1.1,.9,[.93,.4,.52],8);rb(I,X-5,1.13,oz+5,7.2,.08,1.1,.03,[1,.97,.92],3);L.rects.push([X-8.5,oz+4.5,X-1.5,oz+5.5]);rct(X-9,oz+4,X-2,oz+5,i=>L.B[i]=1);for(let i=0;i<6;i++)cupc(xf(X-7.6+i,1.17,oz+5),.45,CDY[i%6]);sign(xf(X-5,3.2,oz+1.03,PI),7,1.6,'sully',false,1.4);for(let i=0;i<5;i++){gumb(xf(X-15+i*1.4,0,oz+1.8,PI),i);blk(X-15+i*1.4,oz+1.8,.35)}for(const[x,z]of[[4,3],[8,9],[-13,8.5],[3.5,10],[15,10]]){L.fake.push([X+x,oz+z]);blk(X+x,oz+z,.45)}for(const x of[-2.4,2.4])cane(xf(X+x,0,oz+12),2),blk(X+x,oz+12,.15)}
/* ways into the crawl spaces: three on every side of every block */
L.mouths=[];const NL=[];
for(let d=0;d<9;d++){const c=d%3,r=d/3|0,ox=6+46*c,oz=6+46*r;for(const[a,b]of D4){const cs=[];for(let p=3;p<37;p++){const x=a?(a>0?ox+40:ox-1):ox+p,z=b?(b>0?oz+40:oz-1):oz+p;if(d===sd&&(b<0||a&&z<Z0+7))continue;if(op(x-a,z-b)&&op(x+a,z+b)&&!L.C[(z-b)*N+x-a]&&!near(x-a+.5,z-b+.5,2))cs.push([x,z])}
 for(let n=0;n<3&&cs.length;n++){const[x,z]=cs.splice(floor(R()*cs.length),1)[0];if(near(x+.5,z+.5,3)&&n)continue;low(x,z);DR.push([x+.5,z+.5]);const y=atan2(-a,b),T=xf(x+.5-a*.53,0,z+.5-b*.53,y);for(const s of[-1,1])box(T,s*.55,.5,0,.12,1.05,.08,[.13,.4,.2]);box(T,0,1.03,0,1.22,.12,.08,[.13,.4,.2]);if(d!==sd&&R()<.4)NL.push([x,z,T])}}}
/* what is in the rooms */
for(const[d,ox,oz,ic,lv]of AT)for(const[a,b,c,e]of lv)for(const[x,z]of[[a+1.3,b+1.3],[c-.3,b+1.3],[a+1.3,e-.3],[c-.3,e-.3],[(a+c+1)/2,(b+e+1)/2]]){if(near(x,z,2.5)||R()<.35)continue;const T=xf(x,0,z,R()*6.28),q=R(),cc=pick(CDY);let r=.4;
 if(d===0){if(q<.5)F.chair(T);else if(q<.7)stopSign(T,2.1,.36);else{gumb(T,ri(0,4))}}
 else if(d===1){q<.7?lolly(T,1.4+R()*.8,cc,.5):cane(T,1.6+R()*.6)}
 else if(d===2){gift(T,1,cc);if(q<.6)gift(mul(T,xf(.08,1,0,.4)),.8,pick(CDY));r=.75}
 else if(d===3){gumb(T,ri(0,4))}
 else if(d===4){rb(T,0,.4,0,1.1,.8,1.1,.06,[.95,.93,.88],8);cupc(mul(T,xf(0,.8,0)),.7,cc);r=.75}
 else if(d===5){if(q<.65){L.fake.push([x,z]);r=.5}else gift(T,1,cc),r=.75}
 else if(d===6){donut(mul(T,xf(0,0,0)),.8,cc);r=1}
 else if(d===7){if(q<.4)L.fake.push([x,z]);else{F.chair(T)}r=.45}
 else{const n=ri(1,3);for(let i=0;i<n;i++)box(mul(T,xf((R()-.5)*.1,.42+i*.82,0,(R()-.5)*.4)),0,0,0,.95,.8,.95,[.72,.54,.34],8);r=.75}
 blk(x,z,r)}
for(const c of L.circ)rct(floor(c[0]-c[2]),floor(c[1]-c[2]),floor(c[0]+c[2]),floor(c[1]+c[2]),(i,a,b)=>{if(hyp(a+.5-c[0],b+.5-c[1])<c[2]+.35)L.B[i]=1});
for(let i=N;i<N*N-N;i++)if(L.C[i]===1)for(const[a,b]of D4){const j=i+a+b*N;if(L.T[j]!==1&&!L.C[j]&&!L.B[j])L.mouths.push([j%N+.5,(j/N|0)+.5])}
// the way to the store. a sign over the right way out of every room, and arrows on the floor of the crawl spaces
{const m=new Int16Array(N*N),G1=[.35,1,.45],arrow=(T,s)=>{const P=(x,z)=>ap(T,x*s,0,z*s*2.2);quad([P(-.13,.5),P(.13,.5),P(.13,-.05),P(-.13,-.05)],[0,1,0],G1,4,1,0);quad([P(-.38,-.02),P(.38,-.02),P(0,-.55),P(0,-.55)],[0,1,0],G1,4,1,0)};bfs(L.store[0]+17,L.store[3]-3.5,m,true);L.way=m;const down=(T,x,y,h)=>{const P=(a,b)=>ap(T,x+a*h,y+b*h,-.012),n=dr(T,0,0,-1);quad([P(.14,.5),P(-.14,.5),P(-.14,0),P(.14,0)],n,G1,4,1,0);quad([P(.42,.04),P(-.42,.04),P(0,-.5),P(0,-.5)],n,G1,4,1,0)};const dn=i=>{let b=i;for(const[a,c]of D4){const j=i+a+c*N;if(m[j]>=0&&m[j]<m[b])b=j}return b},seen=new Set();L.signs=0;
for(const[,,,,lv]of AT)for(const[a,b,c,e]of lv){let i=-1;for(let r=0;r<6&&i<0;r++)for(let z=((b+e)>>1)-r;z<=((b+e)>>1)+r&&i<0;z++)for(let x=((a+c)>>1)-r;x<=((a+c)>>1)+r;x++)if(x>=a&&x<=c&&z>=b&&z<=e&&m[z*N+x]>=0){i=z*N+x;break}if(i<0)continue;let p=i;for(let k=0;k<90;k++){const x=i%N,z=i/N|0;if(x<a||x>c||z<b||z>e)break;p=i;i=dn(i);if(i===p)break}if(i===p)continue;let x=i%N+.5,z=(i/N|0)+.5;const dx=i%N-p%N,dz=(i/N|0)-(p/N|0),y=atan2(-dx,dz),cr=L.C[i]===1;seen.add(i);
 if(!cr){for(const s of[-1,1]){const j=i+(dx?s*N:s);if(L.T[j]===0&&L.H[j]===2.4){x+=dx?0:s*.5;z+=dx?s*.5:0;break}}}const T=xf(x-dx*(cr?.55:.2),0,z-dz*(cr?.55:.2),y);if(cr)sign(mul(T,xf(0,1.62,0)),1.8,.45,'sully',false,1.7),down(T,0,1.25,.3);else{box(T,0,2.13,.03,1.86,.5,.04,[.1,.3,.16],8);sign(mul(T,xf(0,2.13,0)),1.3,.33,'sully',false,1.7);down(T,-.78,2.13,.34);down(T,.78,2.13,.34)}L.signs++;L.lights.push([x-dx,z-dz,0,.5,0,0])}
for(const[x,z,T]of NL)if(!seen.has(z*N+x))sign(mul(T,xf(0,1.45,0)),1.3,.33,'nolook');
for(const a of CL)for(let z=3;z<142;z+=5)for(const v of[0,1]){const q=a+(z%2?1:2),x=v?z:q,y=v?q:z;let i=y*N+x;if(m[i]<0||L.C[i]!==1)continue;let j=i;for(let k=0;k<5;k++)j=dn(j);const ex=j%N-x,ez=(j/N|0)-y;if(!ex&&!ez)continue;arrow(xf(x+.5,.02,y+.5,atan2(ex,-ez)),1.15)}
// big ones on the walls, which is what you see from down there
const wa=(x,z,nx,nz,dx,dz)=>{const X=x+.5-nx*.485,Z=z+.5-nz*.485,P=(u,v)=>[X+dx*u,.5+v,Z+dz*u];for(const o of[-.42,.12])quad([P(o,.3),P(o+.16,.3),P(o+.42,0),P(o+.26,0)],[nx,0,nz],G1,4,1,0),quad([P(o,-.3),P(o+.16,-.3),P(o+.42,0),P(o+.26,0)],[nx,0,nz],G1,4,1,0)};
for(let z=2;z<142;z++)for(let x=2;x<142;x++){const i=z*N+x;if(L.C[i]!==1||m[i]<0)continue;for(const[a,b]of D4){const w=i-a-b*N;if(L.T[w]!==1)continue;const pil=CL.some(c=>a?x-a>=c&&x-a<c+4:z-b>=c&&z-b<c+4);if(!pil&&(a?z:x)%4)continue;let j=i;for(let k=0;k<6;k++)j=dn(j);const ex=j%N-x,ez=(j/N|0)-z,t=a?ez:ex;if(abs(t)<(pil?1:3))continue;if(a)wa(x,z,a,0,0,sign1(t));else wa(x,z,0,b,sign1(t),0)}}
for(const[x,z]of DN){let i=z*N+x;for(let k=0;k<6;k++)i=dn(i);arrow(xf(x,.05,z,atan2(i%N+.5-x,-((i/N|0)+.5-z))),.8)}}
// you wake up in the first block, or in the last den you reached
if(SM.den>=0&&DN[SM.den])L.start=[...DN[SM.den],PI/2];else{const[a,b,c,e]=AT[0][4].find(q=>q[2]-q[0]>6&&q[3]-q[1]>6)||AT[0][4][0];let p=[(a+c)/2,(b+e)/2];for(let r=0;r<9;r++){const x=a+2+r%3*2,z=b+2+(r/3|0)*2;if(op(x,z)&&!L.B[z*N+x]){p=[x+.5,z+.5];break}}L.start=[p[0],p[1],PI/2]}
L.tapeAt=null;L.out=[0,0,0,0];LO=0}
function roomsStart(){G.fy=0;Q.on=false;E.on=false;HB.on=false;G.torch=true;SM.shut=0;SM.in=0;Object.assign(SU,{on:false,st:'away',t:14,see:0,cov:0,op:0,mad:0,map:new Int16Array(L.N*L.N),mt:0,n:SU.n||0,ph:0,mode:'stand',base:0,big:1,wave:0,pk:9,lx:G.x,lz:G.z});SM.jt=6;L.goal='Find Sully’s store';saveR();
wait(.8,()=>cap(SM.den>=0?'You wake up in the little pink room. He still can’t fit.':'These are not the floors. These are the rooms behind them.',3.8));if(SM.den<0){wait(5,()=>cap('Somewhere in here is his store. Somebody put up signs.',3.8));wait(10,()=>cap('The little doors are too small for a tiger.',3.6))}}
function roomsTick(dt){const x=G.x,z=G.z,N=L.N;G.fy=0;const c=L.C[floor(z)*N+floor(x)],st=[(L.store[0]+L.store[2])/2,L.store[3]];
if(c===1)once('cr',()=>cap('It goes on for ever down here. He won’t follow you in.',3.4));
if(c===2){const n=DN.findIndex(q=>hypot(q[0]-x,q[1]-z)<3);if(n>=0&&n!==SM.den){SM.den=n;saveR();S0.ding?.(x,z);cap('You can stand up in here. Nobody else can. (Saved)',3.4)}}
if((SM.jt-=dt)<0){SM.jt=19+random()*9;const d=hypot(st[0]-x,st[1]-z),k=min(1,16/max(1,d));S.jingle(x+(st[0]-x)*k,z+(st[1]-z)*k);snd(d>70?'a shop jingle, a long way off':d>30?'a shop jingle, not so far now':'a shop jingle, very close',st[0],st[1])}
if(z>st[1]&&z<st[1]+26&&abs(x-st[0])<21)once('lot',()=>{cap('The sign is the right way round.',3.6);S.jingle(...st);SU.t=min(SU.t,3)});
const ins=inR(L.store);if(ins&&!SM.in){SM.in=1;L.goal='Use the computer in the store';goal();cap('Sully’s Yummy Treats. The real one. There is a computer at the end.',3.6);SU.t=min(SU.t,2.5)}
if(ins&&hypot(L.pc[0]-x,L.pc[1]-z)<2.7&&!SM.shut)G.use={t:'pc',lab:'Go home',f:()=>{SM.shut=1;SM.den=-1;SM.rs=0;saveR();try{localStorage.setItem('shift-sully-won','1')}catch{}hack(false)}};
sulTick(dt,5);$('eye').style.opacity=SU.see>.04&&SU.on&&!c?1:0;$('eye').firstElementChild.style.width=min(100,SU.see/SEE*100)+'%'}
// he can not come into the crawl spaces. he can put his face in
function lowTick(dt){const s=SU,x=G.x,z=G.z,c=inLow(x,z),B=L.B[floor(z)*L.N+floor(x)];if(!c&&!B){s.lx=floor(x)+.5;s.lz=floor(z)+.5}
const dn=s.st==='mouth'&&s.ar||s.st==='peek'?-1.5:0;s.base+=clamp(dn-s.base,-dt*5,dt*5);
if(!c){if(s.st==='mouth'){s.st='mad';s.mad=1;s.mode='run';s.t=9;s.calm=0;s.see=0;S0.screech(s.x,s.z,1);snd('he heard you come out',s.x,s.z)}else if(s.st==='peek'){s.st='away';s.on=false;s.t=2.5}return false}
const d=hypot(s.x-x,s.z-z),a=atan2(x-s.x,-(z-s.z))-s.yaw;s.see=max(0,s.see-dt);s.op+=((s.st==='mouth'&&s.ar?.3+.3*abs(sin(G.t*3)):0)-s.op)*min(1,dt*6);
if(s.st==='mad'){s.st='mouth';s.ar=0;s.t=8+random()*4;s.mt=0}
else if(s.st==='behind'||s.st==='lurk'){s.st='away';s.on=false;s.t=3+random()*4;S0.giggle(s.x,s.z)}
if(s.st==='mouth'){s.on=true;if(!s.ar){if((s.mt-=dt)<0){s.mt=.4;bfs(s.lx,s.lz,s.map)}const m=follow(s,s.map,5,dt,0);s.ph+=m*.42;if(hypot(s.x-s.lx,s.z-s.lz)<.75||m<.0005&&(s.sk=(s.sk||0)+dt)>1.2){s.sk=0;s.ar=1;s.mode='stand';s.mad=1;S0.boom?.(s.x,s.z);S0.thump(s.x,s.z,1.2);snd('he hits the wall',s.x,s.z);wait(.7,()=>once('mth',()=>cap('"Come out. Come out come out come OUT."',3)))}}else{s.yaw+=atan2(sin(a),cos(a))*min(1,dt*6);s.t-=dt;if((s.hb=(s.hb||0)-dt)<0){s.hb=1.3+random();random()<.5?S0.thump(s.x,s.z,1):S.breath(.8)}if(s.t<0){s.st='away';s.on=false;s.mad=0;s.t=4+random()*4;s.pk=16;snd('he goes away. For now.')}}return true}
if(s.st==='peek'){s.on=true;s.yaw+=atan2(sin(a),cos(a))*min(1,dt*8);s.t-=dt;s.cov=clamp(1.2-s.t);if(s.t<0){s.st='away';s.on=false;s.cov=0;s.t=5+random()*4}return true}
s.on=false;s.t=max(s.t,2);if((s.pk-=dt)<0){const m=L.mouths.filter(q=>{const e=hypot(q[0]-x,q[1]-z);return e>2.6&&e<11&&inCam(...q)&&los(q[0],q[1],x,z,0,1)});if(m.length){const q=pick(m);Object.assign(s,{st:'peek',x:q[0],z:q[1],base:-1.9,t:2.8,on:true,mad:0,mode:'stand',cov:0,yaw:atan2(x-q[0],-(z-q[1]))});s.pk=15+random()*14;S0.giggle(s.x,s.z);S.beat(1);once('pk',()=>cap('"I can’t fit," he says. "It isn’t fair."',3))}else s.pk=.6}
return true}
