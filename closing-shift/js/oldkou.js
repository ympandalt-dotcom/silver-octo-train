// Kou and her furniture, for the shop behind the tiny door
const KOU=(()=>{
// Kou, and the soft things she sells
const PNK=[.98,.63,.74],PK2=[1,.82,.87],PDK=[.86,.36,.5],CRM=[.99,.93,.9],BOW=[.78,.12,.26],INK=[.07,.02,.04];
const ST=(T,q)=>({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t});
// a flat heart with thickness, facing -z
function heart(T,s,d,c,m=8){const p=[],hn=LO&&s<.12?12:22;for(let i=0;i<hn;i++){const t=i/hn*2*PI;p.push([16*sin(t)**3/17*s,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/17*s])}for(let i=0;i<hn;i++){const a=p[i],b=p[(i+1)%hn];for(const z of[-1,1])quad([ap(T,0,-.1*s,z*d/2*1.5),ap(T,a[0],a[1],z*d/2),ap(T,b[0],b[1],z*d/2),ap(T,0,-.1*s,z*d/2*1.5)],dr(T,0,0,z),c,m,.3+a[0]/s*.3,.5+a[1]/s*.3);const n=nm(dr(T,b[1]-a[1],a[0]-b[0],0)),q=[ap(T,a[0],a[1],-d/2),ap(T,b[0],b[1],-d/2),ap(T,b[0],b[1],d/2),ap(T,a[0],a[1],d/2)],o=n.map(v=>-v);quad(q,o,c,m,.5,.5)}}
function bow(T,s,c=BOW){for(const q of[-1,1]){const W=mul(T,xf(q*.5*s,0,0,q*.12,0,q*.14));ell(W,0,0,0,.44*s,.3*s,.15*s,c,8,14,9);ell(W,-q*.1*s,0,-.05*s,.2*s,.1*s,.13*s,shade(c,.7),8,8,6);for(const[x,y]of[[.12,.1],[-.1,-.13],[.2,-.08],[-.02,.17]])ell(W,x*s*q,y*s,-.125*s,.036*s,.036*s,.035*s,CRM,8,6,4)}ell(T,0,0,-.04*s,.16*s,.19*s,.16*s,shade(c,.86),8,12,8)}
// k.mode: stand, run, sleep, die.  k.op mouth 0..1, k.hy head turn, k.ph stride
function kou(k){const die=k.mode==='die',run=k.mode==='run',sl=k.mode==='sleep',g=k.big||1,T0=xf(k.x,(k.base||0),k.z,k.yaw,k.gone?PI/2-.05:0,k.gone?.12:0),T=ST(T0,g),P=(x,y,z)=>ap(T,x,y,z),ph=(k.ph||0)*2*PI,op=k.op||0,dk=k.dk||0,C=shade(PNK,1-dk*.45),C2=shade(PK2,1-dk*.45);let hd;
if(run){const b=.1*sin(ph*2),st=.16*sin(ph);// she runs on all fours, and her face stays level
 hose([P(0,.86-b,.72),P(0,.98-b*.4,.42),P(0,.95+b*.3,.05),P(0,1.03+b,-.32),P(0,1.12+b,-.56)],[.17,.33,.3,.32,.2],14,C,8);ell(mul(T,xf(0,.82,0)),0,0,.02,.22,.18,.46,C2,8,12,7);
 for(const s of[-1,1])for(const f of[0,1]){const a=ph+(f?PI*.9:0)+s*.35,sw=sin(a),up=max(0,cos(a)),z0=f?.5:-.42,h=f?.86-b:1+b,ft=[.24*s,.06+up*.34,z0+sw*(f?.62:.78)-(f?.05:.12)],kn=[.33*s,mix(h,ft[1],.5)+up*.12,mix(z0,ft[2],.5)+(f?-.13:.16)];hose([P(.18*s,h,z0),P(...lp3([.18*s,h,z0],kn,.55)),P(...kn),P(...lp3(kn,ft,.6)),P(...ft)],[.16,.13,.1,.085,.09],9,C,8);ell(T,ft[0],ft[1],ft[2]-.07,.105,.075,.15,C2,8,10,6)}
 hose([P(0,.95,.8),P(.1*sin(ph),1.25,1.15),P(.22*sin(ph+.6),1.6,1.3),P(.26*sin(ph+1.2),1.86,1.16)],[.09,.085,.08,.06],8,C,8);
 hd=mul(T,xf(0,1.5+b*.35,-.82,k.hy||0,.02,st*.35))}
else if(sl){ell(T,0,.5,.1,.62,.46,1.05,C,8,20,12);for(const s of[-1,1])hose([P(.35*s,.42,-.5),P(.42*s,.26,-.86),P(.3*s,.2,-1.1)],[.17,.14,.13],10,C,8);hose([P(.3,.35,1),P(.75,.25,.9),P(.95,.22,.4),P(.85,.22,-.1)],[.12,.11,.1,.08],9,C,8);hd=mul(T,xf(0,.62+.015*sin(G.t*1.2),-1.05,k.hy||0,-.12,.14))}
else{const br=.012*sin(G.t*1.6),lk=k.lean||0;if(!k.half||k.half===1)for(const s of[-1,1]){hose([P(.17*s,.7,0),P(.18*s,.36,.01),P(.18*s,.12,-.01)],[.2,.17,.16],12,C,8);ell(T,.18*s,.09,-.08,.165,.1,.24,C2,8,14,8);
  const w=k.wave&&s<0,re=k.reach||0,el=w?[.56*s,1.3,-.1]:[mix(.5,.4,re)*s,mix(.92,1.2,re),mix(-.08,-.5,re)],hn=w?[(.62+.12*sin(G.t*4))*s,1.66,-.14]:[mix(.44,.26,re)*s,mix(.66,1.3,re),mix(-.24,-1.05,re)];hose([P(.3*s,1.2,0),P(...lp3([.3*s,1.2,0],el,.6)),P(...el),P(...hn)],[.15,.13,.12,.12],11,C,8);ell(T,...hn,.13,.13,.13,C2,8,12,8)}
 const B=mul(T,xf(0,.98,lk*-.1,0,lk*.3));ell(B,0,0,0,.4,.46+br,.33,C,8,20,13);ell(B,0,-.03,-.1,.27,.33,.27,C2,8,16,10);heart(mul(B,xf(.02,-.06,-.375,0,-.06)),.11,.02,PDK);hose([P(0,.6,.3),P(.16,.55,.58),P(.36+.04*sin(G.t*1.3),.76,.68),P(.38+.08*sin(G.t*1.3),1.05,.6)],[.1,.095,.09,.075],9,C,8);
 hd=mul(T,xf(0,1.82+br,-.03+lk*-.3,k.hy||0,(k.hp||0)+lk*.1,k.tilt||0))}
if(die)hd=mul(xf(k.x,G.y+(G.jy||0)+.03,k.z,k.yaw,-.1,.1*sin(G.t*31)),{r:[1,0,0],u:[0,1,0],b:[0,0,1],t:[0,0,0]});
const X=.56,Y=.47,Z=.46,cut=.37,H=mul(mul(hd,xf(0,-.05,.3,0,op*.75)),xf(0,.05,-.3)),J=mul(mul(hd,xf(0,-.05,.3,0,-op*.5)),xf(0,.05,-.3));
ell(J,0,0,0,X,Y,Z,C,8,26,8,0,cut);ell(H,0,0,0,X,Y,Z,C,8,26,13,cut,1);const cy=-cos(cut*PI)*Y,cs=sin(cut*PI);
if(op>.03){ell(J,0,0,0,X*.93,Y*.93,Z*.93,[.5,.05,.13],6,18,5,0,cut,true);ell(H,0,-.03,0,X*.93,Y*.7,Z*.93,[.5,.05,.13],6,18,7,cut,1,true);for(let r=0;r<2;r++)for(let i=0;i<21;i++){const a=PI+(i+.5)/21*PI,q=r?.8:.94,x=cos(a)*X*cs*q,z=sin(a)*Z*cs*q,l=(.07+.05*abs(sin(i*5.3+r*2)))*min(1,op*2.4);spike(ap(H,x,cy+.01,z),ap(H,x*.9,cy-l,z*.9),.022,CRM);spike(ap(J,x,cy-.01,z),ap(J,x*.92,cy+l,z*.92),.022,CRM)}}
else{const m=[];for(let i=-6;i<7;i++){const a=PI*1.5+i*.062,y=cy+.015+.05*(i/6)**2+(abs(i)<2?.012*(2-abs(i)):0);m.push(ap(H,cos(a)*X*cs*1.03,y,sin(a)*Z*cs*1.03))}hose(m,m.map((_,i)=>i&&i<12?.0085:.003),5,[.45,.1,.2],8)}
for(const s of[-1,1]){// round ears, wide apart
 const E1=mul(H,xf(.34*s,.35,.02,0,0,-.5*s));hose([ap(E1,0,-.08,0),ap(E1,0,.1,0),ap(E1,.02*s,.25,0),ap(E1,.03*s,.34,0)],[.2,.17,.1,.02],12,C,8);ell(E1,.01*s,.09,-.105,.09,.15,.06,PDK,8,10,7);
 if(k.gone){for(const q of[-1,1])limb(ap(H,s*.225-.075,.045-.085*q,-.452),ap(H,s*.225+.075,.045+.085*q,-.452),.03,INK)}
 else if(sl&&!(k.wk>0)){hose([-3,-2,-1,0,1,2,3].map(i=>ap(H,s*.23+i*.03,.03-.028*(1-(i/3)**2),-.425+abs(s*.23+i*.03)*.08)),[.004,.01,.011,.011,.011,.01,.004],5,INK,8)}
 else{const e=k.wk||1,wd=die||run?1.12:1;ell(H,s*.225,.045,-.4,.078*wd,.108*wd*e,.05,k.mad?[1,.12,.2]:INK,k.mad?4:3,14,9);if(k.mad){ell(H,s*.225,.04,-.44,.02,.085,.014,INK,3,8,7);limb(ap(H,s*.1,.13,-.46),ap(H,s*.35,.22,-.37),.034,INK)}ell(H,s*.225-.024,.085,-.446,.022,.028*e,.012,[1,1,1],4,8,5);if(run||die)ell(H,s*.225+.012,.02,-.449,.012,.012,.008,[1,.3,.45],4,6,4)}
 ell(H,s*.36,-.085,-.315,.085,.055,.05,[.97,.42,.55],8,10,6);for(const i of[0,1])limb(ap(H,s*.3,-.05-i*.05,-.39),ap(H,s*.66,-.01-i*.1,-.34),.007,CRM);
 for(let i=0;i<4;i++)limb(ap(H,s*(.41+i*.015),.2-i*.045,-.262+i*.012),ap(H,s*(.45+i*.015),.225-i*.045,-.235+i*.012),.006,[.6,.2,.32])}
ell(H,0,-.02,-.462,.036,.026,.026,[.7,.2,.33],8,10,6);
// always neat, always tied
const N=run?mul(T,xf(0,1.16,-.78,0,.2)):sl?mul(T,xf(.02,.32,-1.3,0,.25)):die?mul(hd,xf(0,-.5,-.28)):mul(T,xf(0,1.36,-.29+(k.lean||0)*-.2,0,.1));if(!k.nobow)bow(N,.36);k.head=hd.t}
const kitty=(T,c=PNK,m=1)=>{const q=ST(T,.34);ell(q,0,.4,0,.34,.4,.3,c,8,12,8);for(const s of[-1,1]){ell(q,.2*s,.1,-.24,.15,.11,.2,c,8,8,6);ell(q,.36*s,.46,-.12,.11,.17,.11,c,8,8,6);ell(q,.3*s,1.36,0,.15,.2,.09,c,8,8,6);ell(q,.2*s,1.02,-.4,.045,.06,.03,INK,3,8,5)}ell(q,0,1,0,.52,.44,.43,c,8,14,9);ell(q,0,.95,-.43,.03,.022,.02,PDK,8,6,4);if(m)bow(mul(q,xf(0,.64,-.3)),.26)};

/* ---------- furniture ---------- */
const C1=()=>pick([[.98,.7,.78],[.99,.87,.87],[.86,.77,.95],[.8,.92,.9],[.99,.91,.8]]);
const pil=(T,x,y,z,c,s=1)=>rb(T,x,y,z,.62*s,.17*s,.4*s,.08*s,c);
const K={
heartbed(T,c=C1()){rb(T,0,.17,0,1.78,.26,2.12,.1,[.98,.8,.84],8);rb(T,0,.4,0,1.68,.26,2.04,.12,CRM);rb(T,0,.5,-.3,1.8,.2,1.5,.1,c);rb(T,0,.53,.38,1.8,.2,.26,.1,shade(c,1.1));for(let i=-4;i<5;i++)ell(T,i*.21,.3,-1.05,.11,.13,.05,shade(c,1.05),8,8,5);heart(mul(T,xf(0,1,1.05)),.86,.16,PDK,8);heart(mul(T,xf(0,1,.95)),.66,.1,[.98,.72,.8],8);pil(T,-.4,.63,.76,CRM);pil(T,.4,.63,.76,CRM);heart(mul(T,xf(.02,.72,.5,0,-.7)),.2,.12,PDK)},
canopy(T,c=C1()){K.cloudbed(T,c);const w=[.99,.93,.9];for(const x of[-.92,.92])for(const z of[-1.02,1.02]){tube(mul(T,xf(x,0,z)),.035,.035,0,2.15,8,w,3);ell(T,x,2.2,z,.06,.06,.06,PDK,8,8,6)}for(const x of[-.92,.92])limb(ap(T,x,2.13,-1.02),ap(T,x,2.13,1.02),.05,w);for(const z of[-1.02,1.02])limb(ap(T,-.92,2.13,z),ap(T,.92,2.13,z),.05,w);for(const x of[-.92,.92])for(const z of[-1.02,1.02]){const g=[];for(let i=0;i<6;i++)g.push(ap(T,x*(1-.02*sin(i*2)),2.1-i*.36,z*(1-.05*sin(i*.62))));hose(g,[.16,.09,.06,.1,.13,.15],8,shade(c,1.08),8)}for(let i=-3;i<4;i++)ell(T,i*.27,2.05,-1.02,.15,.12,.05,shade(c,1.08),8,8,5)},
cloudbed(T,c=C1()){rb(T,0,.17,0,1.66,.24,2.04,.1,CRM,8);rb(T,0,.39,0,1.6,.26,1.98,.12,[1,.95,.94]);rb(T,0,.49,-.28,1.7,.2,1.46,.1,c);for(const[x,y,q]of[[-.6,.78,.32],[-.22,.98,.4],[.25,1,.42],[.63,.78,.31],[0,.7,.45]])ell(T,x,y,1.03,q,q*.92,.14,CRM,8,14,9);pil(T,-.38,.62,.74,CRM);pil(T,.38,.62,.74,shade(c,1.1))},
tiny(T,c=C1()){K.cloudbed(ST(T,.55),c)},
sofa(T,c=C1()){rb(T,0,.26,.02,2,.32,.86,.12,c);for(const x of[-.62,0,.62])ell(T,x,.78,.34,.4,.42,.18,c,8,16,10);for(const x of[-.46,.46])rb(T,x,.48,-.06,.9,.2,.7,.1,shade(c,1.1));for(const x of[-.98,.98])ell(T,x,.44,-.02,.19,.3,.46,c,8,12,9);heart(mul(T,xf(.5,.75,.08,.2,-.35)),.19,.13,PDK)},
bunny(T,c=C1()){ell(T,0,.36,.02,.46,.36,.44,c,8,18,10);ell(T,0,.5,-.08,.36,.14,.34,shade(c,1.12),8,14,7);ell(T,0,.82,.32,.42,.42,.15,c,8,16,10);for(const s of[-1,1]){ell(T,s*.17,1.38,.32,.1,.32,.08,c,8,10,8);ell(T,s*.17,1.36,.255,.055,.23,.03,PDK,8,8,7);ell(T,s*.12,.9,.165,.03,.038,.02,INK,3,8,5)}ell(T,0,.82,.16,.022,.018,.016,PDK,8,6,4)},
puff(T,c=C1()){ell(T,0,.21,0,.36,.21,.36,c,8,16,9);ell(T,0,.41,0,.045,.03,.045,PDK,8,8,5)},
vanity(T){const w=CRM;rb(T,0,.72,0,1.1,.06,.46,.03,w,3);for(const x of[-.48,.48])for(const z of[-.18,.18])tube(mul(T,xf(x,0,z)),.022,.034,0,.7,8,w,3);for(const x of[-.27,.27]){rb(T,x,.6,-.02,.46,.17,.4,.03,[.98,.8,.84],3);ell(T,x,.6,-.235,.026,.026,.026,PDK,8,8,5)}heart(mul(T,xf(0,1.24,.19)),.4,.05,PDK);heart(mul(T,xf(0,1.24,.155)),.33,.03,[.8,.78,.86],10);for(const x of[-.4,.38])K.scent(mul(T,xf(x,.75,-.05)))},
scent(T){tube(T,.05,.04,0,.12,8,C1(),10);ell(T,0,.16,0,.035,.035,.035,PDK,8,8,5)},
star(T,on){tube(T,.16,.13,0,.05,14,CRM,3);tube(T,.018,.018,.05,1.36,8,CRM,3);const S=mul(T,xf(0,1.55,0)),c=on?[1,.86,.7]:[.95,.8,.76];heart(S,.26,.16,c,on?4:8)},
night(T,on){ell(T,0,.08,0,.12,.08,.12,CRM,8,12,6);ell(T,0,.27,0,.15,.17,.13,on?[1,.78,.72]:[.9,.7,.74],on?4:8,14,9);for(const s of[-1,1])ell(T,s*.09,.43,0,.045,.065,.035,on?[1,.78,.72]:[.9,.7,.74],on?4:8,8,6)},
draw(T,c=C1()){rb(T,0,.42,0,.84,.78,.46,.05,CRM,3);for(const y of[.2,.43,.66]){rb(T,0,y,-.235,.74,.2,.04,.018,c,3);heart(mul(T,xf(0,y+.005,-.27)),.045,.025,PDK)}},
table(T){tube(T,.05,.05,.04,.5,10,CRM,3);tube(T,.24,.2,0,.05,16,CRM,3);tube(T,.5,.5,.5,.55,24,[.98,.82,.86],3);disc(T,.5,.55,24,[1,.9,.92],3);for(let i=0;i<3;i++){const a=i*2.1+.4,q=mul(T,xf(cos(a)*.3,.55,sin(a)*.3));disc(q,.09,.012,12,CRM,10);tube(q,.03,.05,.01,.09,10,C1(),10)}ell(T,0,.66,0,.11,.1,.11,[.98,.7,.78],10,12,8)},
house(T,c=C1()){box(T,0,.42,0,.8,.84,.5,c);for(const s of[-1,1])box(mul(T,xf(s*.22,1.02,0,0,0,-s*.72)),0,0,0,.62,.05,.6,PDK,8);for(let i=0;i<5;i++)box(T,0,.86+i*.07,.2,.7-i*.15,.07,.06,c);for(const x of[-.2,.2])for(const y of[.25,.62]){box(T,x,y,-.255,.2,.2,.02,[1,.85,.6],4,0,0);box(T,x,y,-.27,.02,.22,.01,CRM);box(T,x,y,-.27,.22,.02,.01,CRM)}},
pile(T){for(let i=0;i<13;i++){const a=R()*6.3,q=R()*.75,h=.1+(.75-q)*.62*R();rb(mul(T,xf(cos(a)*q,h,sin(a)*q,R()*6,(R()-.5)*.6,(R()-.5)*.6)),0,0,0,.6,.2,.42,.09,C1())}},
chest(T,c=PDK){rb(T,0,.26,0,.9,.5,.52,.05,c,3);const L0=mul(T,xf(0,.5,.24,0,-.9));rb(L0,0,.05,-.25,.92,.1,.54,.05,shade(c,1.12),3);kitty(mul(T,xf(-.2,.26,0,.2)),C1());for(let i=0;i<4;i++)ell(T,-.1+i*.13,.52,-.05+(i%2)*.1,.09,.09,.09,C1(),8,8,6)}};
// a wardrobe big enough to stand in. the slats are at eye height
function wardrobe(T,c=[.99,.9,.88]){const k=[.97,.72,.79],iN=[.4,.2,.27];for(const s of[-1,1])box(T,s*.66,1.08,0,.05,2.16,.86,c);box(T,0,1.08,.42,1.36,2.16,.04,iN);box(T,0,2.15,0,1.42,.07,.92,c);box(T,0,.05,0,1.36,.1,.86,c);for(const s of[-1,1])box(T,s*.63,1.08,0,.012,2,.8,iN);
for(const s of[-1,1]){const D=mul(T,xf(s*.66,0,-.42,-s*(1.75+.3*R())));box(D,-s*.33,1.08,0,.64,2,.045,k);heart(mul(D,xf(-s*.33,1.3,-.03)),.15,.02,PDK);ell(D,-s*.58,1.02,-.05,.03,.03,.03,PDK,8,8,5)}
bow(mul(T,xf(0,2.16,-.45)),.3,PDK);for(const s of[-1,1])ell(T,s*.6,.02,-.36,.06,.05,.06,PDK,8,8,5)}

const BUN=[.95,.66,.72];
function burger(T,g=1){const q=ST(T,g);ell(q,0,.03,0,.13,.035,.13,BUN,10,14,6);tube(q,.135,.135,.05,.085,14,[.42,.2,.14],8);disc(q,.135,.085,14,[.42,.2,.14],8);box(mul(q,xf(0,.092,0,.4)),0,0,0,.24,.01,.24,[1,.8,.4]);for(let i=0;i<9;i++)ell(q,cos(i*.7)*.12,.1,sin(i*.7)*.12,.035,.012,.035,[.5,.72,.4],8,6,4);ell(q,0,.11,0,.14,.1,.14,BUN,10,16,7,.5,1);for(const s of[-1,1]){spike(ap(q,s*.07,.17,0),ap(q,s*.1,.27,0),.045,BUN,10);ell(q,s*.045,.155,-.118,.012,.016,.01,INK,3,6,4)}bow(mul(q,xf(0,.075,-.145)),.07)}
function fries(T,g=1){const q=ST(T,g);loft(q,[[0,.06,.035],[.14,.09,.05]],4,PDK,8);heart(mul(q,xf(0,.075,-.055)),.035,.015,CRM,8);for(let i=0;i<11;i++)limb(ap(q,-.055+(i%6)*.021,.05,i<6?-.02:.02),ap(q,(-.07+(i%6)*.028)*1.15,.2+R()*.05,(i<6?-.03:.03)),.016,[1,.82,.48])}
function kater(T,g=1){const q=ST(T,g);tube(q,.05,.065,0,.2,14,[.66,.87,.92],10);tube(q,.07,.07,.2,.215,14,CRM,3);disc(q,.07,.215,14,CRM,3);limb(ap(q,.01,.2,0),ap(q,.03,.32,0),.012,PDK);heart(mul(q,xf(0,.11,-.062)),.03,.01,PDK,8)}
const FOOD={burger,fries,kater};

return{FOOD,bow,kou,kitty,K,heart,wardrobe,ST,C1,PNK,PDK,CRM,INK}})();

/* ---------- Kou's Dream Beds, a long time after closing (30) ---------- */
LV[30]={N:150,S:4,tint:[1,.84,.88],strip:4.3,fog:.014};
const DS=(c,k=.62)=>{const m=(c[0]+c[1]+c[2])/3;return c.map(v=>mix(m,v,.6)*k)};// years of dust
// the tiny door in the play house. x is the wall, it opens into the room
const TD0={x:6,z:30.5};let tdA=0,tdO=0;
function tinyDoor18(){for(let x=2;x<6;x++){const i=30*L.N+x;L.T[i]=0;L.H[i]=.95;L.C[i]=1;L.St[i]=7;L.Fs[i]=2;L.Cs[i]=2;L.ic[i]=[.8,.45,.55]}L.lights.push([3.4,30.5,0,.8,0,0],[7.2,30.5,0,.9,0,0]);const T=xf(TD0.x+.02,0,TD0.z,PI/2),k=[.93,.55,.66];for(const s of[-1,1])box(T,s*.55,.5,-.03,.12,1.06,.1,k);box(T,0,1.03,-.03,1.22,.12,.1,k);KOU.heart(mul(T,xf(0,1.3,-.03)),.15,.05,KOU.PDK);for(let i=0;i<5;i++)KOU.heart(xf(7+i*.62,.012,30.5+(i%2?.16:-.16),R()*6,-PI/2),.07,.01,[.9,.5,.62]);tdA=0;tdO=0}
function tinyDraw(T,a){const D=mul(T,xf(-.48,0,-.05,-a*1.9)),k=[.98,.72,.8];box(D,.48,.48,0,.94,.92,.05,k,3);for(const[x,y]of[[.26,.26],[.7,.26],[.26,.68],[.7,.68]])rb(D,x,y,-.03,.32,.3,.03,.012,shade(k,.86),3);ell(D,.84,.46,-.07,.04,.04,.04,[.9,.75,.35],3,10,7);KOU.bow(mul(D,xf(.48,.86,-.05)),.16)}
function tinyTick(){const d=hypot(G.x-TD0.x-.4,G.z-TD0.z);tdA+=clamp(tdO-tdA,-.03,.03);L.T[30*L.N+5]=tdA>.6?0:1;
if(d<3.2&&!tdO)once('td',()=>cap(ST.met?'"That door is my size. Why is there a door my size?"':'A door in the wall. It only comes up to your waist.',3.6));
if(d<2&&!tdO&&!G.ride&&!G.deck)G.use={t:'td',lab:'Open tiny door',f:()=>{tdO=1;S.creak(TD0.x,TD0.z);S0.squeak(TD0.x,TD0.z,.5);cap('It opens. You will have to crawl.',3)}};
if(G.x<3.75&&abs(G.z-30.5)<.6&&telT<G.t&&!G.down){G.r18=[7.6,30.5,PI/2];S0.warp();G.st=1;enter(30);return true}return false}
function oldBuild(){L.doors=[];L.ic=[];L.goal='';L.sts=[];LO=1;const N=L.N,I=xf(0,0,0),{K,kou,kitty,heart,bow,wardrobe,ST:SQ,PNK,PDK,CRM,INK}=KOU,W=[.86,.6,.67],W2=[.76,.56,.66],D=(T,q=.62)=>({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t}),c1=()=>DS(KOU.C1(),.85),blk=(x,z,r)=>{L.circ.push([x,z,r])};
// car park, front wall, showroom, and the little rooms behind with every door open
cut(6,38,68,70,9,7,4,0,[.7,.56,.54]);cut(12,14,62,36,4.6,7,3,2,W);cut(34,37,37,37,2.9,7,1,2,W);rct(34,14,37,36,i=>L.Fs[i]=1);rct(12,24,61,26,i=>L.Fs[i]=1);
const RM=[[6,4,12,12],[14,4,20,12],[22,4,30,12],[41,4,49,12],[51,4,57,12],[59,4,68,12]];RM.forEach(([a,b,c,d],i)=>{cut(a,b,c,d,3,7,i%2?0:3,2,shade(i%2?W2:W,.92));const m=i===0?12:i===5?61:(a+c)>>1;cut(m,13,m+1,13,2.3,7,1,2,W2)});
// the crawl space you came out of
for(let x=69;x<74;x++){const i=54*N+x;L.T[i]=0;L.H[i]=.95;L.C[i]=1;L.St[i]=7;L.Fs[i]=2;L.Cs[i]=2;L.ic[i]=[.8,.45,.55]}L.start=[71.4,54.5,-PI/2];L.out=[72.6,54,74,55];{const T=xf(68.98,0,54.5,-PI/2),k=[.7,.42,.5];for(const s of[-1,1])box(T,s*.55,.5,-.03,.12,1.06,.1,k);box(T,0,1.03,-.03,1.22,.12,.1,k);tinyDraw(T,1)}
/* the front */
{const X=36,Z=38,F=xf(X,0,Z,PI),k=[.72,.52,.58],tr=[.4,.2,.27],h=5.2,w=30,H=w/2;
for(const s of[-1,1]){box(F,s*(H/2+2.6),h/2,-.3,H-5.2,h,.6,k,8);rb(F,s*(H-.8),h/2+.2,-.62,1.5,h+.4,.7,.06,[.6,.38,.45],8);box(F,s*(H-.8),h+.5,-.62,1.7,.24,.9,tr)}
box(F,0,4.15,-.3,10.6,2.1,.6,k,8);for(let i=0;i<9;i++)box(F,0,h+.14+i*.28,-.3,w*(1-(i+.5)/9.8)-.6,.28,.58,shade(k,.97+(i%2)*.05),8);for(const s of[-1,1])limb(ap(F,s*(H-.1),h+.08,-.34),ap(F,0,h+2.8,-.34),.3,tr,.8);
sign(mul(F,xf(-1.3,4.35,-.64,0,0,-.07)),7,1.75,'kmain',true,1);kou({mode:'stand',x:X+4.6,z:Z+.72,yaw:PI,base:3.02,big:1.15,wave:1,op:0,hy:0,dk:.8,tilt:.35});
for(const s of[-1,1])for(let i=0;i<2;i++){const x=s*(2.95+i*1.36);box(F,x,1.75,-.02,1.28,2.7,.04,i?[.1,.07,.09]:[.26,.16,.18],10);box(F,x+s*.68,1.65,-.2,.09,3.2,.14,DS(CRM));box(F,x,.2,-.22,1.36,.4,.2,DS(CRM));if(i)for(let q=0;q<4;q++)limb(ap(F,x,1.9,-.06),ap(F,x+cos(q*1.6+.4)*.6,1.9+sin(q*1.6+.4)*.9,-.06),.012,[.8,.76,.78]);heart(mul(F,xf(x,2.5,-.08)),.18,.03,DS(PDK))}
for(const s of[-1,1]){box(mul(F,xf(s*1.98,0,-.36,s*1.5)),-s*.95,1.35,0,1.86,2.6,.05,[.62,.5,.52],3);box(F,s*2.08,1.45,-.2,.14,2.9,.2,DS(CRM))}box(F,0,2.85,-.2,4.3,.16,.2,DS(CRM));sign(mul(F,xf(3.2,1.7,-.12,0,0,.1)),1.1,.55,'kbye');
for(const x of[X-7,X+7])for(let q=0;q<5;q++)KT.bush(xf(x+(R()-.5)*3,0,Z+1+R()),.5+R()*.3);L.lights.push([X,Z+3,1,3.2,0,0],[X-7,Z+3,0,2.4,0,0],[X+7,Z+3,0,2.4,0,0],[X-13,Z+3,0,1.6,0,0],[X+13,Z+3,0,1.6,0,0])}
// dead trees, bays, cars that went into the ground
for(const[x,z]of[[14,42],[58,42],[11,66],[63,66]]){tube(xf(x,0,z),.9,.95,0,.22,14,DS(CRM),8);hose([[x,0,z],[x+.06,1.3,z],[x-.1,2.4,z],[x+.1,3.4,z]],[.14,.1,.07,.03],7,[.26,.2,.2],8);for(let i=0;i<7;i++){const a=R()*6.3,y=1.5+R()*1.7;limb([x,y,z],[x+cos(a)*1.1,y+.7+R()*.4,z+sin(a)*1.1],.04,[.26,.2,.2],.4)}for(let i=0;i<9;i++)disc(xf(x+(R()-.5)*3,.012,z+(R()-.5)*3),.06,0,5,[.6,.42,.47],8);blk(x,z,.95)}
for(let x=10;x<67;x+=3.6)if(x<30||x>42)box(I,x,.008,45.6,.12,.01,5,[.6,.52,.5]);const cc=(x,z,y,c,sk,p,r)=>{car(xf(x,-sk,z,y,p,r),c,0);for(const q of[-1.3,0,1.3])blk(x-sin(y)*q,z+cos(y)*q,1)};cc(22,46,PI-.1,[.6,.42,.48],.75,.12,.06);cc(26.6,46.4,PI+.05,[.44,.5,.5],.3,-.05,.02);cc(13,56,.6,[.52,.46,.5],1,-.2,.14);L.fcar=[51,2.3,50];blk(51,50,.01);disc(xf(51,.014,50),2.3,0,20,[.05,.04,.05],10);
/* furniture that copied itself down through the floor */
const cl=(f,x,z,dx,dz,n,sk,y=0,t=0,r=.8,g=1)=>{const c=c1();for(let i=0;i<n;i++){const T=D(SQ(xf(x+dx*i,-sk*i,z+dz*i,y+t*i,.05*i*(i%2?1:-1),.04*i),g),.72);K[f](T,c);if(sk*i<.9)blk(x+dx*i,z+dz*i,r*g)}};
cl('heartbed',16,31,1.5,0,6,.2,PI,.03,.95);cl('cloudbed',16,19.5,1.6,0,6,.17,0,.12,.95);cl('canopy',56,31.5,-1.7,0,5,.42,PI,-.06,.95);cl('sofa',57.5,18.4,-1.5,.15,6,.16,0,-.1,.8);cl('bunny',43,29.8,.55,.5,6,.2,.4,.2,.42);cl('puff',28.6,29,.35,.4,6,.08,0,0,.32);cl('draw',46.6,16.4,.6,0,6,.14,0,.05,.4);cl('house',21.5,28.4,.45,-.25,6,.13,PI,.1,.42);cl('vanity',29.6,16.6,-.7,.1,4,.24,0,.08,.5);
for(const[x,z,y,p,r]of[[31,20.4,.6,.35,.2],[43.6,20.6,2,-.5,.4],[52,24.6,1,.2,1.3],[20,24.8,2.6,1.2,.3]]){K.sofa(D(xf(x,-.35,z,y,p,r),.7),c1());blk(x,z,.8)}
// a pile of clones, still trying to share one spot
for(let i=0;i<14;i++)K.tiny(D(xf(52.5+R()*.5,.1+i*.16,28+R()*.5,i*.45,(R()-.5)*.5,(R()-.5)*.5),.72),c1());blk(52.7,28.2,1.1);
// more cloned outside, half in the tarmac
for(let i=0;i<8;i++)K.heartbed(D(xf(57+i*.9,-.1-i*.16,60-i*.5,-.5+i*.1,0,.03*i),.66),c1());for(let i=0;i<5;i++)blk(57+i*.9,60-i*.5,.95);for(let i=0;i<7;i++)K.sofa(D(xf(24-i*.8,-.05-i*.14,60+i*.35,2.6,.04*i),.66),c1());for(let i=0;i<5;i++)blk(24-i*.8,60+i*.35,.8);
/* her */
tube(xf(36,0,21),2,1.9,0,.34,28,DS([.98,.8,.85],.8),8);disc(xf(36,0,21),1.9,.34,28,DS(CRM,.8),8);blk(36,21,1.5);L.kou=[36,21];L.lights.push([36,22,0,1.6,0,0]);
for(let i=0;i<16;i++){const a=R()*6.3,q=.5+R()*1.2;ell(xf(36+cos(a)*q,.4+R()*.08,21+sin(a)*q,R()*6),0,0,0,.13,.08,.12,[.8,.78,.76],8,8,6)}for(let i=0;i<9;i++){const a=i*.7;KOU.kitty(D(xf(36+sin(a)*2.55,-.02,21-cos(a)*2.55,a+PI),.62),c1(),i%2);if(i%3===0)K.night(D(xf(36+sin(a+.3)*2.3,0,21-cos(a+.3)*2.3),.8),false)}
// the shelf Cou came from
{const x=60.6,z=22.4,T=xf(x,0,z,-PI/2),w=DS(CRM,.8);for(const s of[-1,1])box(T,s*1.5,1,0,.06,2,.5,w,3);for(const y of[.06,.72,1.4,2])box(T,0,y,0,3,.05,.5,w,3);box(T,0,1,.23,3,2,.03,shade(w,.7),3);for(let r=0;r<2;r++)for(let i=0;i<5;i++){if(r===1&&i===2)continue;kitty(D(mul(T,xf(-1.15+i*.57,.1+r*.66,-.02,(R()-.5)*.4)),.62),c1())}sign(mul(T,xf(0,1.52,-.27)),1.1,.4,'kcou');L.shelf=[59.3,22.4];L.rects.push([60.2,20.8,61,24])}
// wardrobes, all wide open. nobody is hiding
for(const[x,z,y]of[[12.6,17,PI/2],[12.6,28.6,PI/2],[61.4,28.5,-PI/2],[23.5,14.5,PI],[40.6,14.5,PI],[49.5,14.5,PI]]){wardrobe(D(xf(x,0,z,y),.66),[.99,.9,.88]);blk(x,z,.6)}
// till, boards, fallen ceiling
box(I,43.5,.5,33.6,2.6,1,.8,DS([.98,.7,.78]),8);rb(I,43.5,1.03,33.6,2.8,.07,1,.03,DS(CRM),3);rb(I,43.1,1.22,33.6,.44,.32,.4,.04,DS(CRM),3);L.rects.push([42.1,33.1,44.9,34.1]);sign(xf(36,3.5,14.03,PI,0,.12),4.6,1.15,'kmain');
for(let i=0;i<26;i++){const x=13+R()*48,z=15+R()*21;box(xf(x,.03+R()*.1,z,R()*6,(R()-.5)*.3,(R()-.5)*.3),0,0,0,.9,.03,.6,[.62,.56,.55],8)}for(let i=0;i<7;i++){const x=16+R()*42,z=16+R()*18,p=[x,4.6,z];hose([p,[x+.1,4,z],[x-.1,3.4,z+.1]],[.02,.02,.02],5,[.1,.1,.1],8);box(xf(x,4.57,z),0,0,0,1.1,.03,1.1,[.05,.04,.05])}
// the little rooms
RM.forEach(([a,b,c,d],i)=>{const cx=(a+c)/2+.5,m=i===0?12.98:i===5?61.98:((a+c)>>1)+1,fx=xf(m,0,14,PI);for(const s of[-1,1])box(fx,s*1.06,1.17,.5,.12,2.34,1.1,DS(CRM));box(fx,0,2.36,.5,2.24,.1,1.1,DS(CRM));box(mul(fx,xf(1,0,-.06,-1.9)),-.98,1.12,0,1.9,2.2,.05,DS([.98,.72,.8]),3);
 if(i===0)for(let j=0;j<6;j++){K.tiny(D(xf(7.6+(j%3)*2,-(j%4)*.08,5.6+(j>>1)*2,PI*(j%2)),.66),c1());blk(7.6+(j%3)*2,5.6+(j>>1)*2,.5)}
 else if(i===1){cl('pile',16.4,6.4,.8,.4,3,.2,0,0,.7);cl('puff',19.6,9,-.2,-.5,4,.07,0,0,.32)}
 else if(i===2){for(let j=0;j<9;j++){const y=j*.7;K.puff(D(xf(26.5+cos(y)*2,0,7.6+sin(y)*2),.66),c1());blk(26.5+cos(y)*2,7.6+sin(y)*2,.32)}for(let j=0;j<5;j++)heart(xf(26.5+(R()-.5)*3,.014,7.6+(R()-.5)*3,R()*6,-PI/2),.16,.01,[.6,.3,.4])}
 else if(i===3){// her own bed. it has been made
 K.canopy(D(ST2(xf(45.5,0,6.4,PI),1.3),1),DS([.9,.6,.7],.8));blk(45.5,6.4,1.35);K.night(D(xf(47.9,0,5.2),.9),true);L.lights.push([47.6,5.8,0,.9,0,0]);for(let j=0;j<7;j++)KT.pic(xf(41.03,1.1+(j%2)*.6,5+j,PI/2),.4,.4)}
 else if(i===4){for(let j=0;j<5;j++){wardrobe(D(xf(51.8+j*1.38,-j*.12,5,PI+(j-2)*.05),.62),[.99,.9,.88]);blk(51.8+j*1.38,5,.6)}}
 else{cl('sofa',62,6.4,.9,.6,5,.18,PI,.2,.8);K.star(D(xf(67.6,0,5),.8),false)}
 lit4(cx,(b+d)/2+.5,3,i===3?.7:.95,i%2,1.2,.45)});
for(const x of[16,26,36,46,57])for(const z of[17,25,33])lit4(x,z,4.6,abs(x-36)<2?1.8:1.35,R()<.35?1:0,1.8,.5);for(let x=11;x<68;x+=9)for(const z of[44,53,63])L.lights.push([x,z,0,1.7,0,0]);for(const[x,z,f]of[[20,52,0],[36,50,1],[51,56,0],[36,63,0],[62,54,0]])lit4(x,z,9,2.1,f,2.4,.6);
oldMore({K,kou,kitty,heart,bow,SQ,D,c1,blk,cl});L.tapeAt=null;LO=0}
const OK={sg:1};
function oldStart(){G.fy=0;E.on=false;HB.on=false;G.torch=true;G.duck=true;L.found2={};try{localStorage.setItem('shift-old',1)}catch{}Object.assign(OK,{bow:0,hy:0,moved:0,t:0,seen:0,gl:0});couOn(65.6,54.5);Q.yaw=-PI/2;L.goal='Look around with Cou';btns();wait(.9,()=>cap('A car park. Indoors. Somebody turned the lights off a long time ago.',3.8));wait(5.4,()=>cap('"…I know that sign."',3))}
const OLDT=[['shelf','"That’s my shelf. Look. There’s a gap, and it’s my size."',5],['r3','"This was her room. She never slept in it. She said shops don’t sleep."',5],['r2','"We used to sit in a circle in here. She’d run round the outside."',4.6],['r4','"Hide and seek. She always checked these last, so somebody could win."',5]];
function oldTick(dt){const x=G.x,z=G.z,say=(q,t,d=4)=>once(q,()=>{cap(t,d);S.meow?.(Q.x,Q.z)}),kd=hypot(x-L.kou[0],z-L.kou[1]);
if(inR(L.out)&&telT<G.t&&!G.down){S0.warp();G.st=1;G.tdo=1;enter(18);return}
oldMoreTick(x,z,say);follow2(dt);if(kd<9){Q.open=0;Q.tilt=mix(Q.tilt||0,.22,min(1,dt))}else Q.tilt=mix(Q.tilt||0,0,min(1,dt));
if(hypot(x-L.fcar[0],z-L.fcar[2])<7)say('fc','"Cars are meant to go down in places like this. Not up."');
if(x>20&&x<52&&z<44&&z>38)say('fr','"It’s backwards. It was always backwards, on this side."');
if(z<36&&z>14){say('in','"The beds are copying themselves into the floor. There used to be one of each."',4.6)}
if(z<13.4)say('dr','"All the doors are open. She never left a door open. Not one."',4.4);
if(hypot(x-L.shelf[0],z-L.shelf[1])<3)say('shelf',OLDT[0][1],5);if(z<13)for(const[k,a,b]of[['r3',41,50],['r2',22,31],['r4',51,58]])if(x>a&&x<b)once(k+'x',()=>wait(1,()=>cap(OLDT.find(q=>q[0]===k)[1],4.8)));
if(kd<6&&!OK.seen){OK.seen=1;S.sting();L.goal='';goal();cap('It’s Kou. She isn’t moving.',3);wait(3.6,()=>cap('"…Kou? It’s me. It’s Cou."',3.4));wait(7.6,()=>cap('"I went to get a pillow. I was only gone a minute."',4));wait(12.2,()=>{if(!OK.bow){cap('"Her bow came off. She hates that. Can you fix it?"',4);L.goal='Put Kou’s bow back';goal();OK.ask=1}})}
if(OK.ask&&!OK.bow&&kd<3.6)G.use={t:'kb',lab:'Put her bow back',f:()=>{OK.bow=1;OK.gl=9;S0.pop(...L.kou,.5);L.goal='';goal();[76,72,69,72,67,64,67,72].forEach((m,i)=>wait(.5+i*.62,()=>{if(ac)for(const q of[1,2.01])tn(mas,1,440*2**((m-69)/12)*q,1.1,.16/q,'sine')}));wait(.6,()=>snd('a music box, under the floor'));wait(6.4,()=>cap('"There. Neat and tidy."',3));wait(10.4,()=>{cap('"She wasn’t being mean, you know. She was playing. Nobody told her it stopped."',5);L.goal='Crawl back out when you are ready';goal()})}};
OK.gl=max(0,OK.gl-dt);
// walk off, look away, and come back
if(OK.bow&&OK.gl<=0&&!OK.moved&&kd>11&&!inView(...L.kou)){OK.moved=1;OK.hy=1}
if(OK.moved===1&&kd<9&&inView(...L.kou)&&los(x,z,...L.kou,0,1)){OK.moved=2;S.sting();cap('Her head was facing the other way before.',3.4);wait(4,()=>cap('"…Let’s go home."',3))}
if((ST.c-=dt)<0){ST.c=9+random()*12;const a=x+(random()-.5)*22,b=z+(random()-.5)*22,r=random();if(r<.4){S.creak(a,b);snd('a bed creaks. There is nobody in it',a,b)}else if(r<.7){S0.squeak(a,b,.5);snd('a squeaky toy, somewhere',a,b)}else{S.thump(a,b,.7);snd('another copy lands',a,b)}}}
function oldProps(){if(L.k===18){if(hypot(G.x-6,G.z-30.5)<30)tinyDraw(xf(TD0.x+.02,0,TD0.z,PI/2),tdA);return}if(L.k!==30)return;const{kou,bow,K}=KOU,t=G.t,f=L.fcar;
if(hypot(f[0]-G.x,f[2]-G.z)<40){car(xf(f[0],f[1]+.22*sin(t*.5),f[2],t*.06+.8,.22+.06*sin(t*.37),.3+.08*sin(t*.29)),[.86,.55,.64],1);for(let i=0;i<5;i++){const u=(t*.7+i*.2)%1;ell(xf(f[0]+cos(i*2.1)*.8,f[1]*(1-u*u),f[2]+sin(i*2.1)*1.2),0,0,0,.016,.04,.016,[.5,.6,.65],10,6,4)}}
if(hypot(L.kou[0]-G.x,L.kou[1]-G.z)<34){kou({mode:'stand',gone:1,x:37.45,z:20.9,yaw:PI/2,base:.72,big:1.12,op:0,hy:OK.hy?OK.sg*1.2:OK.sg*.45,hp:.1,tilt:.12,dk:.5,nobow:!OK.bow,ph:0});if(!OK.bow)bow(xf(36.2,.46,22.3,.4,-1.1),.42);
if(OK.gl>0)for(let i=0;i<9;i+=3){const a=i*.7+.3;K.night(xf(36+sin(a)*2.3,0,21-cos(a)*2.3),true)}}}
