// World: furniture, the store, the maze, its crawl spaces, baked light
const WD=[[.5,.3,.16],[.62,.4,.22],[.4,.23,.12],[.68,.48,.28]],FB=[[.7,.56,.34],[.3,.48,.42],[.55,.27,.2],[.45,.4,.36],[.34,.36,.5],[.6,.42,.2]];
const F={
chair(T,c=pick(WD)){rb(T,0,.45,0,.44,.05,.42,.02,c,3);for(const x of[-.19,.19]){box(T,x,.22,-.18,.04,.44,.04,c);box(T,x,.5,.18,.04,1,.04,c)}for(const y of[.62,.76,.92])box(T,0,y,.18,.36,.07,.025,c);box(T,0,.2,-.18,.36,.03,.03,c);box(T,0,.16,.18,.36,.03,.03,c)},
arm(T,c=pick(FB)){rb(T,0,.26,.02,.9,.34,.82,.07,c);rb(T,0,.68,.34,.74,.74,.24,.11,c);rb(T,0,.9,.25,.62,.26,.18,.09,shade(c,1.06));for(const x of[-.4,.4])rb(T,x,.42,-.02,.22,.48,.84,.1,c);rb(T,0,.47,-.09,.56,.17,.64,.08,shade(c,1.1));for(const x of[-.36,.36])for(const z of[-.32,.32])box(T,x,.05,z,.06,.1,.06,[.2,.12,.07])},
sofa(T,c=pick(FB)){rb(T,0,.25,.02,2.05,.32,.86,.07,c);for(const x of[-.56,0,.56]){rb(T,x,.66,.3,.56,.6,.26,.11,c);rb(T,x,.47,-.08,.56,.18,.66,.08,shade(c,1.1))}for(const x of[-.95,.95])rb(T,x,.42,0,.24,.5,.88,.11,c);for(const x of[-.9,.9])box(T,x,.05,-.34,.07,.1,.07,[.2,.12,.07])},
bed(T,c=pick(FB)){const w=pick(WD);rb(T,0,.62,1.05,1.7,1.24,.09,.03,w,3);box(T,0,.2,0,1.6,.2,2,w);rb(T,0,.43,0,1.56,.28,1.98,.1,[.82,.78,.68]);rb(T,0,.5,-.28,1.64,.2,1.44,.08,c);for(const x of[-.38,.38])rb(T,x,.63,.74,.66,.16,.4,.08,[.88,.84,.74])},
cab(T,c=pick(WD)){box(T,0,.62,.17,.8,1.24,.03,c);for(const x of[-.4,.4])box(T,x,.62,0,.04,1.24,.38,c);for(const y of[.03,.42,.82,1.22])box(T,0,y,0,.8,.04,.38,c);for(let i=0;i<5;i++)if(R()<.7)box(T,-.3+i*.07,.55,.02,.05,.2+R()*.05,.18,pick(FB))},
draw(T,c=pick(WD)){box(T,0,.42,0,.8,.84,.46,c);rb(T,0,.85,-.01,.86,.05,.52,.02,c,3);for(const y of[.2,.45,.69]){box(T,0,y,-.24,.72,.2,.03,shade(c,1.15));box(T,0,y,-.265,.14,.03,.03,[.25,.2,.12])}},
tv(T){rb(T,0,.27,.04,.66,.52,.5,.05,[.15,.13,.12],3);rb(T,-.05,.29,-.2,.46,.38,.06,.05,[.18,.23,.22],3);box(T,.25,.29,-.22,.07,.36,.02,[.3,.28,.24])},
table(T,c=pick(WD)){rb(T,0,.73,0,1.2,.06,.7,.03,c,3);for(const x of[-.52,.52])for(const z of[-.27,.27])box(T,x,.36,z,.06,.72,.06,c)},
low(T,c=pick(WD)){rb(T,0,.4,0,1.1,.06,.55,.03,c,3);box(T,0,.14,0,1,.03,.45,c);for(const x of[-.48,.48])for(const z of[-.2,.2])box(T,x,.2,z,.05,.4,.05,c)},
lamp(T,on){tube(T,.17,.15,0,.04,14,[.3,.24,.14]);disc(T,.15,.04,14,[.3,.24,.14]);tube(T,.016,.016,.04,1.4,6,[.4,.32,.18]);tube(T,.25,.14,1.33,1.66,16,on?[1,.8,.48]:[.78,.69,.5],on?4:8);tube(T,.24,.13,1.33,1.66,16,on?[1,.9,.65]:[.5,.42,.3],on?4:8,true)},
tlamp(T,on){ell(T,0,.14,0,.1,.14,.1,pick(FB),3,10,6);tube(T,.02,.02,.26,.36,6,[.4,.32,.18]);tube(T,.2,.11,.32,.56,14,on?[1,.8,.48]:[.78,.69,.5],on?4:8);tube(T,.19,.1,.32,.56,14,on?[1,.9,.65]:[.5,.42,.3],on?4:8,true)},
crate(T){const c=[.62,.46,.28];box(T,0,.36,0,.9,.72,.7,c);for(const x of[-.4,0,.4])box(T,x,.36,0,.08,.74,.73,shade(c,.82));for(const y of[.06,.66])box(T,0,y,0,.93,.09,.74,shade(c,.9))},
cart(T){const c=[.6,.46,.3];rb(T,0,.25,0,.6,.5,.5,.01,c,8);box(T,0,.505,0,.08,.006,.5,[.78,.66,.42])},
rug(T,c=pick(FB)){tube(T,.12,.12,0,2,14,c,8);disc(T,.12,2,14,shade(c,.6),8)},
stool(T){tube(T,.17,.17,.48,.54,14,[.45,.3,.18]);disc(T,.17,.54,14,[.5,.34,.2]);for(let i=0;i<4;i++){const a=i*PI/2+.4;limb(ap(T,cos(a)*.12,.48,sin(a)*.12),ap(T,cos(a)*.19,0,sin(a)*.19),.03,[.4,.26,.15])}}};
function pile(x,z){const y=R()*6,at=(dx,h,dz,a=R()*6,p=0,r=0)=>mul(xf(x,0,z,y),xf(dx,h,dz,a,p,r));
F.crate(at(.25,0,.1,.1));F.arm(at(-.4,0,-.35,.3));pick([F.draw,F.cab])(at(.45,0,.55,PI));F.cab(at(-.45,0,.5,PI/2));pick([F.tv,F.draw])(at(.3,.73,0));F.chair(at(-.35,.85,-.2,R()*6,PI*.9,.3));F.chair(at(-.5,1.2,.5,R()*6,.4));F.chair(at(.45,1.2,.3,R()*6,-.9,.5));if(R()<.7)F.table(at(0,1.05,.15,R()*6,.35,.25));if(R()<.5)F.lamp(at(.1,1.1,.1,R()*6,.5,.3));if(R()<.7)F.chair(at(-.85,0,-.05,R()*6,1.55))}

// exact on every phone, so everyone in a co-op game builds the same maze
const hyp=(x,y)=>sqrt(x*x+y*y);
let L=null;
const LV=[{N:44,S:8,tint:[1,.98,.88],strip:3.7},{N:84,S:5,tint:[1,.93,.7],strip:2.69,br:4,on:.7,spd:3.35},{N:44,S:8,tint:[1,.95,.78],strip:3.7,br:0,spd:4.2}];
LV[3]={...LV[1],tint:[.9,.95,.76]}; // the sub floor: the same maze, built from the same seed, with nothing in it
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
const tile=(x,z)=>{x=floor(x);z=floor(z);return x<0||z<0||x>=L.N||z>=L.N?1:L.T[z*L.N+x]};
const hgt=(x,z)=>{x=floor(x);z=floor(z);return x<0||z<0||x>=L.N||z>=L.N?0:L.H[z*L.N+x]};
function los(ax,az,bx,bz,low,cr){const d=hyp(bx-ax,bz-az),n=max(1,ceil(d/.18)),N=L.N,T=L.T,H=L.H;for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n|0,z=az+(bz-az)*i/n|0,j=z*N+x;if(x<0||z<0||x>=N||z>=N||T[j]===1||(!cr&&H[j]<1.2)||(low&&L.V[j])||(L.X&&L.X[j]))return false}return true}
// flood distances; wide also goes through crawl spaces
function bfs(sx,sz,out,wide){const N=L.N,q=[floor(sz)*N+floor(sx)];out.fill(-1);out[q[0]]=0;for(let h=0;h<q.length;h++){const i=q[h],x=i%N,z=i/N|0;for(const[a,b]of D4){const X=x+a,Z=z+b,j=Z*N+X;if(X<0||Z<0||X>=N||Z>=N||out[j]>=0||L.T[j]===1||L.B[j]||(!wide&&L.C[j]))continue;out[j]=out[i]+1;q.push(j)}}return q}
function base(k){const v=LV[k],N=v.N,n2=N*N,U=()=>new Uint8Array(n2);L={...v,k,T:U().fill(1),H:new Float64Array(n2).fill(2.7),B:U(),V:U(),C:U(),St:U(),Fs:U(),Cs:U(),halfs:[],rects:[],circ:[],lights:[],brk:[],tape:[],pd:new Int16Array(n2),seats:[],lift:null,soft:null,exit:null,tick:0,door:null}}
const rct=(x0,z0,x1,z1,f)=>{for(let z=max(0,z0);z<=min(L.N-1,z1);z++)for(let x=max(0,x0);x<=min(L.N-1,x1);x++)f(z*L.N+x,x,z)};
const room=(x0,z0,x1,z1,h,st,fs,cs)=>rct(x0,z0,x1,z1,i=>{L.T[i]=0;L.H[i]=h;L.St[i]=st;L.Fs[i]=fs;L.Cs[i]=cs});

function store(copy,ending,pwr){
const N=L.N,mx=x=>copy?N-x:x,my=y=>copy?-y:y,rm=(a,b,c,d,...r)=>{const x0=copy?N-1-c:a,x1=copy?N-1-a:c;room(x0,b,x1,d,...r)};
rm(6,14,37,37,4.4,1,3,1);rm(20,14,23,37,4.4,1,1,1);rm(6,26,37,29,4.4,1,1,1);rm(6,36,37,37,4.4,1,1,1);
rm(6,4,19,11,3,2,2,2);rm(11,12,12,13,2.1,2,2,2);
L.soft={x:mx(copy?12:15),z:4};L.exit={x:mx(22),z:38,nx:0,nz:-1};L.start=ending?[mx(15),5.6,PI]:[22,copy?34.3:36.2,0];
const kids=ending&&!copy,ks=kids?.62:1,F0={...F},FB0=FB.slice(),WD0=WD.slice();
if(kids){rct(6,14,37,37,i=>{L.St[i]=4;if(L.Fs[i]===3)L.Fs[i]=5});FB.splice(0,9,[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45],[.72,.5,.82],[.98,.58,.35]);WD.splice(0,9,[.95,.9,.8],[.98,.8,.4],[.55,.8,.85],[.95,.6,.6]);
 for(const k in F0)F[k]=(T,...a)=>F0[k]({r:shade(T.r,ks),u:shade(T.u,ks),b:shade(T.b,ks),t:T.t},...a)} // everything child-sized
const I=xf(0,0,0);
// ceiling strips, trusses, columns
for(const sx of[8.5,13,17.5,26.5,31,35.5]){const f=copy?(R()<.17?1:0):(sx===35.5?1:0),x=mx(sx);box(I,x,3.86,26,.34,.1,22.6,[.6,.58,.5]);if(f<2)quad([[x-.13,3.8,14.8],[x+.13,3.8,14.8],[x+.13,3.8,37.2],[x-.13,3.8,37.2]],[0,-1,0],[1,.99,.9],4,1,f);for(let z=16;z<38;z+=2.6)L.lights.push([x,z,f,copy?1.15:.72,.26,2.6])}
for(let z=15.5;z<38;z+=3){box(I,22,4.3,z,32,.07,.07,[.7,.68,.6]);box(I,22,4.02,z,32,.05,.05,[.7,.68,.6]);for(let x=6;x<38;x+=1)limb([x,4.02,z],[x+.5,4.3,z],.03,[.66,.64,.56]);for(let x=6.5;x<38;x+=1)limb([x,4.3,z],[x+.5,4.02,z],.03,[.66,.64,.56])}
for(const x of[14,30])for(const z of[19,25,31.5]){box(I,mx(x),2.2,z,.42,4.4,.42,[.8,.77,.68],8);box(I,mx(x),.5,z,.46,1,.46,[.5,.14,.1],8);L.rects.push([mx(x)-.23,z-.23,mx(x)+.23,z+.23])}
const hang=(x,z,k,y=3)=>{const X=mx(x);for(const s of[-.6,.6])limb([X+s,y+.4,z],[X+s,3.95,z],.012,[.3,.3,.3]);const r=copy?(R()-.5)*.5:0;for(const s of[0,PI])sign(xf(X,y,z+(s?-.012:.012),PI+s+0,0,s?-r:r),1.7,.85,k,copy)};
hang(18,33,'a');hang(26,33,'c');hang(11,28,'d');hang(33,28,'b');hang(18,21,'c');hang(26,21,'a');hang(11,18,'a');hang(33,18,'d');
if(copy)sign(xf(mx(12),2.85,14.04,PI),2.3,.64,'exit',false,1.8);else sign(xf(mx(12),2.55,14.02,PI),1.9,.48,'stock',false);sign(xf(22,3.55,14.03,PI),6.4,.8,kids?'nap':'lou',copy);if(kids)sign(xf(15.5,3.45,14.04,PI),3.2,.8,'kid');
// front doors and windows, black outside
for(let x=8;x<37;x+=2){const X=mx(x);if(abs(x-22)<1.5)continue;box(I,X,1.5,37.97,1.9,2.8,.03,[.03,.035,.05],3,.5,.5);box(I,X+.97,1.5,37.94,.07,2.9,.08,[.7,.68,.62]);box(I,X,.08,37.93,2,.16,.1,[.7,.68,.62]);box(I,X,2.93,37.93,2,.08,.1,[.7,.68,.62])}
for(const s of[-.52,.52]){box(I,22+s,1.12,37.95,.94,2.14,.05,[.04,.045,.06],3,.5,.5);box(I,22+s*.18,1.1,37.86,.04,.5,.06,[.8,.75,.55]);for(const q of[-.48,.48])box(I,22+s+q,1.12,37.93,.06,2.24,.07,[.72,.7,.64])}box(I,22,2.27,37.93,2.1,.1,.08,[.72,.7,.64]);sign(xf(22,2.62,37.9,0),.9,.26,'exit',copy,1.5);
// merchandise
const put=(f,x,z,y=PI,r=.6,low=1,...a)=>{let X=mx(x),Y=my(y),T;if(copy){const q=R();if(q<.12)return;X+=(R()-.5)*.4;Y+=(R()-.5)*1.1;if(q<.2)T=xf(X,4.38,z,Y,PI,0);else if(q<.34)T=xf(X,-.25,z,Y,(R()-.5)*.5,(R()-.5)*.4);else T=xf(X,0,z,Y);f(T,...a);if(q<.2)return}else f(xf(X,0,z,Y),...a);L.circ.push([X,z,r*(kids?.7:1)]);if(low)L.V[floor(z)*N+floor(X)]=1};
const lit=(x,z,y,on)=>{on=on&&(!copy||R()<.8);const T=xf(mx(x),y*ks,z);y?F.tlamp(T,on):F.lamp(T,on);if(!y)L.circ.push([mx(x),z,.2]);if(on)L.lights.push([mx(x),z,0,.34,0,0])};
for(const z of[16.2,20.2,23.4,31.4])for(const x of[8.4,12,16.4]){if(z>30&&x<11||copy&&z<22&&x===12)continue;put(F.bed,x,z,PI,1);if(!copy||R()<.5){F.draw(xf(mx(x+1.35),0,z-.75,PI));L.circ.push([mx(x+1.35),z-.75,.42]);lit(x+1.35,z-.75,.87,R()<.75)}}
for(const z of[17,21.4,24.4,32.6])for(const x of[27,33.4]){const c=pick(FB);put(F.sofa,x,z,PI,.85,1,c);put(F.low,x,z+1.25,0,.5,1);put(F.arm,x+1.75,z+.9,PI+.9,.5,1,c);lit(x-1.35,z,0,R()<.7)}
for(const x of[20.4,22,23.6])put(F.arm,x,31.2,PI+(22-x)*.2,.5);
put(F.cab,7,33,-PI/2,.5);put(F.cab,7,34,-PI/2,.5);F.table(xf(mx(9.5),0,33.4,0),[.4,.23,.12]);F.table(xf(mx(9.5),0,34.1,0),[.4,.23,.12]);L.circ.push([mx(9.5),33.7,.75]);F.tv(xf(mx(9.3),.76*ks,33.7,PI));
tube(xf(22,0,16.6),.95,.9,0,.34,24,[.5,.14,.1],8);disc(xf(22,0,16.6),.9,.34,24,[.62,.2,.14],8);L.circ.push([22,16.6,.98]);L.plinth=[22,16.6];
if(kids){for(let i=0;i<90;i++){const x=7+R()*29,z=15+R()*20;if(x>19.3&&x<24.7||z>25.6&&z<29.6||z<15.6)continue;const c=pick(FB);if(R()<.5){const s=.16+R()*.12,T=xf(x,s/2,z,R()*6);rb(T,0,0,0,s,s,s,.02,c,3);if(R()<.4)rb(xf(x+.02,s*1.45,z,R()*6),0,0,0,s*.9,s*.9,s*.9,.02,pick(FB),3)}else ell(xf(x,.1,z),0,0,0,.1,.1,.1,c,3,12,8)}
 Object.assign(F,F0);FB.splice(0,9,...FB0);WD.splice(0,9,...WD0)}
// stockroom
for(let i=0;i<6;i++)F.rug(xf(mx(6.4+i*.27),0,4.3+R()*.2,0,.06,-.05+R()*.1));L.circ.push([mx(7),4.3,.85]);
for(let i=0;i<7;i++){const x=6.6+(i%4)*.68;F.cart(xf(mx(x),i>3?.5:0,10.9+R()*.1,R()*.3))}L.circ.push([mx(7),11,.5],[mx(8.2),11,.5]);F.arm(xf(mx(17.8),0,10.6,.5));L.circ.push([mx(17.8),10.6,.6]);F.crate(xf(mx(19),0,5,.2));F.crate(xf(mx(19),.73,5,.5));L.circ.push([mx(19),5,.75]);F.sofa(xf(mx(9),0,7.6,1.5));L.circ.push([mx(9),7.6,.75]);
for(const[x,z,f]of[[9.5,8,0],[15,8.5,1]]){const X=mx(x);quad([[X-.6,2.98,z-.12],[X+.6,2.98,z-.12],[X+.6,2.98,z+.12],[X-.6,2.98,z+.12]],[0,-1,0],[1,.98,.86],4,1,f);L.lights.push([X,z,f,.7,1.2,.24])}
for(const[x,z,r]of L.circ)rct(floor(x-r-.3),floor(z-r-.3),floor(x+r+.3),floor(z+r+.3),(i,a,b)=>{if(hyp(a+.5-x,b+.5-z)<r+.32)L.B[i]=1});for(const[a,b]of L.rects)L.B[floor(b+.2)*N+floor(a+.2)]=1;
L.B[floor(L.start[1])*N+floor(L.start[0])]=0;
if(copy){// the way out: a doorway jammed with mattresses, one thin gap left in the middle
const gx=mx(12);L.gap={x:gx,z0:11.75,z1:14.15};
for(const s of[-1,1]){for(let i=0;i<6;i++){const z=11.95+i*.4,h=1.75+R()*.32,w=.72+R()*.05;rb(xf(gx+s*(.2+w/2),h/2+.01,z,0,0,s*(R()*.03)),0,0,0,w,h,.36,.1,pick([[.72,.68,.58],[.62,.6,.62],[.7,.6,.5],[.5,.46,.4]]));if(R()<.6)rb(xf(gx+s*.21,.5+R()*.9,z,0,0,0),0,0,0,.05,.3,.3,.02,shade(pick(FB),.9))}
 rb(xf(gx+s*.75,1.05,14.5,s*.35,.1),0,0,0,1,2,.24,.1,[.66,.62,.54]);L.rects.push(s<0?[gx-1.5,11.75,gx-.2,14.3]:[gx+.2,11.75,gx+1.5,14.3]);L.circ.push([gx+s*.95,14.45,.42])}
rct(floor(gx-1),12,floor(gx),13,i=>L.B[i]=1);
sign(xf(gx,2.45,4.06,PI),1.5,.42,'exit',false,1.7);L.lights.push([gx,5.2,0,1.3,0,0],[gx,8.5,0,.5,0,0])}
}

function maze(sub){const N=L.N,keepO=O,junk=sub?buf(60000):O,hide=()=>{O=junk},back=()=>{junk===keepO||(junk.n=0);O=keepO};const T=L.T,H=L.H,B0=2.7,rsv=new Uint8Array(N*N);
rct(1,1,N-2,N-2,i=>T[i]=0);
const X0=N-32,X1=N-5,Z0=4,Z1=25,leaves=[],wl=(x,z,t)=>{const i=z*N+x;if(t===3){T[i]=0;H[i]=2.1}else{T[i]=t;H[i]=B0}};
const split=(x0,z0,x1,z1,d)=>{const w=x1-x0+1,h=z1-z0+1,end=()=>leaves.push([x0,z0,x1,z1]);if(max(w,h)<9||(d>4&&R()<.16))return end();const vert=w>h||(w===h&&R()<.5),len=vert?h:w,lo=vert?x0:z0,hi=vert?x1:z1;if(hi-lo<7)return end();const c=ri(lo+3,hi-3);
 if(R()>.1||d<2){for(let i=0;i<len;i++)vert?wl(c,z0+i,1):wl(x0+i,c,1);const g=max(1,Math.round(len/11));for(let j=0;j<g;j++){const a=floor(len/g*j),b=floor(len/g*(j+1)),w2=min(b-a-1,ri(2,5)),s=ri(a,max(a,b-w2)),ty=R()<.45?3:0;for(let i=s;i<s+w2&&i<len;i++)vert?wl(c,z0+i,ty):wl(x0+i,c,ty)}}
 if(vert){split(x0,z0,c-1,z1,d+1);split(c+1,z0,x1,z1,d+1)}else{split(x0,z0,x1,c-1,d+1);split(x0,c+1,x1,z1,d+1)}};split(1,1,N-2,N-2,0);
// the chamber holding the copied storefront
rct(X0-1,Z0-3,X1+1,Z1+1,i=>{T[i]=1;rsv[i]=1});room(X0,Z0+3,X1,Z1,5.4,0,4,0);room(X0+12,Z0+1,X0+14,Z0+2,2.4,1,3,2);
const open=(x,z,dx,dz)=>{for(let s=0;s<9;s++){let hit=0;for(let j=-1;j<=1;j++){const a=x+dx*s+(dz?j:0),b=z+dz*s+(dx?j:0);if(a<1||b<1||a>N-2||b>N-2)return;const i=b*N+a;if(s>0&&T[i]===0&&!rsv[i])hit++;T[i]=0;H[i]=max(2.4,H[i]===2.1?2.7:H[i]>5?2.7:H[i]);rsv[i]=1}if(hit>1&&s>1)return}};
open(X0+6,Z1+1,0,1);open(X1-6,Z1+1,0,1);open(X0-1,Z0+9,-1,0);open(X0-1,Z1-4,-1,0);
// solid blocks riddled with crawl spaces, each with a hidden nest
const nests=[],hit=(l)=>l[2]>X0-6&&l[1]<Z1+6;
for(const l of leaves.filter(l=>{const w=l[2]-l[0]+1,h=l[3]-l[1]+1;return min(w,h)>=5&&w*h>=35&&w*h<=130&&!hit(l)&&l[0]>1&&l[1]>1}).map(l=>[R(),l]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]).slice(0,7)){
 const[x0,z0,x1,z1]=l,nx=(x1-x0>>1)+1,nz=(z1-z0>>1)+1;rct(x0,z0,x1,z1,i=>{T[i]=1;rsv[i]=1});const cr=(x,z)=>{const i=z*N+x;T[i]=0;H[i]=.95;L.C[i]=1;L.St[i]=3;L.Fs[i]=2;L.Cs[i]=3;rsv[i]=1};
 const seen=new Set(),st=[[ri(0,nx-1),ri(0,nz-1)]];seen.add(st[0].join());cr(x0+st[0][0]*2,z0+st[0][1]*2);while(st.length){const[a,b]=st[st.length-1],o=D4.filter(([p,q])=>a+p>=0&&b+q>=0&&a+p<nx&&b+q<nz&&!seen.has([a+p,b+q].join()));if(!o.length||R()<.08){st.pop();continue}const[p,q]=pick(o);cr(x0+a*2+p,z0+b*2+q);cr(x0+(a+p)*2,z0+(b+q)*2);seen.add([a+p,b+q].join());st.push([a+p,b+q])}
 const cx=x0+(nx>>1)*2,cz=z0+(nz>>1)*2;rct(max(x0,cx-1),max(z0,cz-1),min(x1,cx+1),min(z1,cz+1),i=>{T[i]=0;H[i]=1.95;L.C[i]=2;L.St[i]=3;L.Fs[i]=0;L.Cs[i]=3});
 let m=0;for(let t=0;t<40&&m<4;t++){const s=ri(0,3),a=ri(0,nx-1)*2+x0,b=ri(0,nz-1)*2+z0,[p,q]=D4[s];let x=p?(p>0?x0+(nx-1)*2:x0):a,z=q?(q>0?z0+(nz-1)*2:z0):b;if(T[z*N+x])continue;const path=[];let ok=0;for(let e=0;e<5;e++){x+=p;z+=q;if(x<1||z<1||x>N-2||z>N-2)break;const i=z*N+x;if(T[i]===0){ok=!L.C[i]&&H[i]>2.5;break}path.push([x,z])}if(ok&&path.length){path.forEach(c=>cr(...c));m++}}
 if(m>1)nests.push([cx,cz])}
const plain=i=>T[i]===0&&H[i]===B0&&!rsv[i],free=(x,z,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const X=x+a,Z=z+b;if(X<1||Z<1||X>N-2||Z>N-2||!plain(Z*N+X)||L.B[Z*N+X])return false}return true};
for(let i=0;i<220;i++){const x=ri(3,N-4),z=ri(3,N-4);if(free(x,z,1)){T[z*N+x]=1;if(R()<.35&&free(x+2,z,1))T[z*N+x+1]=1}}
const dx=X0+13,o=new Int16Array(N*N),main=bfs(dx+.5,Z0+5.5,o);if(main.length<N*N*.42)return false;
const wide=bfs(dx+.5,Z0+5.5,new Int16Array(N*N),true),keep=new Uint8Array(N*N);wide.forEach(j=>keep[j]=1);for(let i=0;i<N*N;i++)if(!keep[i])T[i]=1;
const faces=main.filter(plain).map(i=>{const x=i%N,z=i/N|0,w=D4.filter(([a,b])=>tile(x+a,z+b)===1&&tile(x-a,z-b)===0&&!L.C[(z+b)*N+x+a]);return w.length?{x,z,d:pick(w)}:null}).filter(Boolean);
const pts=[{x:dx,z:Z0+5}],far=f0=>{let b=null,bs=-1;const q=f0?faces.filter(f0):faces;for(let i=0;i<90;i++){const f=pick(q);if(!f)return null;const s=min(...pts.map(p=>hyp(p.x-f.x,p.z-f.z)));if(s>bs){bs=s;b=f}}pts.push(b);return b};
const mk=f=>({x:f.x+.5+f.d[0]*.5,z:f.z+.5+f.d[1]*.5,nx:-f.d[0],nz:-f.d[1],tx:f.x,tz:f.z,on:0,a:0});
const s=far(f=>(q=>q>27&&q<44)(hyp(f.x-dx,f.z-Z0)));if(!s)return false;
let nb=null;for(const[a,b]of nests.sort((p,q)=>hyp(q[0]-s.x,q[1]-s.z)-hyp(p[0]-s.x,p[1]-s.z)))for(let z=b-1;z<=b+1&&!nb;z++)for(let x=a-1;x<=a+1&&!nb;x++){if(tile(x,z)||L.C[z*N+x]!==2)continue;const w=D4.find(([p,q])=>tile(x+p,z+q)===1);if(w)nb={x,z,d:w}}
if(!nb)return false;L.brk.push({...mk(nb),nest:1});pts.push(nb);for(let i=0;i<3;i++)L.brk.push(mk(far()));
L.start=[s.x+.5,s.z+.5,atan2(-s.d[0],s.d[1])];L.lift={x:dx+.5,z:Z0+3,nx:0,nz:1,tx:dx,tz:Z0+3,open:.94,glass:1};L.face=[dx+.5,Z0+3];
for(const p of pts.slice(1))for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const i=(p.z+b)*N+p.x+a;if(T[i]===0)L.B[i]=2}
for(let i=0,n=0;i<2400&&n<46;i++){const h=R()<.5,l=ri(2,4),x=ri(2,N-7),z=ri(2,N-7);let ok=true;for(let j=0;j<l&&ok;j++)ok=free(x+(h?j:0),z+(h?0:j),1);if(!ok)continue;n++;for(let j=0;j<l;j++){const q=(z+(h?0:j))*N+x+(h?j:0);L.B[q]=1;L.V[q]=1}L.halfs.push(h?[x,z+.36,x+l,z+.64]:[x+.36,z,x+.64,z+l])}
let np=0;for(let i=0;i<2500&&np<30;i++){const x=ri(3,N-4),z=ri(3,N-4);if(!free(x,z,2))continue;np++;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)L.B[(z+b)*N+x+a]=1;L.V[z*N+x]=1;hide();pile(x+.5,z+.5);back();L.circ.push([x+.5,z+.5,1.08])}
for(let i=0,n=0;i<2500&&n<100;i++){const x=ri(2,N-3),z=ri(2,N-3);if(!free(x,z,1))continue;n++;L.B[z*N+x]=1;const y=R()*6,f=pick(['chair','chair','chair','arm','arm','sofa','lamp','tv','draw','table','cab']);const sunk=R()<.2,up=R()<.06;hide();F[f](up?xf(x+.5,2.69,z+.5,y,PI):xf(x+.5,sunk?-.28:0,z+.5,y,sunk?.2:0));if(!up)L.circ.push([x+.5,z+.5,f==='sofa'||f==='table'?.7:f==='arm'?.5:.33]);if(f==='chair'&&R()<.3&&!up)F.chair(xf(x+.5,.48,z+.5,y+.2,.06));back()}
for(let i=0;i<N*N;i++)if(L.B[i]===2)L.B[i]=0;
const z0=Array.from({length:225},()=>R()),zn=(x,z)=>{const a=x/8,b=z/8,i=floor(a),j=floor(b),f=a-i,g=b-j,q=(p,r)=>z0[(r*15+p)%225];return mix(mix(q(i,j),q(i+1,j),f),mix(q(i,j+1),q(i+1,j+1),f),g)};
const pan=(x,z,f,y=2.7)=>{if(sub&&f<2)f=(x*7+z*13|0)%5<2?2:0;L.lights.push([x,z,f,1,1,.48]);y-=.012;const c=f===2?[.2,.18,.12]:[1,.98,.86];quad([[x-.48,y,z-.23],[x+.48,y,z-.23],[x+.48,y,z+.23],[x-.48,y,z+.23]],[0,-1,0],c,f===2?3:4,f===2?.5:1,f===1?1:f===2?.5:0);const Q=xf(x,y,z);for(const s of[-1,1]){box(Q,0,-.006,s*.24,1.02,.03,.035,[.78,.75,.64]);box(Q,s*.495,-.006,0,.035,.03,.5,[.78,.75,.64])}};
for(let z=2;z<N;z+=3)for(let x=2;x<N;x+=3)if(plain(z*N+x)){const near=hyp(x-L.start[0],z-L.start[1])<8,q=zn(x,z);if(near||q<.18+L.on*.55)pan(x+.5,z+.25,!near&&R()<.16?1:0);else if(R()<.6)pan(x+.5,z+.25,2)}
for(const[x,z]of nests)L.lights.push([x+.5,z+.5,1,.35,0,0]);
// storefront copy: an invented red barn front, lettering reversed
const fx=dx+.5,fz=Z0+3,I=xf(fx,0,fz,PI),red=[.5,.13,.1],wh=[.8,.75,.62],prof=y=>y<2.9?7:y<4.2?mix(7,5.2,(y-2.9)/1.3):mix(5.2,2.2,(y-4.2)/1.2);
for(let y=0;y<5.35;y+=.24){const w=prof(y+.1);if(y<2.4){for(const s of[-1,1])box(I,s*(1.35+w)/2,y+.12,-.16,w-1.35,.235,.3,shade(red,.85+R()*.25))}else box(I,0,y+.12,-.16,w*2,.235,.3,shade(red,.85+R()*.25))}
for(const s of[-1,1]){box(I,s*7,1.45,-.24,.3,2.9,.42,wh);limb(ap(I,s*7,2.9,-.26),ap(I,s*5.2,4.2,-.26),.26,wh,.42);limb(ap(I,s*5.2,4.2,-.26),ap(I,s*2.2,5.38,-.26),.26,wh,.42);box(I,s*1.45,1.25,-.3,.22,2.5,.34,wh);
 for(const x of[3.1,5.1]){box(I,s*x,1.35,-.3,1.5,1.5,.05,[.03,.035,.04],3,.5,.5);for(const q of[-.78,0,.78])box(I,s*x+q,1.35,-.34,.09,1.62,.08,wh);for(const y of[.56,1.35,2.14])box(I,s*x,y,-.34,1.62,.09,.08,wh)}hide();for(const[q,h]of[[4,0],[5.2,0],[4.6,.5]])rb(I,s*q,.25+h,-.85,1.1,.5,.62,.07,[.68,.52,.24]);back();L.circ.push([fx+4*s,fz+.85,.55],[fx+5.2*s,fz+.85,.55]);rct(floor(fx+4.6*s-1.7),fz,floor(fx+4.6*s+1.7),fz+1,i=>L.B[i]=1);
 tube(mul(I,xf(s*2.1,2.75,-.5)),.16,.07,0,.18,12,[.15,.2,.15]);L.lights.push([fx+s*.5,fz-.9,1,.55,0,0],[fx+s*1.6,fz+1.1,0,2.3,0,0],[fx+s*5,fz+3.4,0,.8,0,0])}
box(I,0,2.52,-.3,3.1,.16,.36,wh);box(xf(fx,0,Z0+1.03),0,1.1,0,2.5,2.2,.02,[0,0,0],4,0,0);for(const s of[-1,1])box(xf(fx+s*1.28,0,Z0+1.06),0,1.12,0,.1,2.26,.06,wh);box(xf(fx,2.26,Z0+1.06),0,0,0,2.66,.1,.06,wh);for(let i=0;i<3;i++)L.rects.push([fx-7,fz-1,fx-1.35,fz+.32],[fx+1.35,fz-1,fx+7,fz+.32]);L.rects.length=2;
quad([[fx-1.6,.02,fz+.5],[fx+1.6,.02,fz+.5],[fx+1.6,.02,fz+2],[fx-1.6,.02,fz+2]],[0,1,0],[.25,.2,.14],8);
// an audience of armchairs, all facing the doors
for(let r=0;r<5;r++)for(let q=-4;q<=4;q++){if(!q||R()<.14)continue;const x=fx+q*1.85+(R()-.5)*.25,z=fz+6.6+r*2.3+(R()-.5)*.3,y=atan2(fx-x,z-fz)+(R()-.5)*.25,sk=R()<.16;if(tile(x,z))continue;hide();(R()<.8?F.arm:F.chair)(xf(x,sk?-.3:0,z,y,sk?.18:0));back();L.circ.push([x,z,.52]);L.V[floor(z)*N+floor(x)]=1;rct(floor(x-1),floor(z-1),floor(x+1),floor(z+1),(i,p,q)=>{if(hyp(p+.5-x,q+.5-z)<.8)L.B[i]=1})}
if(sub){L.circ=[];L.brk=[];L.B.fill(0);L.V.fill(0);for(const[a,b,c,d]of L.halfs)rct(floor(a),floor(b),ceil(c)-1,ceil(d)-1,i=>{L.B[i]=L.V[i]=1});return true}
// a trail of the shop's red carpet and backwards signs leads from the start to the copy
{const P=[];let x=s.x,z=s.z;const m=new Int16Array(N*N);bfs(dx+.5,Z0+5.5,m);while(P.length<400){const d=m[z*N+x];P.push([x,z,d]);if(d<=0)break;const n=D4.find(([a,b])=>m[(z+b)*N+x+a]===d-1);if(!n)break;x+=n[0];z+=n[1]}
let ls=-9;P.forEach(([x,z,d],i)=>{const nx=P[i+1];if(!nx||L.Fs[z*N+x]===4)return;const near=d<34;if(near||i%9<5)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const j=(z+b)*N+x+a;if(!T[j]&&!L.C[j]&&L.Fs[j]===0&&((!a&&!b)||near&&R()<.93||R()<.6)){L.Fs[j]=3;if(near&&d<26)L.St[j]=1}}
 if(i-ls<6)return;const t=[nx[0]-x,nx[1]-z];for(const[a,b]of D4){const g=-b*t[0]+a*t[1];if(!g)continue;let q=1;while(q<4&&tile(x+a*q,z+b*q)===0&&H[(z+b*q)*N+x+a*q]>2.5)q++;if(q>3||tile(x+a*q,z+b*q)!==1)continue;const X=x+.5+a*(q-.52),Z=z+.5+b*(q-.52);if(L.brk.some(k=>hyp(k.x-X,k.z-Z)<1.6))continue;sign(xf(X,1.65,Z,atan2(-a,b),0,(R()-.5)*.12),1.05,.27,g>0?'wayL':'wayR',true);ls=i;break}});L.trail=P}
return true}

function gen(k,ending,pwr=2){const v=LV[k];for(let q=0;q<40;q++){O=buf(k===18?1300000:k>=24?900000:k&1||k===16?460000:260000);base(k);if(k>3?(build(k),true):k&1?maze(k===3):(store(k===2,ending,pwr),true))break}
const N=L.N,T=L.T,H=L.H,W=[1,1,1],K=12;
const wall=(x0,z0,x1,z1,y0,y1,n,st,m=0,a=y1,c=W)=>quad([[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0]],n,c,m,a,st);
for(let z=0;z<N;z++)for(let x=0;x<N;x++){const i=z*N+x;if(T[i]===1)continue;const h=H[i];for(const[a,b]of D4){const q=tile(x+a,z+b),h2=q===1?0:hgt(x+a,z+b),X=x+(a>0?1:0),Z=z+(b>0?1:0);const j=(z+b)*N+x+a,o=L.W&&L.W[j]&&!L.W[i],tp=o?min(h,L.W[j]):h;if((q===1||h2<h-.01)&&h2<tp)wall(X,Z,a?X:x+1,a?z+1:Z,h2,tp,[-a,0,-b],o?6:L.St[i],0,tp,o?L.hc[j]:L.ic&&L.ic[i]||W)}}
for(let z=0;z<N;z++)for(let x=0;x<N;){const i=z*N+x;if(T[i]===1){x++;continue}let e=x+1;while(e<N&&e%K&&T[z*N+e]===0&&H[z*N+e]===H[i]&&L.Fs[z*N+e]===L.Fs[i]&&L.Cs[z*N+e]===L.Cs[i])e++;const h=H[i];if(L.Fs[i]!==255)quad([[x,0,z],[e,0,z],[e,0,z+1],[x,0,z+1]],[0,1,0],W,1,L.Fs[i],0);if(h===2.1)quad([[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1]],[0,-1,0],[.8,.7,.45],3,.5,.5);else quad([[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1]],[0,-1,0],W,2,L.Cs[i],0);x=e}
const I=xf(0,0,0);for(const[a,b,c,d]of L.halfs){wall(a,b,c,b,0,1.05,[0,0,-1],0,0,2.7);wall(a,d,c,d,0,1.05,[0,0,1],0,0,2.7);wall(a,b,a,d,0,1.05,[-1,0,0],0,0,2.7);wall(c,b,c,d,0,1.05,[1,0,0],0,0,2.7);rb(I,(a+c)/2,1.07,(b+d)/2,c-a+.08,.06,d-b+.08,.025,[.5,.27,.15],3)}
if(L.soft)wall(L.soft.x-2,L.soft.z+.012,L.soft.x+2,L.soft.z+.012,0,3,[0,0,1],0,5,L.soft.x);
// sort triangles into chunks so only nearby ones are drawn
const A=O.a,nt=O.n/3,Kn=ceil(N/K),cnt=new Int32Array(Kn*Kn+1),id=new Uint16Array(nt);for(let t=0;t<nt;t++){const o=t*36,x=(A[o]+A[o+12]+A[o+24])/3,z=(A[o+2]+A[o+14]+A[o+26])/3;id[t]=clamp(floor(z/K),0,Kn-1)*Kn+clamp(floor(x/K),0,Kn-1);cnt[id[t]+1]++}for(let i=0;i<Kn*Kn;i++)cnt[i+1]+=cnt[i];const out=new Float32Array(nt*36),pos=cnt.slice();for(let t=0;t<nt;t++)out.set(A.subarray(t*36,t*36+36),pos[id[t]]++*36);
L.ch=[];for(let i=0;i<Kn*Kn;i++)if(cnt[i+1]>cnt[i])L.ch.push([(i%Kn+.5)*K,((i/Kn|0)+.5)*K,cnt[i]*3,(cnt[i+1]-cnt[i])*3]);L.nv=O.n;
gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,out,gl.STATIC_DRAW);O=DYN;
bake();if(L.door)for(const i of L.door.i)T[i]=1}

function bake(){const N=L.N,S=L.S,M=N*S,T=L.T,r=new Float32Array(M*M),g=new Float32Array(M*M),ao=new Float32Array(M*M).fill(1),op=new Uint8Array(M*M);
for(let z=0;z<M;z++)for(let x=0;x<M;x++)op[z*M+x]=T[(z/S|0)*N+(x/S|0)]!==1?1:0;
const tl=new Float32Array(N*N);
for(const[lx,lz,f,pw]of L.lights){if(f===2)continue;const R0=6.5,x0=max(0,floor((lx-R0)*S)),x1=min(M-1,floor((lx+R0)*S)),z0=max(0,floor((lz-R0)*S)),z1=min(M-1,floor((lz+R0)*S)),o=f?g:r;
 for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=z*M+x;if(!op[i])continue;const X=(x+.5)/S,Z=(z+.5)/S,d2=(X-lx)**2+(Z-lz)**2;if(d2>R0*R0||!los(lx,lz,X,Z))continue;const c=5.5/(5.5+d2),w=c*c*(1-d2/(R0*R0))*.62*pw;o[i]+=w;tl[(z/S|0)*N+(x/S|0)]+=w*(f?.5:1)/(S*S)}}
let am=tl.slice();for(let p=0;p<14;p++){const n=new Float32Array(N*N);for(let z=1;z<N-1;z++)for(let x=1;x<N-1;x++){const i=z*N+x;if(T[i]===1)continue;let s=am[i]*2,c=2;for(const j of[i-1,i+1,i-N,i+N])if(T[j]!==1){s+=am[j];c++}n[i]=s/c*(L.C[i]?.55:.985)}am=n}
const b=new Float32Array(M*M);for(let z=0;z<M;z++)for(let x=0;x<M;x++){const i=z*M+x;if(!op[i])continue;b[i]=am[(z/S|0)*N+(x/S|0)];let d=1;const q=S*.7|0;for(let e=1;e<=q;e++)if((x>=e&&!op[i-e])||(x+e<M&&!op[i+e])||(z>=e&&!op[i-e*M])||(z+e<M&&!op[i+e*M])){d=.42+e/q*.5;break}ao[i]=d}
for(const[x,z,q]of L.circ){const e=q+.35;for(let j=floor((z-e)*S);j<(z+e)*S;j++)for(let i=floor((x-e)*S);i<(x+e)*S;i++)if(i>=0&&j>=0&&i<M&&j<M){const d=hyp((i+.5)/S-x,(j+.5)/S-z);if(d<e)ao[j*M+i]*=mix(.3,1,clamp((d-q*.5)/(e-q*.5)))}}
const blur=(a,rad,times)=>{for(let p=0;p<times;p++)for(const st of[1,M]){const n=new Float32Array(M*M);for(let i=0;i<M*M;i++){if(!op[i])continue;let s=0,c=0;for(let e=-rad;e<=rad;e++){const j=i+e*st;if(j>=0&&j<M*M&&op[j]){s+=a[j];c++}}n[i]=s/c}a.set(n)}};
blur(r,1,2);blur(g,1,2);blur(b,3,2);
let cur=op.slice();const Q=[r,g,b,ao];for(let p=0;p<2;p++){const n=cur.slice();for(let i=M;i<M*M-M;i++){if(cur[i])continue;let c=0,q=[0,0,0,0];for(const j of[i-1,i+1,i-M,i+M])if(cur[j]){c++;for(let k=0;k<4;k++)q[k]+=Q[k][j]}if(c){for(let k=0;k<4;k++)Q[k][i]=q[k]/c;n[i]=1}}cur=n}
const px=new Uint8Array(M*M*4);for(let i=0;i<M*M;i++){px[i*4]=min(255,r[i]*116);px[i*4+1]=min(255,g[i]*116);px[i*4+2]=min(255,b[i]*159);px[i*4+3]=ao[i]*255}
L.px=px;L.M=M;gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,lm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,M,M,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
tex(6,canv(1024,(x,s)=>{x.fillStyle='#000';x.fillRect(0,0,s,s);x.fillStyle='#fff';const k=s/N;for(const[a,b,f,p,w,h]of L.lights)if(f!==2&&w)x.fillRect((a-w/2)*k,(b-h/2)*k,w*k,h*k)}),emt)}
const lightAt=(x,z)=>{const i=(clamp(floor(z*L.S),0,L.M-1)*L.M+clamp(floor(x*L.S),0,L.M-1))*4;return(L.px[i]+L.px[i+1]*.6+L.px[i+2])/255};
