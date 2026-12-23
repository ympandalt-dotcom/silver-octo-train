/* ---------- audio ---------- */
let ten=null,ac=null,mas,hum,drone,nb;const opt={k:.55,f:matchMedia('(prefers-reduced-motion:reduce)').matches,c:true,s:1,v:.8};
try{Object.assign(opt,JSON.parse(localStorage.getItem('kou-opt')||'{}'))}catch{}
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
splash:A3((o,g)=>{nz(o,g,1500,.35,1.5,'bandpass',.8,0,500);nz(o,g,400,.4,1.6,'lowpass',1,.04)}),
munch(){if(ac){for(let i=0;i<4;i++){nz(mas,1,900+random()*700,.09,1.1,'bandpass',2,i*.2);nz(mas,1,260,.1,.8,'lowpass',1,i*.2)}}},
slurp(){if(ac)nz(mas,1,500,.8,.9,'bandpass',5,0,1900)},
glitch(){if(ac){nz(mas,1,3000,.3,.9,'highpass');tn(mas,1,1200,.35,.2,'square',0,90)}}};
