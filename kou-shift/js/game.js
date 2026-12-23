/* ---------- extra sounds ---------- */
Object.assign(S0,{
bell:A3((o,g)=>{for(const[f,w]of[[2637,0],[3520,.07],[2794,.15]]){tn(o,g,f,.5,.3,'sine',w);tn(o,g,f*2.4,.2,.08,'sine',w)}}),
gallop:A3((o,g)=>{nz(o,g,210,.1,3.4,'lowpass');nz(o,g,160,.12,3.8,'lowpass',1,.07);tn(o,g,70,.14,1.4,'sine',0,40)}),
lull:A3((o,g)=>{[784,659,784,659,880,784,698,587].forEach((f,i)=>{const w=i*.36+i*i*.012;tn(o,g,f*(1-i*.004),.7,.3,'sine',w,f*(.992-i*.004));tn(o,g,f*3.01,.25,.05,'sine',w)})}),
chime(){if(ac)[1047,1319,1568,2093].forEach((f,i)=>tn(mas,1,f,.8,.2,'sine',i*.09))},
door(){if(ac){nz(mas,1,420,.16,1.2,'lowpass');nz(mas,1,1600,.05,.5,'bandpass',3);tn(mas,1,150,.18,.5,'sine',.05,80)}},
hush(v){if(ac){nz(mas,1,900,.5,v*.4,'bandpass',1.6,0,1400);nz(mas,1,700,.6,v*.3,'bandpass',1.4,.6,380)}},
snore:A3((o,g)=>{nz(o,g,240,1.5,2,'bandpass',2,0,420);nz(o,g,420,1.6,1.4,'bandpass',2,1.7,190)}),
mrow:A3((o,g)=>{tn(o,g,520,.2,.4,'sawtooth',0,760);tn(o,g,760,.7,.4,'sawtooth',.18,300);tn(o,g,768,.7,.25,'triangle',.18,296)}),
wail:A3((o,g)=>{for(const f of[640,652,960,1290]){tn(o,g,f*.7,.3,.3,'sawtooth',0,f*1.5);tn(o,g,f*1.5,1.2,.4,'sawtooth',.28,f*.5)}nz(o,g,2400,1.3,1.8,'bandpass',1.2,.1,700)})});
const S=S0;
/* ---------- state ---------- */
const G={mode:'title',ex:1,x:0,z:0,y:1.6,yaw:0,pi:0,ph:0,duck:false,torch:false,sta:1,t:0,time:0,st:0,pw:1,flk:1,k:1,deaths:0,near:0,red:0,ty:0,tp:0,jy:0,jv:0};
const CH=[['The shop','Kou’s Dream Beds, after closing'],['The pink rooms','Closets, and glowing paw prints'],['The long halls','Crawl. She can’t'],['Her bedroom','She is asleep. Keep it that way']];
let topC=1,lastC=0;try{topC=clamp(max(localStorage.getItem('kou-top')|0,new URLSearchParams(location.search).get('p')|0),1,4);lastC=localStorage.getItem('kou-last')|0}catch{}
const saveC=k=>{if(k>4)return;lastC=k;topC=max(topC,k);try{localStorage.setItem('kou-top',topC);localStorage.setItem('kou-last',k)}catch{}};
const KO={on:false},E=KO,inp={x:0,y:0,run:false},Ks={};let ST0={};
const cap=(s,d=3.6)=>{$('cap').innerHTML='<span></span>';$('cap').firstChild.textContent=s;cap.t=d};
const snd=(s,x,z)=>{if(!opt.c)return;let w='';if(x!=null){const a=atan2(x-G.x,-(z-G.z))-G.yaw,c=cos(a),q=sin(a);w=c>.7?', ahead':c<-.7?', behind you':q>0?', right':', left'}$('snd').textContent='['+s+w+']';snd.t=2.2};
const once=(k,f)=>{if(!ST0[k]){ST0[k]=1;f()}},later=[],wait=(s,f)=>later.push([G.t+s,f,G.k]),got=()=>L.items.filter(o=>o.on).length;
const goal=()=>{const n=got(),m=L.items.length;$('goal').textContent=L.k===1?(n<m?'Pick up the lost plushies '+n+'/'+m:'Lie down on the pink canopy bed'):L.k===5?'Go home':L.k===4?(R4.wake?'RUN':n<m?'Take the music boxes. Quietly. '+n+'/'+m:''):n<m?'Find the music boxes '+n+'/'+m:'Find the way out';$('tr').style.visibility=L.k===2||L.k===3?'visible':'hidden'};
const R4={};
function show(id){for(const s of['title','menu','dead','chs'])$(s).hidden=s!==id;$('hud').hidden=!!id;if(id&&document.pointerLockElement)document.exitPointerLock()}
function btns(){$('bC').classList.toggle('on',G.duck);$('bL').classList.toggle('on',G.torch)}
const INTRO=['','Closing time at Kou’s. Three plushies are on the floor again.','You only meant to rest your eyes.','No closets for a while. The walls have little doors at the bottom.','Every wall in the house led here. Shh.','Morning.'];
function enter(k,keep){$('fade').style.background=k===2||k===5?'#ffd3de':'';$('fade').style.opacity=1;$('fade').textContent=k===2?'Falling asleep…':'';G.mode='load';setTimeout(()=>{seed=(random()*1e9|0)+1;if(keep&&G.seed&&k===G.k)seed=G.seed;G.seed=seed;G.k=k;gen(k);if(keep)L.items.forEach((o,i)=>o.on=keep[i]?1:0);place();saveC(k);show(null);$('fade').style.opacity=0;$('fade').textContent='';if(!keep)cap(INTRO[k],4.6)},560)}
function place(){[G.x,G.z,G.yaw]=L.start;Object.assign(G,{pi:0,y:1.62,sta:1,tired:false,jy:0,jv:0,hide:null,sit:null,frz:0,pw:1,dark:0,st:.3,red:0,ty:G.yaw,tp:0,duck:false,near:0,use:null,flk:1,lay:0,dmv:0});G.torch=L.k===2||L.k===3;later.length=0;ST0={};RUN.st='idle';RUN.t=L.k===2?15:12;RUN.n=0;RUN.path=null;
Object.assign(KO,{on:false,mode:'run',big:1,op:0,hy:0,ph:0,base:0,wave:0,lean:0,tilt:0,hp:0,wk:0,dk:0,nobow:0,reach:0,lp:null});Object.assign(R4,{wake:0,n:0,t:0,go:0});
if(L.k===1)Object.assign(KO,{on:true,mode:'stand',x:L.plinth[0],z:L.plinth[1],yaw:PI,base:.3});
if(L.k===4){Object.assign(KO,{on:true,mode:'sleep',big:4.4,x:L.kz[0],z:L.kz[1],yaw:PI,base:3.9});rct(24,44,29,44,i=>L.T[i]=1)}
G.mode='play';goal();btns();hideUI()}
function use(){const u=G.use;if(!u||G.mode!=='play')return;u.f()}
/* ---------- moving ---------- */
const solid=(x,z)=>tile(x,z)===1||(!G.duck&&hgt(x,z)<1.2);
function push(o,r,a,b,c,d){const x=clamp(o.x,a,c),z=clamp(o.z,b,d),dx=o.x-x,dz=o.z-z,l=hypot(dx,dz);if(l>=r)return;if(l>1e-5){o.x=x+dx/l*r;o.z=z+dz/l*r}else{const m=[o.x-a,c-o.x,o.z-b,d-o.z],i=m.indexOf(min(...m));if(i===0)o.x=a-r;else if(i===1)o.x=c+r;else if(i===2)o.z=b-r;else o.z=d+r}}
function collide(o,r){for(let p=0;p<2;p++){for(let z=floor(o.z-r);z<=floor(o.z+r);z++)for(let x=floor(o.x-r);x<=floor(o.x+r);x++)if(solid(x,z))push(o,r,x,z,x+1,z+1);for(const h of L.rects)push(o,r,...h);for(const[x,z,q]of L.circ){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz);if(d<q+r&&d>0){o.x=x+dx/d*(q+r);o.z=z+dz/d*(q+r)}}}}
const inView=(x,z)=>{const dx=x-G.x,dz=z-G.z,d=hypot(dx,dz);return d<1||(dx*sin(G.yaw)-dz*cos(G.yaw))/d>cos(G.hf+.16)};
const facing=(x,z)=>{const dx=x-G.x,dz=z-G.z;return(dx*sin(G.yaw)-dz*cos(G.yaw))/(hypot(dx,dz)||1)};
/* ---------- closets ---------- */
function hideUI(){$('hud').classList.toggle('hid',!!G.hide)}
function hideIn(c){if(G.hide)return;if(G.duck){G.duck=false;btns()}G.hide={c,t:0,px:G.x,pz:G.z,torch:G.torch,yaw:c.yaw};G.torch=false;G.yaw+=atan2(sin(c.yaw-G.yaw),cos(c.yaw-G.yaw));G.pi=0;G.jy=G.jv=0;S.door();btns();hideUI();G.dmv=0;once('hd',()=>cap('It smells like clean blankets.',2.4))}
function leaveC(){const h=G.hide;if(!h)return;G.hide=null;G.x=h.c.fx;G.z=h.c.fz;G.torch=h.torch;S.door();btns();hideUI();collide(G,.27)}
/* ---------- Kou runs. the paw prints say where ---------- */
const RUN={st:'idle',t:12,n:0,path:null};
function route(){const N=L.N,m=new Int16Array(N*N);let x=G.x,z=G.z;const bad=(X,Z)=>{const i=floor(Z)*N+floor(X);return L.T[i]===1||L.B[i]||L.C[i]};if(G.hide){x=G.hide.c.fx;z=G.hide.c.fz}if(bad(x,z)){let b=null,bd=1e9;for(let j=-7;j<8;j++)for(let i=-7;i<8;i++){const X=floor(x)+i,Z=floor(z)+j;if(X<1||Z<1||X>N-2||Z>N-2||bad(X,Z))continue;const d=hypot(i,j);if(d<bd){bd=d;b=[X+.5,Z+.5]}}if(!b)return null;[x,z]=b}
const q=bfs(x,z,m),far=q.filter(i=>m[i]>=26&&m[i]<=46);if(far.length<4)return null;let A=null,B=null,bs=-1;for(let k=0;k<50;k++){const a=far[floor(random()*far.length)],b=far[floor(random()*far.length)],ax=a%N-x,az=(a/N|0)-z,bx=b%N-x,bz=(b/N|0)-z,s=-(ax*bx+az*bz)/(hypot(ax,az)*hypot(bx,bz)||1)+random()*.3;if(s>bs){bs=s;A=a;B=b}}
// walk back from each far end to you, then join the two
const down=i=>{const p=[];while(m[i]>0){p.push([i%N+.5,(i/N|0)+.5]);const X=i%N,Z=i/N|0,o=D4.map(([a,b])=>(Z+b)*N+X+a).filter(j=>m[j]===m[i]-1);if(!o.length)break;i=o.length>1&&p.length>1?o.find(j=>j-i===i-(floor(p[p.length-2][1])*N+floor(p[p.length-2][0])))??o[0]:o[0]}return p};
const p=[...down(A),[x,z],...down(B).reverse()];return smooth(p)}
function smooth(p){const o=p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)];return[(a[0]+q[0]*2+b[0])/4,(a[1]+q[1]*2+b[1])/4]});const d=[0];for(let i=1;i<o.length;i++)d.push(d[i-1]+hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));return{p:o,d,l:d[d.length-1]}}
const along=(P,s)=>{s=clamp(s,0,P.l-.001);let i=1;while(P.d[i]<s)i++;const u=(s-P.d[i-1])/(P.d[i]-P.d[i-1]||1),a=P.p[i-1],b=P.p[i];return[mix(a[0],b[0],u),mix(a[1],b[1],u),atan2(b[0]-a[0],-(b[1]-a[1]))]};
const hidden=()=>G.hide||L.C[floor(G.z)*L.N+floor(G.x)]>0;
const SP=()=>min(9,6.7+RUN.n*.22);
function director(dt){const r=RUN;r.t-=dt;
if(r.st==='idle'){if(r.t<0){const P=route();if(!P){r.t=3;return}r.path=P;r.st='warn';r.n++;r.t=r.wt=r.n===1?8.5:max(4.6,6.6-r.n*.25);G.dark=opt.f?.4:.8;S.lull(P.p[0][0],P.p[0][1]);S.bell(P.p[0][0],P.p[0][1]);snd('a lullaby, and a bell',P.p[0][0],P.p[0][1]);
  if(r.n===1)cap(L.k===2?'Paw prints are glowing on the floor. They go right through here.':'The paw prints are back. All the way down the hall.',4);if(r.n===1)wait(4.2,()=>cap(L.k===2?'Get off her path. Hide in a closet, or crawl into the wall.':'She is too big for the crawl spaces.',4))}}
else if(r.st==='warn'){if((r.b=(r.b||0)-dt)<0){r.b=1.1;S.bell(...r.path.p[0])}if(r.t<0){r.st='run';r.s=0;r.hit=0;r.sn=L.k===3?.75:r.n>3?.5:.12;Object.assign(KO,{on:true,mode:'run',op:0,hy:0,ph:0,big:1,dk:0});S.wail(...r.path.p[0]);snd('she is running',...r.path.p[0])}}
else if(r.st==='run'){const v=SP();r.s+=v*dt;const[x,z,a]=along(r.path,r.s);KO.x=x;KO.z=z;KO.yaw+=atan2(sin(a-KO.yaw),cos(a-KO.yaw))*min(1,dt*12);KO.ph+=v*dt*.42;if(floor(KO.ph*2)!==r.f){r.f=floor(KO.ph*2);S.gallop(x,z,1.5)}if((r.b=(r.b||0)-dt)<0){r.b=.5;S.bell(x,z)}
  const dx=G.x-x,dz=G.z-z,d=hypot(dx,dz),hd=hidden(),see=!hd&&los(x,z,G.x,G.z,0,1);{const w=d<9&&(see||G.hide)?clamp(atan2(sin(atan2(dx,-dz)-KO.yaw),cos(atan2(dx,-dz)-KO.yaw)),-1.9,1.9):0;KO.hy+=(w-KO.hy)*min(1,dt*9);KO.op+=((d<7&&see?.8:.05)-KO.op)*min(1,dt*7)}
  if(!hd&&(d<1.25||see&&d<(G.duck?2.6:4.3))){r.st='grab';r.t=.0;return}
  if(G.hide&&!r.hit&&d<2.4){r.hit=1;if(random()<r.sn){r.st='sniff';r.t=5.2;r.mv=0;G.dmv=0;S.bell(x,z);cap('She stopped. Do not move. Do not look around.',2.6);return}}
  if(!hd&&!G.hide)G.st=max(G.st,clamp(.5-d*.05));
  if(r.s>=r.path.l){if(L.k===3&&!r.back&&random()<.38&&r.n>1){r.back=1;r.st='turn';r.t=2.4;KO.on=false;snd('she stopped, somewhere')}else{r.back=0;r.st='idle';KO.on=false;r.t=(L.k===3?13:17)+random()*9-min(6,r.n*.8);r.path=null;if(r.n===1)once('af',()=>cap(G.hide?'Gone. She will run again.':'Gone. For now.',2.8))}}}
else if(r.st==='turn'){if(r.t<0){const p=r.path.p.slice().reverse();r.path=smooth(p);r.st='run';r.s=0;r.hit=0;KO.on=true;KO.x=p[0][0];KO.z=p[0][1];S.wail(...p[0]);cap('She turned around.',2)}}
else if(r.st==='sniff'){// right outside the slats
  const c=G.hide&&G.hide.c;if(!c){r.st='grab';return}const tx=c.x+sin(c.yaw)*1.45,tz=c.z-cos(c.yaw)*1.45;KO.mode='stand';KO.x+=(tx-KO.x)*min(1,dt*4);KO.z+=(tz-KO.z)*min(1,dt*4);const a=c.yaw+PI-KO.yaw;KO.yaw+=atan2(sin(a),cos(a))*min(1,dt*6);KO.hy=.3*sin(G.t*1.2);KO.tilt=.32*sin(G.t*.8);KO.lean=mix(KO.lean||0,1,min(1,dt*2));KO.op=0;
  if((r.b=(r.b||0)-dt)<0){r.b=1.3;S.hush(1.1);S.purr(KO.x,KO.z)}if(r.t<4.1){r.mv+=G.dmv;if(r.mv>1){cap('She heard you.',1.5);r.st='grab';return}}G.dmv=0;
  if(r.t<0){Object.assign(KO,{mode:'run',lean:0,tilt:0});r.st='run';S.bell(KO.x,KO.z);once('sn',()=>cap('She is leaving.',2))}}
else if(r.st==='grab'){// off the path, straight at you
  if(G.hide){S.door();leaveC()}const dx=G.x-KO.x,dz=G.z-KO.z,d=hypot(dx,dz);KO.mode='run';KO.lean=KO.tilt=0;KO.yaw=atan2(dx,-dz);KO.hy=0;KO.op=min(1,KO.op+dt*4);KO.ph+=dt*4;const m=min(d,11*dt);KO.x+=dx/(d||1)*m;KO.z+=dz/(d||1)*m;G.frz=1;if(d<1.1)die()}}
/* ---------- her bedroom ---------- */
function bedroom(dt){const r=R4;if(!r.wake){r.b=(r.b||0)-dt;if(r.b<0){r.b=4.4;S.snore(KO.x,KO.z-6,2);if(r.n<.5)snd('snoring, enormous')}
  const v=G.mv,run=v>3;r.n=clamp(r.n+(v<.4?-.12:G.duck?-.05:run?.42:.065)*dt+(G.jy>0?.35*dt:0));KO.wk=clamp((r.n-.55)*2.2);KO.hy=.25*KO.wk*sin(G.t*.9);
  if(r.n>.45)once('w1',()=>cap('She is stirring. Crawl, or stand still.',3));if(r.n<.2)ST0.w1=0;if(r.n>.7&&(r.m=(r.m||0)-dt)<0){r.m=2;S.mrow(KO.x,KO.z-6)}$('noise').style.opacity=r.n>.03?1:0;$('noise').firstChild.style.width=r.n*100+'%';$('noise').firstChild.style.background=r.n>.7?'#ff4d6d':'#ffd9e2';
  if(r.n>=1){r.wake=2;r.t=0;cap('She is awake.',2);S.wail(KO.x,KO.z,2);G.frz=1}
  else if(got()===L.items.length){r.wake=1;r.t=0;S.wail(KO.x,KO.z,2);G.st=.6;G.dark=opt.f?.3:.7;rct(24,44,29,44,i=>L.T[i]=0);cap('The music stopped. That was keeping her asleep.',2.6);wait(1.6,()=>cap('The door is open. RUN.',2.4));goal();G.duck=false;btns()}}
else{r.t+=dt;$('noise').style.opacity=0;KO.wk=1;
  if(r.wake===2){G.dark=.4;if(r.t>1.1)die();return}
  G.sta=1;G.tired=false;if(r.t<2.2){KO.hy=.8*sin(r.t*3);KO.op=min(.5,r.t*.4)}else if(!r.go){r.go=1;Object.assign(KO,{mode:'run',big:2.1,base:0,x:25,z:27,yaw:PI,ph:0,op:.6,wk:0});S.gallop(25,27,3);r.map=new Int16Array(L.N*L.N);r.mt=0}
  else{if((r.mt-=dt)<0){r.mt=.3;const b=L.B;L.B=new Uint8Array(b.length);bfs(G.x,G.z,r.map);L.B=b}const d=hypot(G.x-KO.x,G.z-KO.z),v=min(5.2,3.55+max(0,d-9)*.22+(r.t>30?.2:0)),N=L.N,cx=floor(KO.x),cz=floor(KO.z);let bx=G.x,bz=G.z,bb=r.map[cz*N+cx];if(d>3)for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const q=r.map[(cz+j)*N+cx+i];if(q>=0&&q<bb&&los(KO.x,KO.z,cx+i+.5,cz+j+.5,0,1)){bb=q;bx=cx+i+.5;bz=cz+j+.5}}const dx=bx-KO.x,dz=bz-KO.z,e=hypot(dx,dz)||1;KO.x+=dx/e*min(e,v*dt);KO.z+=dz/e*min(e,v*dt);const a=atan2(dx,-dz)-KO.yaw;KO.yaw+=atan2(sin(a),cos(a))*min(1,dt*6);KO.ph+=v*dt*.24;KO.op=.55+.3*sin(G.t*6);if(floor(KO.ph*2)!==r.f){r.f=floor(KO.ph*2);S.gallop(KO.x,KO.z,2.6);G.st=max(G.st,clamp(.4-d*.03))}if((r.b-=dt)<0){r.b=3+random()*2;S.wail(KO.x,KO.z,1)}
   if(d<2)die()}}}
/* ---------- the shop ---------- */
function shop(dt){if(L.k===5){once('m1',()=>wait(3,()=>cap('You are on the display bed. Your shoes are off.',3.4)));once('m2',()=>wait(8,()=>cap('The stand in the middle is empty.',3)));if(hypot(G.x-L.plinth[0],G.z-L.plinth[1])<2.4)once('m3',()=>cap('Just a bowtie, still warm.',3.4));if(hypot(G.x-L.exit.x,G.z-L.exit.z)<1.8)G.use={lab:'Go home',f:finish};return}
const v=inView(KO.x,KO.z)&&los(KO.x,KO.z,G.x,G.z,0,1),d=hypot(KO.x-G.x,KO.z-G.z),n=got(),a=atan2(G.x-KO.x,-(G.z-KO.z));
// she only moves when you look away
if(!v){KO.yaw=a;KO.wave=n>1?1:0;KO.tilt=n*.1;if(n===3&&!G.lay){KO.x=17.2;KO.z=10.2;KO.base=0;KO.wave=0;KO.yaw=PI/2+.6}if(d<6)once('tu',()=>S.creak(KO.x,KO.z,.7))}
if(d<5&&v)once('k1',()=>cap('Kou, the shop mascot. Was she always facing this way?',3.4));
if(n===3&&hypot(G.x-L.bed[0],G.z-L.bed[1])<3.4&&!G.lay)G.use={lab:'Lie down',f:()=>{G.lay=.01;G.frz=1;S.lull();cap('Just five minutes.',3)}};
if(G.lay){G.lay+=dt;const k=clamp(G.lay/1.6),e=k*k*(3-2*k);G.x=mix(G.x,20,min(1,dt*2.4));G.z=mix(G.z,6.9,min(1,dt*2.4));G.y=mix(1.62,1.02,e);const y=PI-G.yaw;G.yaw+=atan2(sin(y),cos(y))*min(1,dt*2);G.pi=mix(G.pi,.12,min(1,dt*2));if(G.lay>3){KO.on=true;KO.x=20;KO.z=10.6-max(0,G.lay-4.6)*.0;KO.base=0;KO.yaw=0;KO.wave=0;KO.lean=.5}if(G.lay>3)once('ly',()=>{S.bell(20,10);snd('a bell, at the end of the bed')});if(G.lay>5.6)once('gn',()=>cap('"Good night."',2.4));if(G.lay>8){G.lay=0;enter(2)}}}
function finish(){if(G.mode==='end')return;G.mode='end';S.chime();$('fade').style.background='#ffd3de';$('fade').style.opacity=1;setTimeout(()=>{$('dh').textContent='You woke up';$('dp').textContent='It is a normal, sunny morning, and you walk home. Halfway there you catch yourself in a shop window. You are wearing a bowtie. Time '+clk()+'. Caught '+G.deaths+(G.deaths===1?' time.':' times.');$('again').textContent='Play again';G.won=true;$('fade').style.background='';show('dead')},1700)}
const clk=()=>String(G.time/60|0).padStart(2,'0')+':'+String(G.time%60|0).padStart(2,'0');
function die(){if(G.mode!=='play')return;G.mode='die';G.dt=0;G.deaths++;G.hide=null;hideUI();$('use').hidden=true;$('noise').style.opacity=0;S.scream();S.wail(G.x,G.z,1);Object.assign(KO,{on:true,mode:'die',big:1,yaw:G.yaw+PI,x:G.x+sin(G.yaw)*1.32,z:G.z-cos(G.yaw)*1.32,op:.1,hy:0,base:0,wk:0});try{navigator.vibrate?.(500)}catch{}}
function died(){G.won=false;const n=got();$('dh').textContent='Kou tucked you in';$('dp').textContent=(n?'You keep the '+(n===1?'music box':n+' music boxes')+' you found. ':'')+(L.k===4?(R4.wake===1?'She is slower than you are. Don’t stop, and steer around the beds.':'Running wakes her. So does walking for too long. Crawl, or stand still until she settles.'):L.k===3?'When the paw prints glow, get into a crawl space. In a closet, hold completely still if she stops.':'When the paw prints glow, she is about to run that way. Hide in a closet, crawl into a wall, or get well away from the prints.');$('again').textContent='Try again';show('dead')}
/* ---------- update ---------- */
let hb=0,bt=0,sg=0;
function update(dt){G.t+=dt;G.time+=dt;for(let i=later.length;i--;)if(later[i][0]<G.t){const f=later.splice(i,1)[0];if(f[2]===G.k)f[1]()}
let mx=inp.x+(Ks.d?1:0)-(Ks.a?1:0),my=inp.y+(Ks.w?1:0)-(Ks.s?1:0),l=hypot(mx,my);if(l>1){mx/=l;my/=l;l=1}if(G.hide){G.dmv+=l>.25?dt*1.6:0;if(l>.75&&G.hide.t>.6&&RUN.st!=='sniff'&&G.hide.out!==0){}mx=my=l=0}if(G.frz)mx=my=l=0;if(G.sit){if(l>.4&&G.t-G.sit.t>.35){const s=G.sit;G.sit=null;G.x=s.px;G.z=s.pz}else mx=my=l=0}
G.crawl=hgt(G.x,G.z)<1.2;let run=(inp.run||Ks.shift)&&l>.5&&!G.tired&&!G.duck;
if(run){G.sta-=dt/7;if(G.sta<=0){G.tired=true;snd('you are out of breath')}}else{G.sta=min(1,G.sta+dt/(l>.1?9:6));if(G.sta>.35)G.tired=false}
const sp=G.crawl?1.75:G.duck?1.35:run?4.4:2.5,s=sin(G.yaw),c=cos(G.yaw),ox=G.x,oz=G.z;if(!G.hide){G.x+=(mx*c+my*s)*sp*dt;G.z+=(mx*s-my*c)*sp*dt;if(G.sit){G.x=G.sit.x;G.z=G.sit.z}else if(!G.lay)collide(G,.27)}
else{const h=G.hide,k=min(1,dt*9);h.t+=dt;G.x+=(h.c.x-sin(h.c.yaw)*.12-G.x)*k;G.z+=(h.c.z+cos(h.c.yaw)*.12-G.z)*k;const a=clamp(atan2(sin(G.yaw-h.c.yaw),cos(G.yaw-h.c.yaw)),-.75,.75);G.yaw=h.c.yaw+a;G.pi=clamp(G.pi,-.45,.35);
 if(RUN.st==='idle'&&h.t>9){h.w=(h.w||0)+dt;if(h.w>5)once('stay',()=>cap('There is not much air in here.',2.6));if(h.w>11){ST0.stay=0;cap('Something soft pushed you out.',2.6);S.giggle(G.x,G.z);leaveC()}}else h.w=0}
if(G.jy>0||G.jv>0){G.jv-=11.5*dt;G.jy+=G.jv*dt;const m=max(0,hgt(G.x,G.z)-1.74);if(G.jy>m){G.jy=m;G.jv=min(G.jv,0)}if(G.jy<=0){G.jy=G.jv=0;S.step(true)}}
const mv=G.sit||G.hide?0:hypot(G.x-ox,G.z-oz)/dt;G.mv=mv;G.ph+=mv*dt*(run?1.35:1.75);if(floor(G.ph)!==bt){bt=floor(G.ph);if(mv>.4){if(G.crawl)S.crawl();else if(!G.duck)S.step(run,L.Fs[floor(G.z)*L.N+floor(G.x)]===1)}}
if(!G.lay)G.y+=((G.hide?1.44:G.sit?G.sit.y:G.crawl?.5:G.duck?.86:1.62)-G.y)*min(1,dt*9);
{let a=G.yaw-G.ty;a=atan2(sin(a),cos(a));G.ty+=a*min(1,dt*13);G.tp+=(G.pi-G.tp)*min(1,dt*13)}
if(G.dark>0){G.dark-=dt;G.pw+=((G.dark>.5?0:random()<.5?.6:.1)-G.pw)*min(1,dt*(opt.f?3:14))}else G.pw+=((RUN.st==='idle'||L.k===4?1:.62)-G.pw)*min(1,dt*(opt.f?1.5:3));
G.flk=opt.f?.6+.1*sin(G.t*1.3):(sin(G.t*2.1)+sin(G.t*5.3)+sin(G.t*.7)>.6?(random()<.4?.2:.85):1);G.use=null;
// things you can do from here
if(!G.hide&&!G.frz){for(const o of L.items)if(!o.on&&hypot(o.x-G.x,o.z-G.z)<1.7&&facing(o.x,o.z)>.4)G.use={lab:o.k==='toy'?'Pick up':'Take it',f:()=>take(o)};
 if(!G.use){let b=1.75;for(const q of L.closets){const d=hypot(q.fx-G.x,q.fz-G.z);if(d<b&&facing(q.x,q.z)>.25){b=d;G.use={lab:'Hide',f:()=>hideIn(q)}}}}
 if(!G.use&&!G.duck)for(const d of[.55,.85]){const x=G.x+s*d,z=G.z-c*d;if(tile(x,z)===0&&hgt(x,z)<1.2){G.use={lab:'Crawl in',f:()=>{G.duck=true;btns()}};break}}
 if(L.exitR&&hypot(L.exitR[0]-G.x,L.exitR[1]-G.z)<(L.k===4?2.6:1.9)){if(L.k===4)G.use={lab:'WAKE UP',f:next};else if(got()===L.items.length)G.use={lab:'Open the door',f:next};else once('lk',()=>{cap('It wants all '+L.items.length+' music boxes.',2.8);wait(8,()=>ST0.lk=0)})}
 if(!G.use&&L.k!==4&&RUN.st==='idle'){let b=1.35;for(const t of L.seats){const d=hypot(t.x-G.x,t.z-G.z)-t.w*.7;if(d<b&&facing(t.x,t.z)>.5){b=d;G.use={lab:'Sit',sit:1,f:()=>{G.sit={x:t.x+sin(t.yaw)*.05,z:t.z-cos(t.yaw)*.05,y:t.h+.62,px:G.x,pz:G.z,t:G.t};G.yaw+=atan2(sin(t.yaw-G.yaw),cos(t.yaw-G.yaw));S.creak(G.x,G.z,.3)}}}}}}
if(G.hide)G.use=RUN.st==='sniff'?null:{lab:'Get out',f:leaveC};
if(L.k===1||L.k===5)shop(dt);else if(L.k===4)bedroom(dt);else director(dt);if(G.mode!=='play')return;
$('use').hidden=!G.use;if(G.use)$('use').textContent=G.use.lab;$('use').classList.toggle('low',!!(G.hide||G.use&&G.use.sit));
// how close she is
{let v=0;if(L.k===2||L.k===3){if(RUN.st==='run'||RUN.st==='sniff'||RUN.st==='grab')v=clamp(1.15-hypot(KO.x-G.x,KO.z-G.z)/22);else if(RUN.st==='warn')v=.25}else if(L.k===4)v=R4.wake?clamp(1.2-hypot(KO.x-G.x,KO.z-G.z)/26):R4.n*.7;G.near+=(v-G.near)*min(1,dt*5)}
if((hb-=dt)<0){hb=mix(1.1,.38,G.near);if(G.near>.08)S.beat(.2+G.near*.7);if(G.hide&&G.near>.3)S.hush(G.near*.6)}
G.st+=((G.near>.5?(G.near-.5)*.5:.02)-G.st)*min(1,dt*3);
if((sg-=dt)<0){sg=.25;let d=1e9,o=null;for(const q of L.items)if(!q.on){const e=hypot(q.x-G.x,q.z-G.z);if(e<d){d=e;o=q}}if(!o&&L.exitR){o={x:L.exitR[0],z:L.exitR[1]};d=hypot(o.x-G.x,o.z-G.z)}if(o){const v=clamp(1.08-d/46)*(.45+.55*(facing(o.x,o.z)*.5+.5));[...$('bars').children].forEach((b,i)=>b.className=v*5>i+.35?'on':'');if(d<11&&L.k>1&&(o.tk=(o.tk||0)-.25)<0&&o.k){o.tk=2.6;S.key(o.x,o.z,.35)}}
 if((G.amb=(G.amb??9)-.25)<0&&L.k!==1&&L.k!==5&&RUN.st==='idle'){G.amb=11+random()*13;const x=G.x+(random()-.5)*18,z=G.z+(random()-.5)*18,r=random();if(r<.35){S.giggle(x,z,.5);snd('giggling',x,z)}else if(r<.6){S.creak(x,z);snd('a bed creaks',x,z)}else if(r<.8){S.squeak(x,z,.6);snd('a squeaky toy',x,z)}else{S.lull(x,z,.35);snd('a lullaby',x,z)}}}
if(L.k===2&&got()===0&&G.time>2)once('t1',()=>wait(6,()=>cap('Pink. All of it. And nobody else here.',3)));
{const q=clamp(1.36-lightAt(G.x,G.z)*G.pw*.75,.82,1.35);G.ex+=(q-G.ex)*min(1,dt*1.6)}
if(ac){const q=lightAt(G.x,G.z)*G.pw,n=ac.currentTime;hum.gain.setTargetAtTime(L.k===5?.02:clamp(q*.35,.02,.2),n,.12);drone.gain.setTargetAtTime(.07+G.near*.5,n,.3);if(ten)ten.gain.setTargetAtTime(G.near>.3?(G.near-.3)*.5:0,n,.4)}
$('clk').textContent=clk();$('sta').style.opacity=G.sta<.98?1:0;$('sta').firstChild.style.width=G.sta*100+'%'}
function take(o){o.on=1;S.chime();const n=got(),m=L.items.length;goal();if(L.k===1){cap(['One. This one was facing the wall.','Two. Did something move?','All three. That canopy bed looks so soft.'][n-1],3.2);if(n<3)wait(.5,()=>S.creak(20,14,.8));else{KO.on=true}return}
if(L.k===4){if(n<m)cap(n===1?'One. She rolls over.':'Two. She stops snoring for a second.',2.8);R4.n=min(.62,R4.n+.18);return}
cap(n<m?n+' of '+m+'. It plays three notes and stops.':'That is all of them. Something unlocked.',3);if(n===m)wait(1.2,()=>{S.ding(L.exitR[0],L.exitR[1]);snd('a door unlocks',...L.exitR)});if(RUN.st==='idle')RUN.t=min(RUN.t,n===m?5:7)}
function next(){if(L.k===4){S.warp();G.mode='load';enter(5);return}S.door();enter(L.k+1)}
/* ---------- drawing ---------- */
function paw(x,z,yaw,k,s=1){const T=xf(x,.018,z,yaw),c=[1*k,.42*k,.62*k];disc(T,.12*s,0,8,c,4);for(let i=0;i<4;i++){const a=(i-1.5)*.5;disc(mul(T,xf(sin(a)*.19*s,0,-cos(a)*.19*s)),.046*s,0,6,c,4)}}
function dyn(){O=DYN;O.n=0;const t=G.t;for(const o of L.items)if(!o.on&&hypot(o.x-G.x,o.z-G.z)<30){const T=xf(o.x,0,o.z,.6);if(o.k==='toy')kitty(mul(T,xf(0,.12,0,0,-1.2)),o.c);else{musicBox(L.k===4?ST(T,1.5):T);}}
const r=RUN;if(r.path&&(r.st==='warn'||r.st==='run'||r.st==='turn'||r.st==='sniff')){const P=r.path,rv=r.st==='warn'?(1-r.t/r.wt)*1.7*P.l:P.l;for(let q=.6,i=0;q<P.l;q+=.95,i++){if(q>rv)break;const[x,z,a]=along(P,q),d=hypot(x-G.x,z-G.z);if(d>30||d>4&&(x-G.x)*sin(G.yaw)-(z-G.z)*cos(G.yaw)<-1)continue;if(r.st==='run'&&q<r.s-1)continue;const s=i%2?1:-1;paw(x+cos(a)*.26*s,z+sin(a)*.26*s,a+.12*s,.9+.1*sin(t*7-q*.8),1.25)}}
if(KO.on&&(L.k===4||hypot(KO.x-G.x,KO.z-G.z)<46)){if(KO.mode==='run'&&L.k!==4)KO.dk=0;kou(KO)}
if(L.exitD){const e=L.exitD,T=xf(e.x,0,e.z+.02,PI),a=L.k===4||got()===L.items.length,q=L.k===4?1.9:1,D=ST(T,q);box(D,0,1.1,-.02,1.24,2.26,.06,CRM);rb(D,0,1.08,-.07,1.02,2.1,.07,.02,a?[1,.72,.8]:[.82,.5,.6],3);heart(mul(D,xf(0,1.5,-.125)),.26,.04,a?[1,.4,.56]:PDK,a?4:8);ell(D,.38,1,-.15,.045,.045,.045,CRM,3,10,7);if(!a)for(let i=0;i<L.items.length;i++){const w=(i-(L.items.length-1)/2)*.2;heart(mul(D,xf(w,.72,-.12)),.075,.03,L.items[i].on?[1,.4,.56]:[.5,.25,.33],L.items[i].on?4:8)}}
if(L.k===4&&L.T[44*L.N+26]===1){for(const s of[-1,1]){rb(xf(27+s*1.5,3.5,44.05),0,0,0,2.96,7,.16,.04,[.98,.76,.83],3);heart(xf(27+s*1.5,4.2,43.94),.8,.08,PDK);ell(xf(27+s*.3,3.1,43.9),0,0,0,.14,.14,.14,CRM,3,12,8)}}}
let fb,ft,dt_,mfb,mc,md,gf,gt,fw=0,fh=0,tw=0,th=0,rq=1,shq=true;const MS=min(4,gl.getParameter(gl.MAX_SAMPLES));
function size(){const q=min(devicePixelRatio||1,1.6)*rq,w=max(2,Math.round((cv.clientWidth||innerWidth)*q)),h=max(2,Math.round((cv.clientHeight||innerHeight)*q));if(w===fw&&h===fh)return;fw=w;fh=h;cv.width=w;cv.height=h;const T=(u,o,W,H,i,f)=>{o=o||gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);gl.texImage2D(gl.TEXTURE_2D,0,i,W,H,0,i===gl.RGBA8?gl.RGBA:gl.DEPTH_COMPONENT,f,null);const m=u===0?gl.LINEAR_MIPMAP_LINEAR:i===gl.RGBA8?gl.LINEAR:gl.NEAREST;for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,m],[gl.TEXTURE_MAG_FILTER,i===gl.RGBA8?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return o};
ft=T(0,ft,w,h,gl.RGBA8,gl.UNSIGNED_BYTE);dt_=T(8,dt_,w,h,gl.DEPTH_COMPONENT24,gl.UNSIGNED_INT);tw=max(2,w);th=max(2,h);gt=T(9,gt,tw,th,gl.RGBA8,gl.UNSIGNED_BYTE);
fb=fb||gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ft,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dt_,0);gf=gf||gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,gf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,gt,0);
mfb=mfb||gl.createFramebuffer();mc=mc||gl.createRenderbuffer();md=md||gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,mc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,MS,gl.RGBA8,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,md);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,MS,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,mfb);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,mc);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,md)}
function scene(x,z,yaw,far,n0){gl.bindVertexArray(vao);const s=sin(yaw),c=cos(yaw);for(const[a,b,o,n]of L.ch){const dx=a-x,dz=b-z,d=hypot(dx,dz);if(d>far+9||(d>10&&dx*s-dz*c<-8.6))continue;gl.drawArrays(gl.TRIANGLES,o,n)}if(n0){gl.bindVertexArray(dao);gl.drawArrays(gl.TRIANGLES,0,n0)}}
function draw(){if(!L)return;size();const asp=fw/fh,vf=(asp<1?76:62)*PI/180,py=1/Math.tan(vf/2),px=py/asp;G.hf=Math.atan(1/px);const sh=opt.f?.2:1,dg=G.mode==='die';let yaw=G.yaw,pi=G.pi,ro=sin(G.ph*PI)*.006*sh+sin(G.t*.6)*.005+(G.lay?.05*sin(G.t):0),ey=G.y+(G.jy||0)+sin(G.ph*PI*2)*.03*(G.duck?.5:1)*sh,ex=G.x,ez=G.z;if(dg){pi=mix(G.pi,0,clamp(G.dt*9));const a=.06;yaw+=(random()-.5)*a*sh;pi+=(random()-.5)*a*sh;ro+=(random()-.5)*.08*sh}
const D=xf(0,0,0,yaw,pi,ro),v3=(u,a)=>gl.uniform3f(u,a[0],a[1],a[2]),neg=v=>[-v[0],-v[1],-v[2]];dyn();const n0=O.n;gl.bindBuffer(gl.ARRAY_BUFFER,db);gl.bufferData(gl.ARRAY_BUFFER,O.a.subarray(0,n0*12),gl.DYNAMIC_DRAW);
const tOn=G.torch&&G.mode!=='title'?1:0,TD=xf(0,0,0,dg?yaw:G.ty,(dg?pi:G.tp)-.02),low=hgt(G.x,G.z)<1.2,to=[ex+D.r[0]*(low?.1:.2)-D.u[0]*.16,ey-(low?.1:.22),ez+D.r[2]*(low?.1:.2)-D.u[2]*.16],k60=1.2;gl.enable(gl.DEPTH_TEST);
if(tOn&&shq){gl.bindFramebuffer(gl.FRAMEBUFFER,smf);gl.viewport(0,0,SMS,SMS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P3.p);const u=P3.u;v3(u.eye,to);v3(u.cR,TD.r);v3(u.cU,TD.u);v3(u.cF,neg(TD.b));gl.uniform2f(u.pr,k60,k60);scene(ex,ez,G.ty,15,n0)}
gl.bindFramebuffer(gl.FRAMEBUFFER,mfb);gl.viewport(0,0,fw,fh);const here=clamp(.2+lightAt(clamp(G.x,0,L.N-1),clamp(G.z,0,L.N-1)));{const h=mix(.03,1,here*G.pw),q=[.34,.2,.24].map((v,i)=>{const c=L.tint[i]**2*v*h*1.25*G.ex;return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14))**.4545});gl.clearColor(...(L.fog?q:[0,0,0]),1)}gl.clear(16640);gl.useProgram(P1.p);const u=P1.u;
v3(u.eye,[ex,ey,ez]);v3(u.cR,D.r);v3(u.cU,D.u);v3(u.cF,neg(D.b));v3(u.tint,L.tint);const lp=KO.on&&(KO.mode==='run'||dg)&&KO.head;v3(u.lampP,lp?[lp[0]+sin(KO.yaw)*.9,lp[1]+.1,lp[2]-cos(KO.yaw)*.9]:[0,-99,0]);v3(u.lampC,[1,.4,.55]);v3(u.tp,to);v3(u.tR,TD.r);v3(u.tU,TD.u);v3(u.tF,neg(TD.b));gl.uniform2f(u.pr,px,py);v3(u.wv,[G.x,G.z,1e3]);gl.uniform4fv(u['oT[0]'],new Float32Array(12));gl.uniform3fv(u['oD[0]'],new Float32Array(9));
for(const[k,v]of Object.entries({siz:L.N,t:G.t%1000,pw0:G.pw,flk:G.flk,torch:tOn,lampI:lp?(dg?1.1:.9):0,here,rip:0,shOn:shq?1:0,stripH:L.strip,expo:G.mode==='title'?1.05:G.ex,sun:0,fk:L.fog||0}))gl.uniform1f(u[k],v);for(const[k,v]of[['tW',1],['tC',2],['tL',3],['tM',4],['tS',5],['tE',6],['tD',7],['tV',10]])gl.uniform1i(u[k],v);scene(ex,ez,yaw,64,n0);
gl.bindFramebuffer(gl.READ_FRAMEBUFFER,mfb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb);gl.blitFramebuffer(0,0,fw,fh,0,0,fw,fh,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,gf);gl.viewport(0,0,tw,th);gl.disable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ft);gl.generateMipmap(gl.TEXTURE_2D);
gl.useProgram(P2.p);let w=P2.u;gl.uniform1i(w.s,0);gl.uniform1i(w.z,8);gl.uniform1f(w.ao,shq?1:0);gl.uniform2f(w.pr,px,py);gl.uniform1f(w.red,dg?clamp(G.dt-.6)*.6:0);gl.uniform2f(w.rs,fw,fh);gl.drawArrays(gl.TRIANGLES,0,3);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,fw,fh);gl.useProgram(P4.p);w=P4.u;gl.uniform1i(w.s,9);gl.uniform1f(w.t,G.t%600);gl.uniform1f(w.k,opt.k);gl.uniform1f(w.calm,opt.f?.25:1);gl.uniform1f(w.st,(dg?clamp(G.dt-.9)*1.8+.1:G.st)*(opt.f?.35:1));gl.uniform2f(w.rs,tw,th);gl.drawArrays(gl.TRIANGLES,0,3)}
let last=0,slow=0,held=false;
function frame(n){requestAnimationFrame(frame);if(held)return;const raw=(n-last)/1000;last=n;if(raw>.034&&raw<.3&&G.mode!=='load')slow++;else slow=max(0,slow-.5);if(slow>45){slow=0;if(rq>.7)rq*=.82;else if(shq)shq=false;else if(rq>.5)rq*=.85}tick(clamp(raw,.001,.05));if(G.mode!=='load')draw()}
function tick(dt){if(G.mode==='play')update(dt);else if(G.mode==='title'){G.t+=dt;G.yaw=G.tyw+sin(G.t*.16)*.08;KO.tilt=.16*sin(G.t*.7);KO.hy=.12*sin(G.t*.43)}else if(G.mode==='die'){G.t+=dt;G.dt+=dt;G.pw+=(.2-G.pw)*min(1,dt*8);KO.op=mix(KO.op,.85,min(1,dt*5));{const q=G.dt>.55?.98:1.32;KO.x+=(G.x+sin(G.yaw)*q-KO.x)*min(1,dt*14);KO.z+=(G.z-cos(G.yaw)*q-KO.z)*min(1,dt*14)};if(G.dt>1.7){G.mode='dead';$('fade').style.opacity=1;setTimeout(()=>{died();$('fade').style.opacity=0},500)}}
if(G.mode!=='pause'){if(cap.t>0&&(cap.t-=dt)<=0)$('cap').textContent='';if(snd.t>0&&(snd.t-=dt)<=0)$('snd').textContent=''}}
function title(){seed=77;G.k=1;gen(1);RUN.path=null;RUN.st='idle';const up=innerWidth<innerHeight;Object.assign(G,{x:up?20.5:19,z:up?19.6:18.6,yaw:0,pi:up?-.13:.02,y:1.45,jy:0,hide:null,sit:null,lay:0,frz:0,duck:false,mode:'title',pw:1,st:.03,dark:0,near:0,red:0});G.tyw=up?-.04:.3;hideUI();L.items.forEach(o=>o.on=1);Object.assign(KO,{on:true,mode:'stand',big:1,base:.3,x:20,z:14.6,yaw:PI-.08,wave:1,op:0,wk:0,lean:0,reach:0,hp:0});L.circ=[];show('title');$('cont').hidden=topC<2&&!lastC;$('fade').style.opacity=0}
/* ---------- input ---------- */
const joy=$('joy'),nub=joy.firstElementChild;let jp=null,lp=null;
cv.addEventListener('pointerdown',e=>{if(G.mode!=='play')return;e.preventDefault();if(e.pointerType!=='mouse')try{cv.setPointerCapture(e.pointerId)}catch{}
if(e.pointerType==='mouse'){lp={id:e.pointerId,x:e.clientX,y:e.clientY};try{const p=cv.requestPointerLock();p?.catch?.(()=>{})}catch{}}
else if(e.clientX<innerWidth*.45&&!jp){jp={id:e.pointerId,x:e.clientX,y:e.clientY};joy.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;bottom:auto;margin:-60px 0 0 -60px;opacity:1'}else if(!lp)lp={id:e.pointerId,x:e.clientX,y:e.clientY}});
const look=(dx,dy,k)=>{if(G.lay||G.frz)return;const a=dx*k*opt.s,b=dy*k*opt.s;if(G.hide)G.dmv+=(abs(a)+abs(b))*1.5;G.yaw+=a;G.pi=clamp(G.pi-b,-1.3,1.3)};
addEventListener('pointermove',e=>{if(document.pointerLockElement===cv){if(G.mode==='play')look(e.movementX,e.movementY,.0024);return}if(jp&&e.pointerId===jp.id){const dx=e.clientX-jp.x,dy=e.clientY-jp.y,d=hypot(dx,dy)||1,m=min(d,52);inp.x=dx/d*m/52;inp.y=-dy/d*m/52;inp.run=d>58;joy.classList.toggle('run',inp.run);nub.style.transform=`translate(${dx/d*m}px,${dy/d*m}px)`}else if(lp&&e.pointerId===lp.id){if(G.mode==='play')look(e.clientX-lp.x,e.clientY-lp.y,.0062);lp.x=e.clientX;lp.y=e.clientY}});
const relJ=()=>{jp=null;inp.x=inp.y=0;inp.run=false;nub.style.transform='';joy.classList.remove('run');joy.style.cssText=''},up=e=>{if(jp&&e.pointerId===jp.id)relJ();if(lp&&e.pointerId===lp.id)lp=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('contextmenu',e=>e.preventDefault());
const roomUp=()=>{for(const[a,b]of[[0,0],[.27,0],[-.27,0],[0,.27],[0,-.27]])if(tile(G.x+a,G.z+b)===0&&hgt(G.x+a,G.z+b)<1.2)return false;return true};
const duck=()=>{if(G.hide||G.frz)return;if(G.duck&&!roomUp()){snd('no room to stand');return}G.duck=!G.duck;btns()},lite=()=>{if(G.hide)return;G.torch=!G.torch;S.click();btns()},jump=()=>{if(G.hide||G.frz||G.sit||G.crawl||G.jy>0||G.jv>0)return;if(G.duck){duck();return}G.jv=3.5;G.jy=.001;S.step(false)};
const tap=(id,f)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();if(G.mode==='play')f()});tap('bC',duck);tap('bL',lite);tap('bJ',jump);tap('use',use);
const KM={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};addEventListener('keydown',e=>{const k=e.key.toLowerCase(),m=KM[k]||k;if(G.mode==='play'&&!e.repeat){if(m==='c')duck();if(m==='f')lite();if(m===' ')jump();if(m==='e'||m==='enter')use();if(m==='p'||m==='escape')pause()}else if(G.mode==='pause'&&m==='escape'&&!e.repeat)resume();if(G.mode==='play'&&/^(arrow|[ ])/.test(k))e.preventDefault();Ks[m]=true});addEventListener('keyup',e=>{const k=e.key.toLowerCase();Ks[KM[k]||k]=false});
function clear(){for(const k in Ks)Ks[k]=false;relJ();lp=null}
function pause(){if(G.mode!=='play')return;G.mode='pause';clear();show('menu');ac?.suspend()}
function resume(){show(null);G.mode='play';ac?.resume()}
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();ac?.suspend()}else if(G.mode!=='pause')ac?.resume()});addEventListener('blur',()=>clear());$('pause').onclick=pause;$('res').onclick=resume;
const quit=()=>{ac?.resume();if(ac){hum.gain.value=.03;ten.gain.value=0}$('fade').style.background='';$('fade').style.opacity=1;G.mode='load';setTimeout(title,500)};$('quit').onclick=$('dq').onclick=quit;
const fresh=k=>{audio();G.time=0;G.deaths=0;G.seed=0;enter(k)};$('start').onclick=()=>fresh(1);$('again').onclick=()=>{if(G.won)fresh(1);else enter(G.k,L.items.map(o=>o.on))};
$('cont').onclick=()=>{$('chl').replaceChildren(...CH.map((c,i)=>{const b=document.createElement('button'),k=i+1,lk=k>topC;b.disabled=lk;const s=document.createElement('b'),t=document.createElement('span');s.textContent=lk?'Locked':c[0];t.textContent=lk?'Reach it first':c[1];b.append(s,t);b.className=k===lastC?'last':'';b.onclick=()=>fresh(k);return b}));show('chs')};$('chb').onclick=()=>show('title');
$('oF').checked=opt.f;$('oC').checked=opt.c;$('oS').value=opt.s;$('oV').value=opt.v;$('oK').value=opt.k;const so=()=>{opt.k=+$('oK').value;opt.f=$('oF').checked;opt.c=$('oC').checked;opt.s=+$('oS').value;opt.v=+$('oV').value;if(mas)mas.gain.value=opt.v;try{localStorage.setItem('kou-opt',JSON.stringify(opt))}catch{}};for(const i of['oF','oC','oS','oV','oK'])$(i).oninput=so;
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});let wl=null;const awake=async()=>{try{if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}catch{}};addEventListener('pointerup',()=>{if(ac&&ac.state!=='running'&&G.mode!=='pause')ac.resume().catch(()=>{});if(G.mode==='play')awake()});for(const t of['gesturestart','gesturechange','dblclick'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
title();requestAnimationFrame(frame);
