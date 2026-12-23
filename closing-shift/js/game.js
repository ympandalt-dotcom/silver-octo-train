/* ---------- audio ---------- */
let ten=null,ac=null,mas,hum,drone,nb;const opt={k:.8,f:matchMedia('(prefers-reduced-motion:reduce)').matches,c:true,s:1,v:.8};
try{Object.assign(opt,JSON.parse(localStorage.getItem('shift-opt')||'{}'))}catch{}
function audio(){try{navigator.audioSession.type='playback'}catch{}if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
mas=ac.createGain();mas.gain.value=opt.v;const cp=ac.createDynamicsCompressor();mas.connect(cp);cp.connect(ac.destination);
nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;
hum=ac.createGain();hum.gain.value=0;hum.connect(mas);for(const[f,g,t]of[[120,.05,'sawtooth'],[240,.03,'square'],[361,.012,'sawtooth'],[7100,.0015,'sine']]){const o=ac.createOscillator(),k=ac.createGain(),b=ac.createBiquadFilter();o.type=t;o.frequency.value=f;k.gain.value=g;b.type='lowpass';b.frequency.value=f>1e3?9e3:900;o.connect(b);b.connect(k);k.connect(hum);o.start()}
const loop=(f,q,type,g)=>{const n=ac.createBufferSource(),b=ac.createBiquadFilter(),k=ac.createGain();n.buffer=nb;n.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;k.gain.value=g;n.connect(b);b.connect(k);k.connect(mas);n.start();return k};drone=loop(130,1,'lowpass',.12);
ten=ac.createGain();ten.gain.value=0;ten.connect(mas);for(const f of[55,58.3,77.8,82.4,155.6]){const o=ac.createOscillator(),l=ac.createOscillator(),k=ac.createGain();o.type='sawtooth';o.frequency.value=f;l.frequency.value=.05+random()*.12;k.gain.value=f*.012;l.connect(k);k.connect(o.frequency);const b=ac.createBiquadFilter();b.type='lowpass';b.frequency.value=420;o.connect(b);b.connect(ten);o.start();l.start()}
ac.resume()}
function out(x,z){if(x==null)return[mas,1];const dx=x-G.x,dz=z-G.z,d=hypot(dx,dz)||1,p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain(),l=ac.createBiquadFilter();if(p.pan)p.pan.value=clamp((dx*cos(G.yaw)+dz*sin(G.yaw))/d,-1,1)*.85;l.type='lowpass';l.frequency.value=los(x,z,G.x,G.z,0,1)?7000:900;l.connect(p);p.connect(mas);return[l,1/(1+d*.16)]}
function nz(o,g,f,dur,vol,type='bandpass',q=1,when=0,f2){if(!ac)return;const t=ac.currentTime+when,s=ac.createBufferSource(),b=ac.createBiquadFilter(),k=ac.createGain();s.buffer=nb;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);b.Q.value=q;k.gain.setValueAtTime(max(.0005,vol*g),t);k.gain.exponentialRampToValueAtTime(.0004,t+dur);s.connect(b);b.connect(k);k.connect(o);s.start(t,random());s.stop(t+dur)}
function tn(o,g,f,dur,vol,type='sine',when=0,f2){if(!ac)return;const t=ac.currentTime+when,s=ac.createOscillator(),k=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+dur);k.gain.setValueAtTime(max(.0005,vol*g),t);k.gain.exponentialRampToValueAtTime(.0004,t+dur);s.connect(k);k.connect(o);s.start(t);s.stop(t+dur)}
const A3=f=>(x,z,v=1)=>{if(ac){const[o,g]=out(x,z);f(o,g*v)}};
const S0={
step(r,hard){if(ac){nz(mas,1,r?420:300,.13,r?.5:.24,'lowpass');if(hard)nz(mas,1,1700,.05,r?.22:.1,'bandpass',2)}},
crawl(){if(ac){nz(mas,1,520,.28,.2,'bandpass',1.5,0,260);nz(mas,1,140,.12,.4,'lowpass',1,.05)}},
creak:A3((o,g)=>{for(let i=0;i<5;i++)nz(o,g,500+random()*900,.05+random()*.05,1.6,'bandpass',14,i*(.05+random()*.05))}),
squeak:A3((o,g)=>{tn(o,g,900+random()*200,.11,.35,'triangle',0,1500);tn(o,g,1300,.09,.25,'triangle',.1,760);nz(o,g,180,.12,2.4,'lowpass')}),
thump:A3((o,g)=>{tn(o,g,85,.3,2.2,'sine',0,38);nz(o,g,300,.12,2,'lowpass')}),
click:A3((o,g)=>{nz(o,g,3000,.03,2,'bandpass',3);nz(o,g,1900,.04,2,'bandpass',3,.09)}),
zip:A3((o,g)=>{for(let i=0;i<16;i++)nz(o,g,900+i*140,.03,1.6,'bandpass',8,i*.045);nz(o,g,420,.8,1.4,'bandpass',2,.3,1100)}),
clunk:A3((o,g)=>{nz(o,g,500,.2,3,'lowpass');tn(o,g,95,.5,1.5,'square',0,45);tn(o,g,120,2.4,.25,'sawtooth',.2)}),
key:A3((o,g)=>{for(let i=0;i<4;i++)tn(o,g,2400+random()*1800,.2,.25,'triangle',i*.05)}),
// Lou's own little shop jingle, sagging as if the tape is dying
jingle:A3((o,g)=>{[392,523,494,440,587,554,392].forEach((f,i)=>{const w=i*.34+i*i*.012,k=1-i*.018;tn(o,g,f*k,.5,.3,'triangle',w,f*k*.985);tn(o,g,f*k*2.01,.3,.08,'sine',w)})}),
buzz:A3((o,g)=>tn(o,g*g,100,.5,.55,'sawtooth')),
ding:A3((o,g)=>{tn(o,g,1318,1.6,.6);tn(o,g,1046,1.8,.5,'sine',.35)}),
beat(v){if(ac){tn(mas,1,58,.14,v,'sine',0,38);tn(mas,1,52,.16,v*.7,'sine',.2,34)}},
sting(){if(ac){for(const f of[311,329,466,494])tn(mas,1,f,2.6,.1,'sawtooth',0,f*.94);nz(mas,1,200,2,.5,'lowpass')}},
scream(){if(!ac)return;for(const f of[620,655,880,931,1240])tn(mas,1,f,1.7,.3,'sawtooth',0,f*.45);nz(mas,1,2400,1.6,1.8,'bandpass',.7,0,700);tn(mas,1,70,1.6,1,'square',0,30)},
warp(){if(ac){nz(mas,1,200,2.2,1.4,'bandpass',2,0,2600);tn(mas,1,60,2.4,.7,'sine',0,240)}},
breath(v){if(ac){nz(mas,1,1100,.42,v*.5,'bandpass',1.6,0,1700);nz(mas,1,800,.55,v*.4,'bandpass',1.4,.52,420)}},
whisper:A3((o,g)=>{for(let i=0;i<7;i++)nz(o,g,1500+random()*2600,.1+random()*.12,1.3,'bandpass',5,i*.15+random()*.05)}),
// Lou calling you back: a sob, then a screech, both built from bent tones
sob:A3((o,g)=>{for(let i=0;i<4;i++){const f=430-i*34+random()*20,w=i*.3;tn(o,g,f,.26,.42,'sawtooth',w,f*.66);tn(o,g,f*2.02,.22,.16,'triangle',w,f*1.3);nz(o,g,1200,.14,.7,'bandpass',2,w+.2,1900)}tn(o,g,330,1.1,.4,'sawtooth',1.25,150)}),
screech:A3((o,g)=>{for(const f of[790,838,1190,1580]){tn(o,g,f*.6,.35,.35,'sawtooth',0,f*1.5);tn(o,g,f*1.5,1.3,.42,'sawtooth',.33,f*.42)}nz(o,g,2600,1.5,2,'bandpass',1.2,.1,800)}),
shot(){if(ac){nz(mas,1,1800,.16,3,'lowpass',.7,0,260);nz(mas,1,3800,.05,1.8,'highpass');tn(mas,1,150,.22,1.5,'triangle',0,36);nz(mas,1,500,.9,.5,'lowpass',1,.06,120)}},
pop:A3((o,g)=>{nz(o,g,700,.16,2.4,'lowpass',1,0,200);tn(o,g,520,.18,.5,'triangle',0,170)}),
giggle:A3((o,g)=>{for(let i=0;i<7;i++)tn(o,g,820+(i%2)*190-i*22,.11,.42,'triangle',i*.13,700+(i%3)*120)}),
toy:A3((o,g)=>{[784,659,880,784,1047,698].forEach((f,i)=>tn(o,g,f*(1-i*.012),.35,.35,'triangle',i*.2,f*.97))}),
meow:A3((o,g)=>{tn(o,g,620,.16,.4,'sawtooth',0,980);tn(o,g,980,.4,.42,'sawtooth',.14,520);nz(o,g,1800,.3,.3,'bandpass',4,.1,1100)}),
purr:A3((o,g)=>{for(let i=0;i<12;i++)nz(o,g,95+(i%2)*30,.05,2.6,'bandpass',2,i*.042)}),
bird:A3((o,g)=>{const n=2+floor(random()*4),f=2600+random()*1600;for(let i=0;i<n;i++)tn(o,g,f*(1+random()*.2),.09,.2,'sine',i*.13,f*(.75+random()*.5))}),
shot2:A3((o,g)=>{nz(o,g,1600,.15,2.2,'lowpass',.7,0,260);tn(o,g,140,.2,1,'triangle',0,40)}),
hiss:A3((o,g)=>{nz(o,g,3800,.7,1.9,'highpass',.8,0,5200);nz(o,g,1500,.55,1.1,'bandpass',1.6,.03,2600);tn(o,g,310,.4,.25,'sawtooth',0,520)}),
beep(){if(ac)tn(mas,1,1480,.09,.22,'square')},
boom(){if(ac){nz(mas,1,900,3.4,4,'lowpass',.7,0,50);tn(mas,1,70,3,2.4,'sine',0,22);nz(mas,1,2600,.5,2,'bandpass',.6);tn(mas,1,2900,4,.07,'sine',.2)}},
scrape(){if(ac){nz(mas,1,340,.6,.5,'bandpass',1.4,0,220);nz(mas,1,1500,.4,.12,'bandpass',2,.1,900)}},
glitch(){if(ac){nz(mas,1,3000,.3,.9,'highpass');tn(mas,1,1200,.35,.2,'square',0,90)}}};
// while the host runs the monsters, sounds and captions are also sent to everyone
const S=new Proxy(S0,{get:(o,k)=>(...a)=>{if(NET.ai){NET.q.push(()=>o[k](...a));cast({t:'f',k,a:a.slice(0,3)})}else o[k](...a)}});

/* ---------- state ---------- */
const G={mode:'title',ex:1,x:0,z:0,y:1.6,yaw:0,pi:0,ph:0,duck:false,torch:true,sta:1,t:0,time:0,st:0,pw:1,flk:1,k:1,deaths:0,rip:0,near:0,red:0,ty:0,tp:0};
const NEXT={0:1,1:3,3:2,4:6,6:8,8:10,10:12,12:14,16:4,18:16,20:22}; // shop, maze, empty sub floor, copied shop
// checkpoints: name, floor, and whether it is the kids' shop version
const CPS=[['The shop',0],['The maze',1],['The empty floor',3],['The barn chase',2],['Meeting Fou',0,1],['The road and the cat',4],['Fou’s rooms with Cou',6],['Home',8],['Cou needs help',10],['Lou, Fou and the bomb',12],['The real way out',14]];let topCp=0,cp=-1;try{const v=localStorage.getItem('shift-cp');if(v!==null)cp=clamp(v|0,-1,10);topCp=clamp(max(cp,localStorage.getItem('shift-top')|0,new URLSearchParams(location.search).get('p')|0),0,10);localStorage.setItem('shift-top',topCp)}catch{}
const setCp=i=>{if(i<0)return;cp=i;topCp=max(topCp,i);try{localStorage.setItem('shift-top',topCp);localStorage.setItem('shift-cp',i)}catch{}};
const inp={x:0,y:0,run:false},K={};
const cap0=(s,d=4)=>{$('cap').innerHTML='<span></span>';$('cap').firstChild.textContent=s;cap.t=d};
const cap=(s,d=4)=>{if(NET.ai)cast({t:'c',s,d});cap0(s,d)},snd=(s,x,z)=>{if(NET.ai){NET.q.push(()=>snd0(s,x,z));cast({t:'n',s,x:x??null,z:z??null})}else snd0(s,x,z)};
const live=()=>G.mode==='play'||(G.mode==='pause'&&NET.on);
const snd0=(s,x,z)=>{if(!opt.c)return;let w='';if(x!=null){const a=atan2(x-G.x,-(z-G.z))-G.yaw,c=cos(a),q=sin(a);w=c>.7?', ahead':c<-.7?', behind you':q>0?', right':', left'}$('snd').textContent='['+s+w+']';snd.t=2.2};
const later=[],wait=(s,f)=>later.push([G.t+s,f,G.k]),done=()=>L.brk.filter(b=>b.on).length;
function goal(){const n=done(),m=L.brk.length;let s;if(L.k===1)s=L.found?'The barn is open. Go in':'Follow the red carpet';else if(L.k===3)s=L.found?'Go in':'Find the barn again. Nothing marks the way';else if(L.k===2)s=G.through?'Do not go back to him':'RUN to the green exit light';else if(L.k>3)s=L.goal;else if(L.k===0)s=G.ending?(G.fs===3?'RUN to the front door':G.fs?'SHOOT HIM':'Leave by the front door'):'Check the noise in the stockroom';else if(n<m)s=(L.k===1?'Shop doors: no power. Breakers ':'Find the shop keys ')+n+'/'+m;else s=L.k===1?'Go to the barn doors':L.lift.open?'Get to the soft wall':'Open the stockroom';$('goal').textContent=s;$('tr').style.visibility=L.k&&L.k<4?'visible':'hidden'}

function spot(far,map,near){const N=L.N;let b=null,bs=-1e9;for(let i=0;i<400;i++){const x=floor(random()*N),z=floor(random()*N),d=map[z*N+x];if(d<far||los(x+.5,z+.5,G.x,G.z))continue;const s=-abs(d-far-(near||6))-random()*8;if(s>bs){bs=s;b=[x+.5,z+.5]}}return b}
function resetE(far=16){bfs(G.x,G.z,L.pd);const b=spot(far,L.pd)||spot(8,L.pd)||[L.start[0],L.start[1]];Object.assign(E,{on:true,x:b[0],z:b[1],yaw:0,mode:'stalk',fold:1,lamp:0,ph:0,t:0,lost:0,keep:12,seen:0,open:0,tilt:0,step:0,base:0,map:null})}
function enter(k,ending=false,keep=null,sd=0){if(client()&&!sd){cast({t:'go',k,e:ending});G.mode='wait';$('fade').style.opacity=1;setTimeout(()=>{if(G.mode==='wait'){G.mode='play';$('fade').style.opacity=0}},5000);return}
if(keep||k===0&&!ending)G.duck=false;sd=sd||(random()*1e9|0)+1;if(k===1)G.ms=sd;if(NET.host){NET.sd=sd;for(const p of NET.P.values()){p.st=0;p.nx=null}cast({t:'go',k,e:ending,keep,sd,pw:G.pwr,ms:G.ms})}G.down=0;$('fade').style.opacity=1;$('fade').textContent=k===1?'Building the rooms…':'';G.mode='load';setTimeout(()=>{if(k===4&&G.k===16)G.back4=1;if(k===18){G.back18=G.k===20||bigLv(G.k)?1:0}if(k===16){G.back16=G.k===18?1:0;G.s16=G.back16&&G.s16||sd;if(!G.back16)G.sv4=G.k===4?{met:ST.s>=2,n:ST.n,h:{h:ST.h.h,tv:ST.h.tv}}:null}if(k===18&&G.k!==16&&G.k!==20&&!bigLv(G.k)){G.sv4=null;G.s16=0}seed=k===3?G.ms||sd:k===4?40417:k===16?G.s16:k===18?(G.s18=G.back18&&G.s18||sd):sd;NET.sd=sd;G.ending=ending;G.k=k;gen(k,ending,G.pwr);if(keep)keep.slice(0,L.brk.length).forEach((o,i)=>L.brk[i].on=L.brk[i].a=o);place();setCp(CPS.findIndex(c=>c[1]===k&&!!c[2]===!!ending));show(null);$('fade').style.opacity=0;$('fade').textContent='';
 cap(k===1?'This is not the stockroom. That carpet is ours, though.':k>3?(k===4?(G.back4?'':'There is no outside. There is a road.'):k===16?(G.back16?'':'A street. Somebody lives here. Or did.'):k===18?(G.back18?'':'There is a whole town under the house.'):''):k===3?'You fell. The same rooms, one floor down. Nothing in them.':k===2?'The lights are on. He is right behind you. RUN to the green light.':ending?'The shop. Why is everything so small?':'Closing time. Something fell over in the stockroom, at the back.',5)},560)}
function place(){G.deck=G.ride=null;G.sit=null;G.jy=G.jv=0;telT=0;[G.x,G.z,G.yaw]=L.start;if(NET.on){G.x+=[0,.5,-.5,0][NET.id];G.z+=[0,.15,.15,.6][NET.id];}G.pi=0;G.sta=1;G.tired=false;G.inv=NET.on&&L.k!==2?2:0;G.wv=null;G.tk=1;G.gl=0;G.sq=G.stuck=0;G.through=G.held=false;G.fs=0;G.ft=0;G.gun=0;G.mf=0;G.rec=0;G.pt=[];G.cool=0;E.fou=false;E.skin='';E.fall=0;L.t0=G.t;G.pw=1;G.st=.35;G.red=0;G.ty=G.yaw;G.tp=0;G.rip=L.k===1?1:0;G.dark=0;later.length=0;E.on=Vf.on=false;Vf.cd=25;Vf.done=false;G.evt=L.k?14:5;G.hard=0;
 if(client()&&L.k)bfs(G.x,G.z,L.pd);else if(mz()){resetE(22);if(L.k===2)Object.assign(E,{x:22,z:37.2,yaw:0,mode:'count',t:-.6,n:0,fold:1})}else if(L.k===0&&G.ending)Object.assign(E,{on:true,fou:true,x:18.4,z:18.2,yaw:-1,mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,hp:4,fall:0});
 else if(L.k===0)Object.assign(E,{on:true,x:L.plinth[0],z:L.plinth[1],yaw:PI,mode:'statue',fold:1,lamp:0,ph:0,open:0,tilt:0,base:.34});
 G.mode='play';storyStart();goal();btns()}
function show(id){if(id!=='skn')G.skv=0;for(const s of['title','menu','dead','lob','cps','skn'])$(s).hidden=s!==id;$('hud').hidden=!!id;if(id&&document.pointerLockElement)document.exitPointerLock()}
function btns(){$('bC').classList.toggle('on',G.duck);$('bL').classList.toggle('on',G.torch)}

function hunt(){if(E.mode!=='stalk'||!E.on||G.mode!=='play')return;E.mode='wake';E.t=0;S.zip(E.x,E.z);snd('something unzips',E.x,E.z)}
function use(){const u=G.use;if(!u||G.mode!=='play'||G.down)return;
 if(u.t==='d'){G.duck=true;btns();return}
 if(u.t==='s'){fire();return}
 if(u.f){u.f();return}
 if(u.t==='pet'){petCat();return}
 if(u.t==='r'){raise(u.o.id);S.creak(u.o.x,u.o.z);return}
 if(u.t==='x'&&!G.ending){cap('Locked for the night. The noise came from the stockroom, behind Lou.');return}
 if(client()){cast({t:'use',sd:NET.sd,k:u.t,i:L.brk.indexOf(u.o)});return}
 act(u)}
function act(u){shared(()=>act1(u))}
function act1(u){
 if(u.t==='b'){u.o.on=1;const n=done(),all=n===L.brk.length;goal();
  if(u.o.key){S.key();snd('keys');cap(all?'That is all of them. The stockroom shutter.':n+' of 3. Something at the back of the shop sat up.');wait(1.5,()=>{if(E.mode==='stalk'){if(L.pd[floor(E.z)*L.N+floor(E.x)]>22)resetE(12);hunt()}});return}
  S.clunk(u.o.x,u.o.z);snd('breaker slams');G.dark=opt.f?1.2:2.6;cast({t:'dark',v:2.6});
  cap(all?'All four. That is the longest start you will get.':n+' of 4. One more second before Lou chases you in the barn.');
  wait(2.8,()=>{if(E.mode==='stalk'){if(n===1){E.keep=6;S.jingle(E.x,E.z);snd('a shop jingle, winding down',E.x,E.z)}else{if(L.pd[floor(E.z)*L.N+floor(E.x)]>26)resetE(14);hunt()}}})}
 if(u.t==='l'){L.lift.open=.01;S.clunk(u.o.x,u.o.z);snd(L.k===1?'the doors slide open':'the shutter rolls up');if(L.door){for(const i of L.door.i)L.T[i]=0;goal()}}
 if(u.t==='x'){cast({t:'end'});end()}}
function end(o){if(G.mode==='end')return;if(o&&o.h){G.mode='end';$('fade').style.opacity=1;setTimeout(()=>{$('dh').textContent=o.h;$('dp').textContent=o.p;$('again').textContent='Play again';$('again').hidden=client();G.won=true;show('dead')},2200);return}G.mode='end';S.sting();$('fade').style.opacity=1;setTimeout(()=>{$('dh').textContent='You escaped';$('dp').textContent='Five years up here. Fifty minutes down there. The rooms are gone, and Lou and Fou with them. But somebody’s been leaving paw prints on your doorstep. Time: '+clk()+'. Caught '+G.deaths+(G.deaths===1?' time.':' times.');$('again').textContent='Play again';$('again').hidden=client();G.won=true;show('dead')},1600)}
const stamp=()=>{const yr=L&&L.k===14?'1995':L&&L.k===22&&ST.s?'1992':'1990',m=23*60+12+floor(G.time/60),h=floor(m/60)%24;return'OCT.'+(m>=1440?14:13)+' '+yr+'  '+(h<12?'AM':'PM')+String(h%12||12).padStart(2,' ')+':'+String(m%60).padStart(2,'0')};
const clk=()=>String(G.time/60|0).padStart(2,'0')+':'+String(G.time%60|0).padStart(2,'0');
function die(by){if(NET.on)NET.sv={...E};if(G.mode==='pause')show(null);G.mode='die';G.by=by;G.dt=0;G.deaths++;S.scream();E.fold=0;E.lamp=1;E.yaw=G.yaw+PI;E.x=G.x+sin(G.yaw)*.86;E.z=G.z-cos(G.yaw)*.86;try{navigator.vibrate?.(600)}catch{}}
function died(){if(G.by==='sully'){sullyDied();return}G.won=false;const n=done();$('dh').textContent=G.by==='eye'?'It saw you':'Lou thinks you look tired';$('dp').textContent=(n?'You keep the '+(n===1?'breaker':n+' breakers')+' you threw. ':'')+(L.k===20?'It is slow, but one touch is enough. If it sees you, run to a house with a green GO sign. It cannot come in.':L.k===12?'Shoot whoever is closest and keep moving. Cou covers you, and you heal if you stay out of reach.':L.k===2?'You get a '+(3+(G.pwr||0))+' second head start, and you never get tired in there. Sprint to the green light and squeeze into the gap.':'Lou hunts by sight. Break his line of sight, duck behind something low, or crawl: he does not fit.');$('again').textContent='Try again';$('again').hidden=false;show('dead')}

/* ---------- update ---------- */
const solid=(x,z,low)=>tile(x,z)===1||(!low&&hgt(x,z)<1.2);
function collide(o,r){for(let p=0;p<2;p++){for(let z=floor(o.z-r);z<=floor(o.z+r);z++)for(let x=floor(o.x-r);x<=floor(o.x+r);x++)if(solid(x,z,G.duck))push(o,r,x,z,x+1,z+1);for(const h of L.halfs)push(o,r,...h);for(const h of L.rects)push(o,r,...h);for(const[x,z,q]of L.circ){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz);if(d<q+r&&d>0){o.x=x+dx/d*(q+r);o.z=z+dz/d*(q+r)}}}}
function push(o,r,a,b,c,d){const x=clamp(o.x,a,c),z=clamp(o.z,b,d),dx=o.x-x,dz=o.z-z,l=hypot(dx,dz);if(l>=r)return;if(l>1e-5){o.x=x+dx/l*r;o.z=z+dz/l*r}else{const m=[o.x-a,c-o.x,o.z-b,d-o.z],i=m.indexOf(min(...m));if(i===0)o.x=a-r;else if(i===1)o.x=c+r;else if(i===2)o.z=b-r;else o.z=d+r}}
const inView=(x,z)=>{const dx=x-G.x,dz=z-G.z,d=hypot(dx,dz);return d<1||(dx*sin(G.yaw)-dz*cos(G.yaw))/d>cos(G.hf+.16)};
function follow(o,map,sp,dt,tr=7){const N=L.N,x=floor(o.x),z=floor(o.z);let b=map[z*N+x],t=null;if(b<0)b=1e4;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const X=x+i,Z=z+j,d=map[Z*N+X];if(d==null||d<0||d>=b)continue;if(i&&j&&(map[z*N+X]<0||map[Z*N+x]<0))continue;const s=d+(i&&j?.4:0);if(!t||s<t[2])t=[X+.5,Z+.5,s]}
 if(!t)return 0;const dx=t[0]-o.x,dz=t[1]-o.z,d=hypot(dx,dz)||1,m=min(d,sp*dt);o.x+=dx/d*m;o.z+=dz/d*m;let a=atan2(dx,-dz)-o.yaw;a=atan2(sin(a),cos(a));o.yaw+=clamp(a,-tr*dt,tr*dt);return m}
let hb=0,bz=0,bt=0;
function update(dt){
G.t+=dt;G.time+=dt;
for(let i=later.length;i--;)if(later[i][0]<G.t){const f=later.splice(i,1)[0];if(f[2]===G.k)shared(f[1])}
G.inv=max(0,(G.inv||0)-dt);
let mx=inp.x+(K.d?1:0)-(K.a?1:0),my=inp.y+(K.w?1:0)-(K.s?1:0),l=hypot(mx,my);if(l>1){mx/=l;my/=l;l=1}if(G.down||G.frz||G.mode!=='play')mx=my=l=0;if(G.sit){if(G.down||l>.4&&G.t-G.sit.t>.35)standUp();else mx=my=l=0}
G.crawl=hgt(G.x,G.z)<1.2;
let run=(inp.run||K.shift)&&l>.5&&!G.tired&&!G.duck&&!G.sq;
if(L.k===2||L.k===12||L.k===18&&HM.st===1){G.sta=1;G.tired=false}else if(run){G.sta-=dt/6.5;if(G.sta<=0){G.tired=true;snd('you are out of breath')}}else{G.sta=min(1,G.sta+dt/(l>.1?10:6.5));if(G.sta>.35)G.tired=false}
const sp=(L.pit&&!G.deck&&inR(L.pit)?.55:1)*(G.sq?(G.stuck>0?.02:.4):G.crawl?(L.k===42?2.3:1.45):G.duck?1.2:run?4.4:2.45),s=sin(G.yaw),c=cos(G.yaw),ox=G.x,oz=G.z;G.x+=(mx*c+my*s)*sp*dt;G.z+=(mx*s-my*c)*sp*dt;{const g=L.gap,q=g&&abs(G.x-g.x)<.75&&G.z>g.z0-.25&&G.z<g.z1+.75;if(q&&l>.1)G.x+=(g.x-G.x)*min(1,dt*3);collide(G,q?.17:.27);
 const w=!!q&&G.z>g.z0&&G.z<g.z1;if(w!==!!G.sq){G.sq=w?1:0;if(w){if(G.torch)S.click();cap('It is tight. Keep pushing.',3)}else if(G.z<g.z0+.1&&!G.through){G.through=true;goal();cap('You are through.',3)}}
 if(w){if(!G.held&&G.z<12.9){G.held=true;G.stuck=1.9;snd('you are stuck');cap('Breathe out.',2);S.breath(1.2)}if(G.stuck>0)G.stuck-=dt;if((G.scr=(G.scr||0)-dt)<0&&l>.1){G.scr=.8;S.scrape()}}}
if(G.sit){G.x=G.sit.x;G.z=G.sit.z}if(G.jy>0||G.jv>0){G.jv-=11.5*dt;G.jy+=G.jv*dt;const c=max(0,hgt(G.x,G.z)-1.74);if(G.jy>c){G.jy=c;G.jv=min(G.jv,0)}if(G.jy<=0){if(L.tramp&&G.jv<-2&&!G.deck&&L.tramp.some(q=>inR(q))){const h=G.t-(G.jq||-9)<.4;G.jv=h?min(9.4,-G.jv+1.7):-G.jv*.66;G.jy=.002;S0.squeak(G.x,G.z,.8);if(G.jv<2)G.jy=G.jv=0}else{G.jy=G.jv=0;S0.step(true,true);if(ac)nz(mas,1,150,.12,.5,'lowpass')}}}const mv=G.sit?0:hypot(G.x-ox,G.z-oz)/dt;G.pp=(G.pp||0)+mv*dt*1.1;G.pm=mix(G.pm||0,mv>.3?1:0,min(1,dt*9));G.ph+=mv*dt*(run?1.35:1.75);if(floor(G.ph)!==bt){bt=floor(G.ph);if(mv>.4){if(G.crawl)S.crawl();else if(!G.duck){S.step(run,L.k===3||L.k!==1&&L.Fs[floor(G.z)*L.N+floor(G.x)]<3);if(L.k===3&&ac)for(const w of[.16,.34])nz(mas,1,360,.2,w<.2?.1:.045,'lowpass',1,w)}}}
G.noise=mv<.4?0:G.crawl?2.2:G.duck?1.3:run?16:5.5;G.y+=((G.down?.3:G.sit?G.sit.y:G.crawl?.5:G.duck?.86:1.62)-G.y)*min(1,dt*9);
G.sqv=(G.sqv||0)+((G.sq?1:0)-(G.sqv||0))*min(1,dt*4);{let a=G.yaw-G.ty;a=atan2(sin(a),cos(a));G.ty+=a*min(1,dt*13);G.tp+=(G.pi-G.tp)*min(1,dt*13)}
if(G.dark>0){G.dark-=dt;G.pw+=((G.dark>.5?0:random()<.5?.6:.1)-G.pw)*min(1,dt*(opt.f?3:14))}else G.pw+=(1-G.pw)*min(1,dt*(opt.f?1.5:4));
G.flk=opt.f?.55+.1*sin(G.t*1.3):(sin(G.t*2.1)+sin(G.t*5.3)+sin(G.t*.7)>.6?(random()<.4?.15:.8):1);
if(L.soft&&!G.ending&&G.z<L.soft.z+.55&&abs(G.x-L.soft.x)<1.5){S.warp();G.st=1;if(G.down)return;if(L.k===0){G.time=0;G.deaths=0;enter(1)}else enter(0,true);return}
G.rip=max(0,G.rip-dt*.5);
G.use=null;for(const p of NET.P.values())if(p.st===1&&hypot(p.x-G.x,p.z-G.z)<1.7)G.use={t:'r',o:p,lab:'Pull '+nick(p.id)+' up'};const test=(o,t,lab,r=1.7)=>{const dx=o.x-G.x,dz=o.z-G.z,d=hypot(dx,dz);if(d<r&&(d<.5||(dx*s-dz*c)/d>.55))G.use={t,o,lab}};
if(!G.duck&&!G.use)for(const d of[.55,.85]){const x=G.x+s*d,z=G.z-c*d;if(tile(x,z)===0&&hgt(x,z)<1.2){G.use={t:'d',lab:'Crawl in'};break}}
for(const b of L.brk){if(!b.on)test(b,'b',b.key?'Take key':'Throw breaker');b.a+=(b.on-b.a)*min(1,dt*10)}
if(L.lift){const all=done()===L.brk.length,f=L.lift;if(all&&!f.open)test(f,'l',f.glass?'Open doors':'Open shutter',2);if(f.open){if(!G.down&&f.glass&&abs(G.x-f.x)<1.5&&G.z<f.z-1.35){if(L.k===1){G.pwr=done();S.warp();G.st=1;enter(3);return}enter(2);return}}}
if(L.exit&&L.k===0&&!G.ending)test(L.exit,'x','Try the door');
if(L.k===0)shop(dt);else if(L.k>3){storyTick(dt);if(!live())return}
if(L.tvs&&L.k>3)tapeTick(dt);if(G.sit)G.use={t:'sit',lab:'Stand up',f:standUp};else if(!G.use&&!G.duck&&!G.sq&&!G.armed&&!G.frz&&!G.fs&&!G.deck&&!G.ride&&L.k!==2&&L.k!==12&&L.k!==14&&!(E.on&&E.mode==='hunt')&&!(L.doors||[]).some(d=>{const x=d.x-G.x,z=d.z-G.z,q=hypot(x,z);return q<2.6&&(x*s-z*c)/(q||1)>.6})){let b=1.3;for(const t of L.seats){const dx=t.x-G.x,dz=t.z-G.z,d=hypot(dx,dz)-t.w*.55;if(d<b&&(dx*s-dz*c)/(hypot(dx,dz)||1)>.5&&los(G.x,G.z,t.x,t.z,0,1)){b=d;G.use={t:'sit',lab:'Sit',f:()=>sitOn(t)}}}}
if(G.down)G.use=null;$('use').hidden=!G.use;if(G.use)$('use').textContent=G.use.lab;{const q=G.use&&(G.use.t==='s'||G.use.t==='sit')&&innerHeight>innerWidth;$('use').style.top=q?'auto':G.use&&G.use.t==='tv'?'25%':'';$('use').style.bottom=q?'214px':''}
brains(dt);if(!live())return;nearness();dread(dt,mv);
if(L.k===1)scares(dt);if(L.k===3)empty(dt);
if(L.k&1&&!L.found&&hypot(G.x-L.face[0],G.z-L.face[1])<21&&hgt(G.x,G.z)>5&&los(G.x,G.z,L.face[0],L.face[1]+1)){L.found=1;goal();if(L.k===3)cap('There. The sign is the right way round now.',6);else{S.sting();cap('That is our shop. Down here. The doors are open.',6)}}
{const q=L.sun?1:clamp(1.42-lightAt(G.x,G.z)*G.pw*.75,.8,1.4);G.ex+=(q-G.ex)*min(1,dt*1.6)}
if((hb-=dt)<0){hb=mix(1.1,.38,G.near);if(G.near>.05)S.beat(.25+G.near*.8)}
L.tick-=dt;if(L.k&&L.k<4&&L.tick<0){L.tick=.2;let o=null,d=1e9;const rest=L.brk.filter(b=>!b.on);for(const q of[L.k===2?L.soft:L.lift]){const e=hypot(q.x-G.x,q.z-G.z);if(e<d){d=e;o=q}}const f=((o.x-G.x)*s-(o.z-G.z)*c)/(d||1),v=clamp(1.08-d/(L.k&1?62:34))*(.4+.6*(f*.5+.5))*(d<3?1.4:1)-G.st*.3;[...$('bars').children].forEach((b,i)=>b.className=v*5>i+.35?'on':'');bz-=.2;if(bz<0){bz=.9;for(const b of rest)if(hypot(b.x-G.x,b.z-G.z)<13)S.buzz(b.x,b.z)}}
if(ac){const q=lightAt(G.x,G.z)*G.pw,n=ac.currentTime;hum.gain.setTargetAtTime(clamp(q*.9,.03,.6)*(L.k===1?1:L.k===8?0:L.k===3?.16:.55),n,.12);drone.gain.setTargetAtTime(.12+G.near*.7,n,.3);}
G.st+=((G.near>.35?(G.near-.35)*.7:0)-G.st)*min(1,dt*3);
$('clk').textContent='0:'+clk();$('rec').textContent=G.gl>0?'PLAY <<':'REC SP';$('date').textContent=stamp();$('sta').style.opacity=G.sta<.98?1:0;$('sta').firstChild.style.width=G.sta*100+'%';$('sta').firstChild.style.background=G.tired?'#e5402a':'#fff'}

// quiet things in the real shop
function shop(dt){const v=E.on&&inView(E.x,E.z)&&los(E.x,E.z,G.x,G.z);
if(E.on&&E.mode==='statue'){if(!v){E.yaw=atan2(G.x-E.x,-(G.z-E.z));if(hypot(E.x-G.x,E.z-G.z)<5&&!Vf.a){Vf.a=1;S.creak(E.x,E.z)}if(G.z<11.5){E.on=false;Vf.gone=1;S.thump(22,16);snd('footsteps in the shop',22,16)}}}
if(!G.ending){if((G.evt-=dt)<0){G.evt=7;S.thump(15,7);snd('thumping in the stockroom',15,7)}}
else fou(dt)}
// the last room: Fou, one gun, and the front door
function fou(dt){G.ft+=dt;G.mf=max(0,G.mf-dt);G.rec=max(0,G.rec-dt*6);G.cool-=dt;const d=hypot(E.x-G.x,E.z-G.z),face=atan2(G.x-E.x,-(G.z-E.z));
for(const p of G.pt){p.vy-=5*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.a+=dt*p.vx*3;if(p.y<p.s*.4){p.y=p.s*.4;p.vx=p.vz=p.vy=0}}
if(G.fs===0){if(G.z>13.7&&los(E.x,E.z,G.x,G.z)&&(inView(E.x,E.z)||d<6)){G.fs=1;G.ft=0;S.sting();S.breath(1.2);cap('OH MY GOD.',1.7);goal()}return}
if(G.fs===1){// he says hello while the gun comes out
 let a=face-E.yaw;E.yaw+=atan2(sin(a),cos(a))*min(1,dt*5);E.tilt=.35*sin(G.ft*3);if(G.ft>.9)G.gun=min(1,G.gun+dt*2.6);if(!G.h1&&G.ft>1.7){G.h1=1;S.toy(E.x,E.z);cap('"Hi! I’m Fou!"',1.6)}if(G.ft>3.2){G.h1=0;G.fs=2;G.ft=0;E.mode='hunt';E.fold=1;S.giggle(E.x,E.z);cap('"It’s nap time."',2);goal()}}
if(G.fs===2){E.fold=max(0,E.fold-dt*2);E.lamp=1;E.open=mix(E.open,.5+.2*sin(G.ft*12),min(1,dt*6));E.stun=max(0,(E.stun||0)-dt);let a=face-E.yaw;E.yaw+=atan2(sin(a),cos(a))*min(1,dt*6);
 if(d>1.7&&!E.stun){const m=1.7*dt,o={x:E.x+sin(E.yaw)*m,z:E.z-cos(E.yaw)*m},k=G.duck;G.duck=false;collide(o,.3);G.duck=k;E.x=o.x;E.z=o.z;E.ph+=m*1.4;if(floor(E.ph)!==E.step){E.step=floor(E.ph);S.squeak(E.x,E.z)}}
 if(d<2.1&&G.cool<=-.7)fire(true)}
if(G.fs===3){const k=min(1,G.ft/.55);E.fall=k*k;E.open=mix(E.open,.25,dt*3);E.lamp=max(0,E.lamp-dt);G.gun=G.ft>1.4?max(0,G.gun-dt*2):1;if(!G.h1&&G.ft>.9){G.h1=1;cap('RUN.',2.5);G.dark=opt.f?.5:.9}if(!G.h2&&G.ft>4){G.h2=1;S.giggle(E.x,E.z);snd('giggling',E.x,E.z)}
 if(hypot(L.exit.x-G.x,L.exit.z-G.z)<1.5){enter(4)}}
if((G.fs===1&&G.gun>=1||G.fs===2)&&!G.use)G.use={t:'s',lab:'SHOOT'}}
function fire(sure){if(G.cool>0||!(G.gun>=1)||G.fs>2)return;G.cool=.38;G.mf=.07;G.rec=1;S.shot();G.st=max(G.st,opt.f?.05:.18);const dx=E.x-G.x,dz=E.z-G.z,d=hypot(dx,dz)||1,ok=sure||(dx*sin(G.yaw)-dz*cos(G.yaw))/d>cos(.2+.5/d)&&los(E.x,E.z,G.x,G.z);
if(!ok){snd('missed');return}S.pop(E.x,E.z);E.hp--;E.stun=.45;E.tilt=(random()-.5)*1.2;const o={x:E.x+dx/d*.4,z:E.z+dz/d*.4};collide(o,.3);E.x=o.x;E.z=o.z;
const n=E.hp>0?14:46;for(let i=0;i<n;i++){const a=random()*6.3,v=.6+random()*2.4;G.pt.push({x:E.x+(random()-.5)*.3,y:.8+random()*.7,z:E.z+(random()-.5)*.3,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2.6,s:.05+random()*.08,a:a,c:pick([[.95,.93,.86],[.95,.93,.86],[.95,.72,.8],[.6,.82,.95],[.98,.85,.4]])})}
if(G.fs===1){G.fs=2;G.ft=0;G.h1=0;E.mode='hunt';goal()}
if(E.hp<=0){G.fs=3;G.ft=0;G.h1=G.h2=0;E.mode='down';E.ph=0;G.use=null;goal()}}

// everyone is in the gap or past it: he cannot follow, so he begs
const PL=['Come back.','We are still open.','You did not say goodnight.','Lou is not angry.','It is dark when you leave.','COME BACK.','COME BACK. COME BACK.'];
function plead(dt){const g=L.gap;E.t+=dt;E.fold=max(0,E.fold-dt*3);E.lamp=1;E.base=mix(E.base,0,min(1,dt*3));const tz=g.z1+.72,dx=g.x-E.x,dz=tz-E.z,d=hypot(dx,dz),m=min(d,4.4*dt);if(d>.02){E.x+=dx/d*m;E.z+=dz/d*m;E.ph+=m*1.25}E.run=d>.15;
let a=(d>.6?atan2(dx,-dz):0)-E.yaw;E.yaw+=atan2(sin(a),cos(a))*min(1,dt*8);E.tilt=.38*sin(E.t*1.3);
const n=floor(E.t/2.7);if(d<.6&&n!==E.pl){E.pl=n;const i=min(E.pn=(E.pn||0)+1,99)-1,hard=i%3===2||i>5;E.hard=hard?1:0;hard?S.screech(E.x,E.z,1.5):S.sob(E.x,E.z,1.3);snd(hard?'Lou screeches':'Lou is crying',E.x,E.z);cap(PL[min(i,6)],2.4)}
const p=(E.t%2.7)/2.7;E.open=mix(E.open,E.hard?(p<.65?1.05:.3):.12+.16*abs(sin(E.t*8)),min(1,dt*9));
if(G.z>g.z1-.1&&E.t>1.6&&hypot(G.x-E.x,G.z-E.z)<1.3)caught('lou')}
function foe(dt){if(L.gap){const inn=NET.ps.every(p=>p.z<L.gap.z1);if(inn&&E.mode!=='plead'&&E.mode!=='count'){if(hypot(E.x-L.gap.x,E.z-L.gap.z1)>6){E.x=L.gap.x;E.z=L.gap.z1+5}E.mode='plead';E.t=0;E.pl=-1;E.pn=0;S.zip(E.x,E.z)}if(E.mode==='plead'){if(inn){plead(dt);return}bfs(G.x,G.z,L.pd);E.mode='hunt';E.t=0;E.lost=0;E.mt=0;E.map=L.pd.slice()}}
const d=hypot(E.x-G.x,E.z-G.z),low=G.duck,see=!G.crawl&&d<(G.torch?20:12)&&los(E.x,E.z,G.x,G.z,low),vis=seen(E.x,E.z);E.t+=dt;if(E.mode!=='hunt')E.base=mix(E.base,0,min(1,dt*3));
const pt=floor(G.z)*L.N+floor(G.x);E.rt=(E.rt||0)-dt;if((L.pt!==pt||E.rt<0)&&!L.C[pt]){let q=pt;if(L.B[pt])q=[pt+1,pt-1,pt+L.N,pt-L.N].find(j=>!L.T[j]&&!L.B[j]&&!L.C[j])??-1;if(q>=0){L.pt=pt;E.rt=.5;bfs(q%L.N+.5,(q/L.N|0)+.5,L.pd)}}
const n=done();let mv=0;
if(E.mode==='count'){// the head start: he stands at the doors and counts, three seconds plus one for every breaker
const k=floor(E.t)+1,m=3+(G.pwr||0);if(E.t>=0&&k!==E.n&&k<=m){E.n=k;S.creak(E.x,E.z,1.3);S.thump(E.x,E.z,.7);snd('Lou counts: '+['one','two','three','four','five','six','seven'][k-1],E.x,E.z)}
E.fold=E.t>m-1?max(0,E.fold-dt*1.4):1;E.open=E.t>m-1?mix(E.open,.9,min(1,dt*6)):0;E.lamp=E.t>m-1?1:0;if(E.t>=m){E.mode='hunt';E.t=0;E.lost=0;E.mt=0;E.map=L.pd.slice();S.zip(E.x,E.z);S.sting();snd('Lou is coming',E.x,E.z)}}
else if(E.mode==='stalk'){E.lamp=max(0,E.lamp-dt*3);E.fold=min(1,E.fold+dt);E.open=max(0,E.open-dt*2);E.keep=max(L.k===2?3.4:4,E.keep-dt*(.05+n*.02));
 const p=L.pd[floor(E.z)*L.N+floor(E.x)];if(!vis&&p>E.keep){mv=follow(E,L.pd,2.7,dt);if((E.snd=(E.snd||6)-dt)<0){E.snd=8+random()*13;S.jingle(E.x,E.z);snd('a shop jingle, winding down',E.x,E.z)}}
 else if(!vis){E.yaw=atan2(G.x-E.x,-(G.z-E.z));if(!E.tw){E.tw=1;E.tilt=(random()-.5)*.9}}
 if(vis){E.tw=0;if(!E.seen&&d<11){E.seen=1;S.creak(E.x,E.z,.8)}}else if(E.t%1<dt)E.seen=0;
 if(E.t>3&&(d<2.6&&see||(n>0||L.k===2)&&(G.noise>10&&d<9||E.t>85-n*12)||E.t>150))hunt()}
else if(E.mode==='wake'){E.fold=max(0,E.fold-dt*1.1);E.lamp=E.t>.6?(random()<.6?1:.2):0;E.open=mix(E.open,sst(.2,1.3,E.t)*.75,min(1,dt*9));if(E.t%.25<dt)S.creak(E.x,E.z,1.1);if(E.t>1.6){E.mode='hunt';E.t=0;E.lost=0;E.map=L.pd.slice();E.mt=0;S.sting();if(!G.told){G.told=1;cap('Run.',2.5)}}}
else if(E.mode==='hunt'){E.lamp=1;E.fold=max(0,E.fold-dt*2);E.open=.6+.22*sin(G.t*11)+(d<4?.2:0);const hear=d<G.noise*.8;if(see||hear||E.t<2||L.k===2){E.lost=0;if((E.mt-=dt)<0){E.mt=.25;E.map.set(L.pd)}}else E.lost+=dt;
 mv=follow(E,E.map,(L.spd+n*.12)*(E.lost>3?.7:1),dt);{const pk=G.crawl&&!mv?1:0;if(pk&&!E.pk){S.whisper(E.x,E.z);snd('whispering at the opening',E.x,E.z)}E.pk=pk;E.base=mix(E.base,pk?-1.02:0,min(1,dt*2.5));E.tilt=mix(E.tilt,pk?.7:0,min(1,dt*2.5));if(pk)E.yaw=atan2(G.x-E.x,-(G.z-E.z))}
 if(E.lost>1&&!mv&&!E.pk)E.yaw+=sin(E.t*2.2)*dt*2.4;
 if(L.k!==2&&(E.lost>6||E.t>70)){E.mode='leave';E.t=0;S.zip(E.x,E.z,.7);snd('the head zips shut',E.x,E.z)}
 if(d<1&&!G.crawl&&los(E.x,E.z,G.x,G.z)){caught('lou');return}}
else{E.lamp=max(0,E.lamp-dt*4);E.open=max(0,E.open-dt*2);E.fold=min(1,E.fold+dt*.7);if(L.k===2){if(E.t>4){E.mode='hunt';E.t=0;E.lost=0;E.mt=0;E.map=E.map||L.pd.slice()}}else if(!vis&&E.t>3){resetE(20);E.keep=11}}
E.ph+=mv*1.25;if(floor(E.ph)!==E.step){E.step=floor(E.ph);if(E.mode==='hunt'){S.squeak(E.x,E.z);if(E.step%3===0)snd('squeaking shoes',E.x,E.z)}}}

function nearness(){let v=0;if(E.on&&L.k===20)v=SAFE(G.x,G.z)?0:clamp(1.15-hypot(E.x-G.x,E.z-G.z)/18);if(E.on&&mz()){const d=hypot(E.x-G.x,E.z-G.z);v=E.mode==='count'?.34:E.mode==='plead'?clamp(1.05-d/9):E.mode==='hunt'||E.mode==='wake'?clamp(1.15-d/14):E.mode==='stalk'&&d<7?.3*(1-d/7):0}G.near=v}
// the lights die ring by ring until only you are left, then your torch goes too
function blackout(){G.wv={t:0,r:24,n:0}}
function dread(dt,mv){
if(G.wv){const w=G.wv;w.t+=dt;const n=floor(w.t/.42);if(n!==w.n&&n<=10){w.n=n;const a=random()*6.3,r=max(2,24-n*2.2);S.clunk(G.x+sin(a)*r,G.z-cos(a)*r,.6);if(n===2)snd('the lights are going out');}w.r=n>10?-5:24-n*2.2;G.tk=w.t>4.9&&w.t<7?(random()<.04?.5:0):1;
 if(w.t>5.4&&!w.b){w.b=1;S.breath(1.1);S.whisper(G.x-sin(G.yaw)*1.2,G.z+cos(G.yaw)*1.2);snd('breathing that is not yours, behind you')}
 if(w.t>7){G.wv=null;G.tk=1;if(!client()&&E.on&&E.mode==='stalk'&&L.k)for(let i=0;i<24;i++){const a=G.yaw+(random()-.5)*G.hf,d=3.6+random()*3,x=floor(G.x+sin(a)*d)+.5,z=floor(G.z-cos(a)*d)+.5;if(tile(x,z)===0&&hgt(x,z)>2.2&&!L.B[floor(z)*L.N+floor(x)]&&los(x,z,G.x,G.z)){E.x=x;E.z=z;E.yaw=atan2(G.x-x,-(G.z-z));E.t=min(E.t,2);E.tilt=.6;S.sting();break}}}}
// one footstep too many
if(mv>2)G.mvt=(G.mvt||0)+dt;else if(mv<.3){if(G.mvt>2.5&&L.k&&L.k<4&&random()<.3)wait(.45,()=>{S.thump(G.x-sin(G.yaw)*2.4,G.z+cos(G.yaw)*2.4,.7);snd('one more footstep, behind you')});G.mvt=0}
if((G.br=(G.br||0)-dt)<0){G.br=G.near>.5||G.tired?1.15:2;if(G.near>.5||G.tired)S.breath(G.tired?.7:.4)}
if(G.gl>0)G.gl-=dt;
if(ten)ten.gain.setTargetAtTime(L.k===8||L.k===4?0:L.k?.012+G.near*.09+(G.wv?.05:0):.004,ac.currentTime,.8)}

// the sub floor: nobody here, which is the problem
function empty(dt){if((G.evt-=dt)>0)return;G.evt=15+random()*16;const r=random();if(r<.4)snd('nothing');else if(r<.65){G.dark=opt.f?.8:1.7;snd('the lights breathe out')}else if(r<.85){const a=random()*6.3;S.thump(G.x+sin(a)*22,G.z+cos(a)*22,1.2);snd('one door closes, very far away')}else snd('your own footsteps')}
function scares(dt){Vf.cd-=dt;G.evt-=dt;
if(!Vf.on&&Vf.cd<0&&E.mode==='stalk'&&!G.crawl){for(let i=0;i<30;i++){const a=G.yaw+(random()-.5)*G.hf*1.3,d=9+random()*9,x=floor(G.x+sin(a)*d)+.5,z=floor(G.z-cos(a)*d)+.5;if(x>0&&z>0&&x<L.N&&z<L.N&&L.pd[floor(z)*L.N+floor(x)]>0&&los(x,z,G.x,G.z)&&lightAt(x,z)>.2){const fr=[...NET.P.values()].map(p=>p.id);Object.assign(Vf,{id:fr.length&&random()<.7?pick(fr):null,ph:0,on:true,x,z,t:0,yaw:atan2(G.x-x,-(G.z-z))});G.dark=max(G.dark||0,.5);break}}if(!Vf.on)Vf.cd=3}
if(Vf.on){Vf.t+=dt;const d=hypot(Vf.x-G.x,Vf.z-G.z);if(d<6.5||Vf.t>14||(Vf.t>2&&!inView(Vf.x,Vf.z))){Vf.on=false;Vf.cd=38+random()*40;if(d<6.5){G.dark=.9;G.st=.7;S.creak(Vf.x,Vf.z,1.5);snd(Vf.id!=null?'that was not '+nick(Vf.id):'something was standing there',Vf.x,Vf.z)}}}
if(G.evt<0){G.evt=16+random()*22;const a=G.yaw+PI+(random()-.5)*2,x=G.x+sin(a)*7,z=G.z-cos(a)*7,r=random();if(r<.4){S.creak(x,z,1.3);snd('a chair creaks',x,z)}else if(r<.7){for(const q of[0,.5,1])wait(q,()=>S.thump(x,z,.6));snd('three knocks',x,z)}else if(r<.8){G.gl=.55;G.st=opt.f?.3:.85;S.glitch()}else if(r<.93&&!G.wv&&!G.crawl&&E.mode==='stalk'&&G.time-(G.wl||-99)>70){G.wl=G.time;blackout()}else{S.whisper(x,z);snd('someone says your name',x,z)}}}

/* ---------- render ---------- */
function dyn(){O=DYN;O.n=0;const all=done()===L.brk.length;
for(const b of L.brk){if(b.key){if(b.on)continue;const T=xf(b.x,.72+.03*sin(G.t*2),b.z,G.t);tube(mul(T,xf(0,.09,0,0,PI/2)),.07,.07,-.012,.012,12,[1,.75,.25],4);box(T,0,-.06,0,.025,.2,.02,[1,.7,.2],4,0,0);box(T,.04,-.12,0,.06,.025,.02,[1,.7,.2],4,0,0);box(T,.04,-.07,0,.05,.025,.02,[1,.7,.2],4,0,0);rb(T,0,.22,0,.13,.16,.015,.007,[.75,.1,.07],3);continue}
 const T=xf(b.x,1.35,b.z,atan2(b.nx,-b.nz));rb(T,0,0,-.06,.44,.62,.12,.02,[.4,.42,.4],3);rb(T,0,0,-.125,.36,.54,.02,.01,[.27,.29,.28],3);for(const s of[-1,1])box(T,s*.12,.18,-.14,.07,.03,.01,[.8,.75,.5]);const h=mul(T,xf(0,0,-.13,0,mix(-.7,.7,b.a)));box(h,0,0,-.1,.05,.05,.2,[.7,.12,.08]);rb(h,0,0,-.2,.17,.06,.06,.025,[.8,.14,.09],3);box(T,0,.36,-.05,.12,.1,.1,b.on?[.2,1,.35]:shade([1,.13,.05],sin(G.t*4)>0||opt.f?1:.35),4,0,0)}
if(L.lift){const l=L.lift,o=l.open,T=xf(l.x,0,l.z+(l.shut?-.06:.06),atan2(l.nx,-l.nz));if(l.shut){for(let i=0;i<10;i++){const y=.105+i*.21+o*2.1;if(y<2.2)rb(T,0,y,0,2,.2,.05,.02,[.5,.5,.47],3)}box(T,1.25,1.3,-.03,.16,.26,.06,all?[.3,1,.4]:[.9,.12,.05],4,0,0)}
 else{for(const s of[-1,1]){const x=s*(.62+o*1.1),k=[.035,.04,.05];if(o<.98){box(T,x,1.2,-.02,1.2,2.4,.03,k,all?4:3,0,0);for(const q of[-.58,.58])box(T,x+q,1.2,-.04,.08,2.4,.08,[.72,.68,.56]);for(const y of[.08,1.05,2.36])box(T,x,y,-.04,1.2,.1,.08,[.72,.68,.56]);box(T,s*(.12+o*1.1),1.15,-.12,.04,.5,.05,[.85,.75,.45])}}
  sign(xf(l.x,3.28,l.z+.36,PI),5.6,1.4,'main',L.k!==3,1.55+(all?.15:0))}}
for(const[x,z,y]of L.tape){const T=xf(x,.012,z,y),c=[.25,.55,.95];box(T,0,0,.05,.07,.004,.6,c);for(const s of[-1,1])box(mul(T,xf(s*.1,0,-.16,s*-.75)),0,0,0,.07,.005,.34,c)}
if(E.on&&hypot(E.x-G.x,E.z-G.z)<42)(L.k===20?eyeM:mascot)(E);props();if(Vf.on){if(Vf.id!=null)person({...Vf,st:0,torch:0,pi:0},1);else figure()}for(const p of NET.P.values())if(p.nx!=null&&G.mode!=='title')person(p)}
let fw=0,fh=0,ms,fb,ft,mfb,rq=1,shq=true,dt2,gt,gf,tw=0,th=0;
function size(){const q=min(devicePixelRatio||1,2)*rq,w=max(2,Math.round((cv.clientWidth||innerWidth)*q)),h=max(2,Math.round((cv.clientHeight||innerHeight)*q));if(w===fw&&h===fh)return;fw=cv.width=w;fh=cv.height=h;
for(const x of ms||[])gl.deleteRenderbuffer(x);for(const x of[ft,dt2,gt])if(x)gl.deleteTexture(x);if(gf)gl.deleteFramebuffer(gf);if(fb){gl.deleteFramebuffer(fb);gl.deleteFramebuffer(mfb)}
const n=min(4,gl.getParameter(gl.MAX_SAMPLES));ms=[gl.createRenderbuffer(),gl.createRenderbuffer()];mfb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,mfb);[[gl.RGBA8,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]].forEach(([f,a],i)=>{gl.bindRenderbuffer(gl.RENDERBUFFER,ms[i]);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,ms[i])});
ft=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ft);gl.texStorage2D(gl.TEXTURE_2D,1+floor(Math.log2(max(w,h))),gl.RGBA8,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ft,0);
const T2=(u,f,w,h,m)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,m],[gl.TEXTURE_MAG_FILTER,m],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x};
dt2=T2(8,gl.DEPTH_COMPONENT24,w,h,gl.NEAREST);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dt2,0);
const q2=min(1,1280/max(w,h));tw=Math.round(w*q2);th=Math.round(h*q2);gt=T2(9,gl.RGBA8,tw,th,gl.LINEAR);gf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,gf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,gt,0)}
function scene(x,z,yaw,far,n0=DYN.n){gl.bindVertexArray(vao);const s=sin(yaw),c=cos(yaw);for(const[a,b,o,n]of L.ch){const dx=a-x,dz=b-z,d=hypot(dx,dz);if(d>far+9||(d>10&&dx*s-dz*c<-8.6))continue;gl.drawArrays(gl.TRIANGLES,o,n)}if(n0){gl.bindVertexArray(dao);gl.drawArrays(gl.TRIANGLES,0,n0)}}
function draw(){if(!L)return;size();const asp=fw/fh,vf=(asp<1?76:62)*PI/180,py=1/Math.tan(vf/2),px=py/asp;G.hf=Math.atan(1/px);
const sh=opt.f?.2:1,dg=G.mode==='die';let yaw=G.yaw+(G.sqv||0)*.03*sin(G.t*3.1),pi=G.pi,ro=(G.down?.5:0)+(G.sqv||0)*(.13+.03*sin(G.t*2.2))+sin(G.ph*PI)*.006*sh+sin(G.t*.6)*.006+(L.k===18?G.lean||0:0),ey=G.y+(G.fy||0)+(G.jy||0)+sin(G.ph*PI*2)*.032*(G.duck?.5:1)*sh,ex=G.x,ez=G.z;if(dg){pi=mix(G.pi,0,clamp(G.dt*9));const a=.07;yaw+=(random()-.5)*a*sh;pi+=(random()-.5)*a*sh;ro+=(random()-.5)*.09*sh;}
const eyeY=ey,T3=third();if(T3){const c=camAt(G.y+(G.fy||0)+(G.jy||0));[ex,ey,ez]=c.e;yaw=c.yaw;pi=c.pi;ro=0}
const D=xf(0,0,0,yaw,pi,ro),v3=(u,a)=>gl.uniform3f(u,a[0],a[1],a[2]),neg=v=>[-v[0],-v[1],-v[2]];G.cam={D,px,py,e:[ex,ey,ez]};tags(D,px,py,ex,ey,ez);let lx=null;{const o=[G.x,G.z,G.yaw];if(T3){G.x=ex;G.z=ez;G.yaw=yaw}dyn();[G.x,G.z,G.yaw]=o}fluff();const sn=O.n;if(G.mode==='play'||G.mode==='pause'){if(T3){const p=selfP();person(p);if(G.torch)lx=p.lx}else{weapon(ey);lx=handTorch(ey)}}if(G.skv){const p={id:0,skin:mySkin,x:ex+sin(yaw)*2.5,z:ez-cos(yaw)*2.5,yaw:yaw+PI+.6*sin(G.t*.8),pi:0,ph:G.t*1.4,mvg:.75,torch:1,st:0};person(p)}gl.bindBuffer(gl.ARRAY_BUFFER,db);gl.bufferData(gl.ARRAY_BUFFER,O.a.subarray(0,O.n*12),gl.DYNAMIC_DRAW);
const tOn=G.skv||G.torch&&G.mode!=='title'?1:0,TD=G.skv?xf(0,0,0,yaw,pi):xf(0,0,0,dg?yaw:G.ty+sin(G.ph*PI)*.015,(dg?pi:G.tp)-.02+sin(G.ph*PI*2)*.01),low=hgt(G.x,G.z)<1.2,to=[ex+D.r[0]*(low?.1:.2)-D.u[0]*.16,ey-(low?.1:.22),ez+D.r[2]*(low?.1:.2)-D.u[2]*.16];if(lx&&!low){to[0]=lx[0];to[1]=lx[1];to[2]=lx[2]}
const k60=.6*2;gl.enable(gl.DEPTH_TEST);
if(tOn&&shq){gl.bindFramebuffer(gl.FRAMEBUFFER,smf);gl.viewport(0,0,SMS,SMS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P3.p);const u=P3.u;v3(u.eye,to);v3(u.cR,TD.r);v3(u.cU,TD.u);v3(u.cF,neg(TD.b));gl.uniform2f(u.pr,k60,k60);scene(G.x,G.z,G.ty,15,sn)}
gl.bindFramebuffer(gl.FRAMEBUFFER,mfb);gl.viewport(0,0,fw,fh);{let q=[0,0,0];if(L.fog&&G.mode!=='title'){const h=mix(.03,1,clamp(.2+lightAt(clamp(G.x,0,L.N-1),clamp(G.z,0,L.N-1)))*G.pw);q=[.32,.26,.13].map((v,i)=>{const c=L.tint[i]**2*v*h*1.25*G.ex;return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14))**.4545})}gl.clearColor(...q,1)}gl.clear(16640);gl.useProgram(P1.p);const u=P1.u;
v3(u.eye,[ex,ey,ez]);v3(u.cR,D.r);v3(u.cU,D.u);v3(u.cF,neg(D.b));v3(u.tint,L.tint);v3(u.lampP,G.mf>0&&G.mz||E.on&&E.lp||(L.tv?[L.tv[0]+sin(L.tv[2])*.75,1.05,L.tv[1]-cos(L.tv[2])*.75]:[0,-99,0]));v3(u.lampC,L.tv&&!(G.mf>0)&&!E.on?[.1,.16,1]:[1,.5,.2]);v3(u.tp,to);v3(u.tR,TD.r);v3(u.tU,TD.u);v3(u.tF,neg(TD.b));gl.uniform2f(u.pr,px,py);v3(u.wv,[G.x,G.z,G.wv?G.wv.r:1e3]);{const a=new Float32Array(12),b=new Float32Array(9);let i=0;for(const p of NET.P.values())if(i<3&&p.torch&&p.st!==1&&p.lx&&G.mode!=='title'){a.set([...p.lx,1],i*4);const c=cos(p.pi);b.set([sin(p.yaw)*c,sin(p.pi),-cos(p.yaw)*c],i*3);i++}gl.uniform4fv(u['oT[0]'],a);gl.uniform3fv(u['oD[0]'],b)}
for(const[k,v]of Object.entries({siz:L.N,t:G.t%1000,pw0:G.pw,flk:G.flk,torch:tOn*(dg?.8:1)*(G.tk??1),lampI:G.mf>0?(opt.f?.8:2.6):E.on?E.lamp*(dg?1.4:.8):L.tv?1.5+.12*sin(G.t*47):0,here:clamp(.2+lightAt(clamp(G.x,0,L.N-1),clamp(G.z,0,L.N-1))),rip:G.rip*(opt.f?.1:.5),shOn:shq?1:0,stripH:L.strip,expo:G.mode==='title'?1:G.ex,sun:L.sun?1:0,fk:L.fog||0}))gl.uniform1f(u[k],v);
for(const[k,v]of[['tW',1],['tC',2],['tL',3],['tM',4],['tS',5],['tE',6],['tD',7],['tV',10]])gl.uniform1i(u[k],v);
scene(ex,ez,yaw,L.fog?52:64);
gl.bindFramebuffer(gl.READ_FRAMEBUFFER,mfb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb);gl.blitFramebuffer(0,0,fw,fh,0,0,fw,fh,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,gf);gl.viewport(0,0,tw,th);gl.disable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ft);gl.generateMipmap(gl.TEXTURE_2D);
gl.useProgram(P2.p);let w=P2.u;gl.uniform1i(w.s,0);gl.uniform1i(w.z,8);gl.uniform1f(w.ao,shq?1:0);gl.uniform2f(w.pr,px,py);gl.uniform1f(w.rf,shq?1:0);gl.uniform3f(w.up,D.r[1],D.u[1],-D.b[1]);gl.uniform1f(w.red,dg?clamp(G.dt-.5)*.7:(G.red||0)*.5);gl.uniform2f(w.rs,fw,fh);gl.drawArrays(gl.TRIANGLES,0,3);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,fw,fh);gl.useProgram(P4.p);w=P4.u;gl.uniform1i(w.s,9);gl.uniform1f(w.t,G.t%600);gl.uniform1f(w.k,opt.k);gl.uniform1f(w.calm,opt.f?.25:1);gl.uniform1f(w.st,(dg?clamp(G.dt-.9)*1.8+.1:G.st)*(opt.f?.35:1));gl.uniform2f(w.rs,tw,th);gl.drawArrays(gl.TRIANGLES,0,3)}

let last=0,slow=0,held=false;
function frame(n){requestAnimationFrame(frame);if(held)return;const raw=(n-last)/1000;last=n;
if(raw>.034&&raw<.3&&G.mode!=='load')slow++;else slow=max(0,slow-.5);if(slow>45){slow=0;if(rq>.7)rq*=.82;else if(shq)shq=false;else if(rq>.5)rq*=.85}
tick(clamp(raw,.001,.05));if(G.mode!=='load')draw()}
function tick(dt){if(live())update(dt);if(L&&NET.on&&(live()||G.mode==='die'))netTick(dt);if(false);else if(G.mode==='title'){G.t+=dt;if(L.k===40)sullyPeek(dt);G.yaw=G.tyw+sin(G.t*.16)*.1;E.lamp=opt.f||sin(G.t*1.7)+sin(G.t*4.1)>-1.2?1:.25;E.open=.35+.3*sin(G.t*.7)}else if(G.mode==='die'){G.t+=dt;G.dt+=dt;G.pw+=(.12-G.pw)*min(1,dt*12);E.open=mix(E.open,1.05,min(1,dt*9));if(G.dt>1.8&&NET.on){if(NET.sv){Object.assign(E,NET.sv);NET.sv=null}G.mode='play';G.down=1;G.st=.6;if(NET.host&&!NET.P.size||![...NET.P.values()].some(p=>p.st!==1))cap('Nobody is left standing.',3);else cap('It left you for later. A friend can pull you up.',6)}else if(G.dt>1.8){G.mode='dead';$('fade').style.opacity=1;setTimeout(died,500)}}
if(G.mode!=='pause'){if(cap.t>0&&(cap.t-=dt)<=0)$('cap').textContent='';if(snd.t>0&&(snd.t-=dt)<=0)$('snd').textContent=''}}

function title(){if(SM.on){sullyTitle();return}seed=77123;G.ending=false;G.k=1;gen(1);L.brk.forEach(b=>b.on=b.a=1);const[fx,fz]=L.face,up=innerWidth<innerHeight;G.x=fx-1.1;G.z=fz+(up?9.4:8.2);G.tyw=.08;G.yaw=G.tyw;G.pi=up?-.17:.02;G.y=1.5;G.duck=false;G.mode='title';G.pw=1;G.st=G.rip=G.dark=G.red=0;Vf.on=false;const p=[fx-(up?.75:-.6),fz+(up?3.9:4.3)];tvOff();tapeStop();G.fs=0;G.gun=0;G.armed=0;G.pt=[];Q.on=false;$('fire').hidden=true;G.frz=0;E.wave=0;E.fou=false;E.skin='';E.fall=0;Object.assign(E,{on:true,x:p[0],z:p[1],yaw:atan2(G.x-p[0],-(G.z-p[1])),mode:'show',fold:0,lamp:1,open:.5,tilt:.18,ph:0,base:0});
show('title');$('fade').style.opacity=0}

/* ---------- input ---------- */
let lpF=null;const joy=$('joy'),nub=joy.firstElementChild;let jp=null,lp=null;
const tps={};addEventListener('pointerup',e=>{const t=tps[e.pointerId];delete tps[e.pointerId];if(t&&performance.now()-t.t<350&&hypot(e.clientX-t.x,e.clientY-t.y)<14)tapAt(...(document.pointerLockElement===cv?[cv.clientWidth/2,cv.clientHeight/2]:[e.clientX,e.clientY]))},true);
cv.addEventListener('pointerdown',e=>{if(G.mode!=='play')return;e.preventDefault();tps[e.pointerId]={x:e.clientX,y:e.clientY,t:performance.now()};if(e.pointerType!=='mouse')try{cv.setPointerCapture(e.pointerId)}catch{}
if(e.pointerType==='mouse'){if(document.pointerLockElement===cv){if(G.armed)shootEN();else if(G.fs&&G.fs<3)fire()}lp={id:e.pointerId,x:e.clientX,y:e.clientY};try{const p=cv.requestPointerLock();p?.catch?.(()=>{})}catch{}}
else if(e.clientX<innerWidth*.45&&!jp){jp={id:e.pointerId,x:e.clientX,y:e.clientY};joy.style.left=e.clientX+'px';joy.style.bottom='auto';joy.style.top=e.clientY+'px';joy.style.margin='-60px 0 0 -60px';joy.style.opacity=1}
else if(!lp)lp={id:e.pointerId,x:e.clientX,y:e.clientY}});
const look=(dx,dy,k)=>{G.yaw+=dx*k*opt.s;G.pi=clamp(G.pi-dy*k*opt.s,-1.3,1.3)};
addEventListener('pointermove',e=>{if(document.pointerLockElement===cv){if(G.mode==='play')look(e.movementX,e.movementY,.0024);return}
if(jp&&e.pointerId===jp.id){const dx=e.clientX-jp.x,dy=e.clientY-jp.y,d=hypot(dx,dy)||1,m=min(d,52);inp.x=dx/d*m/52;inp.y=-dy/d*m/52;inp.run=d>58;joy.classList.toggle('run',inp.run);nub.style.transform=`translate(${dx/d*m}px,${dy/d*m}px)`}
else if(lp&&e.pointerId===lp.id){if(G.mode==='play')look(e.clientX-lp.x,e.clientY-lp.y,.0062);lp.x=e.clientX;lp.y=e.clientY}});
const relJ=()=>{jp=null;inp.x=inp.y=0;inp.run=false;nub.style.transform='';joy.classList.remove('run');joy.style.cssText=''},up=e=>{if(jp&&e.pointerId===jp.id)relJ();if(lp&&e.pointerId===lp.id)lp=null};
addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('contextmenu',e=>e.preventDefault());
const roomUp=()=>{for(const[a,b]of[[0,0],[.27,0],[-.27,0],[0,.27],[0,-.27]])if(tile(G.x+a,G.z+b)===0&&hgt(G.x+a,G.z+b)<1.2)return false;return true};
const jump=()=>{if(G.sit){standUp();return}G.jq=G.t;if(G.down||G.frz||G.sq||G.crawl||G.jy>0||G.jv>0||hgt(G.x,G.z)<1.9)return;if(G.duck){duck();return}G.jv=L.tramp&&!G.deck&&L.tramp.some(q=>inR(q))?5.4:3.5;G.jy=.001;S0.step(false)};
const duck=()=>{if(G.down)return;if(G.sit)standUp();if(G.duck&&!roomUp()){snd('no room to stand');return}G.duck=!G.duck;btns()},lite=()=>{G.torch=!G.torch;S.click();btns()},tape=()=>{L.tape.push([G.x+sin(G.yaw)*.5,G.z-cos(G.yaw)*.5,G.yaw]);if(L.tape.length>60)L.tape.shift();cast({t:'tp',a:L.tape[L.tape.length-1]});if(ac)nz(mas,1,1800,.35,.35,'bandpass',2,0,3200)};
const tap=(id,f)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();if(G.mode==='play')f()});tap('bJ',jump);tap('bC',duck);tap('bL',lite);tap('bT',tape);tap('bV',setView);$('look').onclick=skinOpen;$('skb').onclick=skinShut;$('look2').onclick=()=>{setSkin(mySkin+1);$('look2').textContent='Outfit: '+SKINS[mySkin][0]};$('bV').textContent=['1st','Back','Front'][view];tap('use',use);{const f=$('fire');let h=0;f.addEventListener('pointerdown',e=>{e.preventDefault();try{f.setPointerCapture(e.pointerId)}catch{}shootEN();h=setInterval(()=>{if(G.mode==='play')shootEN()},90);lpF={x:e.clientX,y:e.clientY}});const up=()=>{clearInterval(h);lpF=null};f.addEventListener('pointerup',up);f.addEventListener('pointercancel',up);f.addEventListener('pointermove',e=>{if(lpF&&G.mode==='play'){look(e.clientX-lpF.x,e.clientY-lpF.y,.0062);lpF={x:e.clientX,y:e.clientY}}})}
const KM={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),m=KM[k]||k;if(G.mode==='play'&&!e.repeat){if(m==='c')duck();if(m==='f')lite();if(m==='t')tape();if(m==='v')setView();if(m===' ')jump();if(m==='e'||m==='enter'){if(G.armed&&!G.use)shootEN();else if(!G.use&&L.doors)tapAt(cv.clientWidth/2,cv.clientHeight/2);else use()}if(m==='p'||m==='escape')pause()}else if(G.mode==='pause'&&m==='escape'&&!e.repeat)resume();if(G.mode==='play'&&/^(arrow|[ ])/.test(k))e.preventDefault();K[m]=true});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();K[KM[k]||k]=false});
function clear(){for(const k in K)K[k]=false;relJ();lp=null}
function pause(){if(G.mode!=='play')return;$('netp').hidden=!NET.on;$('look2').textContent='Outfit: '+SKINS[mySkin][0];G.mode='pause';clear();show('menu');if(!NET.on)ac?.suspend()}
function resume(){show(null);G.mode='play';ac?.resume()}
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();ac?.suspend()}else if(G.mode!=='pause')ac?.resume()});addEventListener('blur',()=>clear());
$('pause').onclick=pause;$('res').onclick=resume;
$('nm').value=myName;$('nm').onkeydown=e=>e.stopPropagation();$('nm').onchange=()=>saveName();
const quit=()=>{leave();ac?.resume();if(ac){hum.gain.value=.1;}$('fade').style.opacity=1;G.mode='load';setTimeout(title,500)};$('quit').onclick=$('dq').onclick=quit;
$('co').onclick=()=>{lobby();show('lob')};$('lback').onclick=()=>{leave();lobby();say('');show('title')};$('lhost').onclick=hostGame;$('ljoin').onclick=joinGame;$('lin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')joinGame()};
$('lgo').onclick=()=>fresh(0);$('lshare').onclick=async()=>{const u=location.href.split(/[?#]/)[0]+'?code='+NET.code,t='Lou’s Fun Barn: join my game with code '+NET.code;try{if(navigator.share)await navigator.share({title:'Lou’s Fun Barn',text:t,url:u});else{await navigator.clipboard.writeText(u);say('Link copied.')}}catch(e){if(e.name!=='AbortError')say('Your code is '+NET.code)}};
const fresh=(k,e=false)=>{audio();G.time=0;G.deaths=0;G.told=0;Vf.a=0;G.pwr=k===2?2:0;G.ms=0;if(k>=16)G.k=-1;enter(k,e)};$('start').onclick=()=>SM.on?fresh(40):fresh(0);let cpFrom='title';const cpOpen=f=>{cpFrom=f;if(SM.on){sullyList();return}$('cpl').replaceChildren(...CPS.map((c,i)=>{const b=document.createElement('button');const lk=i>topCp;b.disabled=lk;b.textContent=lk?'Locked':c[0]+(i===cp?' (last played)':'');b.className=i===cp?'last':'';b.onclick=()=>fresh(c[1],!!c[2]);return b}));{const b=document.createElement('button');b.textContent='New chapter: Kou';b.onclick=()=>{location.href='../kou-shift/'};$('cpl').append(b)}try{if(localStorage.getItem('shift-street')){const b=document.createElement('button');b.textContent='Secret: Lost Lane';b.onclick=()=>fresh(16);$('cpl').append(b)}if(localStorage.getItem('shift-town')){const b=document.createElement('button');b.textContent='Secret: the town below';b.onclick=()=>fresh(18);$('cpl').append(b)}if(localStorage.getItem('shift-lost')){const b=document.createElement('button');b.textContent='Secret: The Lost Time';b.onclick=()=>fresh(20);$('cpl').append(b)}for(const[k,n]of[[24,'Secret: the school'],[26,'Secret: the bigger play house'],[28,'Secret: the Far Side'],[30,'Secret: behind the tiny door']])if(localStorage.getItem(k===30?'shift-old':'shift-big'+k)){const b=document.createElement('button');b.textContent=n;b.onclick=()=>fresh(k);$('cpl').append(b)}}catch{}show('cps')};
$('cont').onclick=()=>cpOpen('title');$('lcp').onclick=()=>cpOpen('lob');$('cpb').onclick=()=>show(cpFrom);
$('again').onclick=()=>{if(G.won)fresh(0);else enter(G.k,false,L.brk.map(b=>b.on).sort((a,b)=>b-a))};
$('oF').checked=opt.f;$('oC').checked=opt.c;$('oS').value=opt.s;$('oV').value=opt.v;$('oK').value=opt.k;
const so=()=>{opt.k=+$('oK').value;opt.f=$('oF').checked;opt.c=$('oC').checked;opt.s=+$('oS').value;opt.v=+$('oV').value;if(mas)mas.gain.value=opt.v;try{localStorage.setItem('shift-opt',JSON.stringify(opt))}catch{}};for(const i of['oF','oC','oS','oV','oK'])$(i).oninput=so;
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
// iPhone web app: bring sound back after a call or app switch, keep the screen on, no pinch zoom
let wl=null;const awake=async()=>{try{if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}catch{}};
addEventListener('pointerup',()=>{tvPlay();if(ac&&ac.state!=='running'&&G.mode!=='pause')ac.resume().catch(()=>{});if(G.mode==='play')awake()});
for(const t of['gesturestart','gesturechange','dblclick'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
$('lin').addEventListener('blur',()=>scrollTo(0,0));
brand();title();requestAnimationFrame(frame);
{const c=new URLSearchParams(location.search).get('code');if(c&&/^[A-Za-z]{5}$/.test(c)){$('lin').value=c.toUpperCase();lobby();show('lob');say('Tap Join to enter your friend’s game.')}}
