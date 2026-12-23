// Cou's Play House, and the big things, both inside the town below
const PC=[[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45],[.95,.55,.25],[.62,.45,.8]];
const DK={x0:24.4,z0:18.4,x1:32.6,z1:24.6,y:5.6};// the deck you can climb to
// the slide: off the deck, round a spiral, out onto the foam
const SL=(()=>{const p=[[24.9,5.6,21.5],[23.4,5.5,21.5],[21.6,5.2,21.5]];for(let i=1;i<=30;i++){const u=i/30,a=-PI/2-u*PI*2.5;p.push([20.5+3.5*cos(a),5.2-4.75*u,25+3.5*sin(a)])}p.push([17,.3,24],[17,.12,22.4]);return p})();
const LAD=[[28.5,0,26.4],[28.5,.3,25.75],[28.5,5.2,25.3],[28.5,5.7,24.9],[28.5,5.6,24.1]];
function trough(ps,w,c){let pr=null;const n=ps.length;for(let i=0;i<n;i++){const a=ps[max(0,i-1)],b=ps[min(n-1,i+1)],dx=b[0]-a[0],dz=b[2]-a[2],l=hyp(dx,dz)||1,s=[-dz/l,dx/l],q=[[-w,.42],[-w*.8,.08],[-w*.35,-.06],[w*.35,-.06],[w*.8,.08],[w,.42]].map(([u,h])=>[ps[i][0]+s[0]*u,ps[i][1]+h,ps[i][2]+s[1]*u]);if(pr)for(let j=0;j<5;j++){const N=nm(cr(sub(q[j],pr[j]),sub(pr[j+1],pr[j]))),up=N[1]<0?N.map(v=>-v):N,f=[pr[j],pr[j+1],q[j+1],q[j]];quad(f,up,shade(c,i%2?1:.93),8);quad(f.map(v=>[v[0],v[1]-.03,v[2]]),up.map(v=>-v),shade(c,.7),8)}if(pr)for(const j of[0,5])limb(pr[j],q[j],.08,shade(c,1.1),.08,8);pr=q}}
const net=(a,b,c,d,n,m)=>{const g=(u,v)=>lp3(lp3(a,b,u),lp3(d,c,u),v);for(let i=0;i<=n;i++)limb(g(i/n,0),g(i/n,1),.025,[.16,.15,.14]);for(let j=0;j<=m;j++)limb(g(0,j/m),g(1,j/m),.025,[.16,.15,.14])};
// a plain house in one piece, for stacking
function hbox(T,c,w=9,h=5.4,d=8,open=0){if(!open)box(T,0,h/2,0,w,h,d,c,0,99,6);const wh=[.86,.84,.76],sl=.4;for(const s of[-1,1])box(mul(T,xf(0,h+.02+d/4*.42,s*(d/4+.12),0,-s*sl)),0,0,0,w+.7,.14,d/2/cos(sl)+.5,[.3,.25,.22],8);for(let i=0;i<6;i++)for(const s of[-1,1])box(T,s*(w/2-.08),h+.13+i*.27,0,.14,.27,d*(1-(i+.3)/6.4),shade(c,.95));for(const s of[0,PI])for(const[u,y]of[[-3,1.6],[3,1.6],[-3,4.1],[0,4.1],[3,4.1]]){const q=mul(mul(T,xf(0,0,0,s)),xf(u,y,-d/2));box(q,0,0,-.03,1.3,1.4,.08,wh);const l=R()<.4;box(q,0,0,-.07,1.1,1.2,.03,l?[1,.82,.48]:[.05,.06,.07],4,0,0);box(q,0,0,-.09,.06,1.2,.03,wh);box(q,0,0,-.09,1.1,.06,.03,wh)}for(const s of open?[0]:[0,PI]){const q=mul(mul(T,xf(0,0,0,s)),xf(0,1.05,-d/2));box(q,0,0,-.04,1.3,2.3,.1,wh);box(q,0,-.04,-.08,1,2.1,.06,[.4,.14,.1]);ell(q,.36,0,-.14,.05,.05,.05,[.82,.66,.28],3,8,5)}for(const s of[-1,1]){const q=mul(mul(T,xf(0,0,0,s*PI/2)),xf(0,3.4,-w/2));box(q,0,0,-.03,1.3,1.4,.08,wh);box(q,0,0,-.07,1.1,1.2,.03,[.05,.06,.07],4,0,0)}}

function playBuild(blk,frame,lidY){const I=xf(0,0,0),N=L.N,Hp=16;
// a forecourt off the barn road
room(44,45,61,55,Hp,0,4,0);rct(44,45,46,55,i=>L.Fs[i]=6);rct(59,45,61,55,i=>L.Fs[i]=6);
blk(4,4,62,44,13.6,[.95,.58,.24],Hp);room(6,6,60,42,14.6,4,5,1);room(50,43,51,44,3,4,5,2);// a wide way in, always open
const f=xf(51,0,45,PI),wh=[.95,.94,.88];for(const s of[-1,1])rb(f,s*1.2,1.6,-.1,.36,3.3,.36,.12,PC[s>0?0:1]);rb(f,0,3.25,-.1,2.9,.4,.4,.12,PC[2]);sign(xf(51,5.2,45.08,PI),8.4,1.6,'cou',false,1.35);for(const x of[46.6,55.4,58.6])for(const y of[2.2,7.6]){tube(mul(xf(x,y,45,PI),xf(0,0,0,0,-PI/2)),.95,.95,-.02,.12,22,wh,10);disc(mul(xf(x,y,45,PI),xf(0,0,0,0,-PI/2)),.8,.13,22,[1,.86,.52],4)}for(let i=0;i<22;i++)rb(xf(44.6+i*.78,12.6+.5*abs(sin(i*.9)),45.02),0,0,0,.72,2.4,.3,.12,PC[i%6]);
// him, but the right way round, ten metres tall and made of foam
{const lo=LO;LO=0;mascot({on:true,big:4.7,skin:'cou',x:46.6,z:48.4,yaw:PI-.35,mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:.1,base:0,step:0,wave:1,band:0,gun:0,aim:0,fall:0,gait:0});LO=lo;L.circ.push([46.6,48.4,1.9],[43.9,48,1])}
for(const[x,z]of[[50,51],[56,49],[49,46.6],[55,54]])L.lights.push([x,z,0,2.2,0,0]);lit4(52,50,Hp,1.6,0,3.4,.6);
// light, high up
for(let x=10;x<60;x+=9)for(let z=10;z<42;z+=8)lit4(x,z,14.6,4.2,R()<.16?1:0,3,.7);
for(const[x,z]of[[34,14],[34,30],[50,14],[50,30],[14,34]]){rb(I,x,7.3,z,.9,14.6,.9,.2,PC[(x+z)%6]);L.rects.push([x-.46,z-.46,x+.46,z+.46])}
// front desk, shoe shelves, a party table nobody sat at
F.table(xf(54,0,38,0));L.circ.push([54,38,.6]);for(const z of[33,34.2,35.4]){KT.shelf(xf(59.7,0,z,-PI/2),1.4);L.circ.push([59.7,z,.42])}KT.bench(xf(45.6,0,41.2,0));L.circ.push([45.6,41.2,.55]);sign(xf(51,2.9,42.98,0),1.3,.32,'exit',false,1.5);
for(const x of[54,56.4]){KT.rug2(xf(x,0,22),2,3);F.table(xf(x,0,22,PI/2));L.circ.push([x,22,.6]);for(const s of[-1,1])for(const q of[-.4,.4]){const T=xf(x+s*.75,0,22+q,s*PI/2);F.chair({r:shade(T.r,.7),u:shade(T.u,.7),b:shade(T.b,.7),t:T.t},PC[(x|0)%6])}for(let i=0;i<4;i++)spike([x-.3+i*.2,.78,22],[x-.3+i*.2,1.02,22],.07,PC[i])}for(let i=0;i<14;i++){const x=52+R()*7,z=18+R()*8,y=2.6+R()*4;ell(I,x,y,z,.2,.25,.2,PC[i%6],10,10,7);limb([x,y-.24,z],[x+.05,y-1.3,z],.008,[.8,.8,.75])}
// the ball pit
{const x0=36,x1=48,z0=25,z1=35;L.pit=[x0,z0,x1,z1];for(const[a,b,c,d]of[[x0,z0,x1,z0],[x0,z1,x1,z1],[x0,z0,x0,z1],[x1,z0,x1,31.4],[x1,34,x1,z1]])rb(I,(a+c)/2,.36,(b+d)/2,abs(c-a)+.5,.72,abs(d-b)+.5,.2,PC[(a+floor(d))%6]);L.rects.push([x0-.25,z0-.25,x1+.25,z0+.25],[x0-.25,z1-.25,x1+.25,z1+.25],[x0-.25,z0,x0+.25,z1],[x1-.25,z0,x1+.25,31.6],[x1-.25,33.8,x1+.25,z1]);{const lo=LO;LO=0;for(let i=0;i<430;i++){const x=mix(x0+.35,x1-.35,R()),z=mix(z0+.35,z1-.35,R());ell(I,x,.12+R()*.34,z,.18,.18,.18,PC[ri(0,4)],10,7,4)}LO=lo}box(I,42,.13,30,11.6,.02,9.6,[.4,.3,.4],8);
 rb(xf(39.6,.5,27.6,.5,.3,.2),0,0,0,1.8,1.8,1.8,.3,PC[1]);L.circ.push([39.6,27.6,1.1]);stopSign(xf(44.6,.7,32.6,.7,.4,.3),0,.5)}
// four trampolines
L.tramp=[];for(let i=0;i<4;i++){const x=39+(i%2)*4.6,z=11+(i>>1)*4.6;L.tramp.push([x-1.9,z-1.9,x+1.9,z+1.9]);box(I,x,.03,z,3.8,.05,3.8,[.07,.07,.08],8);for(const[a,b,w,d]of[[0,-2,4.3,.36],[0,2,4.3,.36],[-2,0,.36,4.3],[2,0,.36,4.3]])rb(I,x+a,.06,z+b,w,.13,d,.05,PC[i])}
// the tower: a deck you can stand on, more above that you cannot
{const{x0,z0,x1,z1,y}=DK;for(const x of[x0-.4,(x0+x1)/2,x1+.4])for(const z of[z0-.4,z1+.4]){tube(xf(x,0,z),.2,.2,0,12.4,12,PC[ri(0,5)],8);L.circ.push([x,z,.24])}for(const[h,c]of[[y,PC[1]],[y+3.4,PC[2]]]){box(I,(x0+x1)/2,h-.1,(z0+z1)/2,x1-x0+.8,.2,z1-z0+.8,shade(c,.8),8);for(const z of[z0-.4,z1+.4])rb(I,(x0+x1)/2,h-.1,z,x1-x0+1.2,.3,.3,.1,c)}
 const rail=(a,b,c,d)=>{net([a,y,b],[c,y,d],[c,y+1.1,d],[a,y+1.1,b],Math.max(2,Math.round(hyp(c-a,d-b)*2)),4);limb([a,y+1.12,b],[c,y+1.12,d],.1,PC[0],.1,8)};rail(x0-.3,z0-.3,x1+.3,z0-.3);rail(x1+.3,z0-.3,x1+.3,z1+.3);rail(x0-.3,z0-.3,x0-.3,20.6);rail(x0-.3,22.4,x0-.3,z1+.3);rail(x0-.3,z1+.3,27.9,z1+.3);rail(29.1,z1+.3,x1+.3,z1+.3);
 // roof, flag, ladder, nets down the side
 for(let i=0;i<8;i++)box(I,28.5,12.4+i*.24,21.5,(9.4-i*1.1),.24,(7.4-i*.86),PC[i%2?0:4],8);for(const s of[-1,1])limb([28.5+s*.36,0,25.9],[28.5+s*.36,6.7,25],.09,PC[2],.09,8);for(let i=0;i<14;i++){const u=i/14;limb([28.14,.35+i*.4,25.88-u*.72],[28.86,.35+i*.4,25.88-u*.72],.06,PC[i%2?1:0],.06,8)}net([x1+.5,0,z0],[x1+2.6,0,z0],[x1+.4,y,z0],[x1+.4,y,z0],5,10);net([x1+3,0,z0],[x1+3,0,z1],[x1+.4,y,z1],[x1+.4,y,z0],8,9);L.rects.push([x1+1.6,z0,x1+3.1,z1]);
 trough(SL,.62,PC[3]);tube(xf(20.5,0,25),.24,.24,0,6.4,12,PC[4],8);L.circ.push([20.5,25,.28]);for(const i of[8,14,20,26]){const p=SL[i];limb([20.5,p[1]-.3,25],[p[0],p[1]-.14,p[2]],.09,[.5,.5,.5])}
 // tubes that go nowhere you can reach
 const tb=(ps,c)=>{hose(ps,ps.map(()=>.72),12,c,8);for(const p of ps.slice(1,-1))limb([p[0],p[1]+.7,p[2]],[p[0],14.6,p[2]],.03,[.3,.3,.3])};tb([[33,10.2,20],[36,10.4,19],[39,9.6,20],[42,8.6,23],[46,8.2,24],[50,9,22],[53,10.6,18],[53,11,12],[50,11.4,8],[46,11.8,5.9]],PC[0]);tb([[24.2,10,20],[20,10.4,19],[16,9.4,21],[13,8,25],[11,7.4,30],[9,8,35],[5.9,8.4,37]],PC[1]);tb([[30,9.8,18],[30,10.6,14],[27,11.2,11],[23,10.8,9],[21,9.8,5.9]],PC[2])}
// giant blocks, a giant ball, loose foam
for(const[x,y,z,s,a,k]of[[10,1.3,37,2.6,.2,0],[12.9,1.3,37.6,2.6,-.1,1],[11.4,3.9,37.3,2.6,.5,2],[56,1.1,9,2.2,.4,3],[53.4,1.1,8.2,2.2,.1,4]]){rb(xf(x,y,z,a),0,0,0,s,s,s,.22,PC[k]);if(y<2)L.circ.push([x,z,s*.6])}ell(I,24,2.2,36.6,2.2,2.2,2.2,PC[3],10,26,18);ell(I,24,2.2,36.6,2.22,.34,2.22,PC[2],10,26,4);L.circ.push([24,36.6,2]);
for(let i=0;i<46;i++){const x=8+R()*50,z=17+R()*24;if(x>34.5&&x<49.5&&z>23.5||x>15&&x<36&&z<30||abs(x-51)<2.2&&z>30)continue;const s=.3+R()*.5;rb(xf(x,s/2,z,R()*6),0,0,0,s*(1+R()),s,s,.08,pick(PC))}
for(const[x,z,y]of[[33,40,.4],[52,28,2],[36,21,1]]){stopSign(xf(x,2.1,z,y,0,.12),2.12,.42);L.circ.push([x,z,.1])}for(let i=0;i<7;i++)seep(xf(i<4?6.02:59.98,1.6+R()*2.2,i<4?20+i*4.6:26-(i-4)*8,i<4?PI/2:-PI/2),.5);
// his corner. walls of foam, a gap to look through, drawings, one small chair a polite distance away
rct(19,6,19,9,i=>{L.T[i]=1});rct(19,14,19,17,i=>{L.T[i]=1});rct(6,17,18,17,i=>{L.T[i]=1});for(const z of[10,14])rb(I,19.5,2.4,z,1.2,4.8,.4,.15,PC[4]);rb(I,19.5,4.9,12,1.2,.5,4.4,.18,PC[2]);for(let z=10;z<14;z++)L.H[z*N+19]=4.7;
KT.rug2(xf(8.8,0,8.8,.78),3.4,3.4);for(let i=0;i<9;i++){const a=i<5;KT.pic(xf(a?6.03:7.6+(i-5)*1.5,1+R()*.9,a?8+i*1.3:6.03,a?PI/2:PI,0,(R()-.5)*.3),.5,.4)}for(let i=0;i<16;i++){const s=.14+R()*.1,a=R()*2.2-1.1+.78+PI/2;rb(xf(8.6+cos(a)*(1.3+R()),s/2,8.6+sin(a)*(1.3+R()),R()*6),0,0,0,s,s,s,.02,pick(PC),3)}F.lamp(xf(7,0,12.6),true);L.circ.push([7,12.6,.2]);L.lights.push([8.6,9.4,0,1.5,0,0]);
{const T=xf(16.4,0,14.6,-PI/4),q=.8;F.chair({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t},PC[2]);L.circ.push([16.4,14.6,.26])}
L.home=[8.7,8.7,-PI/4];L.play=[6,6,61,43];L.kick=[51.3,48.5]}

function bigBuild(frame){const I=xf(0,0,0),lo=LO;LO=0;
// a field where everything is far too large
room(98,112,133,150,25,0,6,0);rct(98,112,133,113,i=>L.Fs[i]=4);const S=(T,q)=>({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t});
{const T=S(xf(125,0,122.5,.55),15);F.chair(T,[.5,.3,.16]);for(const x of[-.19,.19])for(const z of[-.18,.18]){const p=ap(T,x,0,z);L.circ.push([p[0],p[2],.46])}}
{const T=S(xf(128.6,0,142),11.5);F.lamp(T,true);L.circ.push([128.6,142,2]);for(const[a,b]of[[0,-3],[-3.4,0],[3,2],[0,4]])L.lights.push([128.6+a,142+b,0,2.6,0,0])}
{const T=xf(117.5,15.5,135,.25,0,.13);stopSign(T,0,4.4);limb(ap(T,0,-2.6,.3),ap(T,0,-16,.3),.7,[.5,.52,.5]);const p=ap(T,0,-15.4,.3);L.circ.push([p[0],p[2],.6])}
{L.bigtv=S(xf(106.6,0,143.6,-.18),7.6);L.circ.push([103.6,143.2,2.4],[106.6,143.8,2.4],[109.6,144.2,2.4]);tvSet(106.6,143.6,-.18,L.bigtv);const t=L.tvs[L.tvs.length-1];t[3]=0;t[4]=7.6;L.lights.push([106,138.4,1,1.8,0,0])}
mascot({on:true,big:7.4,skin:'',x:107.4,z:124.5,yaw:.18,mode:'show',fold:1,lamp:1,ph:0,open:.55,tilt:.12,base:-12.7,step:0,wave:1,band:0,gun:0,aim:0,fall:0,gait:0});L.circ.push([107.4,124.5,3],[102.4,123.2,1]);
LO=1;for(const[x,z,p]of[[104,117,2.4],[112,116,2],[120,116,2.4],[129,118,3],[116,125,3.4],[126,131,3.4],[112,133,3],[101,133,3],[120,146,3],[103,119,2.6],[110,119,2.6],[118,140,2.6]])L.lights.push([x,z,R()<.2?1:0,p*1.35,0,0]);for(const[x,z]of[[109,116],[125,115],[118,127],[107,134],[124,137]])lit4(x,z,25,1,0,5,1);
for(let i=0;i<16;i++){const x=99+R()*34,z=115+R()*34;if(L.circ.some(c=>hyp(c[0]-x,c[1]-z)<c[2]+.8))continue;if(R()<.5)KT.bush(xf(x,0,z),.6);else{stopSign(xf(x,2.1,z,R()*6,0,(R()-.5)*.4),2.12,.4);L.circ.push([x,z,.1])}}
// somebody ran out of street and went up
room(131,76,133,83,9.4,0,4,0);room(134,62,153,98,33,0,6,0);rct(134,76,153,83,i=>L.Fs[i]=4);
{let y=0;const cs=[2,0,3,5,1];for(let i=0;i<5;i++){const T=xf(145+(i?(R()-.5)*2.2:0),y,79.5+(i?(R()-.5)*2:0),PI/2+(i?(R()-.5)*1.3:0),0,i?(R()-.5)*.1:0);hbox(T,shade(HC[cs[i]],.85),9,5.4,8,i===0);y+=6.1}for(let i=0;i<9;i++)stopSign(xf(141+R()*8,6+R()*22,75+R()*9,R()*6,R(),R()*3),0,.8);stackIn(frame)}
for(const[x,z]of[[137,79.5],[138,70],[145,68],[151,76],[145,91],[138,90]])L.lights.push([x,z,0,2.4,0,0]);for(const[x,z]of[[138,72],[138,88],[150,72],[150,88]])lit4(x,z,33,1,0,4,1);for(let i=0;i<5;i++){const x=136+R()*4,z=64+i*7.4;if(z<74||z>86)KT.bush(xf(x,0,z),.7)}F.sofa(xf(137,0,86.4,.5));L.circ.push([137,86.4,.8]);
// the front door of the street itself, open now
{const T=xf(80,0,5.02,PI),wh=[.86,.84,.76],c=[.36,.12,.09];for(const s of[-1,1])box(T,s*3.05,4.5,-.1,.7,9.2,.4,wh);box(T,0,8.95,-.1,6.8,.7,.4,wh);box(T,0,4.3,-.015,5.4,8.6,.02,[.004,.004,.006],4,0,0);const D=mul(T,xf(-2.7,0,-.12,-1.9));box(D,2.7,4.3,0,5.4,8.6,.2,c);for(const f of[-1,1]){for(const s of[-1,1])for(const[y,h]of[[2.1,3],[5.2,2.4]])box(D,2.7+s*1.25,y,f*.13,1.9,h,.08,shade(c,.75));for(const s of[-1,0,1])box(D,2.7+s*1.45,7.4,f*.13,1.1,1.3,.06,[1,.86,.52],4,1,1);ell(D,4.9,4.3,f*.4,.3,.3,.3,[.82,.66,.28],3,16,10)}L.rects.push([82.6,5,84.7,10.3])}
giantBuild();
LO=lo;L.big=[98,112,134,151];L.stack=[134,62,154,99];L.gate=[80,6];L.giant=[135,25,153,59]}

const x0f=(x,z)=>x>45&&x<62&&z>67&&z<101;
const z0f=(x,z)=>x>42&&x<62&&z>43&&z<58||z<30&&x>73&&x<87;
// behind the giant door: a hallway for somebody enormous
function giantBuild(){const I=xf(0,0,0),S=(T,q)=>({r:shade(T.r,q),u:shade(T.u,q),b:shade(T.b,q),t:T.t}),ic=[.62,.5,.36];LO=0;room(135,25,152,58,23,7,7,2);rct(135,25,152,58,i=>L.ic[i]=ic);
for(const x of[135.1,152.9])box(I,x,1.1,42,.2,2.2,33.8,[.7,.66,.54]);box(I,144,1.1,25.1,17.8,2.2,.2,[.7,.66,.54]);
// back out to the street
{const T=xf(144,0,58.98,0);box(T,0,4.3,-.015,5.4,8.6,.02,[.004,.004,.006],4,0,0);for(const s of[-1,1])box(T,s*3.05,4.5,-.1,.7,9.2,.4,[.86,.84,.76]);box(T,0,8.95,-.1,6.8,.7,.4,[.86,.84,.76]);rb(I,144,.12,54.6,7,.24,3.6,.1,[.42,.32,.2]);sign(xf(144,.26,54.6,PI,PI/2),5.4,1.3,'main')}
// shoes, each as long as a car
for(const[x,z,y]of[[138.4,52,.1],[140.8,51.2,-.25]]){const T=S(xf(x,0,z,y),5);rb(T,0,.06,0,.3,.1,.98,.04,[.05,.045,.04],3);loft(T,[[.08,.15,.46,0],[.18,.15,.42,.02],[.3,.13,.26,.16],[.42,.115,.17,.22],[.44,.09,.13,.22]],18,[.24,.12,.07],3);for(let i=0;i<4;i++)limb(ap(T,-.07,.24+i*.035,-.12+i*.07),ap(T,.07,.24+i*.035,-.12+i*.07),.05,[.1,.08,.06]);const p=ap(T,0,0,-.2),q=ap(T,0,0,.25);L.circ.push([p[0],p[2],.85],[q[0],q[2],.85])}
// a hall table, a lamp, an umbrella, a coat with nobody in it
{const T=S(xf(149.6,0,45,-PI/2),6.4);F.table(T,[.34,.2,.11]);for(const x of[-.52,.52])for(const z of[-.27,.27]){const p=ap(T,x,0,z);L.circ.push([p[0],p[2],.32])}F.tlamp(S(xf(149.8,4.86,42.6),6.4),true);L.lights.push([147,42.6,0,2.4,0,0],[148,47,0,1.6,0,0])}
{hose([[136.4,.2,47],[136.9,5,46.8],[137.1,8.6,46.7],[136.4,9.6,46.6],[135.8,9,46.6]],[.12,.13,.14,.16,.12],10,[.12,.1,.09],3);hose([[136.4,.4,47],[136.7,3,46.9],[137,7.4,46.7]],[.15,.75,.1],12,[.18,.12,.3],8);L.circ.push([136.6,46.9,.7])}
{const c=[.4,.33,.24];limb([135.2,16,38],[136.6,16.4,38],.4,[.6,.5,.25]);loft(xf(136.6,3.6,38),[[0,1.2,2.6],[4,1.25,2.5],[8,1.2,2.3],[10.6,1.1,2.1],[12.2,.6,.8]],20,c,8);for(const s of[-1,1])hose([[136.7,14.4,38+s*1.9],[137.2,11,38+s*2.9],[137.3,7,38+s*3],[137.2,4.6,38+s*2.7]],[.7,.72,.66,.6],12,c,8);for(let i=0;i<5;i++)tube(mul(xf(137.86,5+i*1.8,38,-PI/2),xf(0,0,0,0,-PI/2)),.22,.22,-.03,.05,12,[.1,.09,.08]);L.circ.push([136.4,38,1.3])}
KT.clock(S(xf(152.85,13,37,-PI/2),11));KT.pic(S(xf(152.9,9,50,-PI/2),6));KT.pic(S(xf(135.1,12,52,PI/2),5.4));
// stairs with steps taller than you
for(let i=0;i<5;i++){rb(I,146.6,1.15+i*2.3,31.6-i*1.5,11,2.3,1.7,.12,shade([.42,.27,.15],1-i*.05),3)}L.rects.push([141.1,25,152.2,32.5]);
// the next door along. it has a keyhole, and the keyhole has an eye
{const T=xf(138.2,0,25.12,PI),c=[.3,.2,.13];for(const s of[-1,1])box(T,s*2.5,4.6,-.1,.6,9.4,.4,[.7,.66,.54]);box(T,0,9.2,-.1,5.6,.6,.4,[.7,.66,.54]);box(T,0,4.5,-.05,4.4,9,.2,c);for(const[y,h]of[[2.2,2.6],[6.4,3.4]])box(T,0,y,-.18,3.4,h,.08,shade(c,.75));tube(mul(T,xf(-1.5,2.35,-.24,0,-PI/2)),.52,.52,-.02,.04,20,[.6,.48,.2]);disc(mul(T,xf(-1.5,2.42,-.29,0,-PI/2)),.3,.01,18,[.01,.01,.01],4);const k=ap(T,-1.5,2.4,-.1);L.key=k;ell(T,-1.5,4.2,-.5,.34,.34,.34,[.82,.66,.28],3,16,10)}
// crumbs, a dropped button, a coin
for(let i=0;i<16;i++)rb(xf(142+R()*8,.2,36+R()*16,R()*6,R(),R()),0,0,0,.3+R()*.5,.3+R()*.3,.3+R()*.5,.1,[.7,.5,.26],8);tube(xf(145.4,0,49.4),.7,.7,0,.12,26,[.5,.3,.14],3);disc(xf(145.4,0,49.4),.7,.125,26,[.72,.42,.2],3);stopSign(xf(147.5,.06,38,.6,PI/2),0,.5);
for(const[x,z,p]of[[144,55,2.6],[139,47,2.4],[144,48,2],[144,42,2.2],[139,40,2.4],[139,33,2.4],[144,36,2],[149,52,2]])L.lights.push([x,z,R()<.2?1:0,p*2,0,0]);lit4(144,48,23,1,0,5,1.2);lit4(144,34,23,1,1,5,1.2);LO=1}

/* the five houses, from inside. floor 0 is really there; the others lean the way the houses lean */
const LEAN=[0,.055,-.07,.1,-.05];
function stackIn(frame){const I=xf(0,0,0),N=L.N,ic=[.74,.66,.5],hc=shade(HC[2],.85);rct(141,75,148,83,i=>{L.T[i]=1;L.W[i]=5.42;L.hc[i]=hc});rct(142,76,147,82,i=>{L.T[i]=0;L.H[i]=2.7;L.St[i]=7;L.Fs[i]=7;L.Cs[i]=2;L.ic[i]=ic});rct(142,76,147,76,i=>L.H[i]=5.2);rct(142,82,146,82,i=>L.Fs[i]=255);
room(141,79,141,79,2.1,7,7,2);L.ic[79*N+141]=ic;addDoor(141.5,79.5,-PI/2,[.4,.14,.1],{k:'front'});frame(141,79.5,-PI/2,[.86,.84,.76]);
for(const[x0,x1,z]of[[143.2,148,77.02],[142,146.8,81.98]]){box(I,(x0+x1)/2,1.35,z,x1-x0,2.7,.08,ic,0,2.7,7);L.rects.push([x0,z-.05,x1,z+.05])}stairUp(xf(142.6,0,76.5,PI/2));
{const T=xf(146.9,0,82.5,-PI/2);for(let i=0;i<13;i++)box(T,0,-.12-i*.2,-.13-i*.28,.98,.2,.3,shade([.4,.26,.15],1-i*.06));box(T,0,-1.3,-3.9,1,2.7,.04,[.05,.02,.02]);for(const s of[-1,1])box(T,s*.5,-1.35,-2,.02,2.7,4,[.3,.2,.18],8);sign(xf(144.6,2.2,81.92,0),1.9,.46,'lost');L.lights.push([144,82.5,1,.7,0,0])}
tvSet(147.3,79.4,-PI/2);L.tvs[L.tvs.length-1][3]=0;F.arm(xf(144.6,0,79.4,PI/2));L.circ.push([144.6,79.4,.45]);F.lamp(xf(147.6,0,77.6),true);L.lights.push([144.6,79,0,1.7,0,0],[145,76.5,0,.8,0,0]);seep(xf(147.98,1.7,80.8,-PI/2),.4);stopSign(xf(142.6,.03,81.3,.4,PI/2),0,.34);
L.stk=[];for(let k=1;k<5;k++){const oz=68+(k-1)*8,c=IC[(k*2)%6],top=k===4,rm=(a,b,d,e,h,fs=7)=>{room(a,oz+b,d,oz+e,h,7,fs,2);rct(a,oz+b,d,oz+e,i=>L.ic[i]=c)};L.stk[k]=oz;rm(50,0,57,5,2.6,k%2?0:7);rm(46,2,49,2,2.6);rct(46,oz+2,48,oz+2,i=>L.Fs[i]=255);if(!top)rm(58,2,61,2,5.2);
 {const T=xf(49,0,oz+2.5,-PI/2);for(let i=0;i<11;i++)box(T,0,-.12-i*.2,-.13-i*.26,.98,.2,.28,shade([.45,.3,.18],1-i*.07));box(T,0,-1.3,-2.96,1,2.6,.04,[.13,.12,.1]);for(const s of[-1,1])box(T,s*.5,-1.3,-1.5,.02,2.6,3,[.4,.37,.3],8)}if(!top)stairUp(xf(58.1,0,oz+2.5,PI/2));
 const p=(f,x,z,y,r,...a)=>{(KT[f]||F[f])(xf(x,0,oz+z,y),...a);if(r)L.circ.push([x,oz+z,r])};
 if(k===1){p('bed',51,4.8,0,.0);L.circ.push([51,oz+5,.8]);p('draw',56.6,.4,PI,.4);p('chair',54,4.8,0,.28)}if(k===2){p('counter',52,.5,PI,.45,1.6);p('stove',53.6,.5,PI,.4);p('fridge',56.8,5.2,0,.45);p('table',54,4.6,0,.55)}if(k===3){p('tub',51,5.3,0,.6);p('toilet',56.4,5.4,0,.32);p('basin',54.4,.4,PI,.3);p('sofa',52.4,.55,PI,.7)}
 if(top){p('table',56.8,3,PI/2,.6);p('rug2',53.6,3,0,0,3,2);tvSet(51,oz+5.1,.35);L.tvs[L.tvs.length-1][3]=1;p('arm',52.6,1.4,PI+.35,.45);L.tapeAt=[56.8,.77,oz+3]}else p('lamp',57.4,5.6,0,.2,true);
 KT.win(xf(54,1.5,oz+.02,PI));if(k>1)KT.win(xf(57.98,1.5,oz+4.6,-PI/2),.9);KT.pic(xf(50.02,1.6,oz+4.3,PI/2));seep(xf(52+R()*3,1.5+R()*.5,oz+5.98,0),.42);if(k!==3)stopSign(xf(55+R(),.4,oz+1+R(),R()*6,R(),.6),0,.42);else seep(xf(57.98,1.7,oz+.9,-PI/2),.4);
 L.lights.push([53.8,oz+3,k===3?1:0,1.7,0,0],[47.5,oz+2.5,0,.5,0,0]);tube(xf(53.8,2.5,oz+3),.16,.12,0,.1,12,[1,.95,.78],4)}}
function stackTick(){const x=G.x,z=G.z;let ln=0;if(x>142&&x<148&&z>76&&z<83){once('s0',()=>cap(ST.met?'"Five houses tall. Who has the keys?"':'The bottom house. Stairs up, and stairs down.',3));if(z<77){const p=clamp((x-142.7)/3.3);G.fy=2.6*p;if(p>.94){tele(49.6,L.stk[1]+2.5,PI/2);return}}if(z>82&&x<147){const p=clamp((146.9-x)/3.4);G.fy=-2.5*p;if(p>.9&&!ST.gone){ST.gone=1;enter(20)}return}}
if(x>46&&x<62&&z>67&&z<101)for(let k=1;k<5;k++){const b=z-L.stk[k];if(b<0||b>6)continue;ln=LEAN[k];if(x<49){const p=clamp((48.9-x)/2.6);G.fy=-2.3*p;if(p>.9){if(k===1)tele(145.2,76.5,-PI/2,2);else tele(60.6,L.stk[k-1]+2.5,-PI/2,1.9);return}}if(k<4&&x>58){const p=clamp((x-58.2)/3.2);G.fy=2.6*p;if(p>.94){tele(49.6,L.stk[k+1]+2.5,PI/2);return}}once('s'+k,()=>{if(k===2)cap(ST.met?'"Is the floor... leaning?"':'The floor is not straight. Neither is the house.',3);if(k===4)cap(ST.met?'"Top floor. Somebody left a tape."':'The top. A chair, a television, and a tape.',3)});if((ST.sw=(ST.sw||0)-G.dl)<0){ST.sw=5+random()*7;S0.creak(x,z,1.4);snd0('the whole stack sways')}}
G.lean=(G.lean||0)+((ln?ln+.018*sin(G.t*.8):0)-(G.lean||0))*.06;
if(inR(L.giant)){found('giant');say2k('gi',ST.met?'"Okay. Bigger than Lou. WAY bigger than Lou."':'A hallway. For somebody enormous.');if(z>57.9&&abs(x-144)<2.6){tele(80,6.7,PI);return}if((ST.bt=(ST.bt||4)-G.dl)<0){ST.bt=6;if(ac)for(const[w,f]of[[0,90],[2.6,70]])nz(...out(138,20),f*4,2.1,2.4,'lowpass',2,w,f);snd0('something enormous is breathing, behind the next door')}if(hypot(x-138.8,z-26.5)<5)say2k('ky',ST.met?'"The keyhole just blinked."':'The keyhole blinked.')}
if(z<5.75&&z>4&&abs(x-80)<2.6){S0.thump(80,5,1.4);tele(144,56.8,0)}}
const say2k=(k,s)=>once(k,()=>cap(s,3.2));
/* ---------- riding, bouncing ---------- */
const inR=(q,x=G.x,z=G.z)=>q&&x>q[0]&&x<q[2]&&z>q[1]&&z<q[3];
function ride(ps,sp,end,turn){let l=0;const d=[0];for(let i=1;i<ps.length;i++)d.push(l+=hypot(...sub(ps[i],ps[i-1])));G.ride={ps,d,l,u:0,sp,end,turn};G.frz=1;G.deck=null;G.jy=G.jv=0}
function rideTick(dt){const r=G.ride;r.v=min(r.sp,(r.v||r.sp*.35)+dt*r.sp*.9);r.u=min(r.l,r.u+r.v*dt);let i=1;while(i<r.d.length-1&&r.d[i]<r.u)i++;const p=lp3(r.ps[i-1],r.ps[i],(r.u-r.d[i-1])/(r.d[i]-r.d[i-1]||1));if(r.turn){const a=atan2(r.ps[i][0]-r.ps[i-1][0],-(r.ps[i][2]-r.ps[i-1][2]))-G.yaw;G.yaw+=atan2(sin(a),cos(a))*min(1,dt*5);if((r.s=(r.s||0)-dt)<0){r.s=.22;S0.scrape()}}else if((r.s=(r.s||0)-dt)<0){r.s=.42;S0.step(false,true)}G.x=p[0];G.z=p[2];G.fy=p[1]-(r.turn?.5:0);if(r.u>=r.l){G.ride=null;G.frz=0;r.end()}}
const onDeck=()=>{G.deck=1;G.x=clamp(G.x,DK.x0,DK.x1);G.z=clamp(G.z,DK.z0,DK.z1);G.fy=DK.y};
/* ---------- he likes to be alone ---------- */
const HM={x:0,z:0};
const wrongAt=(x,z,yaw)=>({...WRONG(),x,z,yaw});
function hmStart(){Object.assign(HM,wrongAt(...L.home),{an:0,st:0,tg:-1,ph:0,gait:0,t:0,map:null,pal:0,cd:0})}
const hmWho=id=>id===NET.id||!NET.on?G:NET.P.get(id);
function hmMad(id){if(HM.st===1)return;HM.st=1;HM.tg=id;HM.t=0;HM.map=null;S0.screech(HM.x,HM.z,1.1);snd0('he stands up',HM.x,HM.z);if(hmWho(id)===G){G.st=opt.f?.15:.7;G.dark=opt.f?.4:1;cap0(ST.met?'"He wants us OUT. Go go go."':'He wants you out. GO.',3)}}
function hmCalm(){if(HM.st===1){HM.st=2;HM.an=0;HM.cd=8;HM.map=null}}
function hmTick(dt){const h=HM,me=NET.on?NET.id:0,d=hypot(G.x-h.x,G.z-h.z),see=inView(h.x,h.z)&&los(G.x,G.z,h.x,h.z,0,1),ins=inR(L.play);h.cd-=dt;
if(h.st===0){h.gait*=max(0,1-dt*6);h.reach=max(0,(h.reach||0)-dt*2);h.open=max(0,h.open-dt*2);
 if(!ins){h.an=max(0,h.an-dt*.2);return}
 if(d<16&&see){once('h1',()=>{S.sting();cap(ST.met?'"Who’s that?"':'Is that Cou?',2.6)})}
 if(d<8.5&&see){found('him');once('h2',()=>{G.st=opt.f?.1:.5;S.whisper(h.x,h.z);cap(ST.met?'"That’s not me. Let him be. He looks busy."':'No. A copy. He is facing the corner. He wants to be alone.',4)})}
 // how much you are bothering him
 const sh=G.torch&&see&&d<7&&los(G.x,G.z,h.x,h.z,0,1)?.05:0,q=d<2?.6:d<3.6?.2:d<5.2?.055+sh:-.09,nz=d<9?(G.noise>10?.1:0)+(G.jy>0?.05:0):0;h.an=clamp(h.an+(q>0?q+nz:nz>0?nz*.6:q)*dt*(h.pal?.35:1),0,1.05);
 const face=atan2(G.x-h.x,-(G.z-h.z));if(!see&&h.an>.22){if(h.an<.6||h.pal)h.yaw=face;else h.yaw=face;if(!h.lk){h.lk=1;S0.creak(h.x,h.z,1.2)}}else if(!see&&h.an<.12&&h.lk){h.lk=0;h.yaw=L.home[2]}
 h.tilt=.16+.3*h.an;if(h.an>.24)once('w1',()=>cap(ST.met?'"Give him space."':'He noticed. Give him some space.',3));if(h.an<.1)ST.h.w2=0;if(h.an>.62&&!ST.h.w2){ST.h.w2=1;G.dark=max(G.dark||0,opt.f?.3:.7);S.whisper(h.x,h.z);snd('“alone.”',h.x,h.z)}
 if(h.an>=1){cast({t:'hm',a:1,id:me,sd:NET.sd});hmMad(me);return}
 // sit quietly, light off, and he stops minding
 if(!h.pal&&G.sit&&!G.torch&&d>5.5&&d<15&&h.an<.2&&los(G.x,G.z,h.x,h.z,0,1)){h.t+=dt;if(h.t>3)once('q1',()=>snd('he hums something'));if(h.t>8){h.pal=1;h.yaw=face;S.purr(h.x,h.z);cap(ST.met?'"He likes quiet. I get that."':'He looks at you. All three eyes. He doesn’t mind you.',4);try{localStorage.setItem('shift-pal',1)}catch{}}}else if(!G.sit)h.t=0}
else{const w=h.st===1?hmWho(h.tg):null;h.t+=dt;h.odd=1;
 if(h.st===1){h.reach=min(1,(h.reach||0)+dt*2.5);h.open=min(.75,h.open+dt*2);h.tilt=.3*sin(h.t*7);if(!w||!inR(L.play,w.x,w.z)){if(w===G){cast({t:'hm',a:0,sd:NET.sd});cap(ST.met?'"Okay. Okay. We’re out. Sorry, other me."':'He stops at the door. He only wanted to be alone.',3.4)}if(w===G||!w||!NET.on)hmCalm();return}
  if(w===G&&G.deck){h.dk=(h.dk||0)+dt;if(h.dk>7){h.dk=0;cast({t:'hm',a:0,sd:NET.sd});hmCalm();cap('He cannot climb. He gives up and goes home.',3);return}}
  if(h.t>.9){const sp=3.7;stroll(h,w.x,w.z,sp,dt,.2);h.gait=1;if(floor(h.ph)!==h.step){h.step=floor(h.ph);S0.thump(h.x,h.z,.8)}if(w===G&&!G.deck&&!G.ride&&hypot(h.x-G.x,h.z-G.z)<1){// he does not hurt you. he puts you outside
    cast({t:'hm',a:0,sd:NET.sd});hmCalm();S0.thump(G.x,G.z,2);G.st=opt.f?.2:.9;tele(L.kick[0],L.kick[1],PI);wait(.25,()=>{S0.thump(51,45,1.6);cap0(ST.met?'"He picked us up. He just... carried us out."':'He carried you out and put you down. Gently, almost.',4)})}}}
 else{h.reach=max(0,(h.reach||0)-dt*2);h.open=max(0,h.open-dt*2);h.tilt=.16;const e=stroll(h,L.home[0],L.home[1],2.2,dt,.35);if(e<.5||h.t>40){h.st=0;h.t=0;h.x=L.home[0];h.z=L.home[1];h.yaw=L.home[2];h.gait=0;h.lk=0}}}}
function playTick(dt){{const q=G.x>157?.006:inR(L.play)?.004:inR(L.big)||inR(L.stack)?.014:inR(L.giant)||x0f(G.x,G.z)?.004:z0f(G.x,G.z)?.02:.042;L.fog+=(q-L.fog)*min(1,dt*1.5)}const x=G.x,z=G.z,say=(k,a,b,t=3.4)=>once(k,()=>cap(ST.met?'"'+a+'"':b,t));
G.dl=dt;stackTick();
if(G.ride)rideTick(dt);else if(G.deck)onDeck();
hmTick(dt);
if(x>44&&x<62&&z>44&&z<56)say('pf','That’s me. That’s my face. I don’t own a building.','That is Cou. He is ten metres tall.');
if(inR(L.play)){found('play');say('pi','I would have LOVED this as a kitten.','A whole playground. Every light is on.');
 if(!G.ride&&G.deck){if(x<26.2&&abs(z-21.5)<1.5)G.use={t:'r1',lab:'Slide down',f:()=>{S0.zip(G.x,G.z);ride([[G.x,DK.y,G.z],...SL],7.5,()=>{G.fy=0;S0.pop(G.x,G.z);once('sl',()=>cap(ST.met?'"Again. AGAIN."':'Okay. That was actually fun.',2.4))},1)}};else if(abs(x-28.5)<1.3&&z>23.2)G.use={t:'r2',lab:'Climb down',f:()=>ride([...LAD].reverse(),2.4,()=>{G.fy=0})};once('dk',()=>cap('You can see the whole place from up here.',2.8))}
 else if(!G.ride&&hypot(x-28.5,z-26.5)<1.5&&cos(G.yaw)>.2)G.use={t:'r3',lab:'Climb up',f:()=>ride([[G.x,0,G.z],...LAD],2.4,()=>onDeck())};
 if(inR(L.pit)&&!G.deck){once('pt',()=>snd('plastic balls'));if((ST.pb=(ST.pb||0)-dt)<0&&G.noise>1){ST.pb=.3;S0.pop(x+(random()-.5),z,.12)}}
 if(L.tramp.some(q=>inR(q)))once('tr',()=>cap('A trampoline. Keep tapping Jump.',2.6))}
if(inR(L.big)){found('big');say('bg','Did we shrink? Tell me we didn’t shrink.','Either all of this is huge, or you are very small.')}
if(inR(L.stack)){found('stack');say('sk','They ran out of street. So they went up.','Five houses, one on top of the other.')}
if(hypot(x-L.gate[0],z-L.gate[1])<20){say('gt','That door is for somebody bigger than Lou.','A front door, nine metres tall. It is open.');if((ST.gk=(ST.gk??3)-dt)<0){ST.gk=16+random()*14;for(const q of[0,.7,1.4])wait(q,()=>S0.thump(80,5,2.4));snd('something huge knocks, somewhere past the open door',80,5)}}}
