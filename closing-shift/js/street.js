// The hidden street (16): six houses you can walk into, linked basements, and a floor inside a wall
LV[16]={N:84,S:5,tint:[.96,.95,.84],strip:9.3};
const fin=()=>L.k>8&&L.k<16;
const HC=[[.74,.7,.56],[.52,.62,.66],[.78,.62,.52],[.6,.66,.52],[.72,.72,.74],[.7,.56,.6]],IC=[[.82,.74,.56],[.66,.74,.68],[.8,.66,.58],[.72,.68,.76],[.78,.76,.66],[.66,.72,.78]];
const KT={
counter(T,w=1,sink=0){box(T,0,.43,.02,w,.86,.58,[.7,.62,.46]);rb(T,0,.88,0,w+.02,.05,.64,.015,[.5,.48,.44],3);for(let x=-w/2+.25;x<w/2;x+=.5){box(T,x,.42,-.28,.44,.66,.025,[.78,.7,.54]);box(T,x+.14,.6,-.3,.1,.02,.02,[.35,.3,.2])}if(sink){box(T,0,.907,-.02,.52,.012,.4,[.2,.2,.21]);hose([ap(T,0,.9,.22),ap(T,0,1.14,.2),ap(T,0,1.14,.02),ap(T,0,1.08,0)],[.018,.016,.015,.014],8,[.7,.7,.7],3)}},
stove(T){box(T,0,.44,0,.72,.88,.62,[.86,.85,.8],10);box(T,0,.4,-.315,.56,.4,.02,[.06,.06,.07]);box(T,0,.68,-.34,.56,.025,.03,[.5,.5,.5]);for(const x of[-.18,.18])for(const z of[-.15,.15])tube(T,.1,.1,.882,.9,14,[.1,.1,.1]),disc(xf(...ap(T,x,.9,z)),.1,0,14,[.12,.12,.12]);box(T,0,1.02,.29,.72,.28,.05,[.86,.85,.8]);for(let i=0;i<4;i++)ell(T,-.24+i*.16,1.03,.255,.028,.028,.02,[.1,.1,.1],3,8,5)},
fridge(T){rb(T,0,.92,0,.78,1.84,.68,.05,[.86,.85,.8],10);box(T,0,1.24,-.345,.76,.015,.01,[.3,.3,.28]);for(const y of[.9,1.5])box(T,.3,y,-.37,.03,.36,.04,[.6,.6,.58])},
toilet(T){rb(T,0,.62,.24,.44,.42,.18,.03,[.88,.87,.84],10);loft(T,[[0,.13,.17,0],[.18,.12,.16,0],[.36,.19,.25,-.06],[.41,.2,.26,-.06]],16,[.88,.87,.84],10);loft(T,[[.41,.2,.26,-.06],[.44,.2,.26,-.06],[.445,.05,.08,-.06]],16,[.8,.78,.72],3)},
tub(T){const w=[.86,.85,.82];rb(T,0,.07,0,1.7,.14,.76,.05,w,10);for(const z of[-.35,.35])rb(T,0,.3,z,1.7,.5,.08,.035,w,10);for(const x of[-.81,.81])rb(T,x,.3,0,.1,.5,.76,.035,w,10);box(T,0,.4,0,1.55,.01,.64,[.09,.08,.05]);hose([ap(T,.8,.55,0),ap(T,.8,.75,0),ap(T,.66,.72,0)],[.02,.02,.018],8,[.6,.6,.6],3)},
basin(T){loft(T,[[0,.11,.1,.05],[.62,.07,.07,.08],[.74,.24,.19,0],[.84,.27,.22,0],[.845,.02,.02,0]],16,[.88,.87,.84],10);rb(T,0,1.5,.2,.5,.62,.03,.012,[.36,.28,.18],3);box(T,0,1.5,.18,.44,.56,.01,[.2,.23,.24])},
upper(T,w=1.6){box(T,0,1.86,.14,w,.66,.34,[.78,.7,.54]);for(let x=-w/2+.27;x<w/2;x+=.53){box(T,x,1.86,-.04,.47,.58,.02,[.84,.76,.6]);box(T,x+.17,1.64,-.06,.02,.1,.02,[.3,.26,.18])}},
shelf(T,h=1.9){const c=[.42,.26,.15];for(const x of[-.48,.48])box(T,x,h/2,0,.04,h,.3,c);box(T,0,h/2,.14,.96,h,.02,shade(c,.8));for(let y=.05;y<h+.01;y+=.46){box(T,0,y,0,.96,.03,.3,c);if(y<h-.2)for(let x=-.42;x<.4;){const w=.03+R()*.04,k=.2+R()*.15;if(R()<.82)box(T,x+w/2,y+.015+k/2,.02,w*.9,k,.2,shade(pick(FB),.7+R()*.5));x+=w}}},
clock(T){const q=mul(T,xf(0,0,0,0,-PI/2));disc(q,.19,.02,20,[.3,.2,.12]);disc(q,.165,.028,20,[.92,.89,.78],10);limb(ap(T,0,0,-.034),ap(T,.05,.09,-.034),.014,[.08,.07,.06]);limb(ap(T,0,0,-.034),ap(T,-.02,-.13,-.034),.01,[.08,.07,.06])},
pic(T,w=.62,h=.46){box(T,0,0,-.015,w,h,.03,[.36,.22,.12]);box(T,0,0,-.034,w-.08,h-.08,.01,[.84,.8,.68]);const a=pick(FB),b=pick(FB);box(T,0,-h*.17,-.041,w-.16,h*.3,.006,a);box(T,0,h*.12,-.041,w-.16,h*.27,.006,shade(b,1.3));const k=R();if(k<.4)stopSign(mul(T,xf((R()-.5)*w*.3,0,-.05)),0,.09);else if(k<.7)ell(T,(R()-.5)*w*.4,h*.12,-.045,.05,.05,.006,[.95,.75,.35],3,12,6);else box(T,(R()-.5)*w*.3,-h*.02,-.047,.12,.1,.004,[.3,.2,.16])},
// seen from inside: curtains, and only more wallpaper behind the glass
win(T,w=1.2,h=1.1){const wh=[.86,.84,.76];box(T,0,0,-.01,w+.18,h+.18,.03,wh);box(T,0,0,-.03,w,h,.012,[.93,.79,.42],4,0,0);for(const q of[0])box(T,q,0,-.045,.05,h,.02,wh);box(T,0,0,-.045,w,.05,.02,wh);box(T,0,-h/2-.08,-.07,w+.24,.04,.14,wh);limb(ap(T,-w/2-.24,h/2+.16,-.1),ap(T,w/2+.24,h/2+.16,-.1),.025,[.5,.38,.2]);const c=pick(FB);for(const s of[-1,1])for(let i=0;i<5;i++)box(T,s*(w/2+.12-i*.075),-.02,-.09-(i%2)*.025,.085,h+.36,.05,shade(c,i%2?.85:1.02),8)},
bush(T,r=.5){for(let i=0;i<5;i++){const a=i*1.26+R();ell(T,cos(a)*r*.5,r*(.5+R()*.25),sin(a)*r*.4,r*.55,r*.5,r*.5,[.2+R()*.06,.3+R()*.08,.14],8,9,6)}},
rug2(T,w=2,d=1.4){const c=pick(FB);box(T,0,.008,0,w,.014,d,shade(c,.8),8);box(T,0,.012,0,w-.24,.014,d-.24,shade(c,1.15),8);box(T,0,.016,0,w-.5,.014,d-.5,shade(c,.7),8)},
bench(T){const c=[.45,.3,.17];for(const z of[-.14,0,.14])box(T,0,.46,z,1.5,.04,.12,c);for(const y of[.66,.82])box(T,0,y,.22,1.5,.1,.03,c);for(const x of[-.6,.6]){box(T,x,.23,0,.06,.46,.4,[.12,.12,.12]);box(T,x,.66,.2,.05,.5,.04,[.12,.12,.12])}}};
// anything you can sit on remembers where the seat is
for(const[k,h,w]of[['chair',.48,0],['arm',.56,0],['sofa',.56,.58],['stool',.55,0],['bed',.58,.5]]){const f=F[k];F[k]=(T,...a)=>{f(T,...a);if(L&&L.seats&&O!==DYN){const q=hypot(...T.u);if(q<1.6&&T.u[1]/q>.94&&abs(T.t[1])<.16)L.seats.push({x:T.t[0],z:T.t[2],yaw:atan2(-T.b[0],T.b[2]),h:h*q+T.t[1],w:w*q,bed:k==='bed',q})}}}
{const f=KT.bench;KT.bench=(T,...a)=>{f(T,...a);if(L.seats)L.seats.push({x:T.t[0],z:T.t[2],yaw:atan2(-T.b[0],T.b[2]),h:.48,w:.5,q:1})}}
// a boxy old sedan
function car(T,c=[.46,.5,.52],lit=1){const k=[.05,.05,.055],g=[.1,.13,.15],ch=[.62,.6,.55];rb(T,0,.52,0,1.72,.44,4.4,.09,c,10);rb(T,0,.76,-1.45,1.62,.14,1.4,.05,c,10);rb(T,0,.76,1.62,1.62,.16,1.05,.05,c,10);rb(T,0,1.36,.22,1.34,.07,1.5,.03,c,10);loft(mul(T,xf(0,.8,.2)),[[0,.8,1.12],[.3,.74,.98],[.55,.66,.78]],4,g,10);rb(T,0,1.06,.2,1.42,.5,1.7,.06,g,10);
for(const x of[-.7,.7])for(const z of[-.62,.2,1.04])limb(ap(T,x,.8,z),ap(T,x*.93,1.36,z*.8+.04),.05,c);for(const z of[-2.2,2.2])rb(T,0,.42,z,1.76,.15,.14,.04,ch,3);box(T,0,.62,-2.21,.9,.18,.02,k);for(const s of[-1,1]){box(T,s*.64,.62,-2.215,.26,.18,.03,lit?[1,.93,.7]:[.4,.4,.36],lit?4:3,lit?1:.5,lit?1:.5);box(T,s*.62,.62,2.215,.32,.16,.03,[.7,.08,.05],lit?4:3,lit?0:.5,lit?0:.5);box(T,s*.865,.7,-.1,.02,.03,1.9,ch);box(T,s*.87,.74,.35,.02,.03,.16,ch);rb(T,s*.96,.92,-.72,.16,.11,.08,.03,c,10)}
for(const x of[-.78,.78])for(const z of[-1.42,1.42]){const w=mul(T,xf(x,.32,z,0,0,PI/2));tube(w,.32,.32,-.1,.1,18,k,8);for(const s of[-1,1]){disc(w,.32,s*.1,18,k,8,s);disc(w,.17,s*.11,14,ch,3,s)}}box(T,0,.55,2.225,.42,.13,.01,[.85,.8,.62])}
// house n: u runs along the street, v runs from the front door to the back. x is the front wall
const hs=n=>L.hs[n],hp=(n,u,v)=>{const h=hs(n);return[h.w?h.x-v:h.x+v,h.z+u]},ht=(n,u,v)=>{const h=hs(n);return[h.w?h.x-1-v:h.x+v,h.z+u]},dy=(n,d)=>{const w=hs(n).w;return d==='f'?(w?PI/2:-PI/2):d==='b'?(w?-PI/2:PI/2):d==='+'?PI:0};
const hloc=(n,x,z)=>{const h=hs(n);return[z-h.z,h.w?h.x-x:x-h.x]};
const p3=(p,y=0)=>[p[0],y,p[1]];
function addDoor(x,z,yaw,c,o={}){L.doors.push({x,z,yaw,c,i:floor(z)*L.N+floor(x),o:0,a:0,...o})}
const lidQ=(x0,z0,x1,z1,y)=>{for(let z=z0;z<z1;z+=5)quad([[x0,y,z],[x1,y,z],[x1,y,min(z1,z+5)],[x0,y,min(z1,z+5)]],[0,-1,0],[1,1,1],2,L.bs?5:0,0)};
const back0=(ax,az,bx,bz,y0,y1,n)=>quad([[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]],n,[1,1,1],0,y1,L.bs||0);
// the outside of a two storey house, UxD metres
function shell(n,U,D,hc,on,num,top){const I=xf(0,0,0),P=(u,v)=>hp(n,u,v),wh=[.86,.84,.76],W=5.6,[xa,za]=P(0,0),[xb,zb]=P(U,D),x0=min(xa,xb),x1=max(xa,xb),z0=min(za,zb),z1=max(za,zb),xc=(x0+x1)/2,zc=(z0+z1)/2,T=(u,y,d='f',v=0)=>xf(...p3(P(u,v),y),dy(n,d)),hw=D/2+.7,sl=.33;
lidQ(x0,z0,x1,z1,top);{const bx=hs(n).w?x0:x1;back0(bx,z0,bx,z1,W,top,[hs(n).w?1:-1,0,0])}
for(const s of[-1,1])box(xf(xc+s*hw/2,W+.02+hw*sl*.5,zc,0,0,-s*sl),0,0,0,hw/cos(sl)+.1,.14,U+1,[.3,.25,.22],8);const gh=floor(D/2*sl/.25);for(let i=0;i<=gh;i++)for(const s of[-1,1])box(I,xc,W+.12+i*.25,zc+s*(U/2-.08),D*(1-i/(gh+1)),.25,.14,shade(hc,.93+R()*.1));
const[cx,cz]=P(U-2.2,D*.62);box(I,cx,W+1.9,cz,.7,1.9,.7,[.45,.24,.18],8);box(I,cx,W+2.88,cz,.84,.12,.84,[.38,.36,.34]);
// corner boards, a band between the floors, gutters
for(const u of[.02,U-.02])box(T(u,W/2),0,0,-.03,.2,W,.1,wh);box(T(U/2,2.86),0,0,-.03,U,.16,.08,wh);box(T(U/2,W-.03),0,0,-.42,U+.8,.12,.14,wh);
// porch
const f=T(4.5,0);for(const s of[-1,1])box(f,s*.56,1.1,-.05,.12,2.2,.12,wh);box(f,0,2.2,-.05,1.24,.14,.14,wh);box(f,0,.05,-.75,2.7,.1,1.5,[.5,.46,.4]);for(const s of[-1,1]){tube(mul(f,xf(s*1.2,0,-1.36)),.075,.06,.1,2.42,10,wh,10);box(f,s*1.2,.16,-1.36,.2,.12,.2,wh);limb(ap(f,s*1.2,.8,-1.36),ap(f,s*1.2,.8,-.02),.05,wh);for(let i=1;i<5;i++)limb(ap(f,s*1.2,.1,-1.36+i*.27),ap(f,s*1.2,.8,-1.36+i*.27),.03,wh)}box(mul(f,xf(0,2.62,-.76,0,.16)),0,0,0,3,.1,1.75,[.32,.27,.24],8);box(f,0,2.46,-1.42,2.7,.12,.1,wh);
{const c=(s)=>P(4.5+s*1.2,-1.36);for(const s of[-1,1]){const[a,b]=c(s);L.circ.push([a,b,.1])}}
sign(mul(f,xf(.82,1.62,-.07)),.22,.22,'n'+num);L.lights.push([...P(4.5,-1.2),0,1.9,0,0]);ell(f,0,2.36,-.5,.09,.1,.09,[1,.9,.65],4,12,8);
// windows, up and down
const win=(u,y,w,lit)=>{const q=T(u,y);box(q,0,0,-.03,w+.2,1.3,.06,wh);box(q,0,0,-.065,w,1.1,.02,lit,4,0,0);box(q,0,0,-.085,.05,1.1,.03,wh);box(q,0,.05,-.085,w,.05,.03,wh);box(q,0,-.68,-.09,w+.32,.07,.18,wh);for(const s of[-1,1]){box(q,s*(w/2-.13),0,-.08,.24,1.1,.012,[.5,.3,.25],8);box(q,s*(w/2+.32),0,-.04,.36,1.26,.05,shade(hc,.55));for(let i=0;i<5;i++)box(q,s*(w/2+.32),-.48+i*.24,-.07,.28,.05,.02,shade(hc,.45))}};
const G1=[1,.82,.48],D1=[.06,.07,.08];win(1.75,1.55,1.05,on);if(U>9)win(7.1,1.55,1.05,on);if(U>12)win(11.4,1.55,1.05,G1);for(const u of U>12?[1.9,5.6,9.4,13.1]:[1.8,5,8.2])win(u,4.25,.95,R()<.45?G1:D1);
for(let i=0;i<4;i++){const u=[1.1,2.4,6.5,8.2][i];if(u<U-.7&&R()<.8){const[x,z]=P(u,-.55);KT.bush(xf(x,0,z,R()*6),.36+R()*.16);L.circ.push([x,z,.34])}}}
const mail=(x,z,y)=>{limb([x,0,z],[x,1.05,z],.07,[.4,.3,.2]);rb(xf(x,1.15,z,y),0,0,0,.24,.22,.46,.05,[.35,.36,.38],3);L.circ.push([x,z,.15])};
// steps up a one tile wide shaft, along the way T faces
const stairUp=T=>{for(let i=0;i<14;i++){box(T,0,.1+i*.19,-.12-i*.262,.98,.2+(i?.0:.0),.3,shade([.5,.35,.2],.92+(i%2)*.1));box(T,0,.05+i*.095,-.12-i*.262,.96,i*.19,.24,[.6,.56,.46])}for(const s of[-1,1])limb(ap(T,s*.44,1,-.1),ap(T,s*.44,3.45,-3.6),.05,[.4,.27,.15])};
// a floor above: corridor, five rooms, five doors, and the top of the stairs
const UPC=[[.7,.62,.48],[.56,.64,.62],[.7,.56,.5],[.62,.58,.68],[.68,.66,.54],[.58,.64,.7],[.66,.6,.4]];
function upstairs(n,ox,oz,sec){const N=L.N,c=UPC[n%7],rm=(a,b,e,f,h=2.45,fs=7,cc=c)=>{room(ox+a,oz+b,ox+e,oz+f,h,7,fs,2);rct(ox+a,oz+b,ox+e,oz+f,i=>L.ic[i]=cc)},put=(f,a,b,y,r,...q)=>{(KT[f]||F[f])(xf(ox+a,0,oz+b,y),...q);if(r)L.circ.push([ox+a,oz+b,r])},lamp=(a,b,i,f=0)=>{L.lights.push([ox+a,oz+b,f,i,0,0]);tube(xf(ox+a,2.36,oz+b),.15,.11,0,.09,12,[1,.92,.7],4);disc(xf(ox+a,2.36,oz+b),.15,0,12,[1,.92,.7],4,-1)};
rm(0,4,14,4);rm(0,0,4,2,2.45,0);rm(6,0,8,2,2.45,1,[.7,.78,.76]);rm(10,0,14,2,2.45,0,IC[(n+2)%6]);rm(0,6,5,7,2.45,7,IC[(n+4)%6]);rm(9,6,14,7,2.45,7,IC[(n+1)%6]);
for(const[a,b]of[[2,3],[7,3],[12,3],[2,5],[12,5]]){rm(a,b,a,b,2.1);addDoor(ox+a+.5,oz+b+.5,b===3?0:PI,[.72,.66,.52],{k:'',up:n})}
rm(7,5,7,7);rct(ox+7,oz+6,ox+7,oz+7,i=>L.Fs[i]=255);L.ups[n]=[ox,oz];{const T=xf(ox+7.5,0,oz+6,PI);for(let i=0;i<9;i++)box(T,0,-.12-i*.2,-.13-i*.26,.98,.2,.28,shade([.5,.35,.2],1-i*.07));box(T,0,-1.3,-2.02,1,2.6,.04,[.16,.14,.12]);for(const s of[-1,1])box(T,s*.5,-1.3,-1,.02,2.6,2,[.4,.37,.3],8)}
lamp(3.2,4.5,.95,R()<.25?1:0);lamp(10.8,4.5,.95,R()<.25?1:0);lamp(2.5,1.4,.95);lamp(7.5,1.4,.9);lamp(12.4,1.4,.95,R()<.3?1:0);lamp(3,7,.8);lamp(11.5,7,.8);
// bedroom, bathroom, child's room
put('bed',.98+.1,1.4,PI/2,.8);put('draw',4.7,.35,PI,.4);put('shelf',4.75,2.5,0,.45,1.7);KT.win(xf(ox+3.2,1.4,oz+.02,PI),.9,.9);put('rug2',3.2,1.6,0,0,1.3,1);
put('toilet',6.4,.45,PI,.3);put('basin',8.55,.5,PI,.3);put('tub',6.5,2.05,PI/2,.0);L.circ.push([ox+6.45,oz+2.1,.5]);
const kf=(f,a,b,y,r,s=.72,...q)=>{const T=xf(ox+a,0,oz+b,y);(KT[f]||F[f])({r:shade(T.r,s),u:shade(T.u,s),b:shade(T.b,s),t:T.t},...q);L.circ.push([ox+a,oz+b,r])};kf('bed',14.2,1.2,-PI/2,.6);kf('draw',10.5,.4,PI,.3);kf('chair',11.4,1.8,2.2,.24);for(let i=0;i<9;i++){const s=.12+R()*.1;rb(xf(ox+10.6+R()*2.6,s/2,oz+.9+R()*1.6,R()*6),0,0,0,s,s,s,.015,pick([[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45]]),3)}
// a study, and a room that is only for sitting
put('table',1,7.55,0,.55);put('chair',1.1,6.9,PI,.28);put('shelf',4.4,7.82,0,.42);put('tlamp',.65,7.55,0,0);
if(sec){put('rug2',11.6,6.9,0,0,3,1.2);tvSet(ox+14.35,oz+7.0,-PI/2);L.tvs[L.tvs.length-1][3]=0;for(let i=0;i<5;i++)put('chair',10.2+(i%2)*1.1,6.4+(i>>1)*.62,PI/2+(R()-.5)*.2,i===4?.0:.24);sign(xf(ox+11.4,1.35,oz+7.97,0),1.7,.85,'note');L.nt=[ox+11.5,oz+7]}else{put('sofa',11.6,7.5,0,.6);put('arm',9.6,6.7,PI/2,.42);put('lamp',14.5,7.6,0,.2,true)}
for(const[a,b,y]of[[1.4,4.02,PI],[5.2,4.98,0],[9.4,4.02,PI],[13.9,4.02,PI],[.02,1.4,-PI/2]])if(R()<.8)KT.pic(xf(ox+a,1.5,oz+b,y));
// every upstairs has them
const sp=[[4.2,4.02,PI],[10.4,4.98,0],[.02,4.5,-PI/2],[14.98,4.5,PI/2],[4.98,1.2,PI/2],[10.02,1.6,-PI/2],[7.4,.02,PI],[.02,6.9,-PI/2],[14.98,7,PI/2],[5.98,6.8,PI/2],[12.6,2.98,0]].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).slice(0,ri(3,5));for(const[,[a,b,y]]of sp)seep(xf(ox+a,1.2+R()*.7,oz+b,y+PI*0),.36+R()*.1);
stopSign(xf(ox+3.6+R()*3,.02,oz+4.5,R()*6,PI/2),0,.32)}
// a stop sign half swallowed by the wall behind T, and what runs out of it
function seep(w,r=.44){const m=mul(w,xf(0,0,0,.5+R()*.35,(R()-.5)*.5,(R()-.5)*1.2));stopSign(m,0,r);for(let i=0;i<5;i++){const a=i*1.26+R();disc(mul(w,xf(cos(a)*.17,sin(a)*.14,-.004-i*.0012,0,-PI/2)),.13+R()*.09,0,18,shade([.34,.1,.07],.86+R()*.2),8)}for(let i=0;i<5;i++){const q=(i-2)*.11+(R()-.5)*.05,l=min(w.t[1]-.25,.35+R()*.75);limb(ap(w,q,-.08,-.004),ap(w,q+(R()-.5)*.03,-.15-l,-.004),.016+R()*.012,[.36,.09,.06])}}

function streetBuild(){LO=1;try{street0()}finally{LO=0}}
function street0(){const N=L.N,I=xf(0,0,0),Hc=9.4;L.doors=[];L.taps=[];L.W=new Float32Array(N*N);L.hc=[];L.ic=[];L.ups=[];L.sec=ri(0,5);L.goal='';L.hs=[0,1,2,3,4,5].map(n=>({w:n<3,x:n<3?24:40,z:3+(n%3)*19}));L.hs.push({w:false,x:68,z:47});
room(6,2,57,60,Hc,0,4,0);rct(24,2,27,60,i=>L.Fs[i]=6);rct(36,2,39,60,i=>L.Fs[i]=6);rct(6,2,23,60,i=>L.Fs[i]=6);rct(40,2,57,60,i=>L.Fs[i]=6);L.start=[32,58.6,0];
// the cave of grass under the street, for one more house
room(64,43,81,70,Hc,0,6,0);rct(64,43,66,70,i=>L.Fs[i]=4);
const mute=[0,1,2,3,4,5,6].map(()=>R()<.42);if(mute.slice(0,6).every(v=>v))mute[ri(0,5)]=false;if(!mute.slice(0,6).some(v=>v))mute[ri(0,5)]=true;
for(let n=0;n<7;n++){const odd=n===6,P=(u,v)=>hp(n,u,v),til=(u0,v0,u1,v1,f)=>{for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const[x,z]=ht(n,u,v);f(z*N+x)}},at=(u,v,d,y=0)=>xf(...p3(P(u,v),y),dy(n,d)),
 put=(f,u,v,d,r,...a)=>{let T=at(u,v,d);if(odd&&R()<.4)T=mul(xf(T.t[0]+(R()-.5)*.8,R()<.5?-.28:.1,T.t[2]+(R()-.5)*.8,(R()-.5)*.7,(R()-.5)*.5,(R()-.5)*.4),{...T,t:[0,0,0]});(KT[f]||F[f])(T,...a);if(r)L.circ.push([T.t[0],T.t[2],r])},hc=odd?[.5,.46,.36]:HC[n],ic=odd?[.8,.7,.4]:IC[n],sec=n===L.sec;
 til(0,0,14,13,i=>{L.T[i]=1;L.W[i]=5.6;L.hc[i]=hc});const rm=(u0,v0,u1,v1,h,fs,c=ic,st=7)=>til(u0,v0,u1,v1,i=>{L.T[i]=0;L.H[i]=h;L.St[i]=st;L.Fs[i]=fs;L.Cs[i]=2;L.ic[i]=c});
 rm(1,1,7,5,2.6,3);rm(9,1,13,5,2.6,1,[.8,.78,.64]);rm(8,2,8,3,2.2,1);rm(6,6,6,6,2.2,7);rm(1,7,13,7,2.6,7);rm(1,9,5,12,2.6,0);rm(9,9,10,12,2.6,1,[.66,.76,.74]);rm(12,9,13,12,2.6,255,[.5,.48,.42]);rm(7,9,7,12,5.2,7,shade(ic,.92));
 if(sec)rm(6,9,6,9,2.1,2,[.5,.4,.3],3);else rm(7,8,7,8,2.45,7);
 for(const[u,v,d,c,k]of[[4,0,'f',[.4,.14,.1],'front'],[3,8,'f',[.72,.66,.52],''],[9,8,'f',[.72,.66,.52],''],[12,8,'f',[.42,.32,.2],'base']]){rm(u,v,u,v,2.1,7);const[x,z]=ht(n,u,v);addDoor(x+.5,z+.5,dy(n,d),c,{k,n})}
 shell(n,15,14,hc,mute[n]?[.75,.62,.36]:[.25,.35,.9],n+1,Hc);{const[x,z]=P(7,-3.1);mail(x,z,dy(n,'f'))}
 // living room
 KT.rug2(at(3.3,4.2,'f'),2.6,1.9);const[tx,tz]=P(1.75,4.5);tvSet(tx,tz,dy(n,'+'));L.tvs[L.tvs.length-1][3]=mute[n]?1:0;put('sofa',4.75,4.5,'-',.8);put('low',3.3,4.5,'-',.45);put('lamp',1.4,5.7,'f',.2,true);put('shelf',1.6,1.25,'b',.42);put('arm',7.35,1.7,'-',.45);put('tlamp',1.25,2.6,'+',0);KT.win(at(2.9,1.02,'b',1.5));KT.win(at(6.3,1.02,'b',1.5),.9);KT.pic(at(1.02,4.5,'+',1.9),1,.6);KT.pic(at(3.4,5.98,'f',1.6));KT.clock(at(7.98,4.6,'-',1.9));
 // kitchen
 put('counter',13.6,2.2,'-',.45,1.5,1);put('stove',13.6,3.5,'-',.45);put('fridge',13.5,5.3,'-',.5);put('counter',10.8,1.45,'b',.4,1.6);KT.upper(at(10.8,1.2,'b'),1.6);KT.upper(at(13.8,2.2,'-'),1.5);put('table',10.9,4.3,'f',.62);for(const s of[-1,1])put('chair',10.9+s*.95,4.3,s>0?'-':'+',.28);KT.clock(at(9.4,5.98,'f',1.9));
 // hall
 put('draw',2.2,7.75,'f',.3);KT.pic(at(5.2,7.98,'f',1.6));KT.pic(at(11,7.02,'b',1.6));put('chair',1.45,7.4,'+',.28);
 // bedroom and bathroom
 put('bed',2.7,11.75,'f',.95);put('draw',4.7,12.6,'f',.42);KT.rug2(at(3.6,10.3,'f'),1.5,.9);KT.pic(at(1.02,11,'+',1.6));put('tub',10,12.45,'f',.62);put('toilet',10.6,10.9,'-',.32);put('basin',10.55,9.6,'-',.3);
 for(const[u,v,i]of[[4,2.6,1.35],[4,4.8,.9],[11.4,3,1.4],[4,7.5,.8],[10.5,7.5,.8],[3.4,10.6,1.1],[10,10.6,1.05],[13,9.6,.4],[7.5,11.6,.8]]){const[x,z]=P(u,v);L.lights.push([x,z,R()<.13||odd&&R()<.5?1:0,i,0,0]);if(v!==9.6&&v!==4.8&&v!==11.6){tube(xf(x,2.5,z),.16,.12,0,.1,14,[1,.95,.78],4);disc(xf(x,2.5,z),.16,0,14,[1,.95,.78],4,-1)}}
 // stairs down, and stairs up
 const st=at(13,9,'b');for(let i=0;i<13;i++)box(st,0,-.1-i*.2,-.45-i*.27,2,.2,.3,shade([.45,.33,.2],1-i*.045));for(const s of[-1,1]){box(st,s*1.01,-1.35,-2,.04,2.72,4.1,[.36,.34,.28],8);limb(ap(st,s*.93,.95,-.2),ap(st,s*.93,-1.5,-3.75),.05,[.4,.28,.16])}box(st,0,-1.4,-4.02,2,2.8,.04,[.3,.27,.16],8);box(st,0,-.02,-.12,2,.04,.36,[.45,.33,.2]);
 stairUp(at(7.5,9.05,'b'));KT.pic(at(7.02,10.6,'+',2.9),.44,.36);
 if(sec){for(let i=0;i<8;i++){const s=i%2,[x,z]=P(5.97,s?9.98:9.02),k=(P(0,1)[0]>P(0,0)[0]?1:-1)*(s?-1:1);spike([x,.2+i*.25,z],[x+k*(.12+R()*.16),.26+i*.25,z],.06,shade(ic,.8),8)}L.crack=P(6.5,9.5)}
 // stop signs growing through the walls, one to three on each ground floor
 const sp=[[6.9,1.0,1.5,'b'],[1.0,2.6,1.7,'+'],[9.7,.99,1.8,'b'],[4.4,8.99,1.7,'b'],[3.6,12.98,1.9,'f'],[10.98,12,1.6,'-'],[4.4,7.02,1.6,'b'],[13.98,4.4,1.9,'-']].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).slice(0,ri(1,3));for(const[,[u,v,y,d]]of sp)seep(at(u,v,d,y),.42+R()*.1);
 upstairs(n,...(odd?[66,74]:[6+17*(n%3),n<3?65:75]),sec)}
// road, kerbs, a dead end and the way back
for(let z=4;z<60;z+=2.8)box(I,32,.008,z,.14,.008,1.4,[.8,.62,.16]);for(const x of[27.8,36.2])box(I,x,.06,31.5,.9,.12,58.6,[.56,.55,.52]);for(let n=0;n<6;n++){const[x,z]=hp(n,4.5,-2.6);box(I,x,.012,z,2.4,.02,1.3,[.52,.5,.47]);for(const s of[0,1]){const a=hp(n,s?14.6:.4,-3.3),b=hp(n,s?9.6:2.6,-3.3);for(let i=0;i<=8;i++){const z1=mix(a[1],b[1],i/8);box(I,a[0],.36,z1,.05,.72,.1,[.82,.8,.72]);}for(const y of[.25,.55])limb([a[0],y,a[1]],[b[0],y,b[1]],.05,[.82,.8,.72]);L.rects.push([a[0]-.05,min(a[1],b[1]),a[0]+.05,max(a[1],b[1])])}}
for(const[x,z,f]of[[32,56,0],[32,48,0],[32,40,1],[32,32,0],[32,24,0],[32,16,1],[32,8,0],[14,58,2],[50,21,1],[14,21,0]])if(f<2)lit4(x,z,Hc,3,f,3.6,.6);
for(const[x,z,a]of[[27.2,57,.2],[36.9,44.6,-.3],[27.1,20.6,.1],[36.8,6.4,-.2]]){stopSign(xf(x,2.1,z,PI+a,0,.1),2.12,.4);L.circ.push([x,z,.1])}for(const z of[52,36,12])pole(36.6,z,-1);
sign(xf(28.6,2.5,55.4,PI),1.7,.42,'lane');limb([28.6,0,55.43],[28.6,2.7,55.43],.06,[.4,.42,.4]);L.circ.push([28.6,55.4,.12]);F.sofa(xf(32,0,3.4,PI));L.circ.push([32,3.4,.8]);{KT.bench(xf(27.9,0,40,PI/2));L.circ.push([27.9,40,.5])}
room(31,61,32,62,2.2,7,7,2);L.T[62*N+31]=L.T[62*N+32]=0;L.ic[61*N+31]=L.ic[61*N+32]=L.ic[62*N+31]=L.ic[62*N+32]=[.6,.5,.3];L.T[61*N+32]=L.T[62*N+32]=1;addDoor(31.5,61.5,PI,[.4,.14,.1],{k:'out'});for(const s of[-1,1])box(I,31.5+s*.56,1.1,60.97,.12,2.2,.1,[.86,.84,.76]);box(I,31.5,2.24,60.97,1.24,.12,.1,[.86,.84,.76]);
// the basement they all share: yellow rooms
const save=L.T.slice();for(let q=0;q<40;q++){L.T.set(save);room(64,3,81,41,2.7,0,0,0);for(let i=0;i<20;i++){const h=R()<.5,l=ri(3,7),x=ri(66,79),z=ri(5,38);for(let j=0;j<l;j++){const X=x+(h?j:0),Z=z+(h?0:j);if(X<81&&Z<40&&X>65)L.T[Z*N+X]=1}}const m=new Int16Array(N*N);let ok=1;bfs(64.5,7.5,m);for(let n=0;n<6;n++)if(m[(7+n*6)*N+64]<0)ok=0;let c=0;for(let i=0;i<42*N;i++)if(m[i]>=0)c++;if(ok&&c>330){for(let z=3;z<=41;z++)for(let x=64;x<=81;x++)if(m[z*N+x]<0)L.T[z*N+x]=1;break}}
for(let z=5;z<41;z+=3)for(let x=66;x<81;x+=3)if(!L.T[z*N+x]){const f=R()<.24?2:R()<.2?1:0;if(f<2)lit4(x+.5,z+.5,2.7,1,f,.96,.46)}
for(let n=0;n<6;n++){const z=7+n*6;room(63,z,63,z,2.1,7,2,2);room(62,z,62,z,2.1,7,2,2);L.ic[z*N+63]=L.ic[z*N+62]=[.4,.36,.26];addDoor(63.5,z+.5,PI/2,[.42,.32,.2],{k:'stairs',n});sign(xf(64.03,2.36,z+.5,PI/2),.34,.34,'n'+(n+1));for(const s of[-1,1])box(I,64.02,1.05,z+.5+s*.56,.08,2.1,.1,[.7,.66,.5])}
stopSign(xf(72,.4,20.4,.4,.2,.3),0,.45);
// through the far wall of the yellow rooms: grass, and one more house
room(64,42,66,42,2.7,0,0,0);sign(xf(65.5,2.45,41.97,0),1,.25,'lane');lit4(65.5,41,2.7,1,1,.96,.46);
for(const[x,z,f]of[[66,46,1],[66,55,0],[74,66,0]])lit4(x,z,Hc,3,f,2.6,.6);pole(64.5,58,1);for(const[x,z]of[[72,45],[78,65],[70,68],[65,68]])KT.bush(xf(x,0,z),.6);for(let i=0;i<5;i++){const x=65+R()*15,z=63+R()*6;stopSign(xf(x,2.1,z,R()*6,0,(R()-.5)*.6),2.12,.4);L.circ.push([x,z,.1])}F.sofa(xf(75,-.3,44.6,PI,.2,.15));L.circ.push([75,44.6,.8]);
L.houses=1}
function pole(x,z,s){const q=.32;limb([x,0,z],[x,4.4,z],.1,[.3,q,q]);limb([x,4.4,z],[x+s*1.4,4.55,z],.07,[.3,q,q]);rb(xf(0,0,0),x+s*1.6,4.46,z,.6,.12,.24,.04,[1,.85,.55],4);L.lights.push([x+s*1.6,z,0,1.6,0,0]);L.circ.push([x,z,.12])}

/* ---------- doors you tap ---------- */
const dT=d=>xf(d.x,0,d.z,d.yaw),dM=d=>mul(dT(d),xf(-.48,0,0,d.a*1.72));
function doorsDraw(){for(const d of L.doors){{const e=hypot(d.x-G.x,d.z-G.z);if(e>(d.k===''||d.k==='base'?11:26)||e>3&&(d.x-G.x)*sin(G.yaw)-(d.z-G.z)*cos(G.yaw)<-1||(d.up!=null)&&e>9)continue}const m=dM(d),c=d.c,c2=shade(c,.78),fr=d.k==='front'||d.k==='out';rb(m,.48,1.04,0,.95,2.06,.055,.012,c,3);for(const s of[-1,1]){for(const[y,h]of fr?[[.5,.6],[1.18,.52]]:[[.52,.7],[1.42,.8]])for(const x of[.27,.69])rb(m,x,y,s*.029,.3,h,.014,.006,c2,3);ell(m,.88,1,s*.075,.035,.035,.035,[.82,.66,.28],3,12,8);tube(mul(m,xf(.88,1,s*.045,0,PI/2)),.03,.03,-.018,.018,10,[.6,.48,.2])}if(fr)for(const x of[.22,.48,.74])box(m,x,1.7,0,.18,.3,.062,[.95,.8,.45],4,0,0)}}
function setDoor(i,o,quiet){const d=L.doors?.[i];if(!d||d.o===o)return;d.o=o;if(o)L.T[d.i]=0;if(!quiet){o?S.creak(d.x,d.z,1.5):S.thump(d.x,d.z,.7);snd(o?'a door opens':'a door shuts',d.x,d.z)}for(const p of[Q,E])p.rt=0}
function doorTick(dt){L.doors.forEach(d=>{d.a+=clamp(d.o-d.a,-dt*2.2,dt*2.2);if(!d.o&&d.a<.05){const near=[[G.x,G.z],...[...NET.P.values()].map(p=>[p.x,p.z]),Q.on?[Q.x,Q.z]:[-9,0]].some(([x,z])=>floor(z)*L.N+floor(x)===d.i);if(near)d.o=1;else L.T[d.i]=1}})}
// screen tap (or a click / E on a computer) to the nearest door or ladder under the finger
function tapAt(sx,sy){const c=G.cam;if(!c||!L||!L.doors&&!L.seats||!live()||G.mode!=='play'||G.down)return false;const W=cv.clientWidth,H=cv.clientHeight,pr=p=>{const d=[p[0]-c.e[0],p[1]-c.e[1],p[2]-c.e[2]],w=-(d[0]*c.D.b[0]+d[1]*c.D.b[1]+d[2]*c.D.b[2]);const q=max(w,.12);return[((d[0]*c.D.r[0]+d[1]*c.D.r[1]+d[2]*c.D.r[2])*c.px/q+1)/2*W,(1-(d[0]*c.D.u[0]+d[1]*c.D.u[1]+d[2]*c.D.u[2])*c.py/q)/2*H,w]};
let best=null,bd=3.3;const tryBox=(pts,x,z,f)=>{const q=pts.map(pr);if(q.every(p=>p[2]<.12))return;const a=q.filter(p=>p[2]>=.12),d=hypot(x-G.x,z-G.z);if(d>=bd)return;if(sx<min(...a.map(p=>p[0]))-22||sx>max(...a.map(p=>p[0]))+22||sy<min(...a.map(p=>p[1]))-22||sy>max(...a.map(p=>p[1]))+22)return;const n=max(.01,d),k=max(0,1-.8/n);if(!los(G.x,G.z,mix(G.x,x,k),mix(G.z,z,k),0,1))return;bd=d;best=f};
(L.doors||[]).forEach((d,i)=>{if(hypot(d.x-G.x,d.z-G.z)>4)return;const m=dM(d);tryBox([ap(m,0,.03,0),ap(m,.96,.03,0),ap(m,.96,2.07,0),ap(m,0,2.07,0),ap(m,.48,1,0)],d.x,d.z,()=>useDoor(i))});if(TH.own.length&&!VP){const v=nearTV();if(v&&!best){const g=v[4]||1,T=xf(v[0],1.0*g,v[1],v[2]);bd=99;tryBox([ap(T,-.5*g,-.4*g,-.25*g),ap(T,.5*g,-.4*g,-.25*g),ap(T,.5*g,.4*g,-.25*g),ap(T,-.5*g,.4*g,-.25*g)],v[0],v[1],()=>tapePlay(v))}}if(!best&&!G.sit){bd=2.3;for(const t of L.seats||[])if(hypot(t.x-G.x,t.z-G.z)<2.3){const T=xf(t.x,0,t.z,t.yaw),w=.3+t.w;tryBox([ap(T,-w,.1,.3),ap(T,w,.1,.3),ap(T,-w,.9,.3),ap(T,w,.9,.3),ap(T,-w,.3,-.3),ap(T,w,.3,-.3)],t.x,t.z,()=>sitOn(t))}}
if(best)best();return!!best}
function useDoor(i){const d=L.doors[i],o=d.o?0:1;setDoor(i,o);cast({t:'dr',sd:NET.sd,i,o})}
/* ---------- moving between floors ---------- */
let telT=0;function tele(x,z,yaw,fy=0){if(telT>G.t)return;telT=G.t+.6;G.sit=G.deck=G.ride=null;G.x=x;G.z=z;G.yaw=G.ty=yaw;G.fy=fy;const f=$('fade');f.style.transition='none';f.style.opacity=1;setTimeout(()=>{f.style.transition='';f.style.opacity=0},130);if(Q.on){Q.x=x;Q.z=z;Q.map=null}}
const couOn=(x,z)=>Object.assign(Q,{on:true,odd:0,skin:'cou',x,z,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,wave:0,band:0,gun:0,aim:0,fall:0,gait:0});
function follow2(dt){if(!Q.on)return;const d=stroll(Q,G.x,G.z,G.noise>10?4.2:2.6,dt,1.7);
 // if he is stuck out of sight, he catches up behind you
 ST.lost=d>2.4&&!los(Q.x,Q.z,G.x,G.z,0,1)?(ST.lost||0)+dt:0;if(ST.lost>4){const x=G.x-sin(G.yaw)*.8,z=G.z+cos(G.yaw)*.8;if(!solid(floor(x),floor(z),false)){Q.x=x;Q.z=z;collide(Q,.24);Q.map=null;ST.lost=0}}}
/* ---------- sitting ---------- */
function sitOn(t){if(G.sit||G.down||!live())return;if(G.duck){G.duck=false;btns()}const dx=G.x-t.x,dz=G.z-t.z,s=clamp(dx*cos(t.yaw)+dz*sin(t.yaw),-t.w,t.w),f=t.bed?.0:.04;G.sit={x:t.x+cos(t.yaw)*s+sin(t.yaw)*f,z:t.z+sin(t.yaw)*s-cos(t.yaw)*f,y:t.h+.62,px:G.x,pz:G.z,t:G.t};G.yaw=G.ty+atan2(sin(t.yaw-G.ty),cos(t.yaw-G.ty));G.jy=0;S0.creak(G.x,G.z,.5);if(!G.sat){G.sat=1;cap('Move to stand up.',2.4)}}
function standUp(){const s=G.sit;if(!s)return;G.sit=null;G.x=s.px;G.z=s.pz;S0.creak(G.x,G.z,.3)}
function streetStart(){G.fy=0;const m=G.sv4;ST.met=!!(m&&m.met);if(ST.met)couOn(33,58.8);else Q.on=false;E.on=false;G.torch=true;for(const d of L.doors)L.T[d.i]=1;if(G.back16){G.back16=0;const[x,z]=hp(6,13,11.6);G.x=x;G.z=z;G.yaw=G.ty=dy(6,'f');if(ST.met){Q.x=x;Q.z=z}ST.h.bk=1;telT=G.t+.6}L.goal='Tap a door to open it';try{localStorage.setItem('shift-street',1)}catch{}}
function streetTick(dt){doorTick(dt);G.fy=0;
follow2(dt);
for(let n=0;n<7;n++){const[u,v]=hloc(n,G.x,G.z);if(u<-.5||u>15||v<-1||v>14)continue;once('h'+n,()=>{const c=Object.keys(ST.h).filter(k=>/^h\d/.test(k)).length;L.goal=c<7?'Houses seen '+c+(n===6||ST.h.h6?'/7':'/6'):'Seven houses. Six numbers on the street';goal();if(n===6)cap(ST.met?'"Seven? There were six."':'Number seven. There were only six.',3.2);else if(c===6)cap('Every house is the same house.',3.2)});
 if(v>1&&v<6&&u<8)once('in',()=>cap(ST.met?'"Shoes off? No? Okay."':'Somebody just left. The TV is still warm.',3));
 if(u>=12&&v>=9){const p=clamp((v-9.15)/3.5);G.fy=-2.45*p;if(p>.9){if(n===6){if(telT<=G.t&&!ST.gone){ST.gone=1;enter(18)}return}once('dn',()=>cap('The basement is... oh.',3));tele(65.1,7.5+n*6,PI/2)}}
 if(u>=7&&u<8&&v>=9){const p=clamp((v-9.1)/3.4);G.fy=2.6*p;if(p>.93){const[ox,oz]=L.ups[n];tele(ox+7.5,oz+5.45,0);once('up',()=>cap(ST.met?'"Upstairs. Fancy."':'It goes up. Of course it goes up.',3))}}
 if(n===L.sec&&v>8&&u<5.6){once('scr',()=>{S.creak(...L.crack);snd('scratching inside the wall',...L.crack);cap(ST.met?'"No stairs in this one. But listen. The wall."':'No stairs in this one. Something is behind the bedroom wall.',3.4)})}}
for(let n=0;n<7;n++){const[ox,oz]=L.ups[n],a=G.x-ox,b=G.z-oz;if(a<0||a>15||b<0||b>8)continue;once('u'+n,()=>{S.thump(ox+12,oz+1,.6);snd('something above you. there is nothing above you',ox+12,oz+1)});if(a>7&&a<8&&b>5.7){const p=clamp((b-5.75)/1.75);G.fy=-1.9*p;if(p>.9){const[x,z]=hp(n,7.5,12.0);tele(x,z,dy(n,'f'),2.2)}}}
for(let n=0;n<6;n++)if(G.x<63.15&&G.x>61&&abs(G.z-(7.5+n*6))<.6){const[x,z]=hp(n,13,12.05);tele(x,z,dy(n,'f'),-2.0)}
if(G.x>66&&G.z<41&&G.z>2)once('ba',()=>cap(ST.met?'"They all share a basement. That’s... efficient."':'All six houses share one basement.',3.4));
if(L.nt&&hypot(G.x-L.nt[0],G.z-L.nt[1])<2.6)once('nt',()=>cap(ST.met?'"Who are the chairs for?"':'Five chairs. All facing the television.',3));
if(G.x>64&&G.z>42.5&&G.z<71)once('cv',()=>{S.sting();cap(ST.met?'"Grass? Down here?"':'There is a yard down here. And a house.',3.4)});
if(G.z>62&&G.z<63.5&&G.x>30&&G.x<33.5){enter(4);return}
if((ST.c-=dt)<0){ST.c=9+random()*12;const x=G.x+(random()-.5)*16,z=G.z+(random()-.5)*16,r=random();if(r<.4){S.creak(x,z,.8);snd('floorboards',x,z)}else if(r<.7){S.thump(x,z,.6);snd('something settles in the walls',x,z)}}}
