// Friends: swap codes once, see who has the game open, and invite them with one tap.
// There is no server behind this. Phones find each other through the same free service as co-op,
// so a friend can only be reached while their game is open.
const FR={code:'',list:[],on:new Map(),peer:null,up:false,req:null,inv:null,reg:null,t:0};
const FA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',fid=c=>PRE+'f-'+c,fcl=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),fshow=c=>c.slice(0,4)+'-'+c.slice(4);
try{FR.code=fcl(localStorage.getItem('shift-fc'));FR.list=(JSON.parse(localStorage.getItem('shift-friends'))||[]).map(f=>({c:fcl(f.c),n:clean(f.n)})).filter(f=>f.c.length===8).slice(0,30)}catch{}
if(FR.code.length!==8){const a=new Uint32Array(8);crypto.getRandomValues(a);FR.code=[...a].map(v=>FA[v%FA.length]).join('')}
const frSave=()=>{try{localStorage.setItem('shift-fc',FR.code);localStorage.setItem('shift-friends',JSON.stringify(FR.list))}catch{}};
const isF=c=>FR.list.find(f=>f.c===c),fName=c=>isF(c)?.n||'Someone';
const fput=(c,m)=>{const o=FR.on.get(c);if(o?.open){try{o.send(m);return true}catch{}}return false};
function frWire(q,c){q.on('data',m=>{if(!m||typeof m!=='object')return;
 if(m.t==='hey'){const n=clean(m.n)||'Someone';if(isF(c)){isF(c).n=n;frSave();const nu=!FR.on.has(c);FR.on.set(c,q);if(!m.re)try{q.send({t:'hey',n:myName,re:1})}catch{}if(nu)frPing(n+' is online','You can play together now.');frDraw()}
  else if(FR.asked===c&&m.re){FR.asked='';FR.list.push({c,n});FR.on.set(c,q);frSave();frSay(n+' is your friend now.');frDraw()}
  else if(m.add&&!FR.req){FR.req={c,n,q};frPing(n+' wants to be friends','Open the game to answer.');frBar()}}
 else if(m.t==='yes'&&FR.asked===c){FR.asked='';FR.list=FR.list.filter(f=>f.c!==c);FR.list.push({c,n:clean(m.n)||'Friend'});FR.on.set(c,q);frSave();frSay(fName(c)+' is your friend now.');frDraw()}
 else if(m.t==='no'&&FR.asked===c){FR.asked='';frSay('They said not now.')}
 else if(m.t==='inv'&&isF(c)){const g=String(m.code||'').toUpperCase().replace(/[^A-Z]/g,'');if(g.length===5&&!(NET.on&&NET.code===g)){FR.inv={c,g,t:Date.now()};frPing(fName(c)+' wants to play','Tap to join their game.',g);frBar()}}
 else if(m.t==='bye'){FR.on.delete(c);frDraw()}});
 q.on('close',()=>{if(FR.on.get(c)===q){FR.on.delete(c);frDraw()}})}
const frOf=q=>{const p=PRE+'f-';return typeof q.peer==='string'&&q.peer.startsWith(p)?fcl(q.peer.slice(p.length)):''};
async function frUp(){if(FR.peer||FR.wait)return;FR.wait=1;try{await loadPeer();const p=mkPeer(fid(FR.code));FR.peer=p;p.on('open',()=>{FR.up=true;frLook();frDraw()});
 p.on('connection',q=>{const c=frOf(q);if(!c){try{q.close()}catch{}return}frWire(q,c)});
 p.on('disconnected',()=>{FR.up=false;frDraw();if(!document.hidden)setTimeout(()=>{try{if(FR.peer===p&&!p.destroyed)p.reconnect()}catch{}},2500)});
 p.on('error',e=>{if(e?.type==='peer-unavailable'){if(FR.asked&&String(e.message).includes(fid(FR.asked))){FR.asked='';frSay('That friend is not online right now, or the code is wrong. You both need the game open the first time.')}return}
  if(e?.type==='unavailable-id'||e?.type==='network'||e?.type==='server-error'||e?.type==='socket-error'){try{p.destroy()}catch{}if(FR.peer===p){FR.peer=null;FR.up=false;frDraw()}}})}catch{frSay('Friends need an internet connection.')}finally{FR.wait=0}}
function frCall(c,add){if(!FR.up)return;try{const q=FR.peer.connect(fid(c),{reliable:true});if(!q)return;q.on('open',()=>q.send({t:'hey',n:myName,add:add?1:0}));frWire(q,c)}catch{}}
function frLook(){if(FR.up)for(const f of FR.list)if(!FR.on.get(f.c)?.open)frCall(f.c)}
const frSay=s=>{$('fmsg').textContent=s};
function frAdd(){saveName();const c=fcl($('fin').value);if(c.length!==8){frSay('A friend code has 8 letters and numbers.');return}if(c===FR.code){frSay('That is your own code.');return}if(isF(c)){frSay('You are already friends.');return}frSave();FR.asked=c;frSay('Asking them…');const go=()=>{if(FR.up)frCall(c,1);else frSay('Still connecting. Try again in a moment.')};if(FR.up)go();else{frUp();setTimeout(go,3500)}setTimeout(()=>{if(FR.asked===c){FR.asked='';frSay('No answer yet. Ask them to open the game, then try again.')}},25000)}
async function frInvite(c){saveName();if(!NET.on){await hostGame();for(let i=0;i<60&&!NET.on;i++)await new Promise(r=>setTimeout(r,200))}if(!NET.on||!NET.host&&!NET.code)return;frSay(fput(c,{t:'inv',code:NET.code})?'Invite sent to '+fName(c)+'.':fName(c)+' just went offline.');frDraw()}
async function frText(c){if(!NET.on){await hostGame();for(let i=0;i<60&&!NET.on;i++)await new Promise(r=>setTimeout(r,200))}const u=location.href.split(/[?#]/)[0]+'?code='+NET.code;try{if(navigator.share)await navigator.share({title:'Lou’s Fun Barn',text:'Play Lou’s Fun Barn with me. Code '+NET.code,url:u});else{await navigator.clipboard.writeText(u);frSay('Link copied. Send it to '+fName(c)+'.')}}catch{}}
function frDraw(){const l=$('flist');if(!l)return;$('fcode').textContent=fshow(FR.code);l.replaceChildren(...FR.list.map(f=>{const on=!!FR.on.get(f.c)?.open,r=document.createElement('div');r.className='fr';const s=document.createElement('span');s.textContent=(on?'● ':'○ ')+f.n;s.style.color=on?'#9fe08a':'';const b=document.createElement('button');b.className='alt';b.textContent=on?'Invite':'Text a link';b.onclick=()=>on?frInvite(f.c):frText(f.c);const x=document.createElement('button');x.className='fx';x.textContent='Remove';x.setAttribute('aria-label','Remove '+f.n);x.onclick=()=>{if(x.dataset.s){fput(f.c,{t:'bye'});FR.on.get(f.c)?.close?.();FR.on.delete(f.c);FR.list=FR.list.filter(q=>q!==f);frSave();frDraw()}else{x.dataset.s=1;x.textContent='Sure?'}};r.append(s,b,x);return r}));
$('fnone').hidden=!!FR.list.length;const N=window.Notification;$('fnot').hidden=!N||N.permission!=='default';$('fnt').textContent=!N?'Notifications need the game added to your Home Screen.':N.permission==='granted'?'Notifications are on. They reach you while the game is open or just behind another app. A closed game can’t be reached, so text a link then.':N.permission==='denied'?'Notifications are blocked. You can allow them in your phone’s settings.':'Get a notification when a friend comes online or invites you.'}
// a banner in the game, and a real notification when the game is not the thing on screen
function frPing(t,b,code){try{S0.ding()}catch{}if(document.hidden&&window.Notification?.permission==='granted'){const o={body:b,icon:'icons/icon-192.png',tag:'lou-'+(code?'inv':'fr'),data:{code:code||''}};if(FR.reg)FR.reg.showNotification(t,o).catch(()=>{});else try{new Notification(t,o)}catch{}}else if(!code&&!FR.req){$('fbt').textContent=t+'.';$('fby').hidden=true;$('fbn').hidden=true;$('fbar').hidden=false;clearTimeout(FR.bt);FR.bt=setTimeout(()=>frBar(),4500)}}
function frBar(){const b=$('fbar');clearTimeout(FR.bt);if(FR.inv&&Date.now()-FR.inv.t>120000)FR.inv=null;const i=FR.inv,r=FR.req;b.hidden=!i&&!r;if(b.hidden)return;$('fby').hidden=$('fbn').hidden=false;$('fbt').textContent=i?fName(i.c)+' wants to play with you.':r.n+' wants to be friends.';$('fby').textContent=i?'Join':'Accept';$('fbn').textContent='Not now'}
function frJoin(code){FR.inv=null;frBar();if(document.pointerLockElement)document.exitPointerLock();const go=()=>{show('lob');lobby();$('lin').value=code;joinGame()};if(NET.on)leave();if(G.mode==='title')go();else{ac?.resume();G.mode='load';$('fade').style.opacity=1;setTimeout(()=>{title();go()},600)}}
$('fby').onclick=()=>{if(FR.inv)frJoin(FR.inv.g);else if(FR.req){const r=FR.req;FR.req=null;if(!isF(r.c))FR.list.push({c:r.c,n:r.n});FR.on.set(r.c,r.q);frSave();try{r.q.send({t:'yes',n:myName})}catch{}frBar();frDraw()}};
$('fbn').onclick=()=>{if(FR.inv)FR.inv=null;else if(FR.req){try{FR.req.q.send({t:'no'})}catch{}FR.req=null}frBar()};
$('fadd').onclick=frAdd;$('fin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')frAdd()};
$('fshare').onclick=async()=>{frSave();const t='Add me in Lou’s Fun Barn. My friend code is '+fshow(FR.code);try{if(navigator.share)await navigator.share({title:'Lou’s Fun Barn',text:t,url:location.href.split(/[?#]/)[0]});else{await navigator.clipboard.writeText(t);frSay('Copied.')}}catch{}};
$('fnot').onclick=async()=>{try{const p=await Notification.requestPermission();if(p==='granted')await frSW()}catch{}frDraw()};
async function frSW(){try{if('serviceWorker'in navigator){FR.reg=await navigator.serviceWorker.register('sw.js');navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.t==='join'&&/^[A-Z]{5}$/.test(e.data.code||''))frJoin(e.data.code)})}}catch{}}
if(window.Notification?.permission==='granted')frSW();
$('co').addEventListener('click',()=>{frSave();frUp();frLook();frDraw()});
// only people who already have friends connect by themselves
if(FR.list.length)setTimeout(frUp,1800);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(FR.list.length||FR.peer)){if(FR.peer&&FR.peer.disconnected&&!FR.peer.destroyed)try{FR.peer.reconnect()}catch{}else if(!FR.peer)frUp();frBar();setTimeout(frLook,1500)}});
setInterval(()=>{if(!document.hidden&&FR.up&&(G.mode==='title'||NET.on&&NET.host))frLook();if(!FR.peer&&FR.list.length&&!document.hidden)frUp()},30000);
addEventListener('pagehide',()=>{for(const c of FR.on.keys())fput(c,{t:'bye'})});
frDraw();
