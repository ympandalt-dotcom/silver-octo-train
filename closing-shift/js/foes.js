// The two hunters. Lou sees you. The Culture hears you.
const E={},C={},Vf={};
const GUM=[.42,.04,.05],TOOTH=[.93,.87,.66];
function mascot(){const fo=E.fou,FOAM=fo?[.5,.76,.9]:[.86,.68,.45],PLD=fo?[.95,.72,.22]:[.62,.16,.12],GLV=fo?[.95,.55,.6]:[.8,.77,.68];const die=G.mode==='die'&&G.by==='lou',bk=die?.62:0,T0=xf(E.x-sin(E.yaw)*bk,(E.base||0)+(E.fall||0)*.2,E.z+cos(E.yaw)*bk,E.yaw,(E.fall||0)*1.5),fs=fo?.8:1,T={r:shade(T0.r,fs),u:shade(T0.u,fs),b:shade(T0.b,fs),t:T0.t},q=floor(G.t*14)/14,pl=E.mode==='plead'&&!die,hu=E.mode==='hunt'||die||pl,wk=E.mode==='wake'||hu,f=E.fold,j=k=>wk?sin(q*37+k*5.3)*.022:0;
const ph=E.ph*PI,sw=pl?(E.run?1:0):hu?1:0,bob=abs(sin(ph))*.07*sw,P=(x,y,z)=>ap(T,x+j(x*9+y),y+j(z*5+y*3),z+j(x+z*2)),lean=mix(-.24,0,f),hip=.92+bob;
for(const s of[-1,1]){const a=sin(ph+(s>0?PI:0)),b=max(0,cos(ph+(s>0?PI:0))),fz=-a*.5*sw,fy=b*.24*sw,hp=[.17*s,hip,.03],k=[.23*s+.04*s*sw,hip*.53+fy*.7,fz*.5-.12*sw-.02],t=[.2*s,.12+fy,fz+.03];
 hose([P(...hp),P(...lp3(hp,k,.5)),P(...k),P(...lp3(k,t,.5)),P(...t)],[.17,.15,.125,.12,.14],10,[.16,.19,.3],8);const S=mul(T,xf(t[0],fy,t[2]-.08,s*-.12,-fy*1.2));ell(S,0,.09,-.06,.13,.1,.25,[.3,.15,.07],3,12,7);
 // arms: far too long
 const sh=[.36*s,1.52+bob,lean*.8],up=wk?1:0,wv=s<0&&!wk?1:0,re=hu?(die?1.15:.75):0,el=wv?[.62*s,1.4,-.12]:[(.58+.1*sw)*s,1.1+re*.32,lean-.12+a*.3*sw-re*.34],hd=wv?[.66*s,1.9+(E.mode==='show'?0:sin(G.t*2)*0),-.2]:[(.5+.02*sw)*s-re*.1*s,.5+re*(die?1.25:.95),lean-.2+a*.5*sw-re*(die?.2:.85)];if(pl&&!sw){const g=sin(G.t*(3+s)+s*2);el[0]=.24*s;el[1]=1.28+.06*g;el[2]=lean-.5;hd[0]=.07*s+.03*g;hd[1]=(s>0?1.42:1.05)+.09*g;hd[2]=lean-1.12-.14*g}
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
else for(let i=0;i<13;i++){const a=PI*1.5+(i-6)*.135;for(const k of[0,1]){const v=cut+.014-k*.05,y=-cos(v*PI)*r*.95+abs(i-6)*.013,m=sin(v*PI)*r*1.004;rb(HT,cos(a)*m,y-.012,sin(a)*m*.945,.043,.042,.02,.008,[.93,.89,.76],3)}}
for(const s of[-1,1]){ell(HT,s*.145,.1,-.345,.085,.115,.05,[.94,.92,.84],3,14,8);ell(HT,s*.14,.085,-.387,.045,.06,.022,[.01,.01,.01],3,10,6);if(E.lamp>.05)ell(HT,s*.14,.09,-.408,.017*(1+j(s)*8),.017,.008,shade([1,.75,.35],E.lamp),4,8,5);ell(HT,s*.29,-.02,-.27,.075,.06,.05,[.82,.33,.24],8,10,6);const br=wk?-.28:.22;box(mul(HT,xf(s*.15,.255,-.335,s*-.3,0,s*br)),0,0,0,.17,.035,.04,[.24,.13,.06])}
ell(HT,0,.0,-.42,.06,.055,.06,[.8,.42,.26],8,10,7);for(const s of[-1,1])ell(HT,s*.41,.03,0,.05,.09,.07,FOAM,8,8,6);
if(fo){// Fou: a propeller cap instead of the straw hat, and freckles
const B=mul(HT,xf(0,.2,.02)),pc=[[.92,.3,.35],[.98,.8,.3],[.35,.7,.45],[.3,.5,.85]];ell(B,0,0,0,.36,.25,.35,[.92,.3,.35],8,16,6,.5,1);tube(B,.37,.365,-.02,.05,18,[.98,.8,.3],8);tube(B,.015,.015,.22,.36,6,[.3,.3,.3]);const W=mul(B,xf(0,.36,0,G.t*(E.mode==='hunt'?14:3)));for(const s of[-1,1])rb(W,s*.12,0,0,.22,.018,.07,.008,pc[s>0?2:3],3);
for(const s of[-1,1])for(let k=0;k<3;k++)ell(HT,s*(.2+k*.035),-.005-(k%2)*.035,-.352+k*.012,.012,.012,.01,[.25,.45,.62],3,6,4)}
else{const HA=mul(HT,xf(0,.3,.03,0,.09,.05)),st=[.82,.66,.34];tube(HA,.5,.47,-.005,.03,24,st,8);disc(HA,.47,.03,24,st,8);disc(HA,.5,-.005,24,shade(st,.6),8,-1);tube(HA,.3,.25,.03,.24,20,st,8);disc(HA,.25,.24,20,st,8);tube(HA,.306,.296,.04,.09,20,[.5,.12,.09],8);
for(let i=0;i<9;i++){const a=i*2.4;limb(ap(HA,cos(a)*.47,.01,sin(a)*.47),ap(HA,cos(a)*.58,-.05+.04*sin(i*5),sin(a)*.58),.008,st)}}
E.lp=ap(Q0,0,.05,-.62)}

// The Culture: a chain of swollen cells dragging itself along on whips
function spine(){const tr=C.trail,out=[],n=20,len=C.len;let k=0,acc=0,p=[C.x,C.z];out.push([p[0],p[1]]);for(let i=1;i<n;i++){let need=len/(n-1);while(need>0&&k<tr.length){const q=tr[k],d=hypot(q[0]-p[0],q[1]-p[1]);if(d<=need){need-=d;p=q;k++}else{p=[mix(p[0],q[0],need/d),mix(p[1],q[1],need/d)];need=0}}if(need>0){p=[p[0]-sin(C.yaw)*need,p[1]+cos(C.yaw)*need]}out.push([p[0],p[1]])}return out}
function culture(){const die=G.mode==='die'&&G.by==='cul',t=G.t,S=spine(),n=S.length,hot=C.mode==='hunt'?1:C.mode==='listen'?.6:.15,sq=S.map(p=>min(1,hgt(p[0],p[1])/2.3));for(let i=1;i<n;i++)sq[i]=mix(sq[i-1],sq[i],.5);
const rad=(u,i)=>(.6+.06*sin(t*2.6-u*7)+.035*sin(t*7+u*20)*hot)*(.7+.3*sqrt(abs(sin(u*PI*4+.9))))*sst(1.03,.82,u)*mix(.55,1,sq[i]);
let pts=S.map((p,i)=>{const u=i/(n-1),r=rad(u,i);return[p[0],r*.93+.02+abs(sin(t*3.2-u*9))*.05*(C.mode==='hunt'?1.6:1)*sq[i],p[1]]});if(die){const up=clamp(G.dt*5);for(let i=0;i<n;i++)pts[i][1]=mix(pts[i][1],max(pts[i][1],G.y-.05-i*.09),up)}
const c1=[.72,.55,.49],c2=[.5,.36,.42];
hose(pts,pts.map((p,i)=>{const u=i/(n-1),r=rad(u,i);return a=>r*(1+.09*sin(a*3+u*17+t*.8)+.05*sin(a*7-u*31)+.04*sin(a*2+t*5)*hot)}),16,c1,6,c2);
// nuclei and pale faces pressed against the skin from inside
for(let i=2;i<n-2;i+=3){const u=i/(n-1),d=nm(sub(pts[i-1],pts[i+1])),sd=nm(cr(d,[0,1,0])),r=rad(u,i);for(const s of[-1,1]){const y=.25+.3*sin(i*3+s),o=[pts[i][0]+sd[0]*s*r*.9,pts[i][1]+r*y,pts[i][2]+sd[2]*s*r*.9],Q=xf(...o,atan2(sd[0]*s,-sd[2]*s),.15,sin(i*9+s)*.5+.1*sin(t*1.3+i)),pu=1+.13*sin(t*2+i*2+s);ell(Q,0,0,0,.15*pu,.21*pu,.13*pu,[.84,.68,.6],6,10,8);for(const e of[-1,1])ell(Q,e*.055,.04,-.115*pu,.032,.028,.024,[.1,.02,.03],3,8,5);ell(Q,0,-.08,-.108*pu,.035,.05+.03*abs(sin(t*1.7+i)),.028,[.1,.01,.02],3,8,5)}}
// whips
for(let i=0;i<34;i++){const u=.06+.9*((i*.618)%1),k=u*(n-1)|0,a=i*2.4,p=pts[k],q=pts[min(n-1,k+1)],d=nm(sub(p,q)),sd=nm(cr(d,[0,1,0])),r=rad(u,k)*.92,ca=cos(a),sa=sin(a),N=[sd[0]*ca,sa,sd[2]*ca],l=(.45+.55*((i*.37)%1))*mix(.5,1,sq[k]),W=[];for(let j=0;j<6;j++){const v=j/5,w=sin(t*(4+hot*5)+i*1.7-v*4)*.16*v,h=sin(t*3+i-v*3)*.13*v,o=r+l*v*(1-.25*v);W.push([p[0]+N[0]*o+d[0]*(w+v*.1),max(.015,p[1]+N[1]*o-v*v*l*.75+h),p[2]+N[2]*o+d[2]*(w+v*.1)])}hose(W,[.036,.027,.021,.016,.011,.003],5,[.24,.1,.12],6)}
// mouth
const op=die?1:clamp(C.open+.06*sin(t*6)*hot),h=pts[0],d=nm([sin(C.yaw),0,-cos(C.yaw)]),R0=rad(0,0),M=xf(h[0],h[1],h[2],C.yaw,0,t*.12);
const thr=[0,1,2,3,4].map(i=>ap(M,0,0,-.12+i*.2)),tr=[.96,.7,.46,.3,.1].map(v=>v*R0*mix(.5,1,op));
{let pr=null;for(let i=0;i<5;i++){const g=[];for(let j=0;j<=16;j++){const a=j/16*2*PI;g.push([ap(M,cos(a)*tr[i],sin(a)*tr[i],-.12+i*.2),dr(M,-cos(a)*.8,-sin(a)*.8,-.6)])}if(pr)for(let j=0;j<16;j++){const q=[pr[j],pr[j+1],g[j+1],g[j]];quadN(q.map(e=>e[0]),q.map(e=>e[1]),shade([.6,.09,.11],1-i*.2),6,[[j/16,i/4],[(j+1)/16,i/4],[(j+1)/16,i/4+.25],[j/16,i/4+.25]])}pr=g}}
for(let k=0;k<4;k++){const m=20-k*3;for(let i=0;i<m;i++){const a=(i+k*.5)/m*2*PI+sin(t*2+k*2)*.12*(k%2?1:-1),r=tr[k]*.98,z=-.14+k*.2,l=(.14+.07*abs(sin(i*5+k)))*mix(.6,1,op);spike(ap(M,cos(a)*r,sin(a)*r,z),ap(M,cos(a)*(r-l),sin(a)*(r-l),z-.07-.05*sin(t*8+i)*hot),.026,TOOTH)}}
for(let i=0;i<6;i++){const a=i/6*2*PI+.3,s=op*1.15+.12*sin(t*4+i*2),l=.42,W=[];for(let j=0;j<5;j++){const v=j/4,rr=R0*.9+l*v*sin(s*1.25)*(1-.2*v),z=-.1-l*v*cos(s*1.25)-.02;W.push(ap(M,cos(a)*rr*(1-.45*v*(1-op)),sin(a)*rr*(1-.45*v*(1-op)),z))}hose(W,[.24,.22,.17,.1,.02].map(v=>v*mix(.7,1,sq[0])),8,c1,6,[.62,.2,.2]);for(let j=1;j<4;j++)spike(W[j],ap(M,cos(a)*R0*.35,sin(a)*R0*.35,-.2-j*.07),.024,TOOTH)}
// arms of whoever it kept
for(let i=0;i<4;i++){const a=[.5,2.6,3.9,5.5][i],w=sin(t*2.4+i*2)*.12,re=.35+hot*.4+(die?.1:0),y0=sin(a)*R0*.8,x0=cos(a)*R0*.85,e=[x0*1.6+w,y0*1.3+.1,-.18-re*.4],g=[x0*(die?.8:1.1)-w,y0*.9+w*.5-.02,-.25-re],A=[ap(M,x0,y0,.05),ap(M,...e),ap(M,...g)].map(p=>[p[0],max(.05,p[1]),p[2]]);hose([A[0],lp3(A[0],A[1],.5),A[1],lp3(A[1],A[2],.5),A[2]],[.06,.055,.045,.043,.032],8,[.78,.66,.58],6);const f=nm(sub(A[2],A[1])),sd=nm(cr(f,[0,1,.1]));for(let k=0;k<4;k++){const o=(k-1.5)*.026,c=.08+.05*sin(t*5+k+i),b=[A[2][0]+sd[0]*o+f[0]*.05,A[2][1]+sd[1]*o+f[1]*.05,A[2][2]+sd[2]*o+f[2]*.05],m=[b[0]+f[0]*.07+sd[0]*o*.6,b[1]+f[1]*.07+.02,b[2]+f[2]*.07+sd[2]*o*.6];hose([A[2],b,m,[m[0]+f[0]*.06,m[1]-c*.7,m[2]+f[2]*.06]],[.024,.017,.014,.006],5,[.78,.66,.58],6)}}}
function figure(){const T=xf(Vf.x,0,Vf.z,Vf.yaw),c=[.78,.72,.6],P=(...a)=>ap(T,...a);for(const s of[-1,1]){hose([P(.1*s,.92,0),P(.12*s,.5,-.02),P(.12*s,.06,0)],[.09,.065,.045],8,c,3);ell(T,.12*s,.04,-.05,.045,.04,.12,c,3,8,5);hose([P(.2*s,1.42,0),P(.28*s,1.1,.02),P(.26*s,.76,-.05)],[.055,.045,.035],8,c,3)}hose([P(0,.88,0),P(0,1.08,0),P(0,1.3,-.01),P(0,1.47,0),P(0,1.6,0)],[.16,.13,.18,.13,.05],12,c,3);ell(mul(T,xf(0,1.74,-.01,0,0,.3)),0,0,0,.095,.135,.11,c,3,14,10)}

// what the player pulls out in the last room, and what comes out of Fou
function weapon(ey){const k=G.gun;if(!(k>0))return;const rc=G.rec||0,C0=xf(G.x,ey,G.z,G.yaw,G.pi),T=mul(C0,xf(innerWidth<innerHeight?.075:.15,-.17-.4*(1-k)+rc*.03,-.42+rc*.09,.03,rc*.5-(1-k)*.9)),m=[.1,.1,.11],m2=[.17,.17,.18];
rb(T,0,.035,-.05,.036,.042,.235,.007,m2,3);rb(T,0,.004,-.03,.032,.03,.19,.006,m,3);rb(mul(T,xf(0,-.055,.045,0,-.25)),0,0,0,.032,.11,.05,.01,[.16,.1,.07],3);box(T,0,.06,-.155,.006,.01,.008,m);box(T,0,.06,.055,.02,.01,.01,m);tube(mul(T,xf(0,.036,-.17,0,-PI/2)),.011,.011,-.01,.01,8,[.02,.02,.02]);limb(ap(T,0,-.012,-.035),ap(T,0,-.035,-.012),.006,m);
const sk=[.62,.44,.34];ell(T,.004,-.055,.058,.034,.045,.04,sk,8,10,7);for(let i=0;i<3;i++)hose([ap(T,.028,-.03-i*.024,.055),ap(T,.022,-.03-i*.024,.015),ap(T,-.012,-.032-i*.024,.012)],[.012,.012,.009],6,sk,8);hose([ap(T,.01,-.075,.09),ap(T,.05,-.14,.24),ap(T,.1,-.24,.42)],[.036,.05,.062],10,[.2,.22,.27],8);
G.mz=ap(T,0,.036,-.22);if(G.mf>0){const q=mul(T,xf(0,.036,-.2,0,0,random()*3));for(let i=0;i<5;i++){const a=i*1.26;spike(ap(q,0,0,0),ap(q,cos(a)*.09,sin(a)*.09,-.05),.012,[1,.8,.35],4)}spike(ap(q,0,0,0),ap(q,0,0,-.2),.025,[1,.95,.7],4)}}
function fluff(){for(const p of G.pt||[])rb(xf(p.x,p.y,p.z,p.a,p.a*.7),0,0,0,p.s,p.s*.7,p.s*.8,p.s*.3,p.c)}
