// Kou, and the soft things she sells
const PNK=[.98,.63,.74],PK2=[1,.82,.87],PDK=[.86,.36,.5],CRM=[.99,.93,.9],BOW=[.78,.12,.26],INK=[.07,.02,.04];
const ST=(T,q)=>({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t});
// a flat heart with thickness, facing -z
function heart(T,s,d,c,m=8){const p=[],hn=LO&&s<.12?12:22;for(let i=0;i<hn;i++){const t=i/hn*2*PI;p.push([16*sin(t)**3/17*s,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/17*s])}for(let i=0;i<hn;i++){const a=p[i],b=p[(i+1)%hn];for(const z of[-1,1])quad([ap(T,0,-.1*s,z*d/2*1.5),ap(T,a[0],a[1],z*d/2),ap(T,b[0],b[1],z*d/2),ap(T,0,-.1*s,z*d/2*1.5)],dr(T,0,0,z),c,m,.3+a[0]/s*.3,.5+a[1]/s*.3);const n=nm(dr(T,b[1]-a[1],a[0]-b[0],0)),q=[ap(T,a[0],a[1],-d/2),ap(T,b[0],b[1],-d/2),ap(T,b[0],b[1],d/2),ap(T,a[0],a[1],d/2)],o=n.map(v=>-v);quad(q,o,c,m,.5,.5)}}
function bow(T,s,c=BOW){for(const q of[-1,1]){const W=mul(T,xf(q*.5*s,0,0,q*.12,0,q*.14));ell(W,0,0,0,.44*s,.3*s,.15*s,c,8,14,9);ell(W,-q*.1*s,0,-.05*s,.2*s,.1*s,.13*s,shade(c,.7),8,8,6);for(const[x,y]of[[.12,.1],[-.1,-.13],[.2,-.08],[-.02,.17]])ell(W,x*s*q,y*s,-.125*s,.036*s,.036*s,.035*s,CRM,8,6,4)}ell(T,0,0,-.04*s,.16*s,.19*s,.16*s,shade(c,.86),8,12,8)}
// k.mode: stand, run, sleep, die.  k.op mouth 0..1, k.hy head turn, k.ph stride
function kou(k){const die=k.mode==='die',run=k.mode==='run',sl=k.mode==='sleep',g=k.big||1,T0=xf(k.x,(k.base||0),k.z,k.yaw),T=ST(T0,g),P=(x,y,z)=>ap(T,x,y,z),ph=(k.ph||0)*2*PI,op=k.op||0,dk=k.dk||0,C=shade(PNK,1-dk*.45),C2=shade(PK2,1-dk*.45);let hd;
if(run){const b=.1*sin(ph*2),st=.16*sin(ph);// she runs on all fours, and her face stays level
 hose([P(0,.86-b,.72),P(0,.98-b*.4,.42),P(0,.95+b*.3,.05),P(0,1.03+b,-.32),P(0,1.12+b,-.56)],[.17,.33,.3,.32,.2],14,C,8);ell(mul(T,xf(0,.82,0)),0,0,.02,.22,.18,.46,C2,8,12,7);
 for(const s of[-1,1])for(const f of[0,1]){const a=ph+(f?PI*.9:0)+s*.35,sw=sin(a),up=max(0,cos(a)),z0=f?.5:-.42,h=f?.86-b:1+b,ft=[.24*s,.06+up*.34,z0+sw*(f?.62:.78)-(f?.05:.12)],kn=[.33*s,mix(h,ft[1],.5)+up*.12,mix(z0,ft[2],.5)+(f?-.13:.16)];hose([P(.18*s,h,z0),P(...lp3([.18*s,h,z0],kn,.55)),P(...kn),P(...lp3(kn,ft,.6)),P(...ft)],[.16,.13,.1,.085,.09],9,C,8);ell(T,ft[0],ft[1],ft[2]-.07,.105,.075,.15,C2,8,10,6)}
 hose([P(0,.95,.8),P(.1*sin(ph),1.25,1.15),P(.22*sin(ph+.6),1.6,1.3),P(.26*sin(ph+1.2),1.86,1.16)],[.09,.085,.08,.06],8,C,8);
 hd=mul(T,xf(0,1.5+b*.35,-.82,k.hy||0,.02,st*.35))}
else if(sl){ell(T,0,.5,.1,.62,.46,1.05,C,8,20,12);for(const s of[-1,1])hose([P(.35*s,.42,-.5),P(.42*s,.26,-.86),P(.3*s,.2,-1.1)],[.17,.14,.13],10,C,8);hose([P(.3,.35,1),P(.75,.25,.9),P(.95,.22,.4),P(.85,.22,-.1)],[.12,.11,.1,.08],9,C,8);hd=mul(T,xf(0,.62+.015*sin(G.t*1.2),-1.05,k.hy||0,-.12,.14))}
else{const br=.012*sin(G.t*1.6),lk=k.lean||0;for(const s of[-1,1]){hose([P(.17*s,.7,0),P(.18*s,.36,.01),P(.18*s,.12,-.01)],[.2,.17,.16],12,C,8);ell(T,.18*s,.09,-.08,.165,.1,.24,C2,8,14,8);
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
 if(sl&&!(k.wk>0)){hose([-3,-2,-1,0,1,2,3].map(i=>ap(H,s*.23+i*.03,.03-.028*(1-(i/3)**2),-.425+abs(s*.23+i*.03)*.08)),[.004,.01,.011,.011,.011,.01,.004],5,INK,8)}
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
box(T,0,.55,-.4,1.3,.9,.045,k);box(T,0,1.96,-.4,1.3,.32,.045,k);for(const x of[-.62,0,.62])box(T,x,1.4,-.4,x?.07:.035,.86,.05,k);for(let i=0;i<8;i++)box(mul(T,xf(0,1.05+i*.107,-.4,0,.35)),0,0,0,1.24,.028,.012,shade(k,.95));
for(const s of[-1,1]){heart(mul(T,xf(s*.32,.56,-.435)),.15,.02,PDK);ell(T,s*.08,1.02,-.45,.03,.03,.03,PDK,8,8,5)}bow(mul(T,xf(0,2.16,-.45)),.3,PDK);for(const s of[-1,1])ell(T,s*.6,.02,-.36,.06,.05,.06,PDK,8,8,5)}
// what you are collecting: a little music box heart
function musicBox(T,on){tube(T,.19,.17,0,.07,16,CRM,3);disc(T,.17,.07,16,[1,.86,.9],3);heart(mul(T,xf(0,.33+.03*sin(G.t*2),0,G.t*1.3)),.17,.09,[1,.36,.52],4)}
