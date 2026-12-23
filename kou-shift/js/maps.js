// The places. 1 the shop, 2 the pink rooms, 3 the long halls, 4 her bedroom, 5 morning
const BUILD={};
LV[1]={N:40,S:8,tint:[1,.93,.92],strip:3.9};LV[2]={N:66,S:6,tint:[1,.88,.9],strip:2.69,fog:.012};LV[3]={N:64,S:6,tint:[1,.84,.9],strip:2.89,fog:.014};LV[4]={N:80,S:5,tint:[.9,.84,1],strip:15.9,fog:.01};LV[5]={...LV[1],tint:[1,.97,.94]};
const block=(x,z,r)=>{L.circ.push([x,z,r])},markB=()=>{for(const[x,z,r]of L.circ)rct(floor(x-r-.3),floor(z-r-.3),floor(x+r+.3),floor(z+r+.3),(i,a,b)=>{if(hyp(a+.5-x,b+.5-z)<r+.34)L.B[i]=1});for(const[a,b,c,d]of L.rects)rct(floor(a+.15),floor(b+.15),floor(c-.15),floor(d-.15),i=>{L.B[i]=1})};
const panel=(x,z,y,p=1,f=0,w=1,h=.46)=>{L.lights.push([x,z,f,p,w,h]);y-=.012;quad([[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2]],[0,-1,0],[1,.95,.93],4,1,f?1:0);const Q=xf(x,y,z);for(const s of[-1,1]){box(Q,0,-.006,s*h/2,w+.03,.03,.035,CRM);box(Q,s*w/2,-.006,0,.035,.03,h,CRM)}};
const seat=(x,z,yaw,h,w=0)=>L.seats.push({x,z,yaw,h,w});
function closet(x,z,yaw){const lo=LO;LO=0;const T=xf(x,0,z,yaw);wardrobe(T,pick([[.99,.9,.88],[.97,.86,.93],[.95,.93,.88]]));const sd=abs(sin(yaw))>.5;L.rects.push(sd?[x-.43,z-.68,x+.43,z+.68]:[x-.68,z-.43,x+.68,z+.43]);L.closets.push({x,z,yaw,fx:x+sin(yaw)*.95,fz:z-cos(yaw)*.95});LO=lo}
const garland=(a,b,y,n)=>{let p=null;for(let i=0;i<=n;i++){const u=i/n,q=[mix(a[0],b[0],u),y-.35*sin(u*PI),mix(a[1],b[1],u)];if(p)limb(p,q,.012,CRM);if(i&&i<n){const T=xf(q[0],q[1]-.12,q[2],atan2(b[1]-a[1],b[0]-a[0])*-1);heart(T,.09,.02,i%2?PDK:[1,.85,.88],8)}p=q}};
function shopB(am){const I=xf(0,0,0),N=L.N;room(5,5,34,32,4,4,3,3);rct(18,8,21,32,i=>L.Fs[i]=1);rct(5,18,34,20,i=>L.Fs[i]=1);L.start=am?[19.9,9.6,PI]:[20,31,0];
// front window and door, night or morning
const sky=am?[1,.86,.78]:[.05,.02,.05];for(let x=6.5;x<34;x+=2.5){if(abs(x-20)<1.6)continue;box(I,x,1.75,32.97,2.3,2.7,.03,sky,4,0,0);box(I,x+1.25,1.75,32.93,.09,2.8,.1,CRM);for(let i=0;i<5;i++)ell(I,x-1+i*.5,3.1,32.9,.28,.2,.08,[.98,.72,.8],8,10,6);box(I,x,.3,32.9,2.5,.12,.2,CRM)}
for(const s of[-1,1]){box(I,20+s*.55,1.15,32.95,1,2.24,.05,am?[1,.9,.82]:[.07,.03,.06],4,0,0);box(I,20+s*1.08,1.2,32.92,.12,2.4,.12,CRM);heart(xf(20+s*.55,1.5,32.88),.2,.03,PDK)}box(I,20,2.36,32.92,2.3,.12,.12,CRM);sign(xf(20,2.7,32.9,0),1.3,.33,'exit',false,am?1.8:1.2);L.exit={x:20,z:32};
if(am)for(let x=7;x<34;x+=3)L.lights.push([x,31,0,2.6,0,0],[x,26,0,1.3,0,0]);
sign(xf(20,3.2,5.04,PI),5.4,1.35,'main',false,1.15);sign(xf(9,2.7,5.03,PI),2.4,1.2,'a');sign(xf(31,2.7,5.03,PI),2.4,1.2,'b');sign(xf(5.03,2.5,14,PI/2),2.4,1.2,'c');sign(xf(34.97,2.5,14,-PI/2),2.4,1.2,'d');sign(xf(5.03,2.5,25,PI/2),2.4,1.2,'b');sign(xf(34.97,2.5,25,-PI/2),2.4,1.2,'a');
for(const z of[12,24])garland([5.2,z],[34.8,z],3.7,26);for(const x of[9,14,20,26,31])for(const z of[9,14,19,24,29])panel(x,z,4,am?1.5:1.7,!am&&R()<.12?1:0);
// beds on the left, little beds and soft seats on the right
const put=(f,x,z,y,r,...a)=>{K[f](xf(x,0,z,y),...a);if(r)block(x,z,r)},lamp=(x,z)=>{K.draw(xf(x,0,z,PI));block(x,z,.42);K.night(xf(x,.83,z),true);L.lights.push([x,z,0,.4,0,0])};
for(const z of[10,14.6,23.4,28.2])for(const x of[7.4,11.6,15.6]){put(pick(['heartbed','cloudbed','canopy']),x,z,PI,1);seat(x,z,PI,.55,.5);if(x<15)lamp(x+2.05,z-.75)}
put('sofa',25,11,PI,.85);seat(25,11,PI,.56,.6);put('table',25,13,0,.5);put('bunny',23.3,13.4,-PI/2,.45);put('bunny',26.8,13.2,PI/2,.45);put('sofa',31,10.6,PI,.85);seat(31,10.6,PI,.56,.6);put('puff',29.6,12.6,0,.36);put('star',33.4,11,0,.18,true);L.lights.push([33.4,11,0,.7,0,0]);put('vanity',33.6,15.6,-PI/2,.5);put('puff',32.5,15.6,0,.34);put('house',28.6,15.8,PI,.5);put('house',30,15.9,PI,.5);
for(const z of[23.2,25.6,28])for(const x of[24,25.8,27.6]){put('tiny',x,z,PI,.55);if(R()<.5)kitty(xf(x,.3,z,PI),C1())}put('pile',31.6,27.4,0,.9);put('chest',32.6,23.2,-PI/2,.5);put('star',30,23,0,.18,true);L.lights.push([30,23,0,.7,0,0]);put('sofa',31.4,30.6,-PI/2,.85);
// the special one, under its own light
const B=ST(xf(20,0,7.4,PI),1.25);K.canopy(B,[.98,.6,.7]);block(20,7.4,1.25);L.bed=[20,7.4];sign(xf(20,2.95,5.9,PI),0.01,.01,'try');sign(xf(17.2,1.35,7.1,PI-.4),1.9,.3,'try');limb([17.2,0,7.12],[17.2,1.25,7.12],.05,CRM);block(17.2,7.12,.12);L.lights.push([20,8.6,0,2.2,0,0],[20,16.6,0,2,0,0]);if(!am)rct(18,5,21,7,()=>{});
tube(xf(20,0,14.6),.9,.85,0,.3,26,[.98,.8,.85],8);disc(xf(20,0,14.6),.85,.3,26,CRM,8);sign(xf(20,.6,15.62,0),.9,.28,'name');limb([20,0,15.6],[20,.5,15.6],.04,CRM);block(20,14.6,.95);L.plinth=[20,14.6];
if(!am){L.items=[[29.3,8.2],[8.9,17],[33.4,29]].map(([x,z],i)=>({x,z,on:0,k:'toy',c:[[.86,.77,.95],[.8,.92,.9],[.99,.9,.74]][i]}));sign(xf(8,1.5,32.9,0),2,.32,'closed')}else{bow(xf(20,.42,14.6,.4,.5),.5)}
markB();for(let z=8;z<33;z++)L.B[z*N+19]=L.B[z*N+20]*0}
BUILD[1]=()=>shopB(0);BUILD[5]=()=>shopB(1);

/* ---------- rooms ---------- */
function dress(x0,z0,ty){const cx=x0+3,cz=z0+3,P=(f,x,z,y=0,r=0,...a)=>{K[f](xf(x,0,z,y),...a);if(r)block(x,z,r)};
if(ty===1){for(const x of[1,3,5])for(const z of[1.2,4.6])if(R()<.8)P('tiny',x0+x,z0+z,PI,.5)}
else if(ty===2){P(pick(['heartbed','canopy','cloudbed']),cx,cz-.4,PI*pick([0,1]),1);if(R()<.6)P('night',cx+1.5,cz-1,0,.15,true)}
else if(ty===3){P('pile',cx,cz,0,.85);if(R()<.5)P('pile',x0+1.2,z0+1.3,0,.8)}
else if(ty===4){P('table',cx,cz,0,.48);for(let i=0;i<4;i++){const a=i*PI/2+.4,x=cx+sin(a)*1.05,z=cz-cos(a)*1.05;P('puff',x,z,0,.33);kitty(xf(x,.38,z,a+PI),C1())}}
else if(ty===5){for(const x of[1.5,4.5])for(const z of[1.5,4.5]){rb(xf(x0+x,1.4,z0+z),0,0,0,.5,2.8,.5,.08,[.99,.86,.88]);L.rects.push([x0+x-.25,z0+z-.25,x0+x+.25,z0+z+.25])}}
else if(ty===6){for(let i=0;i<4;i++)P('house',x0+1+i*1.35,z0+1.2+(i%2)*.4,PI*(R()<.8?1:0),.48)}
else if(ty===7){P('sofa',cx,z0+.75,0,.85);seat(cx,z0+.75,0,.56,.6)}
else if(ty===8){P('vanity',x0+1.1,z0+5.6,0,.5);P('puff',x0+1.1,z0+4.5,0,.33);P('chest',x0+4.8,z0+.6,PI,.5)}
else if(ty===9){for(let i=0;i<3;i++)P('bunny',x0+1.2+i*1.7,cz,0,.44)}
else if(ty===10){// a very long row of night lights on the floor
 for(let i=0;i<9;i++){const a=i/9*6.28;P('night',cx+cos(a)*1.3,cz+sin(a)*1.3,0,.16,true)}kitty(xf(cx,0,cz,0),PNK);L.lights.push([cx,cz,0,.5,0,0])}}
// a wall slot for a wardrobe: solid behind, solid beside, clear in front
function slots(x0,z0,w,d){const o=[];for(let i=1;i<w-1;i++)o.push([x0+i,z0,0,-1],[x0+i,z0+d-1,0,1]);for(let i=1;i<d-1;i++)o.push([x0,z0+i,-1,0],[x0+w-1,z0+i,1,0]);return o.filter(([x,z,a,b])=>{for(const q of[-1,0,1])if(tile(x+a+(b?q:0),z+b+(a?q:0))!==1||tile(x+(b?q:0),z+(a?q:0))!==0)return false;return!L.B[z*L.N+x]&&!L.B[(z-b)*L.N+x-a]})}
const slotC=([x,z,a,b])=>closet(x+.5+a*.06,z+.5+b*.06,atan2(-a,b));
BUILD[2]=()=>{const N=L.N,n=7,rx=i=>2+i*9,con={},key=(i,j,d)=>i+','+j+','+d,ty=[],W=(i,j)=>i>=0&&j>=0&&i<n&&j<n;
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const h=pick([2.7,2.7,2.7,2.7,3.6,4.6]),st=pick([0,0,0,4]);room(rx(i),rx(j),rx(i)+5,rx(j)+5,h,st,pick([0,0,0,3,1]),0)}LO=1;
// every room is joined up, with extra loops, and crawl spaces through the walls she cannot use
const seen=new Set(['0,0']),stk=[[0,0]];while(stk.length){const[i,j]=stk[stk.length-1],o=D4.filter(([a,b])=>W(i+a,j+b)&&!seen.has((i+a)+','+(j+b)));if(!o.length){stk.pop();continue}const[a,b]=pick(o);seen.add((i+a)+','+(j+b));con[key(min(i,i+a),min(j,j+b),a?0:1)]=1;stk.push([i+a,j+b])}
for(let j=0;j<n;j++)for(let i=0;i<n;i++)for(const d of[0,1]){if(!W(i+(d?0:1),j+(d?1:0)))continue;const k=key(i,j,d);let c=con[k]||0;if(!c&&R()<.42)c=1;if(!c)c=R()<.8?2:0;if(c===1&&R()<.2)c=3;con[k]=c;const x=rx(i),z=rx(j);if(!c)continue;const w=c===3?6:c===2?1:pick([2,3]),o=c===3?0:c===2?ri(1,4):ri(0,6-w),q=(a0,b0)=>{const I=b0*N+a0;L.T[I]=0;L.H[I]=c===2?.95:c===3?2.7:2.3;L.St[I]=c===2?3:0;L.Fs[I]=c===2?2:0;L.Cs[I]=c===2?3:0;if(c===2)L.C[I]=1};for(let e=0;e<w;e++)for(let s=6;s<9;s++)d?q(x+o+e,z+s):q(x+s,z+o+e)}
const sc=[ri(1,5),6];L.start=[rx(sc[0])+3,rx(6)+4.5,0];const ex=[ri(0,6),0];
const far=[],order=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(!(i===sc[0]&&j===6)&&!(i===ex[0]&&j===0))order.push([R(),i,j]);order.sort((a,b)=>a[0]-b[0]);
for(const[,i,j]of order){if(far.length>=4)break;if(far.every(([a,b])=>abs(a-i)+abs(b-j)>=3)&&abs(i-sc[0])+abs(j-6)>=2)far.push([i,j])}if(far.length<4)return false;
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=rx(i),z=rx(j),sp=i===sc[0]&&j===6||i===ex[0]&&j===0,it=far.some(f=>f[0]===i&&f[1]===j);if(!sp&&!it)dress(x,z,pick([0,0,1,2,2,3,4,5,6,7,8,9,10]));const f=R()<.16&&!sp?1:0;if(R()<.9||sp)panel(x+3,z+3,L.H[(z+3)*N+x+3],1.25,f);if(R()<.55)panel(x+1.2,z+4.8,L.H[(z+4)*N+x+1],.7,f)}
markB();
// the way out is a door in the last room
{const x=rx(ex[0])+3,z=rx(0);L.exitD={x,z:z,yaw:PI};rct(floor(x)-1,z,floor(x),z,i=>L.B[i]=1);L.exitR=[x,z+1]}
for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(i===ex[0]&&j===0)continue;if(R()<.72||(i===sc[0]&&j===6)){const o=slots(rx(i),rx(j),6,6);if(o.length)slotC(pick(o))}}
L.items=far.map(([i,j])=>({x:rx(i)+3,z:rx(j)+3,on:0,k:'box'}));markB();for(const o of L.items)L.B[floor(o.z)*N+floor(o.x)]=0;
const m=new Int16Array(N*N);bfs(L.start[0],L.start[1],m);if([...L.items.map(o=>[o.x,o.z]),L.exitR].some(([x,z])=>m[floor(z)*N+floor(x)]<0))return false;if(L.closets.length<18)return false;
sign(xf(L.start[0],1.75,rx(6)+5.98,0),2.2,.55,'paws');signs();return true};
function signs(){let c=0;for(const q of L.closets){if(c++%3)continue;const s=xf(q.x,2.42,q.z,q.yaw);if(hgt(q.fx,q.fz)>2.6)sign(mul(s,xf(0,0,-.35)),.9,.28,'hide')}}

// long straight halls. she can see all the way down them, and so can you
BUILD[3]=()=>{const N=L.N,X=[4,16,28,40,52],H=2.9;for(const x of X)room(x,3,x+2,60,H,pick([0,4]),pick([0,3,1]),0);
const cs=[];for(let i=0;i<4;i++){const zs=[ri(4,14),ri(24,36),ri(46,57)];for(const z of zs)room(X[i]+3,z,X[i]+11,z+2,2.6,0,0,0);cs.push(zs);const used=zs.slice();for(let t=0,k=0;t<60&&k<4;t++){const z=ri(5,58);if(used.some(u=>z>=u-3&&z<=u+5))continue;used.push(z-1);k++;const q=(a,b,h)=>{const I=b*N+a;L.T[I]=0;L.H[I]=h;L.St[I]=3;L.Fs[I]=2;L.Cs[I]=3;L.C[I]=h<1.2?1:2};for(let a=X[i]+3;a<X[i]+12;a++)q(a,z,.95);if(k<3)for(let a=X[i]+6;a<X[i]+9;a++)for(let b=z-1;b<z+2;b++)q(a,b,1.95),L.nest=(L.nest||[]).concat(a===X[i]+7&&b===z?[[a,b]]:[])}}
if((L.nest||[]).length<6)return false;
// shallow alcoves off each hall, some with a wardrobe in them
for(let i=0;i<5;i++)for(let t=0,k=0;t<50&&k<4;t++){const s=R()<.5?-1:1,z=ri(5,57),x=s<0?X[i]-1:X[i]+3;let ok=1;for(let b=-2;b<3;b++)if(tile(x,z+b)!==1||tile(x+s,z+b)!==1)ok=0;if(!ok)continue;k++;room(x,z-1,x,z+1,2.5,0,0,0);if(k<4)closet(x+.5+s*.06,z+.5,s<0?PI/2:-PI/2);else{K.bunny(xf(x+.5,0,z+.5,s<0?PI/2:-PI/2));block(x+.5,z+.5,.42)}}
for(const x of X)for(let z=5;z<61;z+=5){const f=R()<.14?1:0;if(R()<.86)panel(x+1.5,z,H,1.05,f,.5,1.2)}cs.forEach((zs,i)=>zs.forEach(z=>panel(X[i]+7.5,z+1.5,2.6,.9,R()<.2?1:0)));for(const[a,b]of L.nest)L.lights.push([a+.5,b+.5,0,1.5,0,0]);
const ne=L.nest.map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),pk=[];for(const q of ne)if(pk.length<3&&pk.every(p=>hyp(p[0]-q[0],p[1]-q[1])>14))pk.push(q);if(pk.length<3)return false;
L.items=pk.map(([a,b])=>({x:a+.5,z:b+.5,on:0,k:'box'}));for(const[a,b]of ne)if(!pk.some(p=>p[0]===a&&p[1]===b)){K.puff(xf(a+.2,0,b-.6));kitty(xf(a+1.2,0,b-.5,PI),C1())}
L.start=[X[2]+1.5,58.6,0];const e=pick([0,4]);L.exitD={x:X[e]+1.5,z:3,yaw:PI};L.exitR=[X[e]+1.5,4];for(let i=0;i<5;i++)if(i!==e){K.cloudbed(xf(X[i]+1.5,0,4.1,PI));block(X[i]+1.5,4.2,1)}sign(xf(X[2]+1.5,1.8,60.98,0),2.6,.5,'shh');sign(xf(X[2]+3.98-1,1.6,50,PI/2*-1),.01,.01,'note');sign(xf(X[2]+.02,1.6,53.5,PI/2),1.7,.66,'note');
markB();const m=new Int16Array(N*N);bfs(L.start[0],L.start[1],m,true);if([...L.items.map(o=>[o.x,o.z]),L.exitR].some(([x,z])=>m[floor(z)*N+floor(x)]<0))return false;const m2=new Int16Array(N*N);bfs(L.start[0],L.start[1],m2);if(m2[4*N+floor(L.exitR[0])]<0||L.closets.length<9)return false;signs();return true};

// she is asleep in here, and she is not small
BUILD[4]=()=>{const I=xf(0,0,0),N=L.N;room(4,4,47,43,16,0,0,3);rct(19,18,33,40,i=>L.Fs[i]=3);room(24,44,29,55,7,4,1,3);room(30,50,69,55,7,4,1,3);room(70,8,75,55,7,4,1,3);L.start=[8,40,.8];LO=0;
const S=(x,z,y,q)=>ST(xf(x,0,z,y),q);K.canopy(S(25,16,PI,7),[.98,.66,.76]);L.rects.push([18.6,8.6,31.4,23.6]);L.kz=[25,17.4];K.star(S(39,9,0,7),true);block(39,9,1.2);for(const[a,b]of[[0,2.4],[2.4,0],[-2.4,0]])L.lights.push([39+a,9+b,0,2.6,0,0]);K.vanity(S(44.6,24,-PI/2,5.4));for(const[a,b]of[[43.6,21.4],[45.5,21.4],[43.6,26.6],[45.5,26.6]])block(a,b,.3);K.puff(S(39.4,24,0,5));block(39.4,24,1.9);K.house(S(9,9,PI,6));L.rects.push([6.4,7.4,11.6,10.6]);K.bunny(S(10,24,PI/2,5.4));block(10,24,2.5);K.table(S(40,38,0,5.4));block(40,38,1.4);kitty(S(35.4,40,PI*.8,8),[.86,.77,.95]);block(35.4,40,1.4);kitty(S(44.6,41,PI*1.2,8),[.8,.92,.9]);block(44.6,41,1.3);K.chest(S(12,37.6,PI,1.6));block(12,37.6,.8);
LO=1;for(let i=0;i<26;i++){const x=7+R()*38,z=26+R()*16;if(hyp(x-8,z-40)<3||x>22&&x<31)continue;const s=.5+R()*.7;if(L.circ.some(c=>hyp(c[0]-x,c[1]-z)<c[2]+.8))continue;rb(xf(x,s/2,z,R()*6),0,0,0,s,s,s,.07,C1());block(x,z,s*.6)}LO=0;
closet(5.5,30,PI/2);closet(46.5,32,-PI/2);closet(4.6,16,PI/2);closet(36,4.6,PI);
L.items=[[15.4,20.6],[34.6,20.6],[25,25.8]].map(([x,z])=>({x,z,on:0,k:'box'}));
for(const[x,z,p]of[[10,38,1.4],[25,30,1.5],[40,32,1.3],[14,18,1.1],[36,16,1.1],[25,38,1.2],[8,14,.9],[20,26,1.2],[31,26,1.2],[25,17,1.6],[18,10,1],[32,10,1]])L.lights.push([x,z,0,p*1.9,0,0]);
for(const[x,z]of[[27,47],[27,53],[35,53],[44,53],[53,53],[62,53],[73,53],[73,44],[73,35],[73,26],[73,17],[73,11]])panel(x,z,7,2.6,R()<.25?1:0,1.4,1.4);
// beds thrown across the way out
for(const[x,z,y]of[[38,51.6,.5],[47,54.2,2.2],[56,51.4,1],[64,54,.2],[71.8,42,.7],[74,33,1.9],[71.6,24,.3],[74.2,17,1.2]]){K.cloudbed(xf(x,-.05,z,y,.1,.12));block(x,z,1.05)}
L.exitD={x:73,z:8,yaw:PI};L.exitR=[73,9.2];L.gate=[24,43.5,30,44.5];sign(xf(27,5.2,44.03,0),0.01,.01,'run');sign(xf(27,8.4,43.97,0),6,1,'run',false,1.1);sign(xf(73,3.4,8.05,PI),2.6,.5,'wake',false,1.5);
markB();return true};
