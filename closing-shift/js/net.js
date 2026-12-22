// Online co-op for up to 4. The host's phone runs the monsters; everyone else sends where they are.
// Phones talk directly to each other (WebRTC). PeerJS's free public server only introduces them.
const NET={on:false,host:false,id:0,conns:[],P:new Map(),peer:null,code:'',ai:false,q:[],ps:[],tgt:null,post:null,sd:0,t:0,last:0,sv:null};
const CN=['Red','Blue','Green','White'],COL=[[.7,.13,.1],[.13,.3,.62],[.16,.44,.22],[.82,.8,.72]];
const num=(v,a=-999,b=999)=>Number.isFinite(+v)?clamp(+v,a,b):0,r2=v=>Math.round(v*100)/100;
const client=()=>NET.on&&!NET.host;
function put(c,m){try{if(c.open)c.send(m)}catch{}}
function cast(m,not){if(NET.on)for(const c of NET.conns)if(c!==not)put(c,m)}
function loadPeer(){if(window.Peer)return Promise.resolve();const get=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>window.Peer?ok():no(Error('lib'));s.onerror=()=>no(Error('lib'));document.head.append(s)});return get('https://unpkg.com/peerjs@1.5.3/dist/peerjs.min.js').catch(()=>get('https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'))}
let mkPeer=id=>id?new Peer(id):new Peer();
const PRE='closing-shift-v1-';
function say(s){$('lmsg').textContent=s}
function leave(){const p=NET.peer;NET.on=NET.host=false;NET.peer=null;NET.conns=[];NET.P.clear();NET.sv=null;NET.id=0;G.down=0;try{p?.destroy()}catch{}}
function lobby(){const l=[0,...(NET.host?NET.conns.map(c=>c.pid):[...NET.P.keys()].filter(i=>i&&i!==NET.id)),...(NET.host?[]:[NET.id])].filter((v,i,a)=>a.indexOf(v)===i).sort();$('who').textContent=NET.on?l.map(i=>CN[i]+(i===NET.id?' (you)':'')).join(', '):'';$('lgo').hidden=!NET.host;$('lcode').hidden=$('lshare').hidden=!NET.host;$('lset').hidden=NET.on}
const why=e=>e?.type==='peer-unavailable'?'No game with that code. Check it with your friend.':e?.type==='browser-incompatible'||e?.message==='lib'?'Multiplayer can’t run here. Open the game from its GitHub link instead.':'Could not connect. Check the internet on both phones and try again.';
async function hostGame(){audio();say('Setting up…');try{await loadPeer();const A='ABCDEFGHJKMNPQRSTUVWXYZ';let c='';for(let i=0;i<5;i++)c+=A[floor(random()*A.length)];const p=mkPeer(PRE+c);let up=0;setTimeout(()=>{if(!up){try{p.destroy()}catch{}say(why())}},15000);
p.on('open',()=>{up=1;Object.assign(NET,{on:true,host:true,id:0,peer:p,code:c});$('lcode').textContent=c;say('Send this code to your friends. Up to 4 players.');lobby()});
p.on('disconnected',()=>{if(NET.peer===p)try{p.reconnect()}catch{}});p.on('error',e=>{if(!up){up=1;say(why(e))}});
p.on('connection',c=>{c.on('open',()=>{const used=NET.conns.map(q=>q.pid),pid=[1,2,3].find(i=>!used.includes(i));if(!pid){put(c,{t:'full'});setTimeout(()=>c.close(),400);return}c.pid=pid;NET.conns.push(c);put(c,{t:'hi',id:pid});cast({t:'who',l:[0,...NET.conns.map(q=>q.pid)]});lobby();snd(CN[pid]+' joined');if(!['title','end'].includes(G.mode)&&NET.sd)put(c,{t:'go',k:G.k,e:G.ending,keep:L.brk.map(b=>b.on),sd:NET.sd,pw:G.pwr,ms:G.ms})});
 c.on('data',m=>{if(c.pid)fromClient(c,m)});c.on('close',()=>{if(!NET.conns.includes(c))return;NET.conns=NET.conns.filter(q=>q!==c);NET.P.delete(c.pid);cast({t:'bye',id:c.pid});snd(CN[c.pid]+' left');lobby()})})}catch(e){say(why(e))}}
async function joinGame(){const c=$('lin').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==5){say('The code has 5 letters.');return}audio();say('Connecting…');try{await loadPeer();const p=mkPeer();let up=0;const fail=e=>{if(up)return;up=2;try{p.destroy()}catch{}say(why(e))};setTimeout(fail,20000);p.on('error',fail);
p.on('open',()=>{const q=p.connect(PRE+c,{reliable:true});q.on('data',m=>{if(m?.t==='hi'){up=1;Object.assign(NET,{on:true,host:false,id:num(m.id,1,3)|0,peer:p,conns:[q],code:c,last:performance.now()});say('You’re in. Waiting for the host to start.');lobby()}else if(m?.t==='full'){up=1;say('That game is full.')}else if(NET.on)fromHost(m)});
 q.on('close',()=>{if(NET.peer!==p)return;leave();lobby();say('The host left the game.');if(G.mode!=='title'){quit();setTimeout(()=>show('lob'),900)}})})}catch(e){say(why(e))}}
function setP(id,a){const o=NET.P.get(id)||{id,x:num(a[0]),z:num(a[1]),ph:0};if(o.nx==null){o.x=num(a[0]);o.z=num(a[1])}Object.assign(o,{nx:num(a[0]),nz:num(a[1]),y:num(a[2],0,3),nyaw:num(a[3],-1e5,1e5),pi:num(a[4],-2,2),st:num(a[5],0,2)|0,torch:!!a[6],duck:!!a[7],crawl:!!a[8],noise:num(a[9],0,20),hf:num(a[10],.1,1.4)});if(o.yaw==null)o.yaw=o.nyaw;NET.P.set(id,o)}
const pack=()=>[r2(G.x),r2(G.z),r2(G.y),r2(G.yaw),r2(G.pi),G.down||G.mode==='die'?1:G.inv>0?2:0,G.torch?1:0,G.duck?1:0,G.crawl?1:0,r2(G.noise||0),r2(G.hf||.6)];
function fromClient(c,m){if(!m||typeof m!=='object')return;const id=c.pid;
if(m.t==='p'&&Array.isArray(m.a)&&m.sd===NET.sd)setP(id,m.a);
else if(m.t==='use'&&m.sd===NET.sd&&live()){const o=m.k==='b'?L.brk[m.i|0]:m.k==='l'?L.lift:m.k==='x'?L.exit:null;if(o&&!o.on)act({t:m.k,o})}
else if(m.t==='go'&&live()){if(m.k===NEXT[G.k]||(G.k===2&&m.e)){if(G.k===1)G.pwr=done();enter(m.e?0:NEXT[G.k],!!m.e)}}
else if(m.t==='up')raise(num(m.id,0,3)|0);
else if(m.t==='tp'&&L){L.tape.push([num(m.a?.[0]),num(m.a?.[1]),num(m.a?.[2])]);if(L.tape.length>60)L.tape.shift();cast(m,c)}}
function raise(id){if(id===NET.id)getUp();else if(NET.host){const c=NET.conns.find(c=>c.pid===id);if(c)put(c,{t:'up'})}else cast({t:'up',id})}
function getUp(){if(G.down){G.down=0;G.inv=4;cap('Move.',2);snd('someone pulls you up')}}
const EF=['on','x','z','yaw','mode','fold','lamp','open','tilt','base'],CF=['on','x','z','yaw','mode','open'];
function snap(){return{t:'s',sd:NET.sd,E:EF.map(k=>typeof E[k]==='number'?r2(E[k]):E[k]??0),C:CF.map(k=>typeof C[k]==='number'?r2(C[k]):C[k]??0),b:L.brk.map(b=>b.on?1:0),l:L.lift?r2(L.lift.open):0,p:[[0,...pack()],...[...NET.P.values()].filter(p=>p.nx!=null).map(p=>[p.id,r2(p.nx),r2(p.nz),r2(p.y),r2(p.nyaw),r2(p.pi),p.st,p.torch?1:0,p.duck?1:0,p.crawl?1:0,0,.6])]}}
function pull(o,F,a){F.forEach((k,i)=>{if(k==='mode')o.mode=String(a[i]).slice(0,8);else if(k==='on'){if(a[i]&&!o.on){o.x=num(a[1]);o.z=num(a[2]);o.yaw=num(a[3],-1e5,1e5);o.ph=0;o.trail=[];o.len=3.3}o.on=!!a[i]}else if(k==='x')o.nx=num(a[i]);else if(k==='z')o.nz=num(a[i]);else if(k==='yaw')o.nyaw=num(a[i],-1e5,1e5);else o[k]=num(a[i],-3,3)})}
function fromHost(m){if(!m||typeof m!=='object')return;NET.last=performance.now();
if(m.t==='s'){if(m.sd!==NET.sd||!live()&&G.mode!=='die')return;if(L.k&&G.mode!=='die'){pull(E,EF,m.E||[]);pull(C,CF,m.C||[])}let ch=0;L.brk.forEach((b,i)=>{const o=m.b?.[i]?1:0;if(o!==b.on){b.on=o;ch=1}});if(L.lift&&m.l>0&&!L.lift.open){L.lift.open=num(m.l,0,1);if(L.door)for(const i of L.door.i)L.T[i]=0;ch=1}if(ch)goal();
 const ids=new Set();for(const a of m.p||[])if(a[0]!==NET.id&&a[0]>=0&&a[0]<4){ids.add(a[0]);setP(a[0],a.slice(1))}for(const k of NET.P.keys())if(!ids.has(k))NET.P.delete(k)}
else if(m.t==='go'){NET.sd=0;const kp=Array.isArray(m.keep)?m.keep.map(v=>v?1:0):null;if(m.k===0&&!m.e){G.time=0;G.deaths=0;Vf.a=0}G.down=0;G.pwr=num(m.pw,0,4)|0;G.ms=num(m.ms,0,2e9);enter(num(m.k,0,3)|0,!!m.e,kp,num(m.sd,1,2e9))}
else if(m.t==='f'&&live()){if(Object.hasOwn(S0,m.k)&&m.k!=='scream'&&m.k!=='gulp')S0[m.k](...(m.a||[]).slice(0,3).map(v=>v==null?undefined:num(v)))}
else if(m.t==='c'&&live())cap0(String(m.s).slice(0,120),num(m.d,0,9));
else if(m.t==='n'&&live())snd0(String(m.s).slice(0,60),m.x==null?null:num(m.x),num(m.z));
else if(m.t==='dark')G.dark=num(m.v,0,4);
else if(m.t==='die'){if(live()&&!G.down)die(m.by==='cul'?'cul':'lou')}
else if(m.t==='up')getUp();
else if(m.t==='tp'&&L)L.tape.push([num(m.a?.[0]),num(m.a?.[1]),num(m.a?.[2])]);
else if(m.t==='end')end(true);
else if(m.t==='bye')NET.P.delete(m.id);
else if(m.t==='who'&&G.mode==='title'){NET.P.clear();for(const i of m.l||[])if(i!==NET.id&&i<4)NET.P.set(i,{id:i,x:0,z:0,nx:0,nz:0,yaw:0,nyaw:0,st:0});lobby()}}
const turn=(o,k)=>{const a=o.nyaw-o.yaw;o.yaw+=atan2(sin(a),cos(a))*k};
function netTick(dt){if(!NET.on)return;NET.t-=dt;for(const p of NET.P.values()){if(p.nx==null)continue;const k=min(1,dt*11),ox=p.x,oz=p.z;if(hypot(p.nx-p.x,p.nz-p.z)>5){p.x=p.nx;p.z=p.nz}p.x+=(p.nx-p.x)*k;p.z+=(p.nz-p.z)*k;p.ph+=hypot(p.x-ox,p.z-oz)*1.1;turn(p,k)}
if(client()&&L.k&&G.mode!=='die')for(const o of[E,C])if(o.on&&o.nx!=null){const k=min(1,dt*11),ox=o.x,oz=o.z;if(hypot(o.nx-o.x,o.nz-o.z)>6){o.x=o.nx;o.z=o.nz;if(o.trail)o.trail=[]}o.x+=(o.nx-o.x)*k;o.z+=(o.nz-o.z)*k;o.ph=(o.ph||0)+hypot(o.x-ox,o.z-oz)*1.25;turn(o,k);if(o===C)drag()}
if(NET.t<0){NET.t=.08;if(NET.host)cast(snap());else if(NET.sd)cast({t:'p',sd:NET.sd,a:pack()})}
if(client()&&performance.now()-NET.last>4000&&G.mode==='play'&&!(cap.t>0))cap0('Waiting for the host’s phone…',1.5)}
function drag(){if(!C.trail.length||hypot(C.x-C.trail[0][0],C.z-C.trail[0][1])>.12){C.trail.unshift([C.x,C.z]);if(C.trail.length>60)C.trail.pop()}}

// ---- whose turn it is to be hunted ----
const SW=['x','z','yaw','duck','crawl','noise','torch','hf'];
function crew(){const l=[];if(!G.down&&!(G.inv>0))l.push({id:NET.id,x:G.x,z:G.z,yaw:G.yaw,duck:G.duck,crawl:G.crawl,noise:G.noise,torch:G.torch,hf:G.hf});if(NET.host)for(const p of NET.P.values())if(p.nx!=null&&p.st===0)l.push({...p,yaw:p.nyaw,x:p.nx,z:p.nz});return l}
const seen=(x,z)=>NET.ps.some(p=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);return(d<1||(dx*sin(p.yaw)-dz*cos(p.yaw))/d>cos(p.hf+.16))&&los(x,z,p.x,p.z,0,1)});
function as(p,f){if(p.id===NET.id)return f();const o={};for(const k of SW){o[k]=G[k];G[k]=p[k]}NET.tgt=p;try{f()}finally{Object.assign(G,o);NET.tgt=null}}
function shared(f){if(!NET.host||NET.ai)return f();NET.ai=true;try{f()}finally{NET.ai=false;const q=NET.q;NET.q=[];q.forEach(g=>g())}}
function brains(dt){if(client()){NET.ps=[];return}NET.ps=crew();const near=o=>NET.ps.reduce((a,p)=>!a||hypot(p.x-o.x,p.z-o.z)<hypot(a.x-o.x,a.z-o.z)?p:a,null);
shared(()=>{for(const p of NET.ps)if(p.noise)noise(p.x,p.z,p.noise);if(!NET.ps.length)return;
if(E.on&&L.k){let t=NET.ps.find(p=>p.id===E.tg);if(!t||E.mode!=='hunt'||E.lost>1.5)t=near(E);if(E.tg!==t.id)L.pt=-1;E.tg=t.id;as(t,()=>foe(dt))}if(C.on&&!NET.post)as(near(C),()=>creep(dt))});
const p=NET.post;NET.post=null;if(p)p();
if(NET.host&&!NET.ps.length&&!(G.inv>0)&&![...NET.P.values()].some(p=>p.st!==1)){NET.wipe=(NET.wipe||0)+dt;if(NET.wipe>2.5){NET.wipe=0;enter(G.k,G.ending,L.brk.map(b=>b.on).sort((a,b)=>b-a))}}else NET.wipe=0}
function caught(by){if(NET.on){if(by==='lou'){E.mode='leave';E.t=0}else{C.mode='drift';C.map=null}}const p=NET.tgt;if(p){const o=NET.P.get(p.id);if(o)o.st=1;NET.ps=NET.ps.filter(q=>q!==p);put(NET.conns.find(c=>c.pid===p.id)||{},{t:'die',by});snd(CN[p.id]+' stopped screaming',p.x,p.z)}else NET.post=()=>die(by)}

// a crew member: overalls, cap, torch
function person(p,fake){const dn=p.st===1,T=dn?xf(p.x,.22,p.z,p.yaw,PI/2-.1):xf(p.x,0,p.z,p.yaw),c=COL[p.id]||COL[0],lo=p.crawl?.42:p.duck?.62:1,ph=p.ph*PI,suit=[.2,.22,.27],skin=[.62,.44,.34],P=(x,y,z)=>ap(T,x,y,z),h=.88*lo,s2=1.38*lo,ln=lo<1?-.22:0;
for(const s of[-1,1]){const a=dn?0:sin(ph+(s>0?PI:0)),f=max(0,dn?0:cos(ph+(s>0?PI:0)))*.12;hose([P(.1*s,h,.02),P(.12*s,h*.52+f,-a*.14-(1-lo)*.3),P(.11*s,.07+f,-a*.3)],[.1,.075,.06],8,suit,8);ell(T,.11*s,.05+f,-a*.3-.06,.055,.05,.13,[.08,.07,.06],3,8,5);
const R1=s>0&&!dn;hose([P(.2*s,s2,ln),P(.29*s,R1?s2-.24:s2-.28,ln-.02),R1?P(.2,s2-.2,ln-.36):P(.25*s,s2-.54,ln-.08+a*.14)],[.07,.055,.042],8,suit,8);ell(T,R1?.2:.25*s,R1?s2-.2:s2-.58,R1?ln-.4:ln-.08+a*.14,.045,.05,.045,skin,8,8,5)}
hose([P(0,h-.04,.02),P(0,mix(h,s2,.5),ln*.5),P(0,s2-.03,ln),P(0,s2+.09,ln)],[.15,.17,.19,.06],12,suit,8);box(T,.09,s2-.12,ln-.19,.09,.05,.01,c);
const y=s2+.2,Q=mul(T,xf(0,y,ln-.02,0,dn?.5:clamp(p.pi||0,-.6,.6),fake?.55:0));ell(Q,0,0,0,.1,.13,.115,fake?[.5,.4,.33]:skin,8,14,9);ell(Q,0,.035,.012,.112,.115,.125,c,8,14,6,.5,1);box(Q,0,.055,-.15,.15,.014,.12,c,8);
if(fake)ell(Q,0,-.045,-.092,.035,.05,.03,[.01,0,0],3,8,5);else for(const s of[-1,1])ell(Q,s*.036,.0,-.1,.015,.012,.012,[.05,.04,.03],3,6,4);
if(!dn){const K=mul(T,xf(.2,s2-.18,ln-.46,0,-PI/2));tube(K,.03,.022,-.1,.1,10,[.1,.1,.1]);const on=p.torch&&!fake;disc(mul(T,xf(.2,s2-.18,ln-.565,0,-PI/2)),.03,0,10,on?[1,.97,.85]:[.2,.2,.2],on?4:3);p.lx=P(.2,s2-.18,ln-.58)}}
