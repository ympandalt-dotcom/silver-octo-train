// The Lost Time (20): a city under the stacked houses, where everything looks back. And how it ends (22)
LV[20]={N:104,S:4,tint:[.9,.7,.68],strip:13.9,fog:.022};LV[22]={N:48,S:6,tint:[1,.92,.84],strip:30};
const LOH=14;
// an eyeball that looks at a point
function eyeB(p,r,to,iris=[.5,.1,.08],lid=0,k=11){const d=nm(sub(to,p)),b=[-d[0],-d[1],-d[2]],rr=nm(cr(abs(d[1])>.95?[0,0,1]:[0,1,0],b)),T={r:rr,u:cr(b,rr),b,t:p},D=mul(T,xf(0,0,0,0,-PI/2));ell(T,0,0,0,r,r,r,[.9,.86,.76],10,k,7);ell(D,0,0,0,r*1.012,r*1.012,r*1.012,iris,3,k,3,.82,1);ell(D,0,0,0,r*1.024,r*1.024,r*1.024,[.012,.01,.01],3,k,2,.905,1);disc(mul(D,xf(r*.15,0,-r*.15)),r*.07,r*1.02,6,[1,1,.95],4);if(lid)ell(T,0,0,0,r*1.08,r*1.08,r*1.08,[.36,.17,.16],6,k,5,.5+.35*(1-lid),1)}
function goSign(T,pole=0,r=.42){const o=mul(T,xf(0,0,0,0,-PI/2));disc(o,r,.012,18,[.9,.9,.84],3);disc(o,r*.92,.02,18,[.06,.42,.16],3);disc(o,r,-.012,18,[.55,.55,.53],3,-1);sign(mul(T,xf(0,0,-.026)),r*1.2,r*.6,'go');if(pole)limb(ap(T,0,-r*.6,.03),ap(T,0,-pole,.03),.05,[.5,.52,.5])}
const goPole=(x,z,y)=>{goSign(xf(x,2.1,z,y),2.12,.4);L.circ.push([x,z,.1])};
function lostBuild(){LO=1;try{lost0()}finally{LO=0}}
function lost0(){const N=L.N,I=xf(0,0,0),H=LOH;L.doors=[];L.W=new Float32Array(N*N);L.hc=[];L.ic=[];L.hs=[];L.eyes=[];L.goal='';L.bs=8;
const g=(a,b,c,d,fs=8)=>room(a,b,c,d,H,8,fs,5);for(const x of[12,48,84])g(x,8,x+7,95);for(const z of[8,48,88])g(12,z,91,z+7);
for(const[x,w]of[[23,0],[45,1],[59,0],[81,1]])for(const z of[17+ri(0,9),57+ri(0,9)])L.hs.push({w:!!w,x,z:z+1});
L.sad=pick([0,2,4,6]);// he is somewhere at the far end
for(let n=0;n<8;n++){const h=hs(n),P=(u,v)=>hp(n,u,v),at=(u,v,d,y=0)=>xf(...p3(P(u,v),y),dy(n,d)),til=(u0,v0,u1,v1,f)=>{for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const[x,z]=ht(n,u,v);f(z*N+x)}};
 g(h.w?h.x:h.x-3,h.z-1,h.w?h.x+2:h.x-1,h.z+10,6);const hc=shade(HC[n%6],.8),ic=IC[(n*5+1)%6];til(0,0,9,8,i=>{L.T[i]=1;L.W[i]=5.6;L.hc[i]=hc});
 const rm=(u0,v0,u1,v1,ht0,fs,c=ic)=>til(u0,v0,u1,v1,i=>{L.T[i]=0;L.H[i]=ht0;L.St[i]=7;L.Fs[i]=fs;L.Cs[i]=2;L.ic[i]=c});rm(1,1,8,3,2.6,7);rm(1,5,8,7,2.6,0);for(const[u,v,k]of[[4,0,'front'],[6,4,'']]){rm(u,v,u,v,2.1,7);const[x,z]=ht(n,u,v);addDoor(x+.5,z+.5,dy(n,'f'),v?[.72,.66,.52]:[.16,.4,.24],{k,n})}
 shell(n,10,9,hc,[1,.8,.45],n<7?n+1:7,H);{const[xa,za]=P(0,0),[xb,zb]=P(10,9),x0=min(xa,xb),x1=max(xa,xb);back0(x0,za,x1,za,5.6,H,[0,0,1]);back0(x0,zb,x1,zb,5.6,H,[0,0,-1])}
 const put=(f,u,v,d,r,...a)=>{(KT[f]||F[f])(at(u,v,d),...a);if(r)L.circ.push([...P(u,v),r])};put('sofa',6.4,1.55,'+',.75);if(n%3===1){const[x,z]=P(8.3,1.6);tvSet(x,z,dy(n,'-'));L.tvs[L.tvs.length-1][3]=n===1?0:1}else put('shelf',8.75,1.7,'-',.42);put('lamp',1.4,1.4,'f',.2,true);KT.rug2(at(4.4,2.6,'f'),2.4,1.2);KT.clock(at(1.02,2.4,'+',1.8));KT.pic(at(5.2,3.98,'f',1.6));
 if(n===L.sad){L.hm=[...P(1.7,6.9),dy(n,'f')+(h.w?-.6:.6)];put('low',7.9,7.4,'f',.4);for(let i=0;i<9;i++)KT.pic(at(1.02,5.3+i*.28,'+',.6+R()*1.5),.3,.26)}else{put('bed',7.4,6.8,'f',.85);put('draw',1.5,7.6,'f',.4)}KT.win(at(4,7.98,'f',1.5));
 for(const[u,v,i]of[[4.5,2.4,1.5],[4,6.2,n===L.sad?.8:1.2]]){const[x,z]=P(u,v);L.lights.push([x,z,n===L.sad&&v>4?1:0,i,0,0]);tube(xf(x,2.5,z),.16,.12,0,.1,12,[1,.95,.78],4);disc(xf(x,2.5,z),.16,0,12,[1,.95,.78],4,-1)}
 const[gx,gz]=P(8.6,-2.2);goPole(gx,gz,dy(n,'f'));L.lights.push([...P(4.5,-2),0,1.4,0,0])}
// the way back up
room(51,96,51,99,2.2,7,7,2);for(let z=96;z<100;z++)L.ic[z*N+51]=[.5,.36,.3];addDoor(51.5,96.5,PI,[.4,.14,.1],{k:'out'});for(const s of[-1,1])box(I,51.5+s*.56,1.1,95.96,.12,2.2,.1,[.86,.84,.76]);box(I,51.5,2.24,95.96,1.24,.12,.1,[.86,.84,.76]);L.start=[51.5,93.8,0];sign(xf(51.5,3.2,95.95,0),4.6,.86,'lost',false,1.3);sign(xf(51.5,8,55.6-7.55,PI),7,1.3,'lost',true,1.1);
// the last door, one person wide
room(51,3,51,7,2.5,2,2,2);room(48,1,54,2,6,2,2,2);L.gate=[51.5,8];for(const s of[-1,1])box(I,51.5+s*.62,1.35,8.06,.3,2.7,.3,[.16,.16,.17]);box(I,51.5,2.72,8.06,1.6,.3,.3,[.16,.16,.17]);sign(xf(51.5,3.3,8.03,PI),2.4,.6,'one',false,1.8);L.lights.push([51.5,10,0,2.6,0,0],[51.5,2.4,0,1.4,0,0]);
// light, clocks that stopped, signs that disagree
const Y=[.6,.5,.16];for(const x of[16,52,88])for(let z=10;z<95;z+=3)box(I,x,.008,z,.14,.008,1.4,Y);for(const z of[12,52,92])for(let x=21;x<84;x+=3)if(!(x>46&&x<57))box(I,x,.008,z,1.4,.008,.14,Y);
for(const x of[16,52,88])for(let z=12;z<95;z+=9){const q=R();if(q<.8)lit4(x,z,H,2.7,q<.3?1:0,.6,3.4)}for(const z of[12,52,92])for(let x=25;x<84;x+=9)if(abs(x-52)>5){const q=R();if(q<.8)lit4(x,z,H,2.7,q<.3?1:0,3.4,.6)}
for(const[x,z,s]of[[48.5,86,1],[55.5,64,-1],[48.5,40,1],[55.5,22,-1],[12.5,70,1],[19.5,30,-1],[91.5,72,-1],[84.5,34,1]])pole(x,z,s);
const spot=()=>{for(;;){const v=R()<.55,x=v?pick([12,48,84])+.6+R()*6.8:13+R()*77,z=v?9+R()*86:pick([8,48,88])+.6+R()*6.8;if(hyp(x-51.5,z-94)>3&&hyp(x-51.5,z-9)>4&&!(abs(x-51.5)<1.3)&&!L.doors.some(d=>hyp(d.x-x,d.z-z)<5))return[x,z]}};
for(let i=0;i<54;i++){const[x,z]=spot(),q=R();if(q<.36)stopSign(xf(x,.03,z,R()*6,PI/2),0,.4+R()*.15);else if(q<.72){stopSign(xf(x,2.1,z,R()*6,0,(R()-.5)*.6),2.12,.42);L.circ.push([x,z,.1])}else if(q<.86)goPole(x,z,R()*6);else goSign(xf(x,.03,z,R()*6,PI/2),0,.4)}
const wall=()=>{const x=pick([12,48,84]),s=R()<.5,z=10+R()*84;if(z>46&&z<57||tile(s?x-1:x+8,z)!==1)return null;return[s?x+.03:x+7.97,z,s?PI/2:-PI/2]};
for(let i=0;i<70;i++){const w=wall();if(!w)continue;const y=1+R()*8,q=R();if(q<.3)seep(xf(w[0],y,w[1],w[2]),.4+R()*.5);else if(q<.62){const T=xf(w[0],y,w[1],w[2],0,R()-.5),s=2+R()*5;KT.clock({r:shade(T.r,s),u:shade(T.u,s),b:shade(T.b,s),t:T.t})}else L.eyes.push([w[0]+(w[2]>0?.05:-.05),y,w[1],.25+R()*.55])}
for(let i=0;i<44;i++){const[x,z]=spot(),r=.16+R()*.34;L.eyes.push([x,r*.35,z,r])}for(let n=0;n<8;n++){const[x,z]=hp(n,1+R()*8,-1.4);L.eyes.push([x,.1,z,.2])}
for(const[x,z,y]of[[50.2,30,.4],[86,60,2],[16.4,80,1.2],[70,50.4,1.5]]){car(xf(x,-.2,z,y,.1,.12),pick([[.42,.5,.56],[.55,.2,.16],[.5,.48,.36]]),1);L.circ.push([x,z,1.3])}
{const T=xf(30,0,52,.6);for(let i=0;i<9;i++)KT.clock(mul(T,xf((i%3-1)*1.1,.12+i*.09,((i/3|0)-1)*1.1,R(),-PI/2+.3*R())));L.circ.push([30,52,1.4])}
L.houses=1}

// thousands of eyes, walking
function eyeM(o){const die=G.mode==='die',bk=die?1.35:0,t=G.t,X=o.x-sin(o.yaw)*bk,Z=o.z+cos(o.yaw)*bk,y0=die?-.55:0,T=xf(X,y0,Z,o.yaw),P=(x,y,z)=>ap(T,x,y,z),ph=(o.ph||0)*1.5,me=[G.x,G.y+(G.fy||0),G.z],fl=[.46,.2,.2],br=1+.04*sin(t*2.1);
for(let i=0;i<7;i++){const a=i/7*6.283,s=sin(ph+i*1.9),l=max(0,cos(ph+i*1.9))*.35,r=1.15+.25*sin(i*2.3);hose([P(cos(a)*.5,1.1,sin(a)*.5),P(cos(a)*1.05,1.25+l*.4,sin(a)*1.05),P(cos(a)*r*1.15,.5+l,sin(a)*r*1.15-s*.25),P(cos(a)*r*1.35,.08+l,sin(a)*r*1.35-s*.45)],[.42,.34,.22,.1],9,fl,13)}
for(const[x,y,z,a,b,c,k]of[[0,1.95,0,1.2,1.35,1.05,0],[-.75,2.7,.1,.7,.66,.66,1],[.8,2.55,.2,.72,.7,.66,2],[.1,3.25,.1,.66,.6,.62,3],[-.95,1.55,-.1,.6,.6,.6,4],[.98,1.5,-.05,.6,.64,.6,5],[0,1.05,-.2,.85,.5,.8,6],[-.4,2.1,.75,.7,.8,.55,7]]){const q=1+.05*sin(t*1.7+k*1.3);ell(T,x+.04*sin(t*1.1+k),y+.05*sin(t*1.5+k*2),z,a*q*br,b*q,c*q,shade(fl,.85+.1*(k%3)),13,18,12)}
eyeB(P(0,2.15,-.86),.58,me,[.62,.07,.05],o.mode==='hunt'?1:.55+.45*sin(t*.7),18);
for(let i=0;i<9;i++){const a=i*.7+.2,h=2.9+.55*sin(i*2.1),r=.75+.35*cos(i*1.7),x=cos(a)*r*1.5+.12*sin(t*1.3+i),z=sin(a)*r-.2,q=P(x,h+.55+.1*sin(t*1.9+i*2),z);hose([P(x*.55,h-.55,z*.6),P(x*.85,h,z*.8),q],[.12,.08,.06],7,fl,6);eyeB(q,.17+.07*(i%3),me,[[.2,.4,.3],[.55,.35,.1],[.25,.3,.6]][i%3],0,9)}
o.lp=P(0,2.1,-1.9)}

/* ---------- The Lost Time ---------- */
const SAFE=(x,z)=>L.hs.some((h,n)=>{const[u,v]=hloc(n,x,z);return u>0&&u<10&&v>.35&&v<9});
const LTL=['"Don’t look at them. They look back."','"The clocks all stopped at 11:12."','"If it sees us, get in a house. It can’t fit."','"It’s slow. We’re not. Be not slow."','"Do you hear somebody crying?"'];
function lostStart(){G.fy=0;ST.met=1;couOn(52.6,94.2);G.torch=true;for(const d of L.doors)L.T[d.i]=1;L.T[7*L.N+51]=1;ST.s=0;ST.op=0;ST.fl=9;ST.sb=2;ST.cm=0;ST.step=0;
Object.assign(HM,wrongAt(...L.hm),{an:0,st:0,ph:0,gait:0,t:0,map:null,cry:1,reach:0,lift:0,base:-.42,tilt:0});
Object.assign(E,{on:true,skin:'eye',fou:false,mode:'roam',x:52,z:30,yaw:PI,ph:0,step:0,lamp:.7,open:0,fold:1,tilt:0,base:0,fall:0,map:null});ST.g=null;ST.seen=0;
if(G.ltr)ltJoin(1);G.ltr=0;L.goal=HM.st?'Get to the one-person door':'Find out who is crying';try{localStorage.setItem('shift-lost',1)}catch{}}
function ltJoin(q){if(HM.st)return;HM.st=1;HM.cry=0;HM.base=0;HM.map=null;L.goal='Get to the one-person door';goal();G.ltk=1;if(q){HM.x=L.start[0]-1;HM.z=L.start[1]}}
function ltEvent(n){if(!L||L.k!==20)return;if(n===1)ltJoin(0);if(n===2&&ST.s<1){ST.s=1;ST.t=0}if(n===3&&ST.s<2){ST.s=2;ST.t=0}}
const ltSend=n=>{ltEvent(n);cast({t:'lt',n,sd:NET.sd})};
function lostTick(dt){doorTick(dt);G.fy=0;const x=G.x,z=G.z,safe=SAFE(x,z),say=(k,s,t=3.4)=>once(k,()=>cap(s,t));L.fog=.022;
if(z>98&&abs(x-51.5)<1&&!ST.gone&&ST.s<1){ST.gone=1;enter(18);return}
follow2(dt);
if(ST.t>.8)say('a','“The Lost Time.” It says so on the sign.');if(ST.t>4.6)say('b','"Uh. The walls have eyes. That’s not a saying."',3.2);if(ST.t>9)say('b2','"Green signs. GO means go in. The houses don’t have eyes."',3.6);
if(ST.s<1&&(ST.c-=dt)<0){ST.c=17+random()*8;if(ST.n<LTL.length&&!(cap.t>0)&&ST.t>14)cap(HM.st?['"Three of us. Good number."','"He’s holding my hand. Both of them. All of them."','"That way. The door’s at the top of the middle road."'][ST.n++%3]:LTL[ST.n++],3.2)}
// the power comes and goes. the eyes do not
if((ST.fl-=dt)<0){ST.fl=9+random()*13;G.dark=opt.f?.5:.7+random()*1.5;S0.buzz(x,z,.8);snd0('the lights go out')}
// it walks. it is slow. it only needs to touch you once
if(!client()){const ps=crew().filter(p=>!SAFE(p.x,p.z));let b=null,bd=30;for(const p of ps){const d=hypot(p.x-E.x,p.z-E.z);if(d<bd&&(d<5||los(E.x,E.z,p.x,p.z,p.duck?1:0,1))){bd=d;b=p}}
 if(b){ST.g=[b.x,b.z];if(E.mode!=='hunt'){E.mode='hunt';S.screech(E.x,E.z,.7);snd('it sees you',E.x,E.z)}ST.lose=0}else if(E.mode==='hunt'&&(ST.lose=(ST.lose||0)+dt)>3.5){E.mode='roam';ST.g=null}
 if(!ST.g||hypot(ST.g[0]-E.x,ST.g[1]-E.z)<2){if(E.mode!=='hunt'){for(let i=0;i<30;i++){const p=NET.on&&crew()[0]||G,a=random()*6.3,r=8+random()*22,X=floor(p.x+sin(a)*r)+.5,Z=floor(p.z+cos(a)*r)+.5;if(X>12&&Z>8&&X<92&&Z<95&&tile(X,Z)===0&&hgt(X,Z)>9&&!L.B[floor(Z)*L.N+floor(X)]){ST.g=[X,Z];E.map=null;break}}}}
 if(ST.g&&!(ST.s===1&&hypot(E.x-L.gate[0],E.z-L.gate[1])<3.2)&&ST.s<2){const sp=ST.s===1?1.7:E.mode==='hunt'?1.95:1.45,ox=E.x,oz=E.z;stroll(E,ST.s===1?L.gate[0]:ST.g[0],ST.s===1?L.gate[1]+2:ST.g[1],sp,dt,.4);if(hypot(E.x-ox,E.z-oz)<sp*dt*.2){ST.stk=(ST.stk||0)+dt;if(ST.stk>1.5){ST.stk=0;ST.g=null;E.map=null}}else ST.stk=0}}
{const d=hypot(E.x-x,E.z-z);if(floor(E.ph)!==E.step){E.step=floor(E.ph);S0.thump(E.x,E.z,.9);nz(...(ac?out(E.x,E.z):[0,0]),500,.22,1.1,'lowpass',2,0,160)}if(d<22&&(ST.wh=(ST.wh||0)-dt)<0){ST.wh=2.4+random()*2;S0.whisper(E.x,E.z,1.2)}
 if(d<20&&los(x,z,E.x,E.z,0,1))once('m1',()=>{S0.sting();cap('"WHAT is THAT. Go. GO. House. Now."',3)});
 if(safe&&d<12){once('sf',()=>cap('"It can’t come in. Look. It won’t even touch the door."',3.6))}
 if(d<1.75&&!safe&&G.mode==='play'&&!G.down&&!(G.inv>0)&&ST.s<2){if(HM.st)G.ltr=1;E.yaw=atan2(x-E.x,-(z-E.z));die('eye');return}}
// him
if(HM.st===0){const d=hypot(HM.x-x,HM.z-z);HM.tilt=.05*sin(G.t*7)+.04*sin(G.t*2);HM.reach=0;if((ST.sb-=dt)<0&&!ST.cm){ST.sb=3+random()*1.6;S0.sob(HM.x,HM.z,1.5);if(d<34)snd0(d<9?'he is crying':'somebody is crying',HM.x,HM.z)}
 const near=hloc(L.sad,x,z),inn=near[0]>0&&near[0]<10&&near[1]>0&&near[1]<9;if(inn&&d<7&&los(x,z,HM.x,HM.z,0,1)){once('h1',()=>{cap('"It’s him. The other me."',3);L.goal='Comfort him';goal()});if(d<2.6){const n=ST.cm;G.use={t:'cm',lab:['Sit down next to him','“It’s okay. I’m scared too.”','Hold his hand'][n],f:()=>{ST.cm=n+1;ST.sb=99;S0.purr(HM.x,HM.z);if(n===0){cap('He scoots over. He does not look up.',3)}else if(n===1){HM.yaw=atan2(x-HM.x,-(z-HM.z));cap('Three wet eyes. "...they never stop looking."',3.4)}else{ltSend(1);S0.toy(HM.x,HM.z);cap('"...okay. okay. with you."',3);wait(3.4,()=>cap('"Team of three. I like it."',2.8));wait(6.6,()=>S.screech(E.x,E.z,.6))}}}}}}
else if(ST.s<1){if(HM.cry)HM.cry=0;const d=stroll(HM,x,z,G.noise>10?4.3:2.7,dt,2.5);HM.lo=d>4&&!los(HM.x,HM.z,x,z,0,1)?(HM.lo||0)+dt:0;if(HM.lo>4){const a=x-sin(G.yaw)*1.3,c=z+cos(G.yaw)*1.3;if(!solid(floor(a),floor(c),false)){HM.x=a;HM.z=c;HM.lo=0;HM.map=null}}HM.tilt=.1*sin(G.t*1.4)}
// the one-person door
{const[gx,gz]=L.gate,d=hypot(gx-x,gz+1.5-z);if(ST.s<1&&d<4.5){if(!HM.st){say('g0','"One person. There’s two of us. No."',3);if(!(cap.t>0)&&(ST.gh=(ST.gh||0)-dt)<0){ST.gh=9;cap('It is locked tight. It would take somebody very strong. Long arms.',3.6)}}else ltSend(2)}
 if(ST.s===1){once('g1',()=>{L.goal='';goal();cap('"One person. AGAIN. Who builds these."',2.8);if(!client()&&hypot(E.x-gx,E.z-gz)<14||!los(E.x,E.z,gx,gz+3,0,1)){E.x=gx;E.z=gz+27;E.map=null}E.mode='hunt'});
  if(ST.t<2.6||hypot(HM.x-gx,HM.z-gz-.95)>.6&&ST.t<7)stroll(HM,gx,gz+.95,3.4,dt,.35);else{HM.x+=(gx-HM.x)*min(1,dt*5);HM.z+=(gz+.8-HM.z)*min(1,dt*5);const a=-HM.yaw;HM.yaw+=atan2(sin(a),cos(a))*min(1,dt*6);HM.gait=0;HM.lift=min(1,(HM.lift||0)+dt*1.4);once('g2',()=>{S0.creak(gx,gz,2);cap('He puts his fingers under the door. All of them.',3)});if(HM.lift>=1){ST.op=min(1,ST.op+dt*.55);if(ST.op<1&&(ST.gr=(ST.gr||0)-dt)<0){ST.gr=.4;S0.scrape();S0.thump(gx,gz,1.2)}}HM.base=-.34*HM.lift+.02*sin(G.t*23)*ST.op;HM.tilt=.05*sin(G.t*19)}
  if(ST.op>.75){L.T[7*L.N+51]=0;once('g3',()=>{L.goal='GO';goal();cap('"He’s holding it! GO GO GO!"',2.6);snd0('the door is open')});if(ST.op>=1)Q.done=1}
  if(ST.t>11)say('g4','"...go. i’m tall. i can hold it."',3.2);if(ST.t>16)say('g5','"What about YOU?" / "...go."',3);
  if(z<gz-1.6&&z>1&&abs(x-gx)<1.2)ltSend(3)}
 if(ST.s===2){G.frz=1;if(ST.t<.1||!ST.h.f1)once('f1',()=>{S.sting();if(z>gz-1.4){G.x=gx;G.z=gz-3}Q.x=gx+.9;Q.z=2.4;Q.yaw=PI;cap('"COME ON! You too!"',1.9)});G.x+=(gx-G.x)*min(1,dt*3);G.z+=(gz-3.4-G.z)*min(1,dt*2);const a=PI-G.yaw;G.yaw+=atan2(sin(a),cos(a))*min(1,dt*3.2);G.pi+=(.03-G.pi)*min(1,dt*3);E.x+=(gx-E.x)*min(1,dt*.8);E.z=max(gz+2.4,E.z-dt*2.6);E.on=true;E.mode='hunt';E.yaw=0;
  if(ST.t>2.1)say('f2','He shakes his head.',1.7);if(ST.t>4)say('f3','"...thank you for sitting with me."',2.6);if(ST.t>6.4){ST.op=max(0,ST.op-dt*5);HM.lift=max(0,HM.lift-dt*4);once('f4',()=>{S0.thump(gx,gz,3);S0.boom?.();G.st=1;G.dark=.6;snd0('the door comes down')})}if(ST.t>8)say('f5','"He let go on purpose."',3);if(ST.t>11.5&&!ST.gone){ST.gone=1;S0.warp();enter(22)}}}
G.near=max(G.near||0,0)}
function lostProps(){const me=[G.x,G.y+(G.fy||0),G.z],l=[];for(const e of L.eyes){const d=hypot(e[0]-G.x,e[2]-G.z);if(d<19&&(d<4||(e[0]-G.x)*sin(G.yaw)-(e[2]-G.z)*cos(G.yaw)>0))l.push([d,e])}l.sort((a,b)=>a[0]-b[0]);l.slice(0,26).forEach(([d,e],i)=>{const b=sin(G.t*.9+e[0]*7+e[2])>.985?0:1;eyeB([e[0],e[1],e[2]],e[3],me,[[.5,.1,.08],[.2,.4,.3],[.5,.36,.12]][floor(e[0]*3)%3],b?.0:1,d<7?12:8)});
mascot(HM);const o=ST.op||0;rb(xf(51.5,1.2+o*2,7.6),0,0,0,1.05,2.4,.3,.05,[.3,.31,.33],3);for(let i=0;i<5;i++)box(xf(51.5,1.2+o*2,7.6),0,-1+i*.5,.17,.9,.06,.03,[.75,.6,.12])}

/* ---------- the barn burns, and then a ceiling ---------- */
function wakeBuild(){const I=xf(0,0,0);room(1,1,46,31,18,2,6,2);L.start=[24,25.5,0];
const T=xf(24,0,7,PI),prof=y=>y<3.4?8:y<5?mix(8,6,(y-3.4)/1.6):mix(6,2.4,(y-5)/1.6);for(let y=0;y<6.6;y+=.24)box(T,0,y+.12,0,prof(y+.1)*2,.235,6,shade([.66,.17,.12],.55+R()*.45));for(const s of[-1,1]){box(T,s*8,1.7,-3.05,.3,3.4,.2,[.3,.27,.22]);limb(ap(T,s*8,3.4,-3.05),ap(T,s*6,5,-3.05),.26,[.3,.27,.22],.3);limb(ap(T,s*6,5,-3.05),ap(T,s*2.4,6.6,-3.05),.26,[.3,.27,.22],.3)}
box(T,0,1.5,-3.03,3,3,.04,[1,.42,.08],4,0,0);for(const s of[-1,1])box(T,s*4.8,2,-3.03,1.7,1.5,.04,[1,.5,.1],4,0,0);box(T,0,5.2,-3.03,1.3,1.1,.04,[1,.55,.14],4,0,0);sign(xf(24,4.05,10.1,PI,0,.09),6,1.4,'main');L.rects.push([15.6,3.6,32.4,10.4]);
for(const[x,z,p]of[[24,12.5,3.4],[18,12.5,2.6],[30,12.5,2.6],[24,18,1.6],[16,16,1.1],[32,16,1.1]])L.lights.push([x,z,1,p,0,0]);L.lights.push([24,24,0,.7,0,0]);
for(const[x,z]of[[6,12],[9,22],[40,14],[37,24],[42,27],[5,28]]){hose([[x,0,z],[x+.05,1.4,z],[x+.1,3,z]],[.22,.16,.1],9,[.12,.09,.07],3);for(let i=0;i<4;i++){const a=R()*6;limb([x+.08,2+i*.3,z],[x+cos(a)*1.4,3.4+R(),z+sin(a)*1.4],.05,[.12,.09,.07])}L.circ.push([x,z,.3])}for(let i=0;i<240;i++){const x=6+R()*36,z=11+R()*18;spike([x,0,z],[x+(R()-.5)*.12,.1+R()*.2,z+(R()-.5)*.1],.02,[.2,.24,.12],8)}
// a hospital, afterwards
room(8,36,20,45,2.9,7,1,0);L.ic=[];rct(8,36,20,45,i=>L.ic[i]=[.72,.8,.78]);for(const[x,z]of[[11,39],[17,39],[14,43]])lit4(x,z,2.9,2.2,0,1.2,.5);
{const b=xf(14,0,43.2,PI),w=[.9,.92,.9];rb(b,0,.5,0,1.1,.16,2.1,.06,w,10);rb(b,0,.6,-.2,1.02,.14,1.5,.06,[.55,.72,.78]);rb(b,0,.2,0,.9,.3,1.8,.04,[.6,.62,.62],3);for(const s of[-1,1])for(const y of[.75,.9])limb(ap(b,s*.58,y,-.7),ap(b,s*.58,y,.4),.03,[.75,.76,.76])}
{const m=xf(12.6,0,43.9,.6);box(m,0,.5,0,.5,1,.4,[.75,.76,.74],10);rb(m,0,1.2,0,.56,.42,.3,.03,[.2,.22,.22],3);box(m,0,1.2,-.16,.46,.32,.01,[.02,.08,.05],4,0,0);L.mon=m;const iv=xf(15.4,0,44);limb([15.4,0,44],[15.4,2,44],.03,[.7,.7,.7]);rb(iv,.1,1.8,0,.16,.26,.06,.03,[.8,.86,.84],10)}
F.table(xf(16,0,42.6,PI/2),[.7,.66,.56]);F.chair(xf(11,0,41,2.4));KT.win(xf(8.03,1.5,40,PI/2),1.6,1.2);KT.clock(xf(14,2.1,36.03,PI));box(I,18.4,1.05,36.04,1.1,2.1,.06,[.7,.66,.52]);tvSet(12.7,36.8,PI-.1);L.bed=[14,43.5]}
function wakeStart(){couOn(25.6,25);Q.yaw=0;E.on=false;G.torch=false;ST.s=0;ST.fire=1;G.gun=0;L.goal='';ST.fl=[];for(let i=0;i<150;i++){const e=i<54?0:i<104?1:2,x=e===1?24+(random()-.5)*14:16+random()*16,d=abs(x-24),top=d>6?3.4+(8-d)*.8:5+(6-d)*.44;ST.fl.push([x,e===0?0:e===1?top-.3:random()*top,10.1+random()*.8-(e===1?random()*5:0),random()*6,(e===1?1.5:e===0?1.1:.7)*(.6+random()*.9)])}}
function wakeTick(dt){const say=(k,at,s,d=3)=>{if(ST.t>at)once(k,()=>cap(s,d))},t=ST.t;
if(ST.s===0){G.mz=[24,3.2,12.5];G.mf=.2;if((ST.cr=(ST.cr||0)-dt)<0){ST.cr=.12+random()*.25;nz(...(ac?out(24,10):[0,0]),500+random()*2200,.05+random()*.09,1.3,'bandpass',3)}if((ST.rm=(ST.rm||0)-dt)<0){ST.rm=.8;nz(...(ac?out(24,10):[0,0]),160,1.2,1.6,'lowpass',1,0,90)}
 if(t<16)stroll(Q,G.x+1.5,G.z-.4,2.2,dt,.7);else{const a=atan2(G.x-Q.x,-(G.z-Q.z))-Q.yaw;Q.yaw+=atan2(sin(a),cos(a))*min(1,dt*4);Q.gait=0}G.z=max(G.z,13);
 say('a',1,'Outside. Real air. It smells like smoke.',3);say('b',4.6,'"The barn’s on fire."',2.8);say('c',8,'"He held the door. The other me. He was so scared, and he held the door."',4.4);say('d',13,'"Let it burn."',2.4);if(t>14.6)once('dn',()=>{S.boom();S.screech(24,8,.5);G.st=.4;ST.fall=1});
 say('e',18,'"Hey. You should wake up now."',3);say('f',21.4,'What?',1.6);if(t>19&&(ST.bp=(ST.bp||0)-dt)<0){ST.bp=1;S0.beep()}
 if(t>23.4)once('w',()=>{const x=Q.x,z=Q.z;Q.on=false;for(let i=0;i<40;i++){const a=random()*6.3,v=.4+random()*1.6;G.pt.push({x,y:.4+random()*1.2,z,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2,s:.04+random()*.07,a,c:pick([[.95,.9,.8],[.9,.6,.3],[1,.85,.4]])})}S.pop(x,z);const f=$('fade');f.style.background='#fff';f.style.opacity=1});
 if(t>25.4){ST.s=1;ST.t=0;G.mf=0;G.pt=[];G.frz=1;G.x=L.bed[0];G.z=L.bed[1];G.yaw=G.ty=0;G.pi=G.tp=1.1;G.y=.95;cap('',.1);setTimeout(()=>{$('fade').style.opacity=0;setTimeout(()=>{$('fade').style.background=''},900)},400)}return}
G.y=.98;G.frz=1;G.x=L.bed[0];G.z=L.bed[1];if(t<9)G.pi+=((t<4?1.05-t*.12:.02)-G.pi)*min(1,dt*1.3);if((ST.bp=(ST.bp||0)-dt)<0){ST.bp=t>24?.55:1.05;S0.beep()}
say('1',2.2,'Beep. Beep. Beep.',2.2);say('2',5,'"Doctor? DOCTOR! Eyes open! Eyes are open!"',3.2);say('3',9,'"Easy. Don’t sit up. You’ve been asleep a long time."',3.6);say('4',13.2,'"Two years. You were in a coma for two years."',3.8);say('5',17.6,'"There was a fire at the furniture barn. You were the only one they found."',4.2);say('6',22.4,'There is a toy cat on the table. Orange. Two eyes. You count them twice.',4.4);
if(t>27.4)once('ey',()=>{G.st=opt.f?.2:.8;S0.whisper(12.7,37);G.dark=.35});if(t>30&&!ST.gone){ST.gone=1;end({h:'You woke up',p:'Two years. That is what they tell you. The barn burned down the night they found you, and nobody else was inside. On the way out, the nurse hands you a tape. She says it was in your hand the whole time.'})}}
function wakeProps(){const t=G.t;if(ST.s===0){for(const[x,y,z,p,s]of ST.fl){const k=.6+.4*sin(t*9+p*3),h=s*(1.1+.7*sin(t*7+p))*(ST.fall?1.35:1),w=.3*s;spike([x+.08*sin(t*5+p),y,z],[x+.25*sin(t*3+p),y+h,z],w,[1,.45+.2*k,.1],4);if(p>3)spike([x,y,z+.05],[x+.1*sin(t*6+p),y+h*.55,z+.05],w*.6,[1,.85,.4],4)}for(let i=0;i<26;i++){const u=(t*.35+i*.137)%1,x=18+((i*7.3)%12)+sin(t+i)*.5;box(xf(x,4+u*9,10+sin(i)*1.5,t+i),0,0,0,.05,.05,.05,[1,.6*(1-u)+.2,.1],4,0,0)}if(ST.t<14.6)mascot({on:true,skin:'',x:24,z:9.3,yaw:PI,mode:'show',fold:1,lamp:1,ph:0,open:.4,tilt:.2*sin(t),base:.1,step:0,wave:1,band:0,gun:0,aim:0,fall:0,gait:0})}
else{person({id:2,role:'med',mvg:0,talk:cap.t>0,x:14.75,z:40.3,yaw:atan2(G.x-14.75,-(G.z-40.3)),ph:0,st:0,torch:0,pi:.05*sin(t)});mascot({on:true,big:.24,skin:'cou',x:16,z:42.5,yaw:-1.9,mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:.1,base:.765,step:0,wave:0,band:0,gun:0,aim:0,fall:0,gait:0});let q=null;for(let i=0;i<=16;i++){const u=i/16,b=((u*2-t*.95)%1+1)%1,p=ap(L.mon,mix(-.2,.2,u),1.2+(b<.1?.1*sin(b*62.8):0),-.17);if(q)limb(q,p,.008,[.3,1,.5],.008,4);q=p}}}
