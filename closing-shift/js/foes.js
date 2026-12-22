// Lou, who hunts by sight, and Fou, who waits at the end.
const E={},Vf={};
const GUM=[.42,.04,.05],TOOTH=[.93,.87,.66];
function mascot(E){const fo=E.fou,co=E.skin==='cou',FOAM=co?[.88,.55,.26]:fo?[.5,.76,.9]:[.86,.68,.45],PLD=co?[.2,.5,.42]:fo?[.95,.72,.22]:[.62,.16,.12],GLV=co?[.95,.88,.76]:fo?[.95,.55,.6]:[.8,.77,.68],sr=E.mode==='stroll';const die=G.mode==='die'&&G.by==='lou',bk=die?.62:0,T0=xf(E.x-sin(E.yaw)*bk,(E.base||0)+(E.fall||0)*.2,E.z+cos(E.yaw)*bk,E.yaw,(E.fall||0)*1.5),fs=co?.86:fo?.8:1,T={r:shade(T0.r,fs),u:shade(T0.u,fs),b:shade(T0.b,fs),t:T0.t},q=floor(G.t*14)/14,pl=E.mode==='plead'&&!die,hu=E.mode==='hunt'||die||pl,wk=E.mode==='wake'||hu,f=E.fold,j=k=>wk?sin(q*37+k*5.3)*.022:0;
const ph=E.ph*PI,sw=sr?(E.gait||0)*.62:pl?(E.run?1:0):hu?1:0,bob=abs(sin(ph))*.07*sw,P=(x,y,z)=>ap(T,x+j(x*9+y),y+j(z*5+y*3),z+j(x+z*2)),lean=mix(-.24,0,f),hip=.92+bob;
for(const s of[-1,1]){const a=sin(ph+(s>0?PI:0)),b=max(0,cos(ph+(s>0?PI:0))),fz=-a*.5*sw,fy=b*.24*sw,hp=[.17*s,hip,.03],k=[.23*s+.04*s*sw,hip*.53+fy*.7,fz*.5-.12*sw-.02],t=[.2*s,.12+fy,fz+.03];
 hose([P(...hp),P(...lp3(hp,k,.5)),P(...k),P(...lp3(k,t,.5)),P(...t)],[.17,.15,.125,.12,.14],10,[.16,.19,.3],8);const S=mul(T,xf(t[0],fy,t[2]-.08,s*-.12,-fy*1.2));ell(S,0,.09,-.06,.13,.1,.25,[.3,.15,.07],3,12,7);
 // arms: far too long
 const sh=[.36*s,1.52+bob,lean*.8],up=wk?1:0,wv=s<0&&!wk&&!sr?1:0,re=hu?(die?1.15:.75):0,el=wv?[.62*s,1.4,-.12]:[(.58+.1*sw)*s,1.1+re*.32,lean-.12+a*.3*sw-re*.34],hd=wv?[(.66+(E.wave?.2*sin(G.t*6.5):0))*s,1.9,-.2]:[(.5+.02*sw)*s-re*.1*s,.5+re*(die?1.25:.95),lean-.2+a*.5*sw-re*(die?.2:.85)];if(pl&&!sw){const g=sin(G.t*(3+s)+s*2);el[0]=.24*s;el[1]=1.28+.06*g;el[2]=lean-.5;hd[0]=.07*s+.03*g;hd[1]=(s>0?1.42:1.05)+.09*g;hd[2]=lean-1.12-.14*g}if(E.aim&&s>0){el[0]=.4;el[1]=1.3;el[2]=lean-.42;hd[0]=.2;hd[1]=1.46;hd[2]=lean-.86}if(s>0)E.hand=P(...hd);
 hose([P(...sh),P(...lp3(sh,el,.5)),P(...el),P(...lp3(el,hd,.55)),P(...hd)],[.14,.12,.105,.095,.1],10,PLD,9);
 const d=nm(sub(hd,el)),H=P(...hd);ell(T,hd[0]+d[0]*.09,hd[1]+d[1]*.09,hd[2]+d[2]*.09,.1,.12,.1,GLV,8,10,7);
 for(let i=0;i<4;i++){const o=(i-1.5)*.062,l=wk?.3:.17,g=[hd[0]+o+d[0]*.14,hd[1]+d[1]*.16,hd[2]+d[2]*.15],m=[g[0]+o*.8+d[0]*l*.5,g[1]+d[1]*l*.5+.02,g[2]+d[2]*l*.5-.03],e=[m[0]+o*.3+d[0]*l*.4,m[1]+d[1]*l*.45-(wk?.05:0),m[2]+d[2]*l*.45-.03];hose([P(...g),P(...m),P(...e)],[.036,.033,.022],6,GLV,8);if(wk)spike(P(...lp3(m,e,.85)),P(e[0]+(e[0]-m[0])*.6,e[1]+(e[1]-m[1])*.6-.03,e[2]+(e[2]-m[2])*.6),.016,[.12,.08,.05])}}
// body
const B=mul(T,xf(0,1.2+bob,lean*.45,0,lean*1.1));ell(B,0,-.06,-.02,.36,.44,.29,PLD,9,16,10);ell(B,0,.24,.02,.4,.24,.23,PLD,9,16,8);ell(B,0,-.02,-.12,.17,.36,.21,[.86,.82,.7],8,10,8);const tie=[.88,.68,.16];rb(B,0,.27,-.29,.09,.09,.05,.02,tie);rb(B,.0,.04,-.335,.13,.42,.03,.015,tie);
// head: a foam ball with a painted grin that is really a seam
const nk=die?0:1.93+bob,op=E.open,Q0=die?xf(E.x,mix(1.9,G.y-.03,clamp(G.dt*9)),E.z,E.yaw,-.05,0):mul(T,xf(0,nk,lean*1.25,(wk?sin(q*4.1)*.18:0),lean*.4,E.tilt+(wk?sin(q*6.3)*.12:0)));
hose([P(0,1.5+bob,lean*.8),die?ap(Q0,0,-.2,.1):P(0,1.72+bob,lean)],[.13,.12],10,[.6,.45,.3],8);
const r=.41,cut=.4,HT=mul(mul(Q0,xf(0,-.08,.33,0,op*1.15)),xf(0,.08,-.33)),JB=mul(mul(Q0,xf(0,-.08,.33,0,-op*.38)),xf(0,.08,-.33));
ell(JB,0,0,0,r,r*.95,r*.94,FOAM,8,22,7,0,cut);ell(HT,0,0,0,r,r*.95,r*.94,FOAM,8,22,11,cut,1);
const cy=-cos(cut*PI)*r*.95,cw=sin(cut*PI)*r;
if(op>.02){ell(JB,0,0,0,r*.93,r*.88,r*.87,GUM,6,16,5,0,cut,true);ell(HT,0,-.046,0,r*.93,r*.58,r*.87,GUM,6,16,7,cut,1,true);
 for(let k=0;k<2;k++)for(let i=0;i<19;i++){const a=PI+(i+.5+k*.5)/19*PI,R1=(k?.8:.95)*cw,x=cos(a)*R1,z=sin(a)*R1*.94,l=(k?.1:.15)*(.65+.7*abs(sin(i*7.7+k*3)))*min(1,op*2.5);spike(ap(HT,x,cy+.01,z),ap(HT,x*.86,cy-l,z*.86),.027,TOOTH);spike(ap(JB,x,cy-.01,z),ap(JB,x*.88,cy+l*.85,z*.88),.027,TOOTH)}
 const tg=[];for(let i=0;i<7;i++){const u=i/6;tg.push(ap(JB,sin(G.t*5+u*4)*.07*u,cy-.1+.1*sin(u*3)+u*op*.06,.18-u*(.5+op*.22)))}hose(tg,[.09,.1,.095,.085,.07,.05,.015],8,[.5,.1,.13],6);
 for(let i=0;i<9;i++){const a=PI+(i+.7)/9.4*PI,x=cos(a)*cw*.95,z=sin(a)*cw*.9,w=.03*sin(G.t*9+i);hose([ap(HT,x,cy,z),ap(Q0,x*1.02+w,mix(cy,cy-.03+op*.08,.6),z*1.05),ap(JB,x,cy,z)],[.009,.004,.009],4,[.62,.3,.28],6)}}
else if(co)hose([-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i=>{const a=PI*1.5+i*.085;return ap(HT,cos(a)*cw*1.01,cy+.012+abs(i)*.007-(i?0:.012),sin(a)*cw*.955)}),[.003,.009,.009,.009,.009,.011,.009,.009,.009,.009,.003],5,[.2,.09,.05],8);
else for(let i=0;i<13;i++){const a=PI*1.5+(i-6)*.135;for(const k of[0,1]){const v=cut+.014-k*.05,y=-cos(v*PI)*r*.95+abs(i-6)*.013,m=sin(v*PI)*r*1.004;rb(HT,cos(a)*m,y-.012,sin(a)*m*.945,.043,.042,.02,.008,[.93,.89,.76],3)}}
for(const s of[-1,1]){ell(HT,s*.145,.1,-.345,.085,.115,.05,[.94,.92,.84],3,14,8);ell(HT,s*.14,.085,-.387,.045,.06,.022,[.01,.01,.01],3,10,6);if(E.lamp>.05)ell(HT,s*.14,.09,-.408,.017*(1+j(s)*8),.017,.008,shade([1,.75,.35],E.lamp),4,8,5);ell(HT,s*.29,-.02,-.27,.075,.06,.05,[.82,.33,.24],8,10,6);if(co)ell(HT,s*.145,.118,-.349,.09,.108,.056,shade(FOAM,.86),8,14,7,.44,1);const br=co?.1:wk?-.28:.22;box(mul(HT,xf(s*.15,.255,-.335,s*-.3,0,s*br)),0,0,0,.17,.035,.04,[.24,.13,.06])}
ell(HT,0,.0,-.42,.06,.055,.06,[.8,.42,.26],8,10,7);for(const s of[-1,1])ell(HT,s*.41,.03,0,.05,.09,.07,FOAM,8,8,6);
if(co){if(E.band){ell(HT,0,0,0,r*1.025,r*.975,r*.965,[.93,.91,.84],8,20,3,.66,.76);rb(HT,-.27,.17,-.29,.1,.1,.03,.01,[.93,.91,.84])}for(const s of[-1,1]){spike(ap(HT,s*.23,.25,0),ap(HT,s*.31,.6,.02),.15,FOAM,8);spike(ap(HT,s*.23,.27,-.035),ap(HT,s*.3,.54,-.02),.09,[.9,.6,.55],8);for(let i=0;i<3;i++)limb(ap(HT,s*.14,-.03,-.385),ap(HT,s*.5,.02-i*.06,-.36),.008,[.95,.92,.85])}for(let i=-1;i<2;i++)hose([ap(HT,i*.09,.33-abs(i)*.03,-.2),ap(HT,i*.1,.385-abs(i)*.03,-.03),ap(HT,i*.1,.36-abs(i)*.03,.13)],[.012,.022,.01],6,[.55,.28,.12],8);
const tl=[];for(let i=0;i<8;i++){const u=i/7;tl.push(P(.12*sin(G.t*1.5+u*3)*u,.95+u*u*.5,.25+u*.5-u*u*.12))}hose(tl,[.06,.058,.055,.05,.048,.045,.04,.015],8,FOAM,8,[.6,.32,.14])}
else if(fo){// Fou: a propeller cap instead of the straw hat, and freckles
const B=mul(HT,xf(0,.2,.02)),pc=[[.92,.3,.35],[.98,.8,.3],[.35,.7,.45],[.3,.5,.85]];ell(B,0,0,0,.36,.25,.35,[.92,.3,.35],8,16,6,.5,1);tube(B,.37,.365,-.02,.05,18,[.98,.8,.3],8);tube(B,.015,.015,.22,.36,6,[.3,.3,.3]);const W=mul(B,xf(0,.36,0,G.t*(E.mode==='hunt'?14:3)));for(const s of[-1,1])rb(W,s*.12,0,0,.22,.018,.07,.008,pc[s>0?2:3],3);
for(const s of[-1,1])for(let k=0;k<3;k++)ell(HT,s*(.2+k*.035),-.005-(k%2)*.035,-.352+k*.012,.012,.012,.01,[.25,.45,.62],3,6,4)}
else{const HA=mul(HT,xf(0,.3,.03,0,.09,.05)),st=[.82,.66,.34];tube(HA,.5,.47,-.005,.03,24,st,8);disc(HA,.47,.03,24,st,8);disc(HA,.5,-.005,24,shade(st,.6),8,-1);tube(HA,.3,.25,.03,.24,20,st,8);disc(HA,.25,.24,20,st,8);tube(HA,.306,.296,.04,.09,20,[.5,.12,.09],8);
for(let i=0;i<9;i++){const a=i*2.4;limb(ap(HA,cos(a)*.47,.01,sin(a)*.47),ap(HA,cos(a)*.58,-.05+.04*sin(i*5),sin(a)*.58),.008,st)}}
E.lp=ap(Q0,0,.05,-.62)}

function figure(){const T=xf(Vf.x,0,Vf.z,Vf.yaw),c=[.78,.72,.6],P=(...a)=>ap(T,...a);for(const s of[-1,1]){hose([P(.1*s,.92,0),P(.12*s,.5,-.02),P(.12*s,.06,0)],[.09,.065,.045],8,c,3);ell(T,.12*s,.04,-.05,.045,.04,.12,c,3,8,5);hose([P(.2*s,1.42,0),P(.28*s,1.1,.02),P(.26*s,.76,-.05)],[.055,.045,.035],8,c,3)}hose([P(0,.88,0),P(0,1.08,0),P(0,1.3,-.01),P(0,1.47,0),P(0,1.6,0)],[.16,.13,.18,.13,.05],12,c,3);ell(mul(T,xf(0,1.74,-.01,0,0,.3)),0,0,0,.095,.135,.11,c,3,14,10)}

// what the player pulls out in the last room, and what comes out of Fou
function weapon(ey){const k=G.gun;if(!(k>0))return;const rc=G.rec||0,C0=xf(G.x,ey,G.z,G.yaw,G.pi),T=mul(C0,xf(innerWidth<innerHeight?.075:.15,-.17-.4*(1-k)+rc*.03,-.42+rc*.09,.03,rc*.5-(1-k)*.9)),m=[.1,.1,.11],m2=[.17,.17,.18];
rb(T,0,.035,-.05,.036,.042,.235,.007,m2,3);rb(T,0,.004,-.03,.032,.03,.19,.006,m,3);rb(mul(T,xf(0,-.055,.045,0,-.25)),0,0,0,.032,.11,.05,.01,[.16,.1,.07],3);box(T,0,.06,-.155,.006,.01,.008,m);box(T,0,.06,.055,.02,.01,.01,m);tube(mul(T,xf(0,.036,-.17,0,-PI/2)),.011,.011,-.01,.01,8,[.02,.02,.02]);limb(ap(T,0,-.012,-.035),ap(T,0,-.035,-.012),.006,m);
const sk=[.62,.44,.34];ell(T,.004,-.055,.058,.034,.045,.04,sk,8,10,7);for(let i=0;i<3;i++)hose([ap(T,.028,-.03-i*.024,.055),ap(T,.022,-.03-i*.024,.015),ap(T,-.012,-.032-i*.024,.012)],[.012,.012,.009],6,sk,8);hose([ap(T,.01,-.075,.09),ap(T,.05,-.14,.24),ap(T,.1,-.24,.42)],[.036,.05,.062],10,[.2,.22,.27],8);
G.mz=ap(T,0,.036,-.22);if(G.mf>0){const q=mul(T,xf(0,.036,-.2,0,0,random()*3));for(let i=0;i<5;i++){const a=i*1.26;spike(ap(q,0,0,0),ap(q,cos(a)*.09,sin(a)*.09,-.05),.012,[1,.8,.35],4)}spike(ap(q,0,0,0),ap(q,0,0,-.2),.025,[1,.95,.7],4)}}
function fluff(){for(const p of G.pt||[])rb(xf(p.x,p.y,p.z,p.a,p.a*.7),0,0,0,p.s,p.s*.7,p.s*.8,p.s*.3,p.c)}
