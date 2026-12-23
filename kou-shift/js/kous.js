// The big places: the pink rooms (2) and the inside of the other Kou's (3)
const block3=(x,z,yaw,l,r)=>{for(const q of[-1,0,1])block(x-sin(yaw)*q*l,z+cos(yaw)*q*l,r)};
// a TV on a pink cart. the picture is drawn every frame
function tvset(x,z,yaw,g=1,y=0){const T=ST(xf(x,y,z,yaw),g),k=[.97,.74,.81];if(!y){rb(T,0,.5,0,1.15,.05,.62,.02,CRM,3);rb(T,0,.16,0,1.1,.04,.58,.02,CRM,3);for(const a of[-.52,.52])for(const b of[-.25,.25])box(T,a,.26,b,.05,.52,.05,CRM);block(x,z,.55*g)}
rb(T,0,.96,0,1.08,.86,.5,.09,k,10);rb(T,0,.94,.3,.78,.62,.3,.08,shade(k,.8),10);rb(T,0,1.02,-.25,.94,.7,.03,.012,[.16,.07,.1],3);for(const s of[-1,1]){ell(T,s*.34,1.42,0,.14,.17,.08,k,10,10,7);ell(T,s*.34,1.41,-.06,.08,.11,.04,PDK,8,8,5)}for(let i=0;i<3;i++)ell(T,.3-i*.1,.615,-.26,.026,.026,.02,PDK,3,8,5);L.tvs=L.tvs||[];L.tvs.push([x,z,yaw,g,y]);L.lights.push([x+sin(yaw)*.8,z-cos(yaw)*.8,1,.5,0,0])}
const tvFaces=()=>{for(const[x,z,yaw,g,y]of L.tvs||[]){if(hypot(x-G.x,z-G.z)>40)continue;const T=ST(xf(x,y,z,yaw),g),n=dr(T,0,0,-1),p=(a,b)=>ap(T,a,1.02+b,-.274);quadN([p(.43,-.31),p(-.43,-.31),p(-.43,.31),p(.43,.31)],[n,n,n,n],[1,1,1],12,[[0,1],[1,1],[1,0],[0,0]])}};
function blossom(T,h=3.4){hose([ap(T,0,0,0),ap(T,.06,h*.3,.03),ap(T,-.05,h*.55,0),ap(T,.1,h*.8,-.05)],[.13,.1,.08,.05],7,[.45,.3,.28],8);for(let i=0;i<13;i++){const a=i*2.4,q=.2+.075*i;ell(T,cos(a)*q,h*(.98-.028*i+.08*R()),sin(a)*q,.6+R()*.2,.4+R()*.12,.56,pick([[.98,.7,.79],[.99,.8,.86],[.94,.58,.7]]),8,9,6)}for(let i=0;i<8;i++){const q=xf(T.t[0]+(R()-.5)*2.6,.012,T.t[2]+(R()-.5)*2.6);disc(q,.06,0,5,[.98,.72,.8],8)}}
const shrub=(T,r)=>{for(let i=0;i<5;i++){const a=i*1.26+R();ell(T,cos(a)*r*.5,r*(.5+R()*.25),sin(a)*r*.4,r*.55,r*.5,r*.5,[.32+R()*.06,.42+R()*.1,.3],8,9,6)}};
// flat paint on a floor
const paint=(x0,z0,x1,z1,c,y=.014)=>quad([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,1,0],c,8,.5,.5);
// the front of the shop. it faces +z, and everything on it is back to front
function storefront(X,Z,w,mir){const I=xf(X,0,Z,PI),k=[.93,.7,.77],tr=[.55,.25,.36],h=5.2,W=w/2;// local +x is world -x
for(const s of[-1,1]){box(I,s*(W/2+2.3),h/2,-.3,W-4.6,h,.6,k,8);rb(I,s*(W-.8),h/2+.2,-.62,1.5,h+.4,.7,.06,[.8,.5,.6],8);box(I,s*(W-.8),h+.5,-.62,1.7,.24,.9,tr);for(const y of[2.7,3.3])box(I,s*(W-.8),y,-1,.26,.26,.08,[1,.9,.7],4,0,0)}
box(I,0,4.25,-.3,9.6,1.9,.6,k,8);for(let i=0;i<8;i++)box(I,0,h+.14+i*.28,-.3,w*(1-(i+.5)/8.6)-.6,.28,.58,shade(k,.97+(i%2)*.05),8);for(const s of[-1,1])limb(ap(I,s*(W-.1),h+.08,-.34),ap(I,0,h+2.55,-.34),.3,tr,.8);
sign(mul(I,xf(-1.1,4.35,-.64)),7,1.75,'main',mir,1.45);
// her picture, cut out of board
{const q={mode:'stand',x:X-4.1*(mir?1:-1),z:Z+.72,yaw:PI,base:3.05,big:1.15,wave:1,op:0,hy:0};kou(q)}
// glass, with the lights still on inside
for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*(1.9+i*1.32);box(I,x,1.75,-.02,1.24,2.7,.04,[1,.8,.78],4,0,0);box(I,x+s*.66,1.65,-.2,.09,3.2,.14,CRM);box(I,x,.2,-.22,1.32,.4,.2,CRM);heart(mul(I,xf(x,2.5,-.08)),.18,.03,PDK);if(i%2)K.tiny(mul(I,xf(x,.42,-.05)),C1())}
for(const s of[-1,1]){box(mul(I,xf(s*1.15,0,-.35,s*1.25)),-s*.5,1.3,0,1,2.5,.05,[1,.86,.84],3);box(I,s*1.22,1.4,-.2,.12,2.8,.2,CRM)}box(I,0,2.75,-.2,2.6,.14,.2,CRM);box(I,0,1.35,.02,2.3,2.7,.03,[.32,.1,.18],4,0,0);
for(const x of[-3.6,-2.2,2.2,3.6])tube(mul(I,xf(x,0,-1.5)),.09,.09,0,1,10,PDK,3),block(X-x,Z+1.5,.12);
L.lights.push([X,Z+2,0,2.6,0,0],[X-6,Z+1.6,0,1.6,0,0],[X+6,Z+1.6,0,1.6,0,0],[X,Z+5.5,0,1.5,0,0])}
/* ---------- endless rooms ---------- */
// open floor on a loose grid. walls, gaps, and fat walls with crawl holes through them
function maze(X0,Z0,X1,Z1,P,o={}){const N=L.N,nx=floor((X1-X0)/P),nz=floor((Z1-Z0)/P),ed=[],set=(x,z,t)=>{if(x>=X0&&x<=X1&&z>=Z0&&z<=Z1)L.T[z*N+x]=t};
rct(X0,Z0,X1,Z1,i=>{L.T[i]=0;L.H[i]=o.h||2.7;L.St[i]=o.st||0;L.Fs[i]=o.fs||0;L.Cs[i]=0});
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=X0+i*P,z=Z0+j*P;if(R()<.12)rct(x+1,z+1,x+P-1,z+P-1,q=>L.H[q]=pick([3.6,4.4]));if(R()<.13){const f=pick([4,4,0]);rct(x+1,z+1,x+P-1,z+P-1,q=>{L.Fs[q]=pick([o.fs||0]);L.Cs[q]=0});if(f)L.pk=(L.pk||[]).concat([[x,z]])}
 for(const d of[0,1]){if(d?j===0:i===0)continue;const r=R();ed.push([x,z,d,r<.34?0:r<.66?1:2])}}
const wl=(x,z,d,k)=>{const at=q=>d?[x+q,z]:[x,z+q],cx=(a,b)=>d?[b,a]:[a,b];
 if(k===0)return;for(let q=0;q<=P;q++)set(...at(q),1);if(k===1){const w=pick([2,2,3]),a=ri(1,P-w);for(let q=a;q<a+w;q++){const[u,v]=at(q);set(u,v,0);L.H[v*N+u]=2.3}}
 else if(R()<.42){const a=ri(2,P-2);for(let q=1;q<P;q++){const[u,v]=at(q);const[s,t]=cx(1,0);set(u+s,v+t,1);set(u-s,v-t,1)}const[u,v]=at(a),[s,t]=cx(1,0);for(const e of[-1,0,1]){const I=(v+t*e)*N+u+s*e;if(L.T[I]===undefined)continue;L.T[I]=0;L.H[I]=.95;L.St[I]=3;L.Fs[I]=2;L.Cs[I]=3;L.C[I]=1}}};
for(const e of ed)wl(...e);
// lone pillars where it is too open
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(R()<.2){const x=X0+i*P+ri(3,P-3),z=Z0+j*P+ri(3,P-3);if(tile(x,z)===0&&!L.C[z*N+x])L.T[z*N+x]=1}
return{X0,Z0,X1,Z1,P,nx,nz}}
// open up anything that got shut in
function joinUp(M,sx,sz){const N=L.N,m=new Int16Array(N*N);for(let k=0;k<400;k++){bfs(sx,sz,m);const c=[];for(let z=M.Z0;z<=M.Z1;z++)for(let x=M.X0;x<=M.X1;x++){const i=z*N+x;if(L.T[i]!==1)continue;for(const[a,b]of[[1,0],[0,1]]){let p=-1,q=-1;for(const w of[1,2]){if(p<0&&L.T[i+w*(a+b*N)]!==1&&!L.C[i+w*(a+b*N)])p=i+w*(a+b*N);if(q<0&&L.T[i-w*(a+b*N)]!==1&&!L.C[i-w*(a+b*N)])q=i-w*(a+b*N)}if(p<0||q<0)continue;if(m[p]>=0!==m[q]>=0){let ok=1;for(let j=q;j<=p;j+=a+b*N)if(L.C[j])ok=0;if(ok)c.push([q,p,a+b*N])}}}
 if(!c.length)return true;const[q,p,s]=pick(c);for(let j=q;j<=p;j+=s)if(L.T[j]===1){L.T[j]=0;L.H[j]=2.3}}return false}
// furniture that ended up inside the walls
function wedged(M,n){const N=L.N;let k=0;for(let t=0;t<n*140&&k<n;t++){const x=ri(M.X0+1,M.X1-1),z=ri(M.Z0+1,M.Z1-1);if(tile(x,z)!==1)continue;const[a,b]=pick(D4);if(tile(x+a,z+b)!==0||tile(x-a,z-b)!==1&&R()<.5||L.C[(z+b)*N+x+a]||hgt(x+a,z+b)<2.6)continue;let bad=0;for(const w of[-1,1])if(tile(x+w*b,z+w*a)!==1||tile(x+a+w*b,z+b+w*a)!==0||L.C[(z+b+w*a)*N+x+a+w*b])bad=1;if(bad||L.circ.some(c=>hyp(c[0]-x-a,c[1]-z-b)<c[2]+1)||L.closets.some(c=>hyp(c.fx-x-a,c.fz-z-b)<2.4))continue;
 k++;const yw=atan2(a,-b),wx=x+.5+a*.5,wz=z+.5+b*.5,r=R(),J=(R()-.5)*.35,at=(f,d,y=0,p=0,ro=0,g=1,yo=0,...q)=>{K[f](ST(xf(wx+a*d,y,wz+b*d,yw+yo,p,ro),g),...q)},bl=(d,q)=>block(wx+a*d,wz+b*d,q);
 (L.wd=L.wd||[]).push([wx,wz,a,b,r]);
 if(r<.34){at(pick(['cloudbed','heartbed','canopy']),.1+R()*.5,0,0,0,1,R()<.75?J:PI/2);bl(.45,.85)}
 else if(r<.52){at('sofa',.05+R()*.2,R()<.3?.5:0,0,R()<.3?.5:0,1,J);bl(.1,.75)}
 else if(r<.62){at('bunny',.15+R()*.2,R()<.35?1.15:0,0,J,1,J);bl(0,.45)}
 else if(r<.68){at('draw',.02,.35*R(),0,J*2,1);bl(0,.4)}
 else if(r<.73){at('house',.0,R()<.5?.9:0,.2*R(),J,1);bl(0,.4)}
 else if(r<.78)for(let i=0;i<4;i++)at('puff',.02+R()*.1,.2+i*.55,-PI/2,0,.9);
 else if(r<.84){at('vanity',.1,0,0,J,1);bl(.05,.5)}
 else if(r<.92){at('tiny',.25,1.05+R()*.5,.5,J,1)}
 else{at('cloudbed',.2,1.15,PI/2-.15,0,.92);bl(0,.35)}}
return k}
const flood=(x0,z0,x1,z1,s,p)=>{for(let x=x0+s/2;x<x1;x+=s)for(let z=z0+s/2;z<z1;z+=s)L.lights.push([x,z,0,p*(.75+R()*.5),0,0])};
const cells=(M,f)=>{for(let j=0;j<M.nz;j++)for(let i=0;i<M.nx;i++)f(M.X0+i*M.P+1,M.Z0+j*M.P+1,i,j)};
function fill(M,o){const N=L.N,keep=o.keep||(()=>false);
cells(M,(x,z)=>{const h=L.H[(z+3)*N+x+3],f=R()<.15?1:0;if(R()<o.lit&&tile(x+2.5,z+2.5)===0&&hgt(x+2.5,z+2.5)>2.5)panel(x+2.5,z+2.5,hgt(x+2.5,z+2.5),1.5,f)});
// wardrobes stand in flat bits of wall
let k=0;const cs=[];cells(M,(x,z)=>cs.push([R(),x,z]));cs.sort((a,b)=>a[0]-b[0]);for(const[,x,z]of cs){if(k>=o.closets)break;if(keep(x,z))continue;const s=slots(x,z,M.P-1,M.P-1);if(s.length){slotC(pick(s));k++}}
markB();wedged(M,o.wedge);
cells(M,(x,z)=>{if(keep(x,z)||R()>o.dress)return;for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(tile(x+a,z+b)!==0||L.C[(z+b)*N+x+a]||L.B[(z+b)*N+x+a])return;if(L.circ.some(c=>c[0]>x-.6&&c[0]<x+6.6&&c[1]>z-.6&&c[1]<z+6.6))return;dress(x,z,pick([1,2,3,4,6,7,8,9,10]))});markB()}
// arrow boards along the real way there
function arrows(tx,tz,n){const N=L.N,m=new Int16Array(N*N);bfs(tx,tz,m);const D=m[floor(L.start[1])*N+floor(L.start[0])],p=[];let i=floor(L.start[1])*N+floor(L.start[0]);while(m[i]>0){p.push(i);i=[i+1,i-1,i+N,i-N].filter(j=>m[j]===m[i]-1)[0];if(i==null)break}let last=-9;for(let q=4;q<p.length-6;q++){if(q-last<D/n)continue;const x=p[q]%N,z=p[q]/N|0,X=p[q+6]%N-x,Z=(p[q+6]/N|0)-z;for(const[a,b]of D4){let w=1;while(w<4&&tile(x+a*w,z+b*w)===0)w++;if(tile(x+a*w,z+b*w)!==1||hgt(x+a*(w-1),z+b*(w-1))<2.2)continue;const s=-b*X+a*Z;if(abs(s)<4)continue;if(tile(x+a*w-b,z+b*w+a)!==1||tile(x+a*w+b,z+b*w-a)!==1)continue;const wx=x+.5+a*(w-.5),wz=z+.5+b*(w-.5);if(L.circ.some(c=>hyp(c[0]-wx,c[1]-wz)<c[2]+.9)||L.closets.some(c=>hyp(c.x-wx,c.z-wz)<1.4))continue;sign(xf(wx-a*.02,1.72,wz-b*.02,atan2(-a,b)),1.15,.5,s>0?'arR':'arL');last=q;break}}}

BUILD[2]=()=>{const N=L.N,I=xf(0,0,0);LO=1;
const M=maze(2,38,130,129,7);L.start=[66.5,126.5,0];rct(63,123,69,128,i=>{L.T[i]=0;L.C[i]=0;L.H[i]=2.7;L.St[i]=0;L.Fs[i]=0;L.Cs[i]=0});
// the car park, with the shop at the far end of it
room(38,6,94,37,9,0,4,0);rct(38,37,94,38,i=>{L.T[i]=1;L.C[i]=0});for(const x of[44,64,86])rct(x,36,x+3,41,i=>{L.T[i]=0;L.C[i]=0;L.H[i]=2.7;L.St[i]=0;L.Fs[i]=0;L.Cs[i]=0});
if(!joinUp(M,66,126))return false;LO=0;storefront(66,6.1,26,true);L.gateway=[66,7.6];L.exitR=[66,8.4];
paint(38,13.4,94.9,13.7,[.95,.6,.7]);for(let x=41;x<94;x+=3.4)if(x<58||x>74)paint(x,14.4,x+.12,19.6,[.98,.9,.88]);for(let x=39;x<94;x+=3.4)paint(x,28,x+1.6,28.14,[.98,.82,.7]);
const cc=(x,z,y,c,sk,p=0,r=0,lit=0)=>{car(xf(x,-sk,z,y,p,r),c,lit);block3(x,z,y,1.35,.95)};
cc(47,17,PI-.12,[.86,.55,.64],.5,.07,.05);cc(83.5,16.6,PI+.5,[.5,.36,.42],.62,-.08,.1,1);cc(89,30,.7,[.92,.86,.84],.2,.03,0);cc(43,31,-.4,[.72,.8,.82],.85,-.12,.06);L.lights.push([82,13,0,2.4,0,0]);
for(const[x,z]of[[51.5,8.4],[80.5,8.4],[41,9.5],[91.5,10],[41,22],[91.5,22]]){blossom(xf(x,0,z,R()*6),3.6);block(x,z,.3);tube(xf(x,0,z),.9,.95,0,.22,14,CRM,8);disc(xf(x,0,z),.88,.2,14,[.5,.36,.33],8)}for(const x of[53.5,54.6,77.6,78.8]){shrub(xf(x,0,7.8),.6);block(x,7.8,.5)}
tvset(58.6,20.5,PI-.5,1.5);tvset(75,33.6,-.6+PI*.4,1);sign(xf(62.2,2.4,37-.03,0),2.2,.56,'park');
for(const[x,z]of[[48,22],[66,22],[84,22],[56,32],[76,32],[66,14]])panel(x,z,9,1.7,x===48?1:0,1.6,1.6);
flood(38,6,95,37,7,.95);LO=1;fill(M,{lit:.92,closets:42,wedge:88,dress:.13,keep:(x,z)=>hyp(x+3-66,z+3-126)<7});L.B[floor(L.exitR[1])*N+66]=0;
const m=new Int16Array(N*N);bfs(L.start[0],L.start[1],m);const e=m[floor(L.exitR[1])*N+66];if(e<0||L.closets.length<30)return false;let ok=0;for(const c of L.closets)if(m[floor(c.fz)*N+floor(c.fx)]>=0)ok++;if(ok<L.closets.length*.9)return false;
for(let z=121;z<126;z++)if(L.B[z*N+66])return false;
sign(xf(66.5,1.75,128.98,0),2.2,.55,'paws');arrows(L.exitR[0],L.exitR[1],7);signs();return true};

/* ---------- Koudonald's ---------- */
const BUN=[.95,.66,.72];
function burger(T,g=1){const q=ST(T,g);ell(q,0,.03,0,.13,.035,.13,BUN,10,14,6);tube(q,.135,.135,.05,.085,14,[.42,.2,.14],8);disc(q,.135,.085,14,[.42,.2,.14],8);box(mul(q,xf(0,.092,0,.4)),0,0,0,.24,.01,.24,[1,.8,.4]);for(let i=0;i<9;i++)ell(q,cos(i*.7)*.12,.1,sin(i*.7)*.12,.035,.012,.035,[.5,.72,.4],8,6,4);ell(q,0,.11,0,.14,.1,.14,BUN,10,16,7,.5,1);for(const s of[-1,1]){spike(ap(q,s*.07,.17,0),ap(q,s*.1,.27,0),.045,BUN,10);ell(q,s*.045,.155,-.118,.012,.016,.01,INK,3,6,4)}bow(mul(q,xf(0,.075,-.145)),.07)}
function fries(T,g=1){const q=ST(T,g);loft(q,[[0,.06,.035],[.14,.09,.05]],4,PDK,8);heart(mul(q,xf(0,.075,-.055)),.035,.015,CRM,8);for(let i=0;i<11;i++)limb(ap(q,-.055+(i%6)*.021,.05,i<6?-.02:.02),ap(q,(-.07+(i%6)*.028)*1.15,.2+R()*.05,(i<6?-.03:.03)),.016,[1,.82,.48])}
function kater(T,g=1){const q=ST(T,g);tube(q,.05,.065,0,.2,14,[.66,.87,.92],10);tube(q,.07,.07,.2,.215,14,CRM,3);disc(q,.07,.215,14,CRM,3);limb(ap(q,.01,.2,0),ap(q,.03,.32,0),.012,PDK);heart(mul(q,xf(0,.11,-.062)),.03,.01,PDK,8)}
const FOOD={burger,fries,kater};
function booth(x,z,y){const T=xf(x,0,z,y);for(const s of[-1,1]){rb(mul(T,xf(0,.24,s*.95)),0,0,0,1.3,.46,.5,.08,[.96,.66,.75],8);rb(mul(T,xf(0,.74,s*1.2)),0,0,0,1.3,.74,.16,.08,[.98,.8,.85],8)}tube(T,.06,.06,0,.7,10,CRM,3);rb(T,0,.73,0,1.2,.06,.72,.03,CRM,3);if(R()<.7)FOOD[pick(['burger','fries','kater'])](mul(T,xf(-.3+R()*.6,.76,0,R()*6)));block(x,z,.55);const c=cos(y),s=sin(y);for(const q of[-1,1])block(x-s*q*1.05,z+c*q*1.05,.6);L.seats.push({x:x+s*.92,z:z-c*.92,yaw:y+PI,h:.47,w:.3})}
/* ---------- the other Kou's ---------- */
BUILD[3]=()=>{const N=L.N,I=xf(0,0,0);LO=1;
const M1=maze(6,82,122,100,6,{h:2.8}),M2=maze(6,31,122,50,6,{h:2.6,fs:3});
// the showroom
room(44,101,84,123,4.6,4,3,3);rct(62,101,66,123,i=>L.Fs[i]=1);rct(44,111,84,113,i=>L.Fs[i]=1);rct(44,100,84,100,i=>{L.T[i]=1;L.C[i]=0});L.start=[64.5,121.5,0];
const gap=(x0,z0,x1,z1,h=2.6,fs=0,st=0)=>rct(x0,z0,x1,z1,i=>{L.T[i]=0;L.C[i]=0;L.H[i]=h;L.St[i]=st;L.Fs[i]=fs;L.Cs[i]=0});
for(const x of[50,63,77])gap(x,98,x+2,100);
// the nap room, off the back halls
rct(104,86,122,100,i=>{L.T[i]=1;L.C[i]=0});room(107,88,117,97,3,4,5,3);gap(105,92,106,93,2.3);gap(102,91,104,94,2.8);
// the pools
rct(6,81,122,81,i=>{L.T[i]=1;L.C[i]=0});rct(6,51,122,51,i=>{L.T[i]=1;L.C[i]=0});room(16,52,110,80,11,1,7,3);
gap(62,80,65,82,2.7,7,1);gap(62,49,65,52,2.7,7,1);L.gate1=[62,81,65,81];
const pool=(a,b,c,d)=>{rct(a,b,c-1,d-1,i=>{L.C[i]=2;L.Fs[i]=255});for(let x=a;x<c;x+=6)for(let z=b;z<d;z+=6)quad([[x,-.2,z],[min(c,x+6),-.2,z],[min(c,x+6),-.2,min(d,z+6)],[x,-.2,min(d,z+6)]],[0,1,0],W3,5,.5,.5);for(const z of[b,d])box(I,(a+c)/2,-.12,z,c-a+.5,.34,.34,CRM,10);for(const x of[a,c])box(I,x,-.12,(b+d)/2,.34,.34,d-b+.5,CRM,10)},W3=[1,1,1];
pool(42,58,86,75);pool(20,60,36,72);
// windows from the back halls down onto the water
for(const x of[24,34,44,76,86,96]){rct(x,81,x+3,81,i=>{L.T[i]=0;L.H[i]=2.3;L.St[i]=1;L.B[i]=1});rct(x,82,x+3,83,i=>{L.T[i]=0;L.C[i]=0;L.H[i]=2.8;L.St[i]=0;L.Fs[i]=0;L.Cs[i]=0});L.rects.push([x,81.1,x+4,81.9]);box(I,x+2,.45,81.5,4,.9,.3,[.98,.8,.86],8);for(let q=0;q<5;q++)box(I,x+q,1.6,81.5,.07,1.5,.1,CRM);L.win=(L.win||[]).concat([[x+2,82.6]])}
// deep: food on the left, a car park on the right
room(24,5,57,30,5,4,1,3);room(58,5,104,30,7,0,4,0);for(const x of[34,48,70,90])gap(x,29,x+3,33);
if(!joinUp(M1,64,99)||!joinUp(M2,64,49))return false;
LO=1;
// showroom stock
const put=(f,x,z,y,r,...a)=>{K[f](xf(x,0,z,y),...a);if(r)block(x,z,r)};
for(const z of[104.4,108.4,116,120])for(const x of[47,51.4,55.8]){put(pick(['heartbed','cloudbed','canopy']),x,z,PI,1);seat(x,z,PI,.55,.5);if(x<55){K.draw(xf(x+2.2,0,z-.7,PI));block(x+2.2,z-.7,.42);K.night(xf(x+2.2,.83,z-.7),true)}}
LO=1;for(const z of[104,107])for(let x=70;x<82;x+=2.4)put('tiny',x,z,PI,.55);LO=0;put('sofa',73,117,PI,.85);put('sofa',79,117,PI,.85);put('table',76,119.4,0,.5);put('bunny',73,120.4,-.6,.45);put('bunny',79,120.4,.6,.45);put('pile',81.6,110,0,.8);put('vanity',70,110,0,.5);put('house',73,109.6,PI,.45);put('house',74.4,109.6,PI,.45);
sign(xf(64.5,3.4,101.03,PI),6,1.5,'main',true,1.3);sign(xf(44.03,2.6,110,PI/2),2.4,1.2,'c',true);sign(xf(84.97,2.6,110,-PI/2),2.4,1.2,'d',true);for(const z of[105,118])garland([44.2,z],[84.8,z],4.3,30);for(const s of[-1,1])box(I,64.5+s*.6,1.2,123.95,1.1,2.4,.06,[.07,.03,.06],4,0,0);sign(xf(64.5,2.8,123.96,0),1.3,.33,'exit',true,1.2);tvset(60.5,103,PI-.35,1.4);tvset(80,122.3,0,1);
for(const x of[48,56,64.5,73,81])for(const z of[105,111,117,121])panel(x,z,4.6,1.7,R()<.12?1:0);
closet(44.5,113,PI/2);closet(84.5,115,-PI/2);closet(58.5,101.5,PI);closet(82.6,101.5,PI);
// Cou's room
{K.heartbed(xf(114.6,0,90.4,PI),[.62,.82,.74]);block(114.6,90.4,1);K.draw(xf(112.6,0,88.9,PI));block(112.6,88.9,.42);K.night(xf(112.6,.83,88.9),true);K.sofa(xf(116.6,0,95,-PI/2),[.62,.82,.74]);block(116.6,95,.85);K.pile(xf(109,0,96.4));block(109,96.4,.7);K.star(xf(108,0,89,0),true);block(108,89,.2);for(const[x,z]of[[111,95.6],[112.2,96.6],[115,97.2]])kitty(xf(x,0,z,R()*6),C1());sign(xf(104.98,1.9,90.6,-PI/2),1.5,.38,'couR');L.lights.push([108,89.6,0,1,0,0],[112.6,90,0,.7,0,0]);panel(112.5,93,3,1.5);tvset(110.4,97.2,.1,.8);L.cou=[112.2,92.4]}
// water park things
flood(16,52,111,81,7.4,1.25);for(const x of[24,38,52,64,76,90,103])for(const z of[55.5,66,77.5])panel(x,z,11,x>50&&x<80?2.3:1.9,R()<.1?1:0,2,.6);for(const[x,z]of[[50,62],[64,62],[78,62],[50,71],[64,71],[78,71],[28,66]])L.lights.push([x,z,0,1.3,0,0]);
sign(xf(63.9,7.6,52.04,PI),13,2.4,'pool',false,1.25);sign(xf(16.03,3,66,PI/2),3,1,'wet');sign(xf(109.97,3,60,-PI/2),3,1,'wet');sign(xf(64,3.6,81-.03,0),2.4,.8,'wet');
kou({mode:'stand',x:64,z:66.5,yaw:PI,big:3.9,base:-.9,wave:1,op:0,hy:.12,tilt:.08});for(const[a,b]of[[63,66.5],[65,66.5]])block(a,b,1.2);
for(const[x,z,y]of[[48,63,.4],[54,71,2],[74,62,1.1],[81,70,2.8],[26,67,.9]])K.cloudbed(xf(x,-.24,z,y,.03,.04));for(const[x,z,g]of[[58,61,3],[71,72,3.6],[31,63,2.6],[83,61,2.4]])kitty(ST(xf(x,-.3,z,R()*6),g),C1());
for(const[x,z]of[[40,55],[48,55],[78,55],[86,55],[46,78],[56,78.4],[74,78.4],[84,78]]){tube(xf(x,0,z),.035,.035,0,2.3,8,CRM,3);tube(xf(x,0,z),1.3,.05,1.95,2.45,12,C1(),8);tube(xf(x,0,z),1.28,.04,1.94,2.43,12,[.8,.5,.6],8,true);block(x,z,.12);K.tiny(xf(x+1.3,0,z,PI/2));block(x+1.3,z,.5)}
// slides: a tower, one you can ride, two you can not
{const tw=[100,60];for(const a of[-1.6,1.6])for(const b of[-1.6,1.6])box(I,tw[0]+a,3.1,tw[1]+b,.22,6.2,.22,[.98,.7,.79],3);box(I,tw[0],6.1,tw[1],3.6,.18,3.6,CRM);for(let i=0;i<20;i++)box(I,tw[0]+2.1,.15+i*.3,tw[1]+7.2-i*.36,1.2,.12,.4,i%2?CRM:[.98,.78,.84]);for(const s of[-1,1])limb([tw[0]+2.1+s*.6,1,tw[1]+7.2],[tw[0]+2.1+s*.6,7,tw[1]+.2],.06,PDK);L.rects.push([101.3,59.6,102.9,67.6]);for(const a of[-1.6,1.6])for(const b of[-1.6,1.6])block(tw[0]+a,tw[1]+b,.2);
 const sp=(fn,n,r,c)=>{const p=[];for(let i=0;i<=n;i++)p.push(fn(i/n));hose(p,p.map(()=>r),12,c,10);return p};
 L.slide=sp(u=>{const a=PI*.5+u*PI*3.1,q=min(1,u*4)*(1-clamp((u-.8)*5))*4;return[mix(98.6,87,u)+cos(a)*q-.0,mix(6.9,.35,u**.9),mix(60,64,u)+sin(a)*q*.8-min(1,u*4)*.0]},46,.8,[.99,.62,.74]);
 sp(u=>[mix(99,80,u),mix(6.7,.3,u*u*(3-2*u)),58.6-2.2*sin(u*PI)*1],24,.7,[.72,.88,.9]);
 {const a=[108,70];sp(u=>{const g=u*PI*5;return[mix(104,102,u)+cos(g)*2.6,9.4-u*8.8,75+sin(g)*2.6]},60,.65,[.86,.76,.96]);tube(xf(104-.6,0,75),.25,.25,0,10,10,CRM,3);block(103.4,75,.4);for(let i=0;i<8;i++){const g=i*.8;block(103+cos(g)*2.7,75+sin(g)*2.7,.5)}}
 for(const i of[8,18,28,38]){const p=L.slide[i];if(p[1]>1.4)limb([p[0],0,p[2]],[p[0],p[1]-.7,p[2]],.12,CRM)}L.ride=[102.1,68.6]}
closet(16.5,57,PI/2);closet(16.5,75,PI/2);closet(109.5,55,-PI/2);closet(109.5,77.5,-PI/2);closet(56,52.5,PI);closet(72,52.5,PI);closet(32,79.5,0);closet(92,79.5,0);tvset(68.6,53.2,PI,1.5);tvset(20,78.6,.5,1.2);
// Koudonald's
{const y=11;for(let x=27;x<50;x+=1.5){box(I,x+.75,.52,y,1.5,1.04,.75,[.98,.74,.81],8);box(I,x+.75,.52,y+.39,1.3,.8,.02,[1,.9,.9],8);heart(xf(x+.75,.55,y+.42,PI),.16,.03,PDK)}rb(I,38.25,1.08,y,22.8,.08,.95,.03,CRM,3);L.rects.push([26.9,10.5,49.8,11.5]);
 sign(xf(38.4,4.28,8.99,PI),7.6,1.3,'koud',false,1.5);for(const x of[31,38.4,45.8]){box(I,x,2.7,8.9,5.4,1.75,.12,PDK);sign(xf(x,2.7,8.97,PI),5.2,1.65,'menu',false,1.35)}for(const s of[27.6,49.2])limb([s,3.5,8.9],[s,5,8.9],.06,CRM);
 for(let x=26;x<56;x+=2.2){if(x>50)continue;rb(I,x,.5,6,2,.98,.8,.05,CRM,10);if(R()<.5)burger(xf(x-.5,.99,6,PI));if(R()<.5)fries(xf(x+.3,.99,6,PI))}rb(I,52.8,1.05,6,1.6,2.1,.9,.06,[.72,.88,.9],10);for(let i=0;i<3;i++){box(I,52.35+i*.45,1.5,6.48,.3,.4,.06,C1());kater(xf(52.35+i*.45,.98,6.6,PI))}L.rects.push([25,5.4,54,6.6]);
 for(const x of[30,34,42,46]){box(mul(I,xf(x,1.3,y,0,0,0)),0,0,.05,.46,.36,.3,[.99,.86,.88],10);box(I,x,1.33,y-.12,.34,.22,.02,[.3,.1,.18],4,0,0)}
 for(const[x,z]of[[28,16],[32.5,16],[37,16],[41.5,16],[46,16],[28,21.5],[32.5,21.5],[46,21.5],[28,27],[41.5,27],[46,27]])booth(x,z,0);LO=1;for(const x of[29,34,40,46,52])for(const z of[8,14,20,26])panel(x,z,5,1.8,R()<.15?1:0);
 LO=0;kou({mode:'stand',x:53.4,z:14.4,yaw:-PI/2-.5+PI,big:1.15,base:.28,wave:1,op:0,hy:0});tube(xf(53.4,0,14.4),.9,.85,0,.28,20,[.98,.8,.85],8);disc(xf(53.4,0,14.4),.85,.28,20,CRM,8);block(53.4,14.4,.95);
 tvset(55.9,20,-PI/2,1.5,1.3);tvset(24.9,19,PI/2,1.5,1.3);closet(24.5,24,PI/2);closet(52,29.5,0);garland([24.2,13],[57.6,13],4.7,26);
 L.items=[[36.4,'burger'],[38.4,'fries'],[40.4,'kater']].map(([x,k])=>({x,z:y,on:0,k,h:1.12}));for(const o of L.items)rb(I,o.x,1.13,y+.12,.7,.03,.5,.01,PDK,3)}
flood(58,5,105,31,7,1.05);
// outside: a car stuck in the ground, and four more that are each a bit less stuck
rct(56,14,58,24,i=>{L.T[i]=0;L.C[i]=0;L.H[i]=4.2;L.St[i]=0;L.Fs[i]=4;L.Cs[i]=0});paint(56,14,56.3,25,CRM);
[[1.22,.2,.12],[.88,.14,-.08],[.55,.08,.05],[.26,.04,-.02],[0,0,0]].forEach(([d,p,r],i)=>{const x=64+i*8.2,z=11.4;car(xf(x,-d,z,PI,p,r),[.9,.52,.63],i===4?1:0);block3(x,z,0,1.35,.98);for(const s of[-1,1])paint(x+s*2.1-.07,7.4,x+s*2.1+.07,15.4,CRM);paint(x-2.1,7.4,x+2.1,7.54,CRM);rb(I,x,.1,7.9,1.7,.18,.24,.05,[.98,.8,.85],8)});
// the road is only a picture of a road, and it carries on up the wall
paint(58,18.6,105,18.85,[.98,.9,.88]);paint(58,26,105,26.25,[.98,.9,.88]);for(let x=59;x<104;x+=3.2)paint(x,22.3,x+1.7,22.5,[1,.82,.5]);{const w=(z0,z1,c,y0,y1,e=0)=>quad([[104.985-e,y0,z0],[104.985-e,y0,z1],[104.985-e,y1,z1],[104.985-e,y1,z0]],[-1,0,0],c,8,.5,.5);w(18.6,26.25,[.3,.27,.28],0,7);w(18.6,18.85,[.98,.9,.88],0,7,.01);w(26,26.25,[.98,.9,.88],0,7,.01);for(let y=.4;y<7;y+=2.4)w(22.3,22.5,[1,.82,.5],y,min(7,y+1.4),.01)}
paint(61,18.9,61.45,22.3,[.98,.9,.88]);stopSign(xf(60.2,2.15,18.1,PI/2),2.15,.45);block(60.2,18.1,.12);stopSign(xf(99,1,27.6,-PI/2+.3,.1,.3),1.4,.45);block(99,27.6,.12);stopSign(xf(81,2.4,27.4,-PI/2),2.4,.45);block(81,27.4,.12);
for(const[x,z]of[[60,28.6],[78,28.8],[100,8]]){blossom(xf(x,0,z,R()*6),3.6);block(x,z,.3)}tvset(72.5,28.4,.2,1.4);closet(94.6,29.5,0);closet(103.4,14,-PI/2);sign(xf(84,3.2,5.03,PI),2.6,.66,'park',true);
for(const[x,z,f]of[[64,12,0],[76,12,1],[88,12,0],[98,12,0],[64,23,0],[80,23,0],[96,23,1]])panel(x,z,7,1.9,f,1.4,1.4);
L.cps=[L.start,[103.5,93,-PI/2],[63.9,54,0],[49.5,28.2,0]];
const nr=(x,z)=>x>98&&z>83;LO=1;fill(M1,{lit:.85,closets:16,wedge:20,dress:.1,keep:nr});fill(M2,{lit:.8,closets:18,wedge:22,dress:.1});
sign(xf(63.9,2.2,48.98,0),.01,.01,'food');
const m=new Int16Array(N*N);L.exitR=null;bfs(L.start[0],L.start[1],m);for(const[x,z]of[[103.5,93],[L.cou[0]-1.6,L.cou[1]],[63.9,54],[49.5,28.2],[38.4,13],[62,20],L.ride,...L.win])if(m[floor(z)*N+floor(x)]<0)return false;
if(L.closets.filter(c=>m[floor(c.fz)*N+floor(c.fx)]>=0).length<30)return false;
// boards pointing at the next thing
for(const[a,b,k,n]of[[[63.9,48],[49.5,30],'food',4]]){const s=L.start;L.start=[a[0],a[1],0];arrows2(b[0],b[1],n,k);L.start=s}signs();return true};
function arrows2(tx,tz,n,key){const N=L.N,m=new Int16Array(N*N);bfs(tx,tz,m);let c=0;for(let t=0;t<900&&c<n;t++){const x=ri(8,120),z=ri(33,48);if(tile(x,z)!==0||m[z*N+x]<0||m[z*N+x]>40)continue;const[a,b]=pick(D4);if(tile(x+a,z+b)!==1||tile(x+a+b,z+b+a)!==1||tile(x+a-b,z+b-a)!==1)continue;if(L.circ.some(q=>hyp(q[0]-x-.5,q[1]-z-.5)<q[2]+1.2)||L.closets.some(q=>hyp(q.x-x-.5,q.z-z-.5)<1.6))continue;sign(xf(x+.5+a*.48,1.72,z+.5+b*.48,atan2(-a,b)),1.2,.4,key);c++}}
function signs(){let c=0;for(const q of L.closets){if(c++%3)continue;const s=xf(q.x,2.42,q.z,q.yaw);if(hgt(q.fx,q.fz)>2.6)sign(mul(s,xf(0,0,-.35)),.9,.28,'hide')}}
