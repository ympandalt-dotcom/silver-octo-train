// Under Lost Lane (18): the same town again, much too big. Twenty houses, a bank, the barn, Fou's, and nobody
LV[18]={fog:.042,N:156,S:3,tint:[.9,.93,.86],strip:9.3};
const tz=i=>8+12*i+(i>=4?10:0)+(i>=7?10:0);
// a copy of Cou made by something that had only seen him once
const WRONG=()=>({on:true,odd:1,skin:'cou',x:140.5,z:144.4,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:.16,base:0,step:0,wave:0,band:0,gun:0,aim:0,fall:0,gait:0});
function townBuild(){LO=1;try{town0()}finally{LO=0}}
function town0(){const N=L.N,I=xf(0,0,0),Hc=9.4;L.doors=[];L.W=new Float32Array(N*N);L.hc=[];L.ic=[];L.hs=[];L.goal='';L.free=[];
const g=(a,b,c,d,fs=6)=>room(a,b,c,d,Hc,0,fs,0),as=(a,b,c,d)=>rct(a,b,c,d,i=>{L.Fs[i]=4});
for(let i=0;i<20;i++)L.hs.push({w:i<10,x:i<10?73:87,z:tz(i%10)});
// roads: one long street, two crossings, corners, and two back roads that join up
g(73,5,86,150);for(let i=0;i<10;i++){const z=tz(i)+10;g(64,z,72,z+1);g(87,z,95,z+1)}g(64,6,72,7);g(87,6,95,7);
g(34,56,72,65);g(28,50,33,71);g(36,66,43,101);g(24,102,72,111);g(24,112,33,125);
g(87,56,130,65);g(121,22,130,55);g(121,66,130,101);g(87,102,145,111);g(136,112,145,147);
as(76,5,83,150);as(29,57,75,64);as(37,65,42,102);as(26,103,75,110);as(26,111,31,125);as(84,57,129,64);as(122,22,129,56);as(122,65,129,102);as(84,103,144,110);as(137,111,144,147);
const Y=[.8,.62,.16],kb=[.55,.54,.5],dash=(x0,z0,x1,z1)=>{const n=floor(hyp(x1-x0,z1-z0)/3);for(let i=0;i<n;i++){const h=abs(x1-x0)>1;box(I,mix(x0,x1,(i+.5)/n),.008,mix(z0,z1,(i+.5)/n),h?1.4:.14,.008,h?.14:1.4,Y)}},kerb=(x0,z0,x1,z1)=>box(I,(x0+x1)/2,.06,(z0+z1)/2,abs(x1-x0)||.5,.12,abs(z1-z0)||.5,kb);
dash(80,7,80,56);dash(80,66,80,102);dash(80,112,80,149);dash(34,61,75,61);dash(85,61,121,61);dash(40,66,40,102);dash(34,107,75,107);dash(85,107,136,107);dash(126,24,126,56);dash(126,66,126,102);dash(141,112,141,140);dash(29,112,29,124);
for(const x of[75.8,84.2])for(const[a,b]of[[5,57],[65,103],[111,151]])kerb(x,a,x,b);for(const z of[56.8,65.2]){kerb(34,z,75.6,z);kerb(84.4,z,121,z)}for(const z of[102.8,111.2]){kerb(33,z,75.6,z);kerb(84.4,z,136,z)}
// the long street
L.start=[80,148.4,0];room(80,151,80,152,2.1,7,7,2);L.ic[151*N+80]=L.ic[152*N+80]=[.6,.5,.3];addDoor(80.5,151.5,PI,[.4,.14,.1],{k:'out'});for(const s of[-1,1])box(I,80.5+s*.56,1.1,150.96,.12,2.2,.1,[.86,.84,.76]);box(I,80.5,2.24,150.96,1.24,.12,.1,[.86,.84,.76]);
for(let n=0;n<20;n++){const P=(u,v)=>hp(n,u,v),til=(u0,v0,u1,v1,f)=>{for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const[x,z]=ht(n,u,v);f(z*N+x)}},at=(u,v,d,y=0)=>xf(...p3(P(u,v),y),dy(n,d)),hc=shade(HC[(n*5+2)%6],.82),ic=IC[(n*7+1)%6],mu=R()<.55;
 // furniture lands where it likes: in the room, in the wall, in the floor, or out on the grass
 const put=(f,u,v,d,r,...a)=>{const q=R(),fn=KT[f]||F[f];if(q<.5){fn(at(u,v,d),...a);if(r)L.circ.push([...P(u,v),r]);return}
  if(q<.72){const s=R()<.5,T=at(s?(u<4.5?.7:9.3):u,s?v:(v<4?.55:8.4),d,R()*.9-.1);fn(mul(T,xf(0,0,0,(R()-.5)*.8,(R()-.5)*.6,(R()-.5)*.6)),...a);return}
  if(q<.82){fn(at(u,v,d,-.34),...a);if(r)L.circ.push([...P(u,v),r]);return}
  const x=[.9,2.2,7,8.6][ri(0,3)]+R()*.5,T=at(x,-1.7-R()*.7,d);fn(R()<.45?mul(T,xf(0,.35,0,R()*3,R()*.7,PI*.45)):T,...a);if(r)L.circ.push([T.t[0],T.t[2],r])};
 til(0,0,9,8,i=>{L.T[i]=1;L.W[i]=5.6;L.hc[i]=hc});const rm=(u0,v0,u1,v1,h,fs,c=ic)=>til(u0,v0,u1,v1,i=>{L.T[i]=0;L.H[i]=h;L.St[i]=7;L.Fs[i]=fs;L.Cs[i]=2;L.ic[i]=c});
 rm(1,1,8,3,2.6,3);rm(1,5,3,7,2.6,0);rm(5,4,6,7,2.6,1,[.78,.76,.64]);rm(8,4,8,7,5.2,7,shade(ic,.9));
 for(const[u,v,k]of[[4,0,'front'],[2,4,'']]){rm(u,v,u,v,2.1,7);const[x,z]=ht(n,u,v);addDoor(x+.5,z+.5,dy(n,'f'),v?[.72,.66,.52]:pick([[.4,.14,.1],[.16,.3,.26],[.2,.24,.4],[.42,.3,.16]]),{k,n})}
 shell(n,10,9,hc,mu?[.75,.62,.36]:[.25,.35,.9],7,Hc);{const[x,z]=P(6.7,-1.75);mail(x,z,dy(n,'f'))}
 const[tx,tz1]=P(8.3,1.6);tvSet(tx,tz1,dy(n,'-'));L.tvs[L.tvs.length-1][3]=mu?1:0;put('sofa',6.1,1.55,'+',.75);if(R()<.7)put('lamp',1.35,3.65,'f',.2,R()<.6);if(R()<.6)put('arm',1.6,1.6,'+',.45);if(R()<.5)KT.rug2(at(6.4,2.2,'f'),2,1.3);
 put('bed',2.6,6.9,'f',.85);if(R()<.6)put('draw',1.4,5.4,'+',.4);put('stove',6.65,6.6,'-',.4);put('fridge',5.4,7.6,'f',.4);if(R()<.5)put('table',2.95,1.45,'f',.5);put('chair',3.1,1.75,'b',.2);if(R()<.6)KT.pic(at(1.02,2.4,'+',1.6));if(R()<.5)KT.win(at(6.6,1.02,'b',1.5),.9);
 for(const[u,v,i]of[[4.5,2.4,1.3],[2.5,6.4,1],[6,6,1],[8.5,6.4,.7]])if(R()<.88){const[x,z]=P(u,v);L.lights.push([x,z,R()<.24?1:0,i,0,0]);if(u<8){tube(xf(x,2.5,z),.16,.12,0,.1,12,[1,.95,.78],4);disc(xf(x,2.5,z),.16,0,12,[1,.95,.78],4,-1)}}
 stairUp(at(8.5,4.1,'b'));
 for(const[u,v,d]of[[2.6,1,'b'],[6.6,1,'b'],[1,6,'+'],[7,2,'b'],[3.98,6.6,'-'],[5.02,5,'+'],[8.98,2.4,'-']].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).slice(0,ri(2,3)).map(q=>q[1]))seep(at(u,v,d,1.1+R()*.8),.36+R()*.14);
 for(let i=ri(1,3);i--;)stopSign(mul(at(.8+R()*8.4,-.03,'f',.8+R()*4.4),xf(0,0,0,(R()-.5)*.5,0,R()*2)),0,.34+R()*.34)}
// every staircase in town comes out in the same corridor
const UC=[.6,.58,.5];room(105,69,109,99,2.5,7,7,2);rct(105,69,109,99,i=>L.ic[i]=UC);for(let i=0;i<20;i++){const w=i<10,z=70+3*(i%10);room(w?101:110,z,w?104:113,z,2.5,7,7,2);rct(w?101:110,z,w?104:113,z,q=>{L.ic[q]=shade(HC[(i*5+2)%6],.9)});rct(w?101:111,z,w?103:113,z,q=>L.Fs[q]=255);
 const T=xf(w?104:111,0,z+.5,w?-PI/2:PI/2);for(let j=0;j<11;j++)box(T,0,-.12-j*.2,-.13-j*.26,.98,.2,.28,shade([.5,.35,.2],1-j*.07));box(T,0,-1.3,-2.96,1,2.6,.04,[.13,.12,.1]);for(const s of[-1,1])box(T,s*.5,-1.3,-1.5,.02,2.6,3,[.4,.37,.3],8);sign(xf(w?105.02:109.98,2.2,z+.5,w?PI/2:-PI/2),.3,.3,'n7')}
for(let z=71;z<99;z+=4){const f=R()<.3?1:0;lit4(107.5,z,2.5,1.05,f,1.2,.4)}
for(let i=0;i<34;i++){const s=R(),z=69.6+R()*29;if(s<.55){const w=R()<.5,zz=70+3*ri(0,9)+2+(R()-.5)*.6;seep(xf(w?105:110,1+R()*1,zz,w?PI/2:-PI/2),.34+R()*.14)}else if(s<.8)stopSign(xf(105.5+R()*4,.02,z,R()*6,PI/2),0,.36);else{const x=R()<.5?105.6:109.4,z1=70+3*ri(0,9)+2;stopSign(xf(x,1.7,z1,R()*6,0,(R()-.5)*.5),1.72,.34);L.circ.push([x,z1,.1])}}
for(const[f,x,z,y]of[['sofa',107.5,72.1,PI],['arm',106.1,81.2,1],['chair',108.6,87.4,2.6],['bed',107.7,93.6,PI],['shelf',107.4,69.25,PI]]){(KT[f]||F[f])(xf(x,0,z,y));L.circ.push([x,z,f==='bed'||f==='sofa'?.8:.4])}for(let i=0;i<7;i++)F.chair(xf(105.1+R()*4.8,.9+R()*1.4,70+R()*28,R()*6,R()*3,R()*3));
// blocks for the three big buildings: outside wall height, colour, and a lid
const blk=(x0,z0,x1,z1,w,c,top=Hc)=>{rct(x0,z0,x1,z1,i=>{L.T[i]=1;L.W[i]=w;L.hc[i]=c});lidQ(x0,z0,x1+1,z1+1,top)},frame=(x,z,y,c)=>{const f=xf(x,0,z,y);for(const s of[-1,1])box(f,s*.6,1.1,-.06,.16,2.3,.14,c);box(f,0,2.3,-.06,1.4,.18,.16,c)};
const loose=(f,x,z,y,r,...a)=>{const q=R(),fn=KT[f]||F[f],T=q<.62?xf(x,0,z,y):q<.76?xf(x,-.3,z,y,(R()-.5)*.4,(R()-.5)*.4):q<.88?xf(x,.5+R()*2.4,z,y+R(),R()*3,R()*3):xf(x,4.3,z,y,PI);fn(T,...a);if(q<.76&&r)L.circ.push([x,z,r])};
{// the barn, faithfully wrong
 blk(4,48,27,73,7.6,[.52,.13,.1]);room(6,50,26,71,4.6,1,3,1);rct(15,50,17,71,i=>L.Fs[i]=1);room(27,60,27,60,2.1,1,1,2);addDoor(27.5,60.5,PI/2,[.5,.14,.1],{k:'front'});frame(28,60.5,PI/2,[.86,.84,.76]);
 const f=xf(28,0,61,PI/2);for(let i=0;i<9;i++)box(f,0,7.72+i*.2,.2,(12-i*1.35)*2,.2,.5,shade([.52,.13,.1],.85+R()*.2));for(const s of[-1,1]){box(f,s*3.4,2.1,-.05,.16,4.2,.1,[.86,.84,.76]);box(f,s*6.6,2.1,-.05,.16,4.2,.1,[.86,.84,.76]);box(f,s*5,4.2,-.05,3.4,.16,.1,[.86,.84,.76]);limb(ap(f,s*3.4,.1,-.06),ap(f,s*6.6,4.1,-.06),.14,[.86,.84,.76]);limb(ap(f,s*6.6,.1,-.06),ap(f,s*3.4,4.1,-.06),.14,[.86,.84,.76])}sign(xf(28.08,5.7,61,PI/2),8,2,'main',true,1.25);L.lights.push([29.5,60.5,0,2,0,0],[29.5,54,0,1.2,0,0],[29.5,67,1,1.2,0,0]);
 for(const z of[53,58,63,68])lit4(16,z,4.6,1.6,R()<.3?1:0,14,.3);for(const z of[53,58,63,68])for(const x of[10,21.5])L.lights.push([x,z,0,1.1,0,0]);
 for(const z of[52.4,56.4,65,69])for(const x of[8.4,11.6]){loose('bed',x,z,PI,.9)}for(const z of[52.8,56.8,64.6,68.8])for(const x of[20.4,24.2]){loose('sofa',x,z,PI,.8);if(R()<.5)loose('low',x,z+1.2,0,.4)}for(const x of[8,10,12.4,20,22.6])loose('arm',x,60.6,PI/2+R(),.45);for(const z of[54,59,63,67]){loose('lamp',14.2,z,0,.2,R()<.7);loose('cab',18.7,z,PI/2,.4)}
 tvSet(7.4,63,PI/2+.3);for(let i=0;i<9;i++)seep(xf(R()<.5?6.02:26.98,1.2+R()*2,51+R()*20,R()<.5?PI/2:-PI/2),.4);for(let i=0;i<8;i++)stopSign(xf(8+R()*17,.03,51+R()*19,R()*6,PI/2),0,.4)}
{// the bank: a counter, a vault, and what people here saved up
 const c=[.6,.6,.56];blk(108,4,143,21,7.2,c);room(110,6,141,20,4.4,7,1,1);rct(110,6,141,20,i=>L.ic[i]=[.66,.64,.52]);room(125,21,125,21,2.1,7,1,2);L.ic[21*N+125]=[.4,.34,.24];addDoor(125.5,21.5,PI,[.34,.24,.14],{k:'front'});frame(125.5,22,PI,[.72,.7,.62]);
 const f=xf(125.5,0,22,PI);for(const s of[-1,1])for(const x of[1.6,3.9]){tube(mul(f,xf(s*x,0,-.5)),.34,.28,.3,4.6,18,[.74,.73,.67],10);box(f,s*x,.15,-.5,.86,.3,.86,[.62,.61,.56]);box(f,s*x,4.7,-.5,.8,.22,.8,[.7,.69,.63]);const p=ap(f,s*x,0,-.5);L.circ.push([p[0],p[2],.42])}box(f,0,5,-.4,9.4,.44,1.2,[.7,.69,.63]);for(let i=0;i<6;i++)box(f,0,5.32+i*.2,-.35,9.4-i*1.6,.2,.9-i*.02,[.72,.71,.65]);sign(xf(125.5,5.02,23.02,PI),4,1*.44,'bank',false,1.3);L.lights.push([125.5,23.6,0,2,0,0],[121.5,23.6,1,1.2,0,0]);
 for(const x of[113,119,125,131,137])lit4(x,15,4.4,1.4,R()<.25?1:0,2,.5);lit4(125,8,4.4,1.2,0,2,.5);lit4(114,8,4.4,.9,1,2,.5);lit4(137,8,4.4,1,0,2,.5);
 const w=[.4,.25,.14];for(const[a,b]of[[111.5,122],[127.5,139.5]]){box(I,(a+b)/2,.55,11.5,b-a,1.1,.6,w);box(I,(a+b)/2,1.13,11.45,b-a+.1,.07,.8,[.28,.17,.1]);for(let x=a+.6;x<b;x+=1.7){box(I,x,1.75,11.5,.06,1.2,.06,[.72,.58,.25]);if(R()<.8)for(let i=1;i<9;i++)box(I,x+i*.17,1.75,11.5,.018,1.15,.018,[.72,.58,.25])}box(I,(a+b)/2,2.36,11.5,b-a,.08,.12,[.72,.58,.25]);L.rects.push([a,11.15,b,11.85])}
 for(const x of[121.5,129.5])for(const z of[14.4,16.8]){tube(xf(x,0,z),.16,.16,0,.04,14,[.6,.5,.25]);tube(xf(x,0,z),.03,.03,0,1,8,[.72,.6,.3]);L.circ.push([x,z,.15])}for(const x of[121.5,129.5])hose([[x,.94,14.4],[x,.66,15.6],[x,.94,16.8]],[.03,.03,.03],6,[.5,.12,.12],8);
 const V=xf(125,1.9,6.05,PI);tube(mul(V,xf(0,0,0,0,-PI/2)),1.62,1.62,-.05,.1,30,[.5,.5,.48],3);disc(mul(V,xf(0,0,0,0,-PI/2)),1.42,.03,30,[.03,.03,.035],4);const dV=mul(xf(126.55,1.9,6.2,PI+1.75),xf(-1.45,0,0));tube(mul(dV,xf(0,0,0,0,-PI/2)),1.4,1.4,-.16,.16,30,[.56,.56,.54],3);for(const s of[-1,1])disc(mul(dV,xf(0,0,0,0,-PI/2)),1.4,s*.16,30,[.5,.5,.48],3,s);for(let i=0;i<5;i++){const a=i*1.257;limb(ap(dV,0,0,-.24),ap(dV,cos(a)*.5,sin(a)*.5,-.24),.05,[.76,.66,.36])}L.circ.push([127.4,7.3,.7]);
 for(let i=0;i<16;i++){const x=122.6+(i%4)*.5+R()*.1,y=.1+(i>>2)*.2;rb(xf(x,y,7.2+R()*.12,R()*.3),0,0,0,.46,.2,.44,.08,pick(FB))}L.circ.push([123.3,7.2,.9]);// they saved cushions
 loose('sofa',114,18.6,0,.8);loose('sofa',136,18.6,0,.8);loose('table',116,8.4,0,.6);loose('chair',116,7.4,PI,.3);loose('cab',139.8,8,-PI/2,.4);loose('draw',134,7,PI,.4);F.bed(xf(118,3.1,20.6,.3,.6,.8));tvSet(111.6,16.4,PI/2);L.tvs[L.tvs.length-1][3]=1;for(let i=0;i<8;i++)seep(xf(R()<.5?110.02:141.98,1.2+R()*1.6,7+R()*13,R()<.5?PI/2:-PI/2),.4)}
{// Fou's
 const c=[.93,.72,.32];blk(12,126,45,150,6.4,c);room(14,127,43,148,4.2,4,5,1);room(28,126,28,126,2.1,4,5,2);addDoor(28.5,126.5,0,[.9,.32,.36],{k:'front'});frame(28.5,126,0,[.95,.95,.9]);const f=xf(28.5,0,126,0);for(let i=0;i<9;i++)box(f,0,6.5+i*.25,.1,9.6-i*1,.25,.5,shade([.9,.32,.36],.85+R()*.2),8);for(const s of[-1,1]){rb(f,s*2.6,1.6,-.05,1.3,1.3,.08,.03,[.95,.95,.9],3);box(f,s*2.6,1.6,-.1,1.06,1.06,.03,[1,.85,.5],4,1,0);box(f,s*2.6,1.6,-.12,.07,1.06,.03,[.95,.95,.9])}sign(xf(28.5,3.5,125.92,0),4.4,1.1,'kid',true,1.4);L.lights.push([28.5,124.6,0,2,0,0]);
 for(const x of[18,25,32,39])for(const z of[131,138,145])lit4(x,z,4.2,1.35,R()<.25?1:0,2,.4);const off=kidsOn();for(const z of[131,135,140,145])for(const x of[17,20,37,40.4])loose(R()<.7?'bed':'arm',x,z,PI,.6);for(const z of[132,137,142])for(const x of[24.6,33])loose('sofa',x,z,PI,.6);for(let i=0;i<10;i++)loose('chair',16+R()*26,130+R()*17,R()*6,.22);off();
 for(let i=0;i<70;i++){const x=15+R()*28,z=128+R()*20,s=.14+R()*.12;if(abs(x-28.5)<1)continue;rb(xf(x,s/2,z,R()*6),0,0,0,s,s,s,.02,pick([[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45]]),3)}tvSet(42.2,137,-PI/2);for(let i=0;i<8;i++)seep(xf(R()<.5?14.02:43.98,1.1+R()*1.5,129+R()*18,R()<.5?PI/2:-PI/2),.4)}
// overhead light, street lamps, and stop signs, stop signs, stop signs
for(const[x0,z0,x1,z1]of[[80,8,80,148],[34,61,72,61],[90,61,126,61],[40,70,40,100],[29,107,72,107],[90,107,141,107],[126,26,126,54],[126,70,126,100],[141,116,141,138],[29,114,29,122]]){const n=max(1,Math.round(hyp(x1-x0,z1-z0)/9));for(let i=0;i<=n;i++){const q=R(),x=mix(x0,x1,i/n),z=mix(z0,z1,i/n),v=abs(z1-z0)>1;if(q<.8)lit4(x,z,Hc,3.2,q<.18?1:0,v?3.4:.6,v?.6:3.4)}}
for(const[x,z,s]of[[75.4,20,1],[84.6,34,-1],[75.4,72,1],[84.6,86,-1],[75.4,118,1],[84.6,132,-1],[84.6,146,-1],[121.6,40,1],[121.6,80,1],[36.4,84,1],[136.4,124,1],[24.6,116,1]])pole(x,z,s);
const roads=[[74,6,85,149,60],[34,57,72,64,18],[88,57,129,64,18],[122,24,129,100,22],[37,66,42,101,12],[26,103,72,110,18],[88,103,144,110,20],[137,112,144,140,16],[29,51,33,70,6],[26,112,32,124,6]],clear=(x,z)=>hyp(x-80,z-148)<3||hyp(x-140.5,z-144)<3||x>138&&x<143&&z>131||hyp(x-116,z-106)<3.4||hyp(x-28.5,z-122)<3||hyp(x-125.5,z-25)<3||hyp(x-31,z-60.5)<3||L.doors.some(d=>hyp(d.x-x,d.z-z)<1.7);
for(const[a,b,c,d,n]of roads)for(let i=0;i<n*1.7;i++){const x=mix(a+.4,c+.6,R()),z=mix(b+.4,d+.6,R()),q=R();if(clear(x,z))continue;if(q<.42)stopSign(xf(x,.025+R()*.03,z,R()*6,PI/2),0,.34+R()*.2);else if(q<.82){const h=1.2+R()*1.6;stopSign(xf(x,h,z,PI*(R()<.5?1:0)+(R()-.5)*1.6,(R()-.5)*.3,(R()-.5)*.7),h+.02,.36+R()*.12);L.circ.push([x,z,.1])}else if(q<.93)stopSign(xf(x,Hc-1.1-R(),z,R()*6,0,PI+(R()-.5)*.6),2,.42);else stopSign(xf(x,.18,z,R()*6,.5+R()*.5,R()*3),0,.5)}
for(let i=0;i<60;i++){const a=R()*6.3,q=R()*2.2,h=max(0,(2.2-q)*.8)*R();stopSign(xf(76+cos(a)*q,.06+h,11.5+sin(a)*q,R()*6,(R()-.2)*1.7,R()*2),0,.38+R()*.12)}L.circ.push([76,11.5,2]);
sign(xf(77.2,2.5,144.4,PI),1.7,.42,'lane',true);limb([77.2,0,144.43],[77.2,2.7,144.43],.06,[.4,.42,.4]);L.circ.push([77.2,144.4,.12]);for(const[x,z,k]of[[84.5,67,'bank'],[75.5,67,'main']]){limb([x,0,z],[x,2.6,z],.07,[.3,.32,.32]);sign(xf(x,2.3,z-.05,0),1.9,k==='bank'?.48:.48,k);sign(xf(x,2.3,z+.05,PI),1.9,.48,k);L.circ.push([x,z,.12])}
// doors that stand in the road and do not agree about where they are
[[79,126],[80.4,86],[80,30],[50.5,61],[40,84],[126,44],[126,86],[108,60.6],[126.5,107],[56,107]].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).forEach(([,[x,z]],i)=>{const h=z>56&&z<65&&!(x>74&&x<86)||z>102&&z<111,X=floor(x)+.5,Z=floor(z)+.5,y=h?PI/2:0,f=xf(X,0,Z,y),c=pick([[.4,.14,.1],[.16,.3,.26],[.2,.24,.4],[.5,.4,.16]]);for(const s of[-1,1]){box(f,s*.53,1.08,0,.1,2.2,.16,[.86,.84,.76]);const p=ap(f,s*.53,0,0);L.circ.push([p[0],p[2],.06])}box(f,0,2.16,0,1.18,.12,.16,[.86,.84,.76]);box(f,0,.015,0,1.2,.03,.5,[.4,.36,.3]);addDoor(X,Z,y,c,{k:'free',f:i});L.free[i]=L.doors.length-1});
// a car that fell through, and one that has not landed
car(xf(116,-.36,105.8,1.15,.24,.4),[.42,.5,.56],1);for(const[x,z]of[[114.8,105.3],[116,105.8],[117.2,106.3]])L.circ.push([x,z,1]);L.lights.push([113.4,104.8,1,1.6,0,0]);L.car=[116,105.8];
car(xf(80.6,8.7,76,.4,.2,PI+.3),[.55,.2,.16],0);car(xf(63.6,1,61.4-3,PI/2+.2,0,.1),[.6,.56,.4],0);L.circ.push([64.4,58.4,1.2],[62.6,58.4,1.2]);
F.sofa(xf(78,0,134,PI/2));L.circ.push([78,134,.8]);F.bed(xf(82,-.2,98,.6,.1,.2));L.circ.push([82,98,.9]);F.lamp(xf(77.4,0,133),true);KT.bench(xf(84.7,0,110.3,-PI/2));L.circ.push([84.7,110.3,.5]);KT.fridge(xf(41.6,-.4,74,1,.2,.1));L.circ.push([41.6,74,.5]);
// him
{const w=WRONG();F.chair(xf(w.x,0,w.z,0));L.circ.push([w.x,w.z,.32]);L.lights.push([140.5,143,1,2.2,0,0]);for(let i=0;i<14;i++){const a=PI*.05+i*.46,x=w.x+cos(a)*3.2,z=w.z+sin(a)*2.6;if(z<148&&x<145.6&&x>136.4&&z>142.5){stopSign(xf(x,1.9,z,atan2(w.x-x,-(w.z-z))+PI,0,(R()-.5)*.3),1.92,.42);L.circ.push([x,z,.1])}}}
playBuild(blk,frame);bigBuild(frame);moreBuild(blk,frame);town2();gates18();tinyDoor18();hatRoom18();L.houses=1}

const TF=[['barn','The barn'],['bank','The bank'],['fou','Fou’s'],['car','A car in the road'],['play','Cou’s Play House'],['him','Him'],['lh','Lou’s house'],['sc','The school'],['ch','The chapel'],['mo','The motel'],['big','The big things'],['stack','The house tower'],['giant','Behind the giant door']];
function townStart(){G.fy=0;const m=G.sv4;ST.met=!!(m&&m.met);if(ST.met)couOn(81,148.8);else Q.on=false;E.on=false;G.torch=true;for(const d of L.doors)L.T[d.i]=1;if(G.back18){G.back18=0;[G.x,G.z,G.yaw]=G.r18||[144.9,82.5,PI/2];G.r18=null;G.ty=G.yaw;if(G.tdo){G.tdo=0;tdA=tdO=1}if(hgt(G.x,G.z)>2)G.duck=false;telT=G.t+.6;if(ST.met){Q.x=G.x;Q.z=G.z}}L.goal='Look around the other town';ST.side={};G.deck=G.ride=null;hmStart();try{localStorage.setItem('shift-town',1)}catch{}}
const found=k=>once('f'+k,()=>{const n=TF.filter(q=>ST.h['f'+q[0]]).length;L.goal=n<TF.length?'Found '+n+' of '+TF.length+' places':'You have seen all of it. Go back up';goal()});
function townTick(dt){doorTick(dt);G.fy=0;follow2(dt);const x=G.x,z=G.z,say=(k,a,b,t=3.4)=>once(k,()=>cap(ST.met?'"'+a+'"':b,t));
if(z<146&&x>70&&x<90)say('in','It’s the same street. But more.','The same street. It keeps going.');
if(x>4&&x<27&&z>48&&z<73){found('barn');say('bn','Lou’s place. Nobody home.','The lights are on. Nobody is working.')}
if(x>108&&x<142&&z>4&&z<21){found('bank');say('bk','They saved cushions. Respect.','The vault is open. It is full of cushions.')}
if(x>12&&x<44&&z>126&&z<150){found('fou');say('fo','Fou’s. It’s never this quiet.','Toys everywhere. Nobody to play with them.')}
if(hypot(x-L.car[0],z-L.car[1])<5){found('car');say('cr','You can’t park there.','It is halfway through the road. The lights still work.')}
if(hypot(x-140.5,z-144.4)<6)say('ec','They’re all looking at a chair.','Every sign is turned toward one empty chair.');
if(gateTick()||stairTick())return;moreTick(x,z,say);playTick(dt);if(G.ride||G.deck)return;
for(let n=0;n<20;n++){const[u,v]=hloc(n,x,z);if(u<0||u>10||v<0||v>9)continue;say('hs','Someone put the couch in the wall.','The furniture did not land right.');if(u>=8&&v>=4){const p=clamp((v-4.15)/3.4);G.fy=2.6*p;if(p>.93){const w=n<10,q=70+3*(n%10)+.5;tele(w?104.5:110.5,q,w?PI/2:-PI/2);return}}}
if(z>69&&z<100&&x>100&&x<115){say('up','They all go to the same upstairs.','Every house has the same upstairs.');const w=x<105,e=w?104.05-x:x-110.95;if(e>0){const p=clamp(e/2.6);G.fy=-2.3*p;if(p>.9){const n=(w?0:10)+clamp(floor((z-70)/3),0,9),[a,b]=hp(n,8.5,6.9);tele(a,b,dy(n,'f'));return}}}
// the doors in the road
L.free.forEach((i,k)=>{const d=L.doors[i],dx=x-d.x,dz=z-d.z,s=dx*sin(d.yaw)-dz*cos(d.yaw),lat=dx*cos(d.yaw)+dz*sin(d.yaw);if(abs(lat)>.55||abs(s)>.75){ST.side[k]=0;return}const g=s>0?1:-1;if(ST.side[k]&&ST.side[k]!==g&&d.o&&telT<=G.t){const j=L.free[k^1],e=L.doors[j];setDoor(j,1);cast({t:'dr',sd:NET.sd,i:j,o:1});ST.side={};S.warp();tele(e.x+sin(e.yaw)*g*.95,e.z-cos(e.yaw)*g*.95,G.yaw+e.yaw-d.yaw);say('fd','That door was somewhere else a second ago.','That is not where you were.')}else ST.side[k]=g});
if(z>152&&!ST.gone){ST.gone=1;enter(16);return}
if((ST.c-=dt)<0){ST.c=10+random()*14;const a=x+(random()-.5)*22,b=z+(random()-.5)*22,r=random();if(r<.3){S.thump(a,b,.8);snd('a door shuts, streets away',a,b)}else if(r<.55){S.creak(a,b);snd('furniture settling',a,b)}else if(r<.7){S.meow(a,b);snd('a meow, stretched out too long',a,b)}else snd('nobody')}}
