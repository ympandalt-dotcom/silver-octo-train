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
function setP(id,a){const o=NET.P.get(id)||{id,x:num(a[0]),z:num(a[1]),ph:0};if(o.nx==null){o.x=num(a[0]);o.z=num(a[1])}Object.assign(o,{nx:num(a[0]),nz:num(a[1]),y:num(a[2],0,5),nyaw:num(a[3],-1e5,1e5),pi:num(a[4],-2,2),st:num(a[5],0,2)|0,torch:!!a[6],duck:!!a[7],crawl:!!a[8],noise:num(a[9],0,20),hf:num(a[10],.1,1.4)});if(o.yaw==null)o.yaw=o.nyaw;NET.P.set(id,o)}
const pack=()=>[r2(G.x),r2(G.z),r2(clamp(G.y+(G.jy||0)+(G.fy||0),0,5)),r2(G.yaw),r2(G.pi),G.down||G.mode==='die'?1:G.inv>0?2:0,G.torch?1:0,G.duck?1:0,G.crawl?1:0,r2(G.noise||0),r2(G.hf||.6)];
function fromClient(c,m){if(!m||typeof m!=='object')return;const id=c.pid;
if(m.t==='p'&&Array.isArray(m.a)&&m.sd===NET.sd)setP(id,m.a);
else if(m.t==='use'&&m.sd===NET.sd&&live()){const o=m.k==='b'?L.brk[m.i|0]:m.k==='l'?L.lift:m.k==='x'?L.exit:null;if(o&&!o.on)act({t:m.k,o})}
else if(m.t==='go'&&live()){if(m.k===NEXT[G.k]&&!G.ending||(G.k===2&&m.e)||(G.k===0&&G.ending&&m.k===4)||(G.k===4&&m.k===16)||(G.k===16&&m.k===18)||(G.k===18&&m.k===20)||(G.k===20&&(m.k===18||m.k===22))){if(G.k===1)G.pwr=done();enter(m.e?0:G.ending&&G.k===0?4:m.k>=16?m.k:NEXT[G.k],!!m.e)}}
else if(m.t==='nm'){NET.names[id]=clean(m.n);whoAll();lobby();snd(nick(id)+' joined')}
else if(m.t==='up')raise(num(m.id,0,3)|0);
else if(m.t==='dr'&&L&&L.doors&&m.sd===NET.sd){setDoor(num(m.i,0,400)|0,m.o?1:0);cast(m,c)}
else if(m.t==='hm'&&L&&L.k===18&&m.sd===NET.sd){if(m.a)hmMad(id);else hmCalm();cast({t:'hm',a:m.a?1:0,id,sd:NET.sd},c)}
else if(m.t==='lt'&&m.sd===NET.sd){ltEvent(num(m.n,0,3)|0);cast(m,c)}
else if(m.t==='tp'&&L){L.tape.push([num(m.a?.[0]),num(m.a?.[1]),num(m.a?.[2])]);if(L.tape.length>60)L.tape.shift();cast(m,c)}}
function raise(id){if(id===NET.id)getUp();else if(NET.host){const c=NET.conns.find(c=>c.pid===id);if(c)put(c,{t:'up'})}else cast({t:'up',id})}
function getUp(){if(G.down){G.down=0;G.inv=4;cap('Move.',2);snd('someone pulls you up')}}
const EF=['on','x','z','yaw','mode','fold','lamp','open','tilt','base'];
function snap(){return{t:'s',sd:NET.sd,E:EF.map(k=>typeof E[k]==='number'?r2(E[k]):E[k]??0),b:L.brk.map(b=>b.on?1:0),l:L.lift?r2(L.lift.open):0,p:[[0,...pack()],...[...NET.P.values()].filter(p=>p.nx!=null).map(p=>[p.id,r2(p.nx),r2(p.nz),r2(p.y),r2(p.nyaw),r2(p.pi),p.st,p.torch?1:0,p.duck?1:0,p.crawl?1:0,0,.6])]}}
function pull(o,F,a){F.forEach((k,i)=>{if(k==='mode')o.mode=String(a[i]).slice(0,8);else if(k==='on'){if(a[i]&&!o.on){o.x=num(a[1]);o.z=num(a[2]);o.yaw=num(a[3],-1e5,1e5);o.ph=0}o.on=!!a[i]}else if(k==='x')o.nx=num(a[i]);else if(k==='z')o.nz=num(a[i]);else if(k==='yaw')o.nyaw=num(a[i],-1e5,1e5);else o[k]=num(a[i],-3,3)})}
function fromHost(m){if(!m||typeof m!=='object')return;NET.last=performance.now();
if(m.t==='s'){if(m.sd!==NET.sd||!live()&&G.mode!=='die')return;if((mz()||L.k===20)&&G.mode!=='die')pull(E,EF,m.E||[]);let ch=0;L.brk.forEach((b,i)=>{const o=m.b?.[i]?1:0;if(o!==b.on){b.on=o;ch=1}});if(L.lift&&m.l>0&&!L.lift.open){L.lift.open=num(m.l,0,1);if(L.door)for(const i of L.door.i)L.T[i]=0;ch=1}if(ch)goal();
 const ids=new Set();for(const a of m.p||[])if(a[0]!==NET.id&&a[0]>=0&&a[0]<4){ids.add(a[0]);setP(a[0],a.slice(1))}for(const k of NET.P.keys())if(!ids.has(k))NET.P.delete(k)}
else if(m.t==='go'){NET.sd=0;const kp=Array.isArray(m.keep)?m.keep.map(v=>v?1:0):null;if(m.k===0&&!m.e||G.mode==='title'){G.time=0;G.deaths=0;Vf.a=0}G.down=0;G.pwr=num(m.pw,0,4)|0;G.ms=num(m.ms,0,2e9);enter(num(m.k,0,22)|0,!!m.e,kp,num(m.sd,1,2e9))}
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

// people: players in work vests, and the police, medic and reporter outside
const SKIN=[[.74,.53,.41],[.5,.33,.23],[.82,.62,.5],[.62,.43,.31]],HAIR=[[.16,.1,.06],[.07,.05,.05],[.45,.3,.15],[.3,.17,.09]];
function person(p,fake){const dn=p.st===1,T=dn?xf(p.x,.16,p.z,p.yaw,PI/2-.08):xf(p.x,p.y!=null&&!p.duck&&!p.crawl&&p.nx!=null?(abs(p.y-1.62)<.04?0:p.y-1.62):0,p.z,p.yaw),ro=p.role||'crew',id=p.id|0,c=COL[id%4],lo=dn?1:p.crawl?.5:p.duck?.64:1,ph=(p.ph||0)*PI,t=G.t+id*1.7,skin=fake?[.5,.42,.36]:SKIN[id%4],hair=HAIR[id%4];
const cop=ro==='cop',med=ro==='med',prs=ro==='press',sh=cop?[.12,.17,.3]:med?[.78,.8,.8]:prs?[.42,.34,.26]:[.27,.31,.36],pn=cop?[.1,.12,.18]:med?[.13,.2,.24]:prs?[.2,.23,.32]:[.2,.23,.28],bt=[.07,.065,.06];
const h=.93*lo,U=mul(T,xf(0,h,lo<1?.1:0,0,-(1-lo)*.95)),P=(x,y,z)=>ap(T,x,y,z),B=(x,y,z)=>ap(U,x,y,z),br=1+.012*sin(t*1.6);
// legs, bending at the knee
for(const s of[-1,1]){const a=dn?.12*s:sin(ph+(s>0?PI:0)),lf=dn?0:max(0,cos(ph+(s>0?PI:0)))*.1*(p.mvg?1:.25),fz=dn?0:-a*.27*(p.mvg??1),hp=[.092*s,h-.03,lo<1?.1:0],an=[.105*s,.09+lf,fz],dx=hypot(an[1]-hp[1],an[2]-hp[2]),kf=sqrt(max(.0009,.2-dx*dx/4)),kn=[.12*s,(hp[1]+an[1])/2,(hp[2]+an[2])/2-kf],m=(a1,b1,u)=>P(...lp3(a1,b1,u));
 hose([P(...hp),m(hp,kn,.35),m(hp,kn,.75),P(...kn),m(kn,an,.3),m(kn,an,.7),P(...an)],[.093,.086,.069,.062,.064,.052,.047],11,pn,11);
 const F0=mul(T,xf(an[0],an[1]-.09,an[2],s*-.1,-lf*1.4));rb(F0,0,.018,-.045,.098,.034,.285,.015,[.03,.03,.03],3);loft(mul(F0,xf(0,0,0)),[[.03,.046,.07,-.01],[.09,.045,.06,.012],[.15,.05,.055,.02],[.19,.054,.056,.02]],10,bt,3);ell(F0,0,.045,-.1,.046,.042,.088,bt,3,12,7);for(let i=0;i<3;i++)limb(ap(F0,-.024,.088-i*.012,-.055-i*.022),ap(F0,.024,.088-i*.012,-.055-i*.022),.007,[.3,.29,.27])}
// hips, belt, torso
loft(U,[[-.12,.1,.085],[-.07,.158,.112],[0,.158,.112],[.035,.152,.107]],14,pn,11);loft(U,[[-.012,.163,.117],[.034,.158,.113]],14,[.06,.055,.05],3);rb(U,0,.011,-.118,.05,.04,.012,.005,[.6,.55,.4],3);
loft(U,[[.02,.153,.108],[.1,.148*br,.107*br],[.2,.16*br,.114*br,-.004],[.32,.182*br,.122*br,-.004],[.41,.19,.116],[.47,.172,.098,.006],[.515,.115,.078,.01],[.54,.066,.062,.008]],18,sh,11);
for(let i=0;i<5;i++)ell(U,0,.08+i*.085,-.112-.008*sin(i*.8),.007,.007,.004,[.8,.78,.7],3,6,4);for(const s of[-1,1]){rb(mul(U,xf(s*.038,.523,-.062,0,.35,s*.5)),0,0,0,.062,.034,.012,.005,shade(sh,1.25),8);rb(U,s*.09,.335,-.117,.072,.075,.012,.005,shade(sh,.88),8);rb(U,s*.09,.37,-.121,.074,.02,.012,.004,shade(sh,1.1),8)}
if(ro==='crew'){const v=shade(c,1.05);loft(U,[[.045,.162,.117],[.2,.17*br,.123*br,-.004],[.32,.192*br,.131*br,-.004],[.4,.196,.124],[.445,.182,.11,.006]],18,v,11);for(const y of[.12,.27])loft(U,[[y,.171+(y-.12)*.09,.126+(y-.12)*.06,-.003],[y+.03,.174+(y-.12)*.09,.128+(y-.12)*.06,-.003]],18,[.86,.87,.78],3);limb(B(0,.05,-.132),B(0,.44,-.122),.01,[.15,.15,.15]);rb(U,.1,.37,-.134,.075,.032,.008,.003,[.92,.9,.82],3)}
if(cop){for(const s of[-1,1])rb(U,s*.15,-.01,-.055+(s>0?0:.02),.05,.09,.06,.012,[.05,.05,.05],3);rb(U,-.17,-.05,.01,.04,.15,.07,.012,[.05,.045,.045],3);rb(U,-.172,.035,.015,.03,.05,.045,.01,[.1,.1,.1],3);const bg=mul(U,xf(.09,.42,-.119));for(let i=0;i<6;i++){const q=i/6*6.283;spike(ap(bg,0,0,-.004),ap(bg,cos(q)*.026,sin(q)*.026,-.004),.01,[.9,.75,.3])}rb(U,-.12,.455,-.085,.036,.06,.026,.008,[.05,.05,.055],3);limb(B(-.12,.43,-.09),B(-.14,.2,-.105),.007,[.05,.05,.05]);loft(U,[[.055,.168,.128],[.2,.176,.136,-.004],[.33,.194,.143,-.004],[.395,.19,.13]],18,[.07,.09,.14],11);sign(mul(U,xf(0,.3,.152,PI)),.24,.06,'pol');sign(mul(U,xf(-.075,.35,-.15)),.1,.026,'pol')}
if(med){for(const y of[.1,.3])loft(U,[[y,.172+(y-.1)*.08,.125],[y+.03,.175+(y-.1)*.08,.127]],18,[.95,.55,.12],3);rb(U,.09,.4,-.12,.05,.016,.01,.003,[.8,.1,.1],3);rb(U,.09,.4,-.121,.016,.05,.01,.003,[.8,.1,.1],3)}
if(prs){loft(U,[[.03,.166,.121],[.3,.192,.13,-.004],[.43,.188,.115]],18,[.33,.25,.18],11);limb(B(0,.03,-.128),B(0,.5,-.09),.05,[.75,.72,.66],.012);const K=mul(U,xf(.02,.24,-.17));rb(K,0,0,0,.12,.08,.06,.012,[.08,.08,.085],3);tube(mul(K,xf(0,0,-.05,0,-PI/2)),.032,.034,-.03,.03,14,[.12,.12,.12]);disc(mul(K,xf(0,0,-.05,0,-PI/2)),.028,.031,14,[.2,.25,.35],3);limb(B(-.08,.5,-.02),ap(K,-.06,.02,0),.012,[.1,.08,.06],.004);limb(B(.08,.5,-.02),ap(K,.06,.02,0),.012,[.1,.08,.06],.004)}
// arms and hands
const torch=ro==='crew'&&!dn;for(const s of[-1,1]){const a=dn?0:sin(ph+(s>0?0:PI))*(p.mvg??1),S0=[.19*s,.445,.006];let E0=[.245*s,.19,.035+a*.07],W=[.225*s,-.05,-.03+a*.17];if(torch&&s>0){E0=[.25,.2,.03];W=[.17,.27,-.225]}else if(cop&&s<0&&id%2===0){E0=[-.27,.25,-.03];W=[-.15,.43,-.14]}else if(cop){E0=[.29*s,.21,.06];W=[.175*s,.03,-.06]}else if(prs){E0=[.23*s,.19,-.02];W=[.085*s,.24,-.2]}else if(med&&s>0){E0=[.26,.23,-.06];W=[.2,.4+.04*sin(t*3),-.24]}
 const m=(a1,b1,u)=>B(...lp3(a1,b1,u));ell(U,.183*s,.438,.006,.07,.073,.07,sh,11,12,9);hose([B(.14*s,.46,.006),B(...S0),m(S0,E0,.45),B(...E0),m(E0,W,.35),m(E0,W,.8),B(...W)],[.055,.066,.054,.047,.048,.037,.035],11,sh,11);if(cop||med)rb(mul(U,xf(.236*s,.36,.01)),0,0,0,.02,.06,.05,.008,cop?[.75,.65,.3]:[.8,.1,.1],3);
 const d=nm(sub(B(...W),B(...E0))),Wp=B(...W),up=nm(cr(d,U.r)),sd=nm(cr(up,d)),H=(f,l,u)=>[Wp[0]+d[0]*f+sd[0]*l+up[0]*u,Wp[1]+d[1]*f+sd[1]*l+up[1]*u,Wp[2]+d[2]*f+sd[2]*l+up[2]*u],gl0=med?[.45,.6,.8]:skin;
 hose([H(-.01,0,0),H(.03,0,0),H(.075,0,0)],[.027,.036,.03],9,gl0,10);const grip=torch&&s>0||prs?1:.35;for(let i=0;i<4;i++){const l=(i-1.5)*.0165,b=.03*grip;hose([H(.07,l,0),H(.105,l,-b*.6),H(.128-.03*grip,l,-b*1.7),H(.138-.06*grip,l,-b*2.2)],[.0105,.0098,.0088,.006],6,gl0,10)}hose([H(.02,-.028*s,-.004),H(.055,-.048*s,-.014),H(.085,-.04*s,-.022)],[.013,.0115,.007],6,gl0,10);
 if(torch&&s>0){const z=xf(0,0,0),K={r:sd,u:d,b:up,t:H(.06,0,-.022)};tube(K,.019,.019,-.07,.09,12,[.07,.07,.075]);tube(K,.02,.034,.09,.135,14,[.07,.07,.075]);const on=p.torch&&!fake;disc(K,.031,.136,14,on?[1,.97,.86]:[.25,.25,.25],on?4:3);p.lx=H(.23,0,-.022)}}
// head
const N=mul(U,xf(0,.52,.006,0,(1-lo)*.95*.8));hose([ap(N,0,-.01,0),ap(N,0,.06,-.004),ap(N,0,.11,-.008)],[.054,.049,.052],11,skin,10);
const Q=mul(N,xf(0,.2,-.018,(ro!=='crew'?.12*sin(t*.5):0),dn?.35:clamp(p.pi||0,-.6,.6),fake?.6:.02*sin(t*.9)));
ell(Q,0,.018,.008,.079,.1,.097,skin,10,18,12);ell(Q,0,-.045,-.022,.06,.062,.068,skin,10,16,9);ell(Q,0,-.09,-.055,.027,.02,.026,skin,10,10,6);
hose([ap(Q,0,.025,-.085),ap(Q,0,-.003,-.099),ap(Q,0,-.021,-.106)],[.009,.0115,.0125],8,skin,10);for(const s of[-1,1]){ell(Q,s*.0115,-.023,-.098,.0085,.0072,.0095,shade(skin,.92),10,8,5);ell(Q,s*.0795,-.006,.012,.011,.027,.018,shade(skin,.93),10,8,6);ell(Q,s*.041,-.026,-.054,.022,.019,.0165,shade(skin,1.03),10,10,6);
 if(fake)ell(Q,s*.031,.016,-.082,.017,.02,.012,[.01,.005,.005],3,10,6);else{const bl=sin(t*1.1+id)>.985?1:0;ell(Q,s*.031,.014,-.0775,.0165,.0115,.0125,[.93,.91,.88],3,12,8);ell(Q,s*.031,.0135,-.0875,.0075,.0075,.0038,[[.28,.17,.08],[.12,.08,.05],[.25,.42,.55],[.3,.36,.18]][id%4],3,10,6);ell(Q,s*.031,.0135,-.0903,.0036,.0036,.002,[.01,.01,.01],3,6,4);ell(Q,s*.031,.0155,-.0775,.0182,.0135,.0142,shade(skin,.9),10,12,5,bl?.2:.64,1);ell(Q,s*.031,.0125,-.0775,.0176,.0128,.0136,shade(skin,.95),10,12,3,0,.26);hose([ap(Q,s*.013,.0375,-.0875),ap(Q,s*.032,.0435,-.085),ap(Q,s*.052,.0355,-.073)],[.0035,.0048,.002],5,hair,8)}}
if(fake)ell(Q,0,-.056,-.078,.022,.034,.018,[.01,0,0],3,10,6);else{const tk=ro!=='crew'&&p.talk?.004+.006*abs(sin(t*9)):0;hose([ap(Q,-.024,-.0495,-.0775),ap(Q,-.009,-.0475,-.0885),ap(Q,.009,-.0475,-.0885),ap(Q,.024,-.0495,-.0775)],[.002,.0048,.0048,.002],6,[skin[0]*.86,skin[1]*.62,skin[2]*.6],8);hose([ap(Q,-.022,-.0535-tk,-.077),ap(Q,0,-.0565-tk,-.0875),ap(Q,.022,-.0535-tk,-.077)],[.002,.0058,.002],6,[skin[0]*.9,skin[1]*.68,skin[2]*.66],8);limb(ap(Q,-.02,-.0515-tk*.5,-.0815),ap(Q,.02,-.0515-tk*.5,-.0815),.002+tk*1.4,[.12,.04,.04],.006)}
ell(Q,0,.024,.022,.084,.104,.095,hair,8,16,8,.42,1);if(id%4===2||med)ell(Q,0,-.03,.06,.07,.09,.055,hair,8,12,8);if(id%4===1&&cop)ell(Q,0,-.034,-.083,.03,.0065,.012,hair,8,10,5);
if(cop){loft(Q,[[.068,.09,.107,.004],[.1,.093,.11,.004]],18,[.05,.06,.09],3);loft(Q,[[.1,.094,.111,.004],[.135,.122,.138,.006],[.15,.118,.134,.008],[.158,.03,.04,.008]],20,[.11,.15,.26],11);const V0=mul(Q,xf(0,.074,-.105,0,-.42));ell(V0,0,0,-.012,.082,.007,.05,[.02,.02,.025],3,14,5);ell(Q,0,.115,-.119,.017,.02,.008,[.92,.77,.32],3,10,6)}
else if(ro==='crew'){loft(Q,[[.052,.09,.106,.006],[.09,.09,.106,.006],[.125,.072,.086,.008],[.142,.04,.048,.01],[.147,.008,.01,.01]],18,c);ell(Q,0,.148,.01,.01,.006,.01,shade(c,.7),8,8,4);const V0=mul(Q,xf(0,.06,-.105,0,-.16));ell(V0,0,0,-.022,.07,.0075,.066,shade(c,.82),8,14,5);rb(Q,0,.088,-.1,.05,.026,.012,.004,[.92,.9,.82],3)}}

// names over your friends' heads
const tagEl={};let tagV=null;
function tags(D,px,py,ex,ey,ez){const box=$('tags'),on=NET.on&&live(),v=[];for(const p of NET.P.values()){let e=tagEl[p.id];if(!e){e=tagEl[p.id]=document.createElement('span');box.append(e)}e.hidden=true;if(!on||p.nx==null)continue;const y=p.st===1?.75:p.crawl?.85:p.duck?1.45:1.98,d=[p.x-ex,y-ey,p.z-ez],w=-(d[0]*D.b[0]+d[1]*D.b[1]+d[2]*D.b[2]),dist=hypot(d[0],d[2]);if(w<.4||dist>20||!los(p.x,p.z,G.x,G.z,0,1))continue;const X=(d[0]*D.r[0]+d[1]*D.r[1]+d[2]*D.r[2])*px/w,Y=(d[0]*D.u[0]+d[1]*D.u[1]+d[2]*D.u[2])*py/w;if(abs(X)>1.1||abs(Y)>1.1)continue;const n=nick(p.id)+(p.st===1?' (down)':'');if(e.textContent!==n)e.textContent=n;e.style.color=['#ff8d7c','#8fb8ff','#8fe0a0','#fff6df'][p.id];e.style.opacity=clamp(1.25-dist/18,.25,1);e.style.transform='translate(-50%,-100%) translate('+((X+1)/2*cv.clientWidth).toFixed(1)+'px,'+((1-Y)/2*cv.clientHeight).toFixed(1)+'px)';e.hidden=false}for(const i in tagEl)if(!NET.P.has(+i))tagEl[i].hidden=true}
