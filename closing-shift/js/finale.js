// The finale: a house with someone hurt inside (10), the fight and the bomb (12), and the real way out (14)
LV[10]={N:44,S:8,tint:[1,.94,.82],strip:2.6};LV[12]={N:44,S:8,tint:[1,.93,.66],strip:3.5};LV[14]={N:44,S:5,tint:[1,.96,.9],strip:30,sun:1};
const EN=[],HPM=5;let bombT=0;
function finBuild(k){const I=xf(0,0,0);
if(k===10){room(17,27,28,38,2.7,1,3,0);room(21,19,24,26,2.5,1,3,0);L.start=[22.5,36.6,0];for(const[x,z,f]of[[20,34,0],[25.5,34,1],[22.5,29.5,0],[23,23,1]])lit4(x,z,z<27?2.5:2.7,1.5,f);
 const p=(f,x,z,y,r,...q)=>{F[f](xf(x,0,z,y),...q);L.circ.push([x,z,r])};p('sofa',18.2,33.5,-PI/2,.75,[.4,.46,.36]);p('low',20,33.5,PI/2,.4);tvSet(27.1,35.2,-PI/2);p('lamp',18.1,36.6,0,.2,true);p('cab',27.6,33,PI/2,.45);p('cab',27.6,31.8,PI/2,.45);p('table',19.2,29.4,0,.65);p('chair',18.2,29.4,-PI/2,.25);p('chair',20.2,29.4,PI/2,.25);
 F.crate(xf(26.4,0,29,.15));L.circ.push([26.4,29,.6]);L.crate=[26.4,29];const w=[[21,.0],[25,.0]];quad([[21,0,19.012],[25,0,19.012],[25,2.5,19.012],[21,2.5,19.012]],[0,0,1],[1,1,1],5,23,0);L.gate=[23,19];L.cou=[22.6,31.4];
 for(let i=0;i<40;i++){const a=R()*6.3,r=R()*1.3,s=.04+R()*.07;rb(xf(22.6+cos(a)*r,s*.4,31.4+sin(a)*r,R()*6),0,0,0,s,s*.7,s*.8,s*.3,pick([[.95,.93,.86],[.9,.8,.65],[.95,.93,.86]]))}
}else if(k===12){room(8,19,35,39,3.6,0,0,0);room(20,12,23,17,2.7,0,0,0);room(20,18,23,18,2.7,0,0,0);room(8,9,23,11,2.7,0,0,0);room(4,3,13,8,3.4,0,2,0);
 for(const[x,z]of[[13,25],[13,33],[21,30],[22,30],[30,25],[30,33]]){L.T[z*44+x]=1}L.start=[22,37.6,0];
 for(let z=21.5;z<39;z+=4)for(let x=10.5;x<35;x+=4.6)lit4(x,z,3.6,1.35,(x*3+z|0)%7===0?1:0,1.6,.5);for(const[x,z]of[[22,15],[20,10.5],[14,10.5],[9.5,10.5]])lit4(x,z,2.7,1.3,1);lit4(8.5,6,3.4,1.2);
 for(const[x,z,y]of[[17,34.5,0],[27,34.5,0],[17,24.5,PI],[27,24.5,PI],[10,29,1.6],[33.4,29,-1.6]]){F.sofa(xf(x,0,z,y));L.circ.push([x,z,.85]);L.V[floor(z)*44+floor(x)]=1}
 for(const s of[-1,1])for(let i=0;i<2;i++)sign(xf(s<0?8.03:35.97,2.2,24+i*9,s<0?PI/2:-PI/2),2.2,.55,i?'d':'a',i===0);
 tvSet(9.3,37.4,.8);F.crate(xf(22,0,21.2,0));L.circ.push([22,21.2,.6]);L.bomb=[22,21.2];L.door={i:[20,21,22,23].map(x=>18*44+x)};
 // the last gate, one person wide
 const G0=[8.5,3];L.gate=G0;quad([[8.05,0,3.012],[8.95,0,3.012],[8.95,2.3,3.012],[8.05,2.3,3.012]],[0,0,1],[1,1,1],5,8.5,0);for(const s of[-1,1])box(I,8.5+s*.56,1.2,3.1,.2,2.4,.2,[.16,.16,.17]);box(I,8.5,2.42,3.1,1.32,.2,.2,[.16,.16,.17]);sign(xf(8.5,2.85,3.05,PI),1.8,.45,'one',false,1.7);L.lights.push([8.5,4.2,0,1.4,0,0]);
}else{room(1,1,42,42,16,5,4,4);rct(1,1,9,42,i=>L.Fs[i]=6);rct(34,1,42,42,i=>L.Fs[i]=6);L.start=[22,13,PI];
 for(let i=0;i<9;i++)for(const z of[18,29])box(I,11.5+i*2.6,.008,z,.1,.008,4.4,[.75,.73,.68]);
 const T=xf(22,0,6,PI),prof=y=>y<2.9?7:y<4.2?mix(7,5.2,(y-2.9)/1.3):mix(5.2,2.2,(y-4.2)/1.2);for(let y=0;y<5.35;y+=.24)box(T,0,y+.12,0,prof(y+.1)*2,.235,5,shade([.42,.16,.13],.7+R()*.35));for(const s of[-1,1]){box(T,s*7,1.45,-2.55,.3,2.9,.2,[.7,.67,.58]);limb(ap(T,s*7,2.9,-2.55),ap(T,s*5.2,4.2,-2.55),.24,[.7,.67,.58],.3);limb(ap(T,s*5.2,4.2,-2.55),ap(T,s*2.2,5.38,-2.55),.24,[.7,.67,.58],.3);for(let i=0;i<5;i++)box(mul(T,xf(s*4,1+i*.32,-2.6,0,0,(R()-.5)*.16)),0,0,0,2.4,.2,.05,shade([.55,.45,.32],.8+R()*.3))}
 box(T,0,1.15,-2.52,2.4,2.3,.04,[.04,.04,.05]);for(let i=0;i<5;i++)box(mul(T,xf(0,.4+i*.44,-2.58,0,0,(R()-.5)*.2)),0,0,0,2.7,.2,.05,shade([.55,.45,.32],.8+R()*.3));sign(xf(22,3.3,8.56,PI,0,.05),5.2,1.3,'main');for(const x of[17.4,26.6])sign(xf(x,1.7,8.68,PI,0,(R()-.5)*.1),.9,.9,'miss');L.rects.push([14.8,3,29.2,8.75]);
 for(let i=0;i<260;i++){const x=12+R()*20,z=8.8+R()*24*R(),h=.08+R()*.22;spike([x,0,z],[x+(R()-.5)*.12,h,z+(R()-.5)*.12],.02,[.36,.42,.2],8)}
 // two patrol cars and some tape
 for(const[x,z,y]of[[15.4,27,.5],[29,26.4,-.45]]){const C=xf(x,0,z,y);rb(C,0,.56,0,1.72,.55,4.4,.16,[.88,.88,.86],3);box(C,0,.56,0,1.75,.24,2.1,[.12,.2,.42]);rb(C,0,1.04,.2,1.46,.54,2.1,.18,[.86,.86,.84],3);box(C,0,1.05,.2,1.49,.32,1.8,[.06,.07,.08]);box(C,0,1.05,.2,1.28,.34,2.14,[.06,.07,.08]);for(const s of[-1,1]){rb(C,s*.3,1.38,.2,.5,.12,.22,.04,s<0?[1,.12,.1]:[.15,.3,1],4);for(const q of[-1.4,1.4]){const W=mul(C,xf(s*.8,.32,q,0,0,PI/2));tube(W,.33,.33,-.11,.11,16,[.05,.05,.05]);disc(W,.33,s*.11,16,[.07,.07,.07],3,s);disc(W,.19,s*.115,12,[.55,.55,.52],3,s)}rb(C,s*.62,.62,-2.19,.32,.18,.1,.04,[.9,.88,.75],3)}L.circ.push([x,z,1.5])}
 for(const x of[13,31]){limb([x,0,23.6],[x,1,23.6],.05,[.8,.4,.1]);}
 for(const[x,z]of[[4,10],[6,20],[4,31],[7,39],[38,8],[40,18],[37,30],[39,39],[16,40],[28,41]]){hose([[x,0,z],[x+.05,1.2,z],[x+.1,2.7,z]],[.2,.15,.1],9,[.34,.24,.16],3);for(let i=0;i<5;i++){const a=R()*6.3,r=i?.8:0;ell(I,x+cos(a)*r,2.7+R()*1.3,z+sin(a)*r,.9+R()*.4,.8+R()*.3,.9+R()*.4,[.42+R()*.2,.34+R()*.1,.14],8,11,7)}L.circ.push([x,z,.3])}
 L.folk=[[20.6,24.6,0,'cop'],[22.6,24.2,1,'cop'],[24.5,24.9,2,'med'],[18.4,25.6,3,'press']];for(const[x,z,y]of[[15.4,27,.5],[29,26.4,-.45]])for(const s of[-1,1])sign(mul(xf(x,0,z,y),xf(s*.885,.56,0,s*PI/2)),1.3,.24,'pol')}}

const PST=(o,a)=>{if(!o.hand)return;const T=xf(o.hand[0],o.hand[1]+.06,o.hand[2],o.yaw,0),m=[.12,.12,.13];rb(T,0,.04,-.1,.045,.055,.3,.008,m,3);rb(mul(T,xf(0,-.05,.02,0,-.25)),0,0,0,.04,.13,.06,.01,[.18,.12,.08],3);if(o.mf>0){for(let i=0;i<5;i++){const q=i*1.26+a;spike(ap(T,0,.04,-.26),ap(T,cos(q)*.13,.04+sin(q)*.13,-.32),.018,[1,.8,.35],4)}}};
const hurtBox=(x,z,open)=>{};
function finProps(){const t=G.t;
if(L.k===10){const[x,z]=L.crate;if(ST.s<4)for(const s of[-1,1]){const T=xf(x+s*.18,.76,z,s*.4+.2,0,PI/2);rb(T,0,0,0,.045,.055,.3,.008,[.12,.12,.13],3);rb(T,0,-.08,.09,.04,.13,.06,.01,[.18,.12,.08],3)}if(Q.gun)PST(Q,t)}
if(L.k===12){for(const o of EN)if(o.on)mascot(o);if(Q.on&&Q.gun)PST(Q,t*40);const[x,z]=L.bomb;
 if(ST.s<3){const T=xf(x,.74,z,PI+.1);rb(T,0,.16,0,.62,.32,.4,.03,[.24,.27,.2],3);for(const s of[-1,0,1])tube(mul(T,xf(s*.16,.38,.02,0,0,PI/2)),.055,.055,-.1,.1,12,[.7,.14,.1]);rb(T,0,.2,-.205,.3,.13,.02,.01,[.03,.03,.03],3);sign(mul(T,xf(0,.2,-.22)),.26,.1,'bomb',false,1.6);const b=ST.s>=2&&sin(t*8)>0;ell(T,.24,.35,-.1,.03,.03,.03,b?[1,.15,.1]:[.4,.05,.04],4,8,6)}
 if(!ST.open||ST.open<1){const o=ST.open||0;for(let i=0;i<12;i++){const y=.11+i*.22+o*2.6;if(y<2.66)rb(xf(22,y,18.95),0,0,0,4,.21,.06,.02,[.5,.5,.47],3)}}}
if(L.k===14){L.folk.forEach(([x,z,id,role],i)=>person({id,role,mvg:0,talk:cap.t>0&&ST.s===2&&i===(ST.t>3.5&&ST.t<7.2?0:1),x,z,yaw:atan2(G.x-x,-(G.z-z)),ph:0,st:0,torch:0,pi:.02*sin(t+i)}));for(let i=0;i<9;i++){const u=i/9,v=(i+1)/9,y=a=>.95-.12*sin(a*PI)+.02*sin(t*2+a*9);limb([mix(13,31,u),y(u),23.6],[mix(13,31,v),y(v),23.6],.012,i%2?[.95,.8,.15]:[.1,.1,.1],.09)}}}

function finStart(){Q.on=Q.gun=Q.band=Q.aim=Q.fall=Q.mf=0;EN.length=0;G.armed=0;G.hp=HPM;G.frz=0;bombT=0;L.goal='';const q={skin:'cou',yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,gait:0,wave:0};
if(L.k===10){Object.assign(Q,q,{on:true,x:L.cou[0]+.4,z:L.cou[1],yaw:1.9,fall:1});L.goal='Someone is hurt'}
if(L.k===12){Object.assign(Q,q,{on:true,x:23.6,z:37.4,gun:1,band:1,aim:1});G.gun=.01;const b={on:true,mode:'show',fold:1,lamp:1,ph:0,open:.2,tilt:0,base:0,step:0,map:null,fall:0,stun:0,cd:0,wave:0,yaw:PI};EN.push({...b,skin:'lou',x:14.5,z:22.4,hp:18,spd:3.1,n:'Lou'},{...b,skin:'fou',fou:true,x:29.5,z:22.4,hp:14,spd:2.7,n:'Fou'});L.goal='They were waiting'}
if(L.k===14){G.torch=false;G.frz=1;G.y=.3;G.gun=0;G.time=max(G.time,3000);setTimeout(()=>{$('fade').style.background=''},900)}else G.torch=true;
$('fire').hidden=L.k!==12}
const say2=(k,at,s,d=3)=>{if(ST.t>at)once(k,()=>cap(s,d))};
const GO=(t,lab,f)=>{G.use={t,lab,f}};
function hitEN(o,dmg,dx,dz){if(o.hp<=0||ST.s<1)return;S.pop(o.x,o.z);o.hp-=dmg;o.stun=dmg>=1?.32:.12;o.tilt=(random()-.5)*1.1;const d=hypot(dx,dz)||1,q={x:o.x+dx/d*.22*dmg,z:o.z+dz/d*.22*dmg};collide(q,.3);o.x=q.x;o.z=q.z;const c=o.fou?[[.95,.93,.86],[.6,.82,.95],[.98,.85,.4]]:[[.95,.93,.86],[.9,.75,.5],[.8,.3,.2]];if(G.pt.length>150)G.pt.splice(0,40);for(let i=0,n=o.hp>0?7:42;i<n;i++){const a=random()*6.3,v=.6+random()*2.4;G.pt.push({x:o.x,y:.9+random()*.8,z:o.z,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2.4,s:.05+random()*.08,a,c:pick(c)})}
if(o.hp<=0){o.dead=0;S.thump(o.x,o.z,1.3);cap(o.fou?'"Nap... time..."':'"We are... closed."',2.4)}}
function shootEN(){if(G.cool>0||!(G.gun>=1)||!G.armed||G.frz)return;G.cool=.26;G.mf=.07;G.rec=1;S.shot();if(L.k===44){pouShot();return}if(ST.s>=3&&ST.s!==9)return;let b=null,bs=9;for(const o of EN){if(!o.on||o.hp<=0)continue;const dx=o.x-G.x,dz=o.z-G.z,d=hypot(dx,dz)||1,c=(dx*sin(G.yaw)-dz*cos(G.yaw))/d,a=Math.acos(clamp(c,-1,1));if(a<.17+.55/d&&d<26&&los(o.x,o.z,G.x,G.z)&&a<bs){bs=a;b=[o,dx,dz]}}if(b)hitEN(b[0],1,b[1],b[2])}
function lose(){if(NET.on){G.hp=HPM;cap('"Up. Get up. I got you."',2);return}E.on=true;E.skin='lou';E.fou=false;E.fall=E.base=0;E.mode='hunt';G.armed=0;$('fire').hidden=true;die('lou')}
function finTick(dt,poof){G.mf=max(0,G.mf-dt);G.rec=max(0,G.rec-dt*6);G.cool-=dt;Q.mf=max(0,(Q.mf||0)-dt);
if(L.k===10){const d=hypot(Q.x-G.x,Q.z-G.z);
 if(ST.s===0){Q.tilt=.1*sin(ST.t*1.2);if(d<5)once('a',()=>{cap('COU!',2);L.goal='Help Cou';goal();ST.t=0});if(ST.h.a)say2('b',2,'"...hey. You came back."',3);if(d<2.8){const n=ST.heal||0;GO('fin',['Bandage him','Put the stuffing back','Hold his paw'][n],()=>{ST.heal=n+1;S.purr(Q.x,Q.z);ST.t=2;if(n===0){Q.band=1;cap('"Ow. Ow. Okay. Thanks."',2.6)}else if(n===1)cap('"That’s my good fluff. Nice."',2.6);else{ST.s=1;ST.t=0;cap('"...I can feel my tail."',2.6);L.goal='';goal()}})}}
 else if(ST.s===1){Q.fall=max(0,1-sst(1,2.6,ST.t));if(ST.t>1)Q.yaw+=atan2(sin(atan2(G.x-Q.x,-(G.z-Q.z))-Q.yaw),cos(atan2(G.x-Q.x,-(G.z-Q.z))-Q.yaw))*min(1,dt*3);say2('c',2.8,'"Lou grabbed me. Big hands. No manners."',3.4);say2('d',6.6,'"I’m done running. Are you done running?"',3.4);if(ST.t>10){ST.s=2;L.goal='Open the crate';goal();cap('"Check the crate."',2.6)}}
 else{stroll(Q,G.x,G.z,2.6,dt,1.7);const[x,z]=L.crate;if(ST.s===2&&hypot(x-G.x,z-G.z)<2.3)GO('fin','Take the guns',()=>{ST.s=4;ST.t=0;Q.gun=Q.aim=1;S.clunk(x,z);G.gun=.01;cap('"One for you. One for me."',3);L.goal='Go back in through the wall';goal()});
  if(ST.s===4){G.gun=min(1,G.gun+dt*2.5);say2('e',4,'"There’s a bomb in there. Big one. Let’s use it."',3.6);if(G.z<L.gate[1]+.7&&abs(G.x-L.gate[0])<1.8){S.warp();G.st=1;enter(12);return}}else if(G.z<L.gate[1]+1.2){G.z=L.gate[1]+1.2;if(!(cap.t>0))cap('Not without Cou.',1.6)}}}
if(L.k===12){G.gun=min(1,(G.gun||0)+dt*2.5);
 const face=(o,x,z,k=6)=>{const a=atan2(x-o.x,-(z-o.z))-o.yaw;o.yaw+=atan2(sin(a),cos(a))*min(1,dt*k)};
 if(ST.s===0){for(const o of EN)face(o,G.x,G.z);Q.yaw=0;say2('a',.6,'"WE ARE STILL OPEN."',2);say2('b',2.7,'"Nap time! Nap time!"',2);say2('c',4.6,'"I already beat you once, Fou. Fine."',2);if(ST.t>1)once('g',()=>{S.sting();S.screech(EN[0].x,EN[0].z);S.giggle(EN[1].x,EN[1].z)});if(ST.t>5||G.z<33){ST.s=1;ST.t=0;G.armed=1}}
 const act2=ST.s===1||ST.s===3;
 for(const o of EN){if(!o.on)continue;if(o.hp<=0){o.dead+=dt;o.fall=min(1,(o.dead/.5)**2);o.mode='down';o.lamp=max(0,o.lamp-dt);o.open=mix(o.open,.2,dt*3);continue}
  if(!act2)continue;o.fall=max(0,o.fall-dt*1.6);if(o.fall>.05)continue;o.mode='hunt';o.fold=max(0,o.fold-dt*3);o.lamp=1;o.open=.6+.22*sin(G.t*11+o.x);o.stun-=dt;o.cd-=dt;const d=hypot(o.x-G.x,o.z-G.z);if(o.stun>0)continue;const s=stroll(o,G.x,G.z,ST.s===3?3.3:o.spd,dt,1.25);if(floor(o.ph)!==o.step){o.step=floor(o.ph);S.squeak(o.x,o.z,.8)}
  if(d<1.5&&o.cd<=0&&los(o.x,o.z,G.x,G.z)&&!G.frz){o.cd=1.5;o.stun=.7;G.hp--;ST.hurt=0;S.thump(G.x,G.z,1.4);G.st=opt.f?.2:.6;G.red=.6;for(let i=0,kx=(G.x-o.x)/(d||1),kz=(G.z-o.z)/(d||1);i<9;i++){G.x+=kx*.12;G.z+=kz*.12;collide(G,.27)}snd('ow');if(G.hp<=0){lose();return}}}
 ST.hurt=(ST.hurt||0)+dt;if(ST.hurt>6&&G.hp<HPM){G.hp++;ST.hurt=3}G.red=max(0,(G.red||0)-dt*1.5);
 // Cou covers you
 if(ST.s<5){let b=null,bd=16;if(ST.s===1)for(const o of EN){const d=hypot(o.x-Q.x,o.z-Q.z);if(o.hp>0&&d<bd&&los(o.x,o.z,Q.x,Q.z)){bd=d;b=o}}const far=hypot(Q.x-G.x,Q.z-G.z);if(ST.s>0){if(b&&far<6){Q.gait=mix(Q.gait||0,0,min(1,dt*6));face(Q,b.x,b.z,9);if((ST.cs=(ST.cs||1)-dt)<0){ST.cs=.95+random()*.5;Q.mf=.07;S.shot2(Q.x,Q.z);hitEN(b,.3,b.x-Q.x,b.z-Q.z)}}else stroll(Q,G.x,G.z,ST.s===3?5:3.6,dt,1.8)}}
 if(ST.s===1){L.goal='SHOOT THEM   You '+'I'.repeat(max(0,G.hp))+'   Lou '+ceil(max(0,EN[0].hp))+'  Fou '+ceil(max(0,EN[1].hp));goal();if(EN.every(o=>o.hp<=0)){ST.s=2;ST.t=0;L.goal='Get the bomb';goal()}}
 if(ST.s===2){say2('d',2.6,'"That’s for my stuffing."',2.6);const[x,z]=L.bomb;if(ST.t>1&&hypot(x-G.x,z-G.z)<2.3)GO('fin','Arm the bomb',()=>{ST.s=3;ST.t=0;bombT=45;S.clunk(x,z);S.sting();for(const i of L.door.i)L.T[i]=0;L.tint=[1,.5,.36];cap('"Forty-five seconds. RUN."',2.6);for(const o of EN){o.map=null}})}
 if(ST.s===3){ST.open=min(1,(ST.open||0)+dt*.9);bombT-=dt;L.tint=[1,.52+.16*sin(G.t*6)*(opt.f?.2:1),.36];L.goal='BOMB '+max(0,ceil(bombT))+'   RUN TO THE GATE';goal();if((ST.bp=(ST.bp||0)-dt)<0){ST.bp=bombT<12?.35:1;S.beep()}if(ST.t>3.2)once('up',()=>{for(const o of EN){o.hp=99;o.fall=1;o.stun=0}S.screech(22,24);snd('they are getting back up',22,24)});if(bombT<=0){S.boom();lose();return}
  const[x,z]=L.gate;if(hypot(x-G.x,z+2.3-G.z)<1.5){ST.s=5;ST.t=0;G.frz=1;G.armed=0;$('fire').hidden=true;L.goal='';goal();if(hypot(Q.x-x,Q.z-z)>7){Q.x=x;Q.z=z+6}EN.forEach((o,i)=>{o.x=x+(i?2.2:-1.2);o.z=z+8.2;o.hp=99;o.on=true})}}
 if(ST.s===5){const[x,z]=L.gate,fly=ST.t-8.2;G.gun=max(0,G.gun-dt*3);Q.aim=0;Q.gun=0;G.pi+=(0-G.pi)*min(1,dt*4);if(fly<0){G.x+=(x-G.x)*min(1,dt*3);G.z+=(z+2.1-G.z)*min(1,dt*3)}
  const ty=ST.t<1.7?0:atan2(Q.x-G.x,-(Q.z-G.z)),a=ty-G.yaw;G.yaw+=atan2(sin(a),cos(a))*min(1,dt*4.5);if(ST.t<8)stroll(Q,x,z+3.55,3,dt,.25);face(Q,G.x,G.z,7);say2('g1',.3,'It only fits one.',1.9);say2('g2',2.4,'"Yeah. It’s a one-person door."',2.4);say2('g3',5,'"Good thing I’m a cat."',2.2);say2('g4',7.4,'"Go home."',2);
  EN.forEach((o,i)=>{o.fall=max(0,o.fall-dt);o.mode='hunt';o.lamp=1;o.fold=0;o.open=.8+.2*sin(G.t*12+i);if(ST.t>5)stroll(o,Q.x,Q.z+.9,1.7,dt,.9)});
  if(fly>0){once('th',()=>{S.thump(Q.x,Q.z,1.6);S.warp();Q.wave=1;Q.mode='show';G.st=.4});G.z=mix(z+2.1,z+.25,sst(0,.75,fly));G.y=1.62+sin(clamp(fly/.75)*PI)*.35;G.pi=-.12*sin(clamp(fly)*PI);if(fly>1.1)once('bm',()=>{S.boom();$('fade').style.background='#fff';G.st=1;try{navigator.vibrate?.(900)}catch{}enter(14)})}}}
if(L.k===14){G.pw=1;if(ST.s===0){G.y=.3;G.pi=.3-ST.t*.07;say2('a',1.4,'Air. Actual air.',2.4);if(ST.t>4){ST.s=1;ST.t=0;G.frz=0;L.goal='There are people. Go to them';goal()}}
 if((ST.c-=dt)<0){ST.c=2+random()*4;const a=random()*6.3;S.bird(G.x+sin(a)*9,G.z+cos(a)*9)}
 const d=min(...L.folk.map(p=>hypot(p[0]-G.x,p[1]-G.z)));
 if(ST.s===1){if(d<9)once('h',()=>cap('"Hey! HEY! Somebody came out!"',2.8));if(d<3.4){ST.s=2;ST.t=0;G.frz=1;L.goal='';goal()}}
 if(ST.s===2){say2('p1',.3,'"Oh my god. It’s really '+(myName||'you')+'."',2.9);say2('p2',3.6,'"You’ve been missing for FIVE YEARS."',3.4);say2('p3',7.4,'Five years? It was fifty minutes.',3.2);say2('p4',11,'"...The tape says fifty minutes."',3.4);if(ST.t>14.6)once('m',()=>{S.meow(22,10);snd('a cat, somewhere behind you')});if(ST.t>17.2){ST.s=3;end()}}}}
