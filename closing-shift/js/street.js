// The hidden street (16): six houses you can walk into, linked basements, and a floor inside a wall
LV[16]={N:84,S:5,tint:[.96,.95,.84],strip:7.9};
const fin=()=>L.k>8&&L.k<16;
const HC=[[.74,.7,.56],[.52,.62,.66],[.78,.62,.52],[.6,.66,.52],[.72,.72,.74],[.7,.56,.6]],IC=[[.82,.74,.56],[.66,.74,.68],[.8,.66,.58],[.72,.68,.76],[.78,.76,.66],[.66,.72,.78]];
const KT={
counter(T,w=1,sink=0){box(T,0,.43,.02,w,.86,.58,[.7,.62,.46]);rb(T,0,.88,0,w+.02,.05,.64,.015,[.5,.48,.44],3);for(let x=-w/2+.25;x<w/2;x+=.5){box(T,x,.42,-.28,.44,.66,.025,[.78,.7,.54]);box(T,x+.14,.6,-.3,.1,.02,.02,[.35,.3,.2])}if(sink){box(T,0,.907,-.02,.52,.012,.4,[.2,.2,.21]);hose([ap(T,0,.9,.22),ap(T,0,1.14,.2),ap(T,0,1.14,.02),ap(T,0,1.08,0)],[.018,.016,.015,.014],8,[.7,.7,.7],3)}},
stove(T){box(T,0,.44,0,.72,.88,.62,[.86,.85,.8]);box(T,0,.4,-.315,.56,.4,.02,[.06,.06,.07]);box(T,0,.68,-.34,.56,.025,.03,[.5,.5,.5]);for(const x of[-.18,.18])for(const z of[-.15,.15])tube(T,.1,.1,.882,.9,14,[.1,.1,.1]),disc(xf(...ap(T,x,.9,z)),.1,0,14,[.12,.12,.12]);box(T,0,1.02,.29,.72,.28,.05,[.86,.85,.8]);for(let i=0;i<4;i++)ell(T,-.24+i*.16,1.03,.255,.028,.028,.02,[.1,.1,.1],3,8,5)},
fridge(T){rb(T,0,.92,0,.78,1.84,.68,.05,[.84,.82,.74],3);box(T,0,1.24,-.345,.76,.015,.01,[.3,.3,.28]);for(const y of[.9,1.5])box(T,.3,y,-.37,.03,.36,.04,[.6,.6,.58])},
toilet(T){rb(T,0,.62,.24,.44,.42,.18,.03,[.88,.87,.84],3);loft(T,[[0,.13,.17,0],[.18,.12,.16,0],[.36,.19,.25,-.06],[.41,.2,.26,-.06]],16,[.88,.87,.84],3);loft(T,[[.41,.2,.26,-.06],[.44,.2,.26,-.06],[.445,.05,.08,-.06]],16,[.8,.78,.72],3)},
tub(T){const w=[.86,.85,.82];rb(T,0,.07,0,1.7,.14,.76,.05,w,3);for(const z of[-.35,.35])rb(T,0,.3,z,1.7,.5,.08,.035,w,3);for(const x of[-.81,.81])rb(T,x,.3,0,.1,.5,.76,.035,w,3);box(T,0,.4,0,1.55,.01,.64,[.09,.08,.05]);hose([ap(T,.8,.55,0),ap(T,.8,.75,0),ap(T,.66,.72,0)],[.02,.02,.018],8,[.6,.6,.6],3)},
basin(T){loft(T,[[0,.11,.1,.05],[.62,.07,.07,.08],[.74,.24,.19,0],[.84,.27,.22,0],[.845,.02,.02,0]],16,[.88,.87,.84],3);rb(T,0,1.5,.2,.5,.62,.03,.012,[.36,.28,.18],3);box(T,0,1.5,.18,.44,.56,.01,[.2,.23,.24])}};
// house n (0-2 west, 3-5 east): u runs along the street, v runs from the front door to the back
const hs=n=>({w:n<3,z:3+(n%3)*19}),hp=(n,u,v)=>{const h=hs(n);return[h.w?24-v:40+v,h.z+u]},ht=(n,u,v)=>{const h=hs(n);return[h.w?23-v:40+v,h.z+u]},dy=(n,d)=>{const w=hs(n).w;return d==='f'?(w?PI/2:-PI/2):d==='b'?(w?-PI/2:PI/2):d==='+'?PI:0};
const hloc=(n,x,z)=>{const h=hs(n);return[z-h.z,h.w?24-x:x-40]};
function addDoor(x,z,yaw,c,o={}){L.doors.push({x,z,yaw,c,i:floor(z)*L.N+floor(x),o:0,a:0,...o})}
function streetBuild(){const N=L.N,I=xf(0,0,0);L.doors=[];L.taps=[];L.W=new Float32Array(N*N);L.hc=[];L.ic=[];L.sec=ri(0,5);L.goal='';
room(6,2,57,60,8,0,4,0);rct(24,2,27,60,i=>L.Fs[i]=6);rct(36,2,39,60,i=>L.Fs[i]=6);rct(6,2,23,60,i=>L.Fs[i]=6);rct(40,2,57,60,i=>L.Fs[i]=6);L.start=[32,58.6,0];
const mute=[0,1,2,3,4,5].map(()=>R()<.42);if(mute.every(v=>v))mute[ri(0,5)]=false;if(!mute.some(v=>v))mute[ri(0,5)]=true;
for(let n=0;n<6;n++){const P=(u,v)=>hp(n,u,v),til=(u0,v0,u1,v1,f)=>{for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const[x,z]=ht(n,u,v);f(z*N+x)}},put=(f,u,v,d,r,...a)=>{const[x,z]=P(u,v);(KT[f]||F[f])(xf(x,0,z,dy(n,d)),...a);if(r)L.circ.push([x,z,r])},hc=HC[n],ic=IC[n],sec=n===L.sec;
 til(0,0,14,13,i=>{L.T[i]=1;L.W[i]=3;L.hc[i]=hc});const rm=(u0,v0,u1,v1,h,fs,c=ic,st=7)=>til(u0,v0,u1,v1,i=>{L.T[i]=0;L.H[i]=h;L.St[i]=st;L.Fs[i]=fs;L.Cs[i]=2;L.ic[i]=c});
 rm(1,1,7,5,2.6,3);rm(9,1,13,5,2.6,1,[.8,.78,.64]);rm(8,2,8,3,2.2,1);rm(6,6,6,6,2.2,7);rm(1,7,13,7,2.6,7);rm(1,9,6,12,2.6,0);rm(8,9,10,12,2.6,1,[.66,.76,.74]);rm(12,9,13,12,2.6,255,[.5,.48,.42]);
 for(const[u,v,d,c,k]of[[4,0,'f',[.4,.14,.1],'front'],[3,8,'f',[.72,.66,.52],''],[9,8,'f',[.72,.66,.52],''],[12,8,'f',[.42,.32,.2],'base']]){rm(u,v,u,v,2.1,v?7:7);const[x,z]=ht(n,u,v);addDoor(x+.5,z+.5,dy(n,d),c,{k,n})}
 // ceilings above the house, roof, siding trim
 const[xa,za]=P(0,0),[xb,zb]=P(15,14),x0=min(xa,xb),x1=max(xa,xb),z0=min(za,zb),z1=max(za,zb),xc=(x0+x1)/2,zc=(z0+z1)/2;for(let z=z0;z<z1;z+=5)quad([[x0,8,z],[x1,8,z],[x1,8,z+5],[x0,8,z+5]],[0,-1,0],[1,1,1],2,0,0);
 for(const s of[-1,1])box(xf(xc+s*3.72,4.22,zc,0,0,-s*.33),0,0,0,8.1,.16,16,[.3,.25,.22],8);for(let i=0;i<10;i++)for(const s of[-1,1])box(I,xc,3.12+i*.25,zc+s*7.4,14*(1-i/10.4),.25,.14,shade(hc,.93+R()*.1));
 const f=xf(...((p)=>[p[0],0,p[1]])(P(4.5,0)),dy(n,'f')),wh=[.86,.84,.76];for(const s of[-1,1])box(f,s*.56,1.1,-.05,.12,2.2,.12,wh);box(f,0,2.2,-.05,1.24,.14,.14,wh);box(f,0,.06,-.62,1.7,.12,1.1,[.55,.53,.5]);sign(mul(f,xf(.82,1.75,-.07)),.24,.24,'n'+(n+1));L.lights.push([...P(4.5,-1.2),0,1.7,0,0]);ell(f,0,2.45,-.14,.09,.1,.09,[1,.9,.65],4,12,8);
 for(const u of[1.9,7,11.2]){const w=mul(xf(...((p)=>[p[0],0,p[1]])(P(u,0)),dy(n,'f')),xf(0,1.55,0)),on=u<8?(mute[n]?[.75,.62,.36]:[.25,.35,.9]):[.8,.68,.42];box(w,0,0,-.03,1.4,1.3,.05,wh);box(w,0,0,-.06,1.2,1.1,.03,on,4,0,0);box(w,0,0,-.08,.05,1.1,.03,wh);box(w,0,0,-.08,1.2,.05,.03,wh);for(const s of[-1,1])box(w,s*.46,0,-.077,.28,1.1,.01,shade([.7,.4,.35],.8),8)}
 {const[x,z]=P(6.6,-3.1);limb([x,0,z],[x,1.05,z],.07,[.4,.3,.2]);rb(xf(x,1.15,z,dy(n,'f')),0,0,0,.24,.22,.46,.05,[.35,.36,.38],3);L.circ.push([x,z,.15])}
 // living room
 const[tx,tz]=P(1.75,4.5);tvSet(tx,tz,dy(n,'+'));L.tvs[L.tvs.length-1][3]=mute[n]?1:0;put('sofa',4.75,4.5,'-',.8);put('low',3.3,4.5,'-',.45);put('lamp',1.5,5.6,'f',.2,true);put('cab',1.6,1.7,'+',.45);put('arm',7.25,1.6,'-',.45);
 // kitchen
 put('counter',13.6,2.2,'-',.45,1.5,1);put('stove',13.6,3.5,'-',.45);put('fridge',13.5,5.3,'-',.5);put('counter',10.8,1.45,'b',.4,1.6);put('table',10.9,4.1,'f',.62);for(const s of[-1,1])put('chair',10.9+s*.95,4.1,s>0?'-':'+',.28);
 // bedroom and bathroom
 put('bed',3.3,11.75,'f',.95);put('draw',1.45,9.7,'+',.42);put('tub',9.5,12.45,'f',.7);put('toilet',8.55,10.3,'+',.32);put('basin',10.55,10.2,'-',.32);
 for(const[u,v,i]of[[4,2.6,1.25],[4,4.8,.9],[11.4,3,1.35],[4,7.5,.7],[10.5,7.5,.7],[3.6,10.6,1],[9.5,10.6,1.1],[13,9.6,.4]]){const[x,z]=P(u,v);L.lights.push([x,z,R()<.13?1:0,i,0,0]);if(v!==9.6&&v!==4.8){tube(xf(x,2.5,z),.16,.12,0,.1,14,[1,.95,.78],4);disc(xf(x,2.5,z),.16,0,14,[1,.95,.78],4,-1)}}
 // stairs that really go down
 const st=xf(...((p)=>[p[0],0,p[1]])(P(13,9)),dy(n,'b'));for(let i=0;i<13;i++)box(st,0,-.1-i*.2,-.45-i*.27,2,.2,.3,shade([.45,.33,.2],1-i*.045));for(const s of[-1,1]){box(st,s*1.01,-1.35,-2,.04,2.72,4.1,[.36,.34,.28],8);limb(ap(st,s*.93,.95,-.2),ap(st,s*.93,-1.5,-3.75),.05,[.4,.28,.16])}box(st,0,-1.4,-4.02,2,2.8,.04,[.3,.27,.16],8);box(st,0,-.02,-.12,2,.04,.36,[.45,.33,.2]);
 // stop signs growing through the walls, one to three in each house
 const sp=[[6.9,1.0,1.5,'b',.2],[1.0,2.8,1.7,'+',-.3],[9.7,.99,1.8,'b',.5],[3.4,8.99,1.7,'b',.2],[5,12.98,1.9,'f',-.4],[10.98,11.3,1.6,'-',.3],[2.2,7.02,1.5,'b',.6],[13.98,4.4,1.9,'-',.2]].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).slice(0,ri(1,3));
 for(const[,[u,v,y,d,t]]of sp){const[x,z]=P(u,v);stopSign(mul(xf(x,y,z,dy(n,d)),xf(0,0,0,.5+R()*.35,(R()-.5)*.5,t)),0,.42+R()*.1);const w=xf(x,y,z,dy(n,d));for(let i=0;i<6;i++){const a=i*1.05+R();ell(w,cos(a)*.17,sin(a)*.14,0,.14+R()*.1,.13+R()*.09,.012+i*.0015,[.34,.1,.07],8,18,8)}for(let i=0;i<6;i++){const q=(i-2.5)*.1+(R()-.5)*.05,l=.35+R()*.75;limb(ap(w,q,-.08,-.004),ap(w,q+(R()-.5)*.03,-.15-l,-.004),.016+R()*.012,[.36,.09,.06]);ell(w,q,-.15-l,-.004,.026,.04,.012,[.36,.09,.06],8,8,6)}}
 if(sec){// a second floor, but it is inside the wall
  til(7,9,7,12,i=>{L.T[i]=0;L.H[i]=2.6;L.St[i]=3;L.Fs[i]=2;L.Cs[i]=3;L.ic[i]=null});const pan=(u,va,vb,c)=>{const[a,b]=P(u,va),[e,g]=P(u,vb);box(I,(a+e)/2,1.3,(b+g)/2,abs(a-e)||.07,2.6,abs(b-g)||.07,c,0,2.6,7);L.rects.push([min(a,e)-.02,min(b,g)-.05,max(a,e)+.02,max(b,g)+.05])};pan(7.02,9,11.75,ic);pan(7.02,12.72,13,ic);pan(7.96,9,13,shade(IC[1],1));
  for(let i=0;i<7;i++){const[x,z]=P(7.02,i%2?11.75:12.72);spike([x,.3+i*.32,z],[x,.38+i*.32,z+(i%2?1:-1)*(.1+R()*.14)*(P(0,1)[1]>P(0,0)[1]?1:1)],.05,shade(ic,.8),8)}
  const[lx,lz]=P(7.5,9.35),l=xf(lx,0,lz,dy(n,'f'));for(const s of[-1,1])limb(ap(l,s*.2,0,.1),ap(l,s*.2,2.6,.1),.05,[.5,.36,.2]);for(let i=0;i<8;i++)limb(ap(l,-.2,.3+i*.3,.1),ap(l,.2,.3+i*.3,.1),.035,[.55,.4,.24]);L.taps.push({x:lx,z:lz,y:1.3,r:.55,k:'up',c:'Climb'});L.crack=P(6.5,12.2);L.lights.push([...P(7.5,9.8),1,.5,0,0])}
}
// road, kerbs, a dead end and the way back
for(let z=4;z<60;z+=2.8)box(I,32,.008,z,.14,.008,1.4,[.8,.62,.16]);for(const x of[27.8,36.2])box(I,x,.06,31.5,.9,.12,58.6,[.56,.55,.52]);for(let n=0;n<6;n++){const[x,z]=hp(n,4.5,-2);box(I,x,.012,z,3.6,.02,1.3,[.52,.5,.47])}
for(const[x,z,f]of[[32,56,0],[32,48,0],[32,40,1],[32,32,0],[32,24,0],[32,16,1],[32,8,0],[14,58,2],[50,21,1],[14,21,0]])if(f<2)lit4(x,z,8,3,f,3.3,.6);
for(const[x,z,a]of[[27.2,57,.2],[36.9,44.6,-.3],[27.1,20.6,.1],[36.8,6.4,-.2]]){stopSign(xf(x,2.1,z,PI+a,0,.1),2.12,.4);L.circ.push([x,z,.1])}for(const z of[52,36,12]){limb([36.6,0,z],[36.6,4.4,z],.1,[.3,.32,.32]);limb([36.6,4.4,z],[35.2,4.55,z],.07,[.3,.32,.32]);rb(I,35,4.46,z,.6,.12,.24,.04,[1,.85,.55],4);L.lights.push([35,z,0,1.4,0,0]);L.circ.push([36.6,z,.12])}
sign(xf(28.6,2.5,55.4,PI),1.7,.42,'lane');limb([28.6,0,55.43],[28.6,2.7,55.43],.06,[.4,.42,.4]);L.circ.push([28.6,55.4,.12]);F.sofa(xf(32,0,3.4,PI));L.circ.push([32,3.4,.8]);
room(31,61,32,62,2.2,7,7,2);L.T[62*N+31]=L.T[62*N+32]=0;L.ic[61*N+31]=L.ic[61*N+32]=L.ic[62*N+31]=L.ic[62*N+32]=[.6,.5,.3];L.T[61*N+32]=L.T[62*N+32]=1;addDoor(31.5,61.5,PI,[.4,.14,.1],{k:'out'});for(const s of[-1,1])box(I,31.5+s*.56,1.1,60.97,.12,2.2,.1,[.86,.84,.76]);box(I,31.5,2.24,60.97,1.24,.12,.1,[.86,.84,.76]);
// the basement they all share: yellow rooms
const save=L.T.slice();for(let q=0;q<40;q++){L.T.set(save);room(64,3,81,41,2.7,0,0,0);for(let i=0;i<20;i++){const h=R()<.5,l=ri(3,7),x=ri(66,79),z=ri(5,39);for(let j=0;j<l;j++){const X=x+(h?j:0),Z=z+(h?0:j);if(X<81&&Z<41&&X>65)L.T[Z*N+X]=1}}const m=new Int16Array(N*N);let ok=1;L.T[7*N+64]=0;bfs(64.5,7.5,m);for(let n=0;n<6;n++)if(m[(7+n*6)*N+64]<0)ok=0;let c=0;for(const v of m)if(v>=0)c++;if(ok&&c>330){for(let z=3;z<=41;z++)for(let x=64;x<=81;x++)if(m[z*N+x]<0)L.T[z*N+x]=1;break}}
for(let z=5;z<41;z+=3)for(let x=66;x<81;x+=3)if(!L.T[z*N+x]){const f=R()<.24?2:R()<.2?1:0;if(f<2)lit4(x+.5,z+.5,2.7,1,f,.96,.46)}
for(let n=0;n<6;n++){const z=7+n*6;room(63,z,63,z,2.1,7,2,2);room(62,z,62,z,2.1,7,2,2);L.ic[z*N+63]=L.ic[z*N+62]=[.4,.36,.26];addDoor(63.5,z+.5,PI/2,[.42,.32,.2],{k:'stairs',n});sign(xf(64.03,2.36,z+.5,PI/2),.34,.34,'n'+(n+1));for(const s of[-1,1])box(I,64.02,1.05,z+.5+s*.56,.08,2.1,.1,[.7,.66,.5])}
stopSign(xf(72,.4,20.4,.4,.2,.3),0,.45);
// the floor in the wall
const uc=[.62,.52,.42];const ur=(a,b,c,d,h=2.15)=>{room(a,b,c,d,h,7,7,2);rct(a,b,c,d,i=>L.ic[i]=uc)};ur(64,53,81,53);ur(64,47,70,51);ur(72,47,81,51);ur(67,52,67,52,2);ur(76,52,76,52,2);addDoor(67.5,52.5,PI,[.72,.66,.52],{k:''});addDoor(76.5,52.5,PI,[.72,.66,.52],{k:''});
{const l=xf(64.5,0,53.8,0);rb(l,0,.02,-.3,.8,.04,.5,.01,[.02,.02,.02],4,0,0);for(const s of[-1,1])limb(ap(l,s*.2,0,-.3),ap(l,s*.2,1.1,-.3),.05,[.5,.36,.2]);for(let i=0;i<3;i++)limb(ap(l,-.2,.25+i*.3,-.3),ap(l,.2,.25+i*.3,-.3),.035,[.55,.4,.24]);L.taps.push({x:64.5,z:53.5,y:.6,r:.6,k:'down',c:'Climb down'});L.up=[65.4,53.5]}
for(const[x,z,i]of[[66,53.5,.7],[74,53.5,.6],[80,53.5,.4],[67.5,49.5,.9],[77,49.5,.7]]){L.lights.push([x,z,x===80?1:0,i,0,0]);tube(xf(x,2.06,z),.14,.1,0,.09,12,[1,.9,.65],4)}
F.bed(xf(65.4,0,50.2,0));L.circ.push([65.4,50.2,.95]);F.chair(xf(69.6,0,47.7,0));L.circ.push([69.6,47.7,.35]);sign(xf(67.6,1.35,47.03,PI),1.9,.95,'note');tvSet(79.6,48.2,-2.3);for(let i=0;i<7;i++){const a=i*.9;const x=77.2+cos(a)*1.5,z=49.3+sin(a)*.95;F.chair(xf(x,0,z,atan2(79.6-x,z-48.2)))}for(const x of[76.3,77.2,78.1])L.circ.push([x,49.3,.95]);
// a model of the street, with one light on
{const T=xf(73.6,.74,48.6);F.table(xf(73.6,0,48.6,0));L.circ.push([73.6,48.6,.7]);box(T,0,.03,0,.24,.01,.6,[.15,.15,.15]);for(let n=0;n<6;n++){const x=(n<3?-1:1)*.3,z=(n%3-1)*.21;box(T,x,.09,z,.2,.12,.15,HC[n]);for(const s of[-1,1])box(mul(T,xf(x+s*.055,.18,z,0,0,-s*.5)),0,0,0,.14,.012,.17,[.3,.25,.22]);if(n===L.sec)box(T,x*.66,.09,z,.01,.04,.04,[1,.85,.4],4,0,0)}}
stopSign(xf(81.97,1.2,53.4,-PI/2,.1,.5),0,.44);stopSign(xf(70.4,.02,53.5,.7,PI/2),0,.38);
L.houses=1}

/* ---------- doors you tap ---------- */
const dT=d=>xf(d.x,0,d.z,d.yaw),dM=d=>mul(dT(d),xf(-.48,0,0,d.a*1.72));
function doorsDraw(){for(const d of L.doors){if(abs(d.x-G.x)+abs(d.z-G.z)>34)continue;const m=dM(d),c=d.c,c2=shade(c,.78),fr=d.k==='front'||d.k==='out';rb(m,.48,1.04,0,.95,2.06,.055,.012,c,3);for(const s of[-1,1]){for(const[y,h]of fr?[[.5,.6],[1.18,.52]]:[[.52,.7],[1.42,.8]])for(const x of[.27,.69])rb(m,x,y,s*.029,.3,h,.014,.006,c2,3);ell(m,.88,1,s*.075,.035,.035,.035,[.82,.66,.28],3,12,8);tube(mul(m,xf(.88,1,s*.045,0,PI/2)),.03,.03,-.018,.018,10,[.6,.48,.2])}if(fr)for(const x of[.22,.48,.74])box(m,x,1.7,0,.18,.3,.062,[.95,.8,.45],4,0,0)}}
function setDoor(i,o,quiet){const d=L.doors?.[i];if(!d||d.o===o)return;d.o=o;if(o)L.T[d.i]=0;if(!quiet){o?S.creak(d.x,d.z,1.5):S.thump(d.x,d.z,.7);snd(o?'a door opens':'a door shuts',d.x,d.z)}for(const p of[Q,E])p.rt=0}
function doorTick(dt){L.doors.forEach(d=>{d.a+=clamp(d.o-d.a,-dt*2.2,dt*2.2);if(!d.o&&d.a<.05){const near=[[G.x,G.z],...[...NET.P.values()].map(p=>[p.x,p.z]),Q.on?[Q.x,Q.z]:[-9,0]].some(([x,z])=>floor(z)*L.N+floor(x)===d.i);if(near)d.o=1;else L.T[d.i]=1}})}
// screen tap (or a click / E on a computer) to the nearest door or ladder under the finger
function tapAt(sx,sy){const c=G.cam;if(!c||!L||!L.doors||!live()||G.mode!=='play'||G.down)return false;const W=cv.clientWidth,H=cv.clientHeight,pr=p=>{const d=[p[0]-c.e[0],p[1]-c.e[1],p[2]-c.e[2]],w=-(d[0]*c.D.b[0]+d[1]*c.D.b[1]+d[2]*c.D.b[2]);const q=max(w,.12);return[((d[0]*c.D.r[0]+d[1]*c.D.r[1]+d[2]*c.D.r[2])*c.px/q+1)/2*W,(1-(d[0]*c.D.u[0]+d[1]*c.D.u[1]+d[2]*c.D.u[2])*c.py/q)/2*H,w]};
let best=null,bd=3.3;const tryBox=(pts,x,z,f)=>{const q=pts.map(pr);if(q.every(p=>p[2]<.12))return;const a=q.filter(p=>p[2]>=.12),d=hypot(x-G.x,z-G.z);if(d>=bd)return;if(sx<min(...a.map(p=>p[0]))-22||sx>max(...a.map(p=>p[0]))+22||sy<min(...a.map(p=>p[1]))-22||sy>max(...a.map(p=>p[1]))+22)return;const n=max(.01,d),k=max(0,1-.8/n);if(!los(G.x,G.z,mix(G.x,x,k),mix(G.z,z,k),0,1))return;bd=d;best=f};
L.doors.forEach((d,i)=>{const m=dM(d);tryBox([ap(m,0,.03,0),ap(m,.96,.03,0),ap(m,.96,2.07,0),ap(m,0,2.07,0),ap(m,.48,1,0)],d.x,d.z,()=>useDoor(i))});for(const t of L.taps||[])tryBox([[t.x-t.r,t.y-.7,t.z],[t.x+t.r,t.y+.7,t.z],[t.x,t.y,t.z-t.r],[t.x,t.y,t.z+t.r]],t.x,t.z,()=>climb(t.k));
if(best)best();return!!best}
function useDoor(i){const d=L.doors[i],o=d.o?0:1;setDoor(i,o);cast({t:'dr',sd:NET.sd,i,o})}
/* ---------- moving between floors ---------- */
let telT=0;function tele(x,z,yaw,fy=0){if(telT>G.t)return;telT=G.t+.6;G.x=x;G.z=z;G.yaw=G.ty=yaw;G.fy=fy;const f=$('fade');f.style.transition='none';f.style.opacity=1;setTimeout(()=>{f.style.transition='';f.style.opacity=0},130);if(Q.on){Q.x=x;Q.z=z;Q.map=null}}
function climb(k){if(k==='up'){tele(...L.up,PI/2);cap('There is a second floor. It is inside the wall.',3.4);S.creak(G.x,G.z)}else{const[x,z]=hp(L.sec,7.5,10.5);tele(x,z,dy(L.sec,'b'));S.creak(x,z)}}
function streetStart(){G.fy=0;const m=G.sv4;ST.met=!!(m&&m.met);if(ST.met)Object.assign(Q,{on:true,skin:'cou',x:33,z:58.8,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,wave:0,band:0,gun:0,aim:0,fall:0,gait:0});else Q.on=false;E.on=false;G.torch=true;for(const d of L.doors)L.T[d.i]=1;L.goal='Tap a door to open it';try{localStorage.setItem('shift-street',1)}catch{}}
function streetTick(dt){doorTick(dt);G.fy=0;
if(Q.on){const d=stroll(Q,G.x,G.z,G.noise>10?4.2:2.6,dt,1.7);
 // thin panels are not on his map: if he is stuck out of sight, he catches up behind you
 ST.lost=d>2.4&&!los(Q.x,Q.z,G.x,G.z,0,1)?(ST.lost||0)+dt:0;if(ST.lost>4){const x=G.x-sin(G.yaw)*.8,z=G.z+cos(G.yaw)*.8;if(!solid(floor(x),floor(z),false)){Q.x=x;Q.z=z;collide(Q,.24);Q.map=null;ST.lost=0}}}
for(let n=0;n<6;n++){const[u,v]=hloc(n,G.x,G.z);if(u<-.5||u>15||v<-1||v>14)continue;once('h'+n,()=>{const c=Object.keys(ST.h).filter(k=>/^h\d/.test(k)).length;L.goal='Houses seen '+c+'/6';goal();if(c===6)cap('Every house is the same house.',3.2)});
 if(v>1&&v<6&&u<8)once('in',()=>cap(ST.met?'"Shoes off? No? Okay."':'Somebody just left. The TV is still warm.',3));
 if(u>=12&&v>=9){const p=clamp((v-9.15)/3.5);G.fy=-2.45*p;if(p>.9){once('dn',()=>cap('The basement is... oh.',3));tele(65.1,7.5+n*6,PI/2)}}
 if(n===L.sec&&v>8&&u<7){once('scr',()=>{S.creak(...L.crack);snd('scratching inside the wall',...L.crack);cap(ST.met?'"There’s a draft. From the wall."':'There is a draft coming from the wall.',3.2)})}
 if(n===L.sec&&u>7&&u<8&&v>9)once('lad',()=>cap('A ladder. Tap it.',2.6))}
for(let n=0;n<6;n++)if(G.x<63.15&&G.x>61&&abs(G.z-(7.5+n*6))<.6){const[x,z]=hp(n,13,12.05);tele(x,z,dy(n,'f'),-2.0)}
if(G.x>66&&G.z<45&&G.z>2)once('ba',()=>cap(ST.met?'"They all share a basement. That’s... efficient."':'All six houses share one basement.',3.4));
if(G.x>64&&G.z>46)once('nt',()=>{L.goal='The floor inside the wall';goal()});
if(G.z>62&&G.x>30&&G.x<33.5){enter(4);return}
if((ST.c-=dt)<0){ST.c=9+random()*12;const x=G.x+(random()-.5)*16,z=G.z+(random()-.5)*16,r=random();if(r<.4){S.creak(x,z,.8);snd('floorboards',x,z)}else if(r<.7){S.thump(x,z,.6);snd('something settles in the walls',x,z)}}}
