// Online co-op for up to 4. The host's phone runs the monsters; everyone else sends where they are.
// Phones talk directly to each other (WebRTC). PeerJS's free public server only introduces them.
const NET={on:false,host:false,id:0,conns:[],P:new Map(),peer:null,code:'',ai:false,q:[],ps:[],tgt:null,post:null,sd:0,t:0,last:0,sv:null,names:{}};
const CN=['Red','Blue','Green','White'],COL=[[.7,.13,.1],[.13,.3,.62],[.16,.44,.22],[.82,.8,.72]];
const clean=n=>String(n??'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,12);let myName='';try{myName=clean(localStorage.getItem('shift-name'))}catch{}
const nick=i=>i===NET.id&&myName||NET.names[i]||CN[i]||'Someone';
const num=(v,a=-999,b=999)=>Number.isFinite(+v)?clamp(+v,a,b):0,r2=v=>Math.round(v*100)/100;
const mz=()=>L.k===1||L.k===2;
const client=()=>NET.on&&!NET.host;
function put(c,m){try{if(c.open)c.send(m)}catch{}}
function cast(m,not){if(NET.on)for(const c of NET.conns)if(c!==not)put(c,m)}
function loadPeer(){if(window.Peer)return Promise.resolve();const get=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>window.Peer?ok():no(Error('lib'));s.onerror=()=>no(Error('lib'));document.head.append(s)});return get('https://unpkg.com/peerjs@1.5.3/dist/peerjs.min.js').catch(()=>get('https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'))}
let mkPeer=id=>id?new Peer(id):new Peer();
const PRE='closing-shift-v1-';
function say(s){$('lmsg').textContent=s}
function leave(){const p=NET.peer;NET.on=NET.host=false;NET.peer=null;NET.conns=[];NET.P.clear();NET.sv=null;NET.id=0;NET.names={};G.down=0;try{p?.destroy()}catch{}}
function lobby(){const l=[0,...(NET.host?NET.conns.map(c=>c.pid):[...NET.P.keys()].filter(i=>i&&i!==NET.id)),...(NET.host?[]:[NET.id])].filter((v,i,a)=>a.indexOf(v)===i).sort();$('who').textContent=NET.on?l.map(i=>nick(i)+(i===NET.id?' (you)':'')).join(', '):'';$('lgo').hidden=$('lcp').hidden=!NET.host;$('lcode').hidden=$('lshare').hidden=!NET.host;$('lset').hidden=NET.on}
const why=e=>e?.type==='peer-unavailable'?'No game with that code. Check it with your friend.':e?.type==='browser-incompatible'||e?.message==='lib'?'Multiplayer can’t run here. Open the game from its GitHub link instead.':'Could not connect. Check the internet on both phones and try again.';
const whoAll=()=>cast({t:'who',l:[0,...NET.conns.map(q=>q.pid)],n:{...NET.names,0:myName}});
async function hostGame(){saveName();audio();say('Setting up…');try{await loadPeer();const A='ABCDEFGHJKMNPQRSTUVWXYZ';let c='';for(let i=0;i<5;i++)c+=A[floor(random()*A.length)];const p=mkPeer(PRE+c);let up=0;setTimeout(()=>{if(!up){try{p.destroy()}catch{}say(why())}},15000);
p.on('open',()=>{up=1;Object.assign(NET,{on:true,host:true,id:0,peer:p,code:c});$('lcode').textContent=c;say('Send this code to your friends. Up to 4 players.');lobby()});
p.on('disconnected',()=>{if(NET.peer===p)try{p.reconnect()}catch{}});p.on('error',e=>{if(!up){up=1;say(why(e))}});
p.on('connection',c=>{c.on('open',()=>{const used=NET.conns.map(q=>q.pid),pid=[1,2,3].find(i=>!used.includes(i));if(!pid){put(c,{t:'full'});setTimeout(()=>c.close(),400);return}c.pid=pid;NET.conns.push(c);put(c,{t:'hi',id:pid});whoAll();lobby();if(!['title','end'].includes(G.mode)&&NET.sd)put(c,{t:'go',k:G.k,e:G.ending,keep:L.brk.map(b=>b.on),sd:NET.sd,pw:G.pwr,ms:G.ms})});
 c.on('data',m=>{if(c.pid)fromClient(c,m)});c.on('close',()=>{if(!NET.conns.includes(c))return;NET.conns=NET.conns.filter(q=>q!==c);NET.P.delete(c.pid);cast({t:'bye',id:c.pid});snd(nick(c.pid)+' left');delete NET.names[c.pid];lobby()})})}catch(e){say(why(e))}}
const saveName=()=>{myName=clean($('nm').value);$('nm').value=myName;try{localStorage.setItem('shift-name',myName)}catch{}};
async function joinGame(){saveName();const c=$('lin').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==5){say('The code has 5 letters.');return}audio();say('Connecting…');try{await loadPeer();const p=mkPeer();let up=0;const fail=e=>{if(up)return;up=2;try{p.destroy()}catch{}say(why(e))};setTimeout(fail,20000);p.on('error',fail);
p.on('open',()=>{const q=p.connect(PRE+c,{reliable:true});q.on('data',m=>{if(m?.t==='hi'){up=1;Object.assign(NET,{on:true,host:false,id:num(m.id,1,3)|0,peer:p,conns:[q],code:c,last:performance.now()});put(q,{t:'nm',n:myName});setTimeout(()=>{if(NET.peer===p)put(q,{t:'nm',n:myName})},700);say('You’re in. Waiting for the host to start.');lobby()}else if(m?.t==='full'){up=1;say('That game is full.')}else if(NET.on)fromHost(m)});
 q.on('close',()=>{if(NET.peer!==p)return;leave();lobby();say('The host left the game.');if(G.mode!=='title'){quit();setTimeout(()=>show('lob'),900)}})})}catch(e){say(why(e))}}
function setP(id,a){const o=NET.P.get(id)||{id,x:num(a[0]),z:num(a[1]),ph:0};if(o.nx==null){o.x=num(a[0]);o.z=num(a[1])}Object.assign(o,{nx:num(a[0]),nz:num(a[1]),y:num(a[2],0,5),nyaw:num(a[3],-1e5,1e5),pi:num(a[4],-2,2),st:num(a[5],0,2)|0,torch:!!a[6],duck:!!a[7],crawl:!!a[8],noise:num(a[9],0,20),hf:num(a[10],.1,1.4),skin:num(a[11],0,5)|0});if(o.yaw==null)o.yaw=o.nyaw;NET.P.set(id,o)}
const pack=()=>[r2(G.x),r2(G.z),r2(clamp(G.y+(G.jy||0)+(G.fy||0),0,5)),r2(G.yaw),r2(G.pi),G.down||G.mode==='die'?1:G.inv>0?2:0,G.torch?1:0,G.duck?1:0,G.crawl?1:0,r2(G.noise||0),r2(G.hf||.6),mySkin];
function fromClient(c,m){if(!m||typeof m!=='object')return;const id=c.pid;
if(m.t==='p'&&Array.isArray(m.a)&&m.sd===NET.sd)setP(id,m.a);
else if(m.t==='use'&&m.sd===NET.sd&&live()){const o=m.k==='b'?L.brk[m.i|0]:m.k==='l'?L.lift:m.k==='x'?L.exit:null;if(o&&!o.on)act({t:m.k,o})}
else if(m.t==='go'&&live()){if(m.k===NEXT[G.k]&&!G.ending||(G.k===2&&m.e)||(G.k===0&&G.ending&&m.k===4)||(G.k===4&&m.k===16)||(G.k===16&&m.k===18)||(G.k===18&&[20,24,26,28,30].includes(m.k))||(G.k>=24&&m.k===18)||m.k===40||(G.k===20&&(m.k===18||m.k===22))){if(G.k===1)G.pwr=done();enter(m.e?0:G.ending&&G.k===0?4:m.k>=16?m.k:NEXT[G.k],!!m.e)}}
else if(m.t==='nm'){NET.names[id]=clean(m.n);whoAll();lobby();snd(nick(id)+' joined')}
else if(m.t==='up')raise(num(m.id,0,3)|0);
else if(m.t==='dr'&&L&&L.doors&&m.sd===NET.sd){setDoor(num(m.i,0,400)|0,m.o?1:0);cast(m,c)}
else if(m.t==='hm'&&L&&L.k===18&&m.sd===NET.sd){if(m.a)hmMad(id);else hmCalm();cast({t:'hm',a:m.a?1:0,id,sd:NET.sd},c)}
else if(m.t==='lt'&&m.sd===NET.sd){ltEvent(num(m.n,0,3)|0);cast(m,c)}
else if(m.t==='tp'&&L){L.tape.push([num(m.a?.[0]),num(m.a?.[1]),num(m.a?.[2])]);if(L.tape.length>60)L.tape.shift();cast(m,c)}}
function raise(id){if(id===NET.id)getUp();else if(NET.host){const c=NET.conns.find(c=>c.pid===id);if(c)put(c,{t:'up'})}else cast({t:'up',id})}
function getUp(){if(G.down){G.down=0;G.inv=4;cap('Move.',2);snd('someone pulls you up')}}
const EF=['on','x','z','yaw','mode','fold','lamp','open','tilt','base'];
function snap(){return{t:'s',sd:NET.sd,E:EF.map(k=>typeof E[k]==='number'?r2(E[k]):E[k]??0),b:L.brk.map(b=>b.on?1:0),l:L.lift?r2(L.lift.open):0,p:[[0,...pack()],...[...NET.P.values()].filter(p=>p.nx!=null).map(p=>[p.id,r2(p.nx),r2(p.nz),r2(p.y),r2(p.nyaw),r2(p.pi),p.st,p.torch?1:0,p.duck?1:0,p.crawl?1:0,0,.6,p.skin|0])]}}
function pull(o,F,a){F.forEach((k,i)=>{if(k==='mode')o.mode=String(a[i]).slice(0,8);else if(k==='on'){if(a[i]&&!o.on){o.x=num(a[1]);o.z=num(a[2]);o.yaw=num(a[3],-1e5,1e5);o.ph=0}o.on=!!a[i]}else if(k==='x')o.nx=num(a[i]);else if(k==='z')o.nz=num(a[i]);else if(k==='yaw')o.nyaw=num(a[i],-1e5,1e5);else o[k]=num(a[i],-3,3)})}
function fromHost(m){if(!m||typeof m!=='object')return;NET.last=performance.now();
if(m.t==='s'){if(m.sd!==NET.sd||!live()&&G.mode!=='die')return;if((mz()||L.k===20)&&G.mode!=='die')pull(E,EF,m.E||[]);let ch=0;L.brk.forEach((b,i)=>{const o=m.b?.[i]?1:0;if(o!==b.on){b.on=o;ch=1}});if(L.lift&&m.l>0&&!L.lift.open){L.lift.open=num(m.l,0,1);if(L.door)for(const i of L.door.i)L.T[i]=0;ch=1}if(ch)goal();
 const ids=new Set();for(const a of m.p||[])if(a[0]!==NET.id&&a[0]>=0&&a[0]<4){ids.add(a[0]);setP(a[0],a.slice(1))}for(const k of NET.P.keys())if(!ids.has(k))NET.P.delete(k)}
else if(m.t==='go'){NET.sd=0;const kp=Array.isArray(m.keep)?m.keep.map(v=>v?1:0):null;if(m.k===0&&!m.e||G.mode==='title'){G.time=0;G.deaths=0;Vf.a=0}G.down=0;G.pwr=num(m.pw,0,4)|0;G.ms=num(m.ms,0,2e9);enter(num(m.k,0,40)|0,!!m.e,kp,num(m.sd,1,2e9))}
else if(m.t==='f'&&live()){if(Object.hasOwn(S0,m.k)&&m.k!=='scream')S0[m.k](...(m.a||[]).slice(0,3).map(v=>v==null?undefined:num(v)))}
else if(m.t==='c'&&live())cap0(String(m.s).slice(0,120),num(m.d,0,9));
else if(m.t==='n'&&live())snd0(String(m.s).slice(0,60),m.x==null?null:num(m.x),num(m.z));
else if(m.t==='dark')G.dark=num(m.v,0,4);
else if(m.t==='die'){if(live()&&!G.down)die('lou')}
else if(m.t==='up')getUp();
else if(m.t==='dr'&&L&&L.doors&&m.sd===NET.sd)setDoor(num(m.i,0,400)|0,m.o?1:0);
else if(m.t==='hm'&&L&&L.k===18&&m.sd===NET.sd){if(m.a)hmMad(num(m.id,0,3)|0);else hmCalm()}
else if(m.t==='lt'&&m.sd===NET.sd)ltEvent(num(m.n,0,3)|0);
else if(m.t==='tp'&&L)L.tape.push([num(m.a?.[0]),num(m.a?.[1]),num(m.a?.[2])]);
else if(m.t==='end')end(true);
else if(m.t==='bye')NET.P.delete(m.id);
else if(m.t==='who'){NET.names={};if(m.n)for(const i of[0,1,2,3])if(m.n[i])NET.names[i]=clean(m.n[i]);if(G.mode!=='title')return;NET.P.clear();for(const i of m.l||[])if(i!==NET.id&&i<4)NET.P.set(i,{id:i,x:0,z:0,nx:0,nz:0,yaw:0,nyaw:0,st:0});lobby()}}
const turn=(o,k)=>{const a=o.nyaw-o.yaw;o.yaw+=atan2(sin(a),cos(a))*k};
function netTick(dt){if(!NET.on)return;NET.t-=dt;for(const p of NET.P.values()){if(p.nx==null)continue;const k=min(1,dt*11),ox=p.x,oz=p.z;if(hypot(p.nx-p.x,p.nz-p.z)>5){p.x=p.nx;p.z=p.nz}p.x+=(p.nx-p.x)*k;p.z+=(p.nz-p.z)*k;{const mv=hypot(p.x-ox,p.z-oz)/max(dt,.001);p.mvg=mix(p.mvg||0,mv>.3?1:0,min(1,dt*9));p.ph+=mv*dt*1.1}turn(p,k)}
if(client()&&(mz()||L.k===20)&&G.mode!=='die'){const o=E;if(o.on&&o.nx!=null){const k=min(1,dt*11),ox=o.x,oz=o.z;if(hypot(o.nx-o.x,o.nz-o.z)>6){o.x=o.nx;o.z=o.nz}o.x+=(o.nx-o.x)*k;o.z+=(o.nz-o.z)*k;o.ph=(o.ph||0)+hypot(o.x-ox,o.z-oz)*1.25;turn(o,k)}}
if(NET.t<0){NET.t=.08;if(NET.host)cast(snap());else if(NET.sd)cast({t:'p',sd:NET.sd,a:pack()})}
if(client()&&performance.now()-NET.last>4000&&G.mode==='play'&&!(cap.t>0))cap0('Waiting for the host’s phone…',1.5)}

// ---- whose turn it is to be hunted ----
const SW=['x','z','yaw','duck','crawl','noise','torch','hf'];
function crew(){const l=[];if(!G.down&&!(G.inv>0))l.push({id:NET.id,x:G.x,z:G.z,yaw:G.yaw,duck:G.duck,crawl:G.crawl,noise:G.noise,torch:G.torch,hf:G.hf});if(NET.host)for(const p of NET.P.values())if(p.nx!=null&&p.st===0)l.push({...p,yaw:p.nyaw,x:p.nx,z:p.nz});return l}
const seen=(x,z)=>NET.ps.some(p=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);return(d<1||(dx*sin(p.yaw)-dz*cos(p.yaw))/d>cos(p.hf+.16))&&los(x,z,p.x,p.z,0,1)});
function as(p,f){if(p.id===NET.id)return f();const o={};for(const k of SW){o[k]=G[k];G[k]=p[k]}NET.tgt=p;try{f()}finally{Object.assign(G,o);NET.tgt=null}}
function shared(f){if(!NET.host||NET.ai)return f();NET.ai=true;try{f()}finally{NET.ai=false;const q=NET.q;NET.q=[];q.forEach(g=>g())}}
function brains(dt){if(client()){NET.ps=[];return}NET.ps=crew();const near=o=>NET.ps.reduce((a,p)=>!a||hypot(p.x-o.x,p.z-o.z)<hypot(a.x-o.x,a.z-o.z)?p:a,null);
shared(()=>{if(!NET.ps.length)return;
if(E.on&&mz()){let t=NET.ps.find(p=>p.id===E.tg);if(!t||E.mode!=='hunt'||E.lost>1.5)t=near(E);if(E.tg!==t.id)L.pt=-1;E.tg=t.id;as(t,()=>foe(dt))}});
const p=NET.post;NET.post=null;if(p)p();
if(NET.host&&!NET.ps.length&&!(G.inv>0)&&![...NET.P.values()].some(p=>p.st!==1)){NET.wipe=(NET.wipe||0)+dt;if(NET.wipe>2.5){NET.wipe=0;enter(G.k,G.ending,L.brk.map(b=>b.on).sort((a,b)=>b-a))}}else NET.wipe=0}
function caught(by){if(NET.on){E.mode='leave';E.t=0}const p=NET.tgt;if(p){const o=NET.P.get(p.id);if(o)o.st=1;NET.ps=NET.ps.filter(q=>q!==p);put(NET.conns.find(c=>c.pid===p.id)||{},{t:'die',by});snd(nick(p.id)+' stopped screaming',p.x,p.z)}else NET.post=()=>die(by)}

// names over your friends' heads
const tagEl={};let tagV=null;
function tags(D,px,py,ex,ey,ez){const box=$('tags'),on=NET.on&&live(),v=[];for(const p of NET.P.values()){let e=tagEl[p.id];if(!e){e=tagEl[p.id]=document.createElement('span');box.append(e)}e.hidden=true;if(!on||p.nx==null)continue;const y=p.st===1?.75:p.crawl?.85:p.duck?1.45:1.98,d=[p.x-ex,y-ey,p.z-ez],w=-(d[0]*D.b[0]+d[1]*D.b[1]+d[2]*D.b[2]),dist=hypot(d[0],d[2]);if(w<.4||dist>20||!los(p.x,p.z,G.x,G.z,0,1))continue;const X=(d[0]*D.r[0]+d[1]*D.r[1]+d[2]*D.r[2])*px/w,Y=(d[0]*D.u[0]+d[1]*D.u[1]+d[2]*D.u[2])*py/w;if(abs(X)>1.1||abs(Y)>1.1)continue;const n=nick(p.id)+(p.st===1?' (down)':'');if(e.textContent!==n)e.textContent=n;e.style.color=['#ff8d7c','#8fb8ff','#8fe0a0','#fff6df'][p.id];e.style.opacity=clamp(1.25-dist/18,.25,1);e.style.transform='translate(-50%,-100%) translate('+((X+1)/2*cv.clientWidth).toFixed(1)+'px,'+((1-Y)/2*cv.clientHeight).toFixed(1)+'px)';e.hidden=false}for(const i in tagEl)if(!NET.P.has(+i))tagEl[i].hidden=true}
