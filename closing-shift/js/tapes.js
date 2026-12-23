// Lost tapes: find one, tap a TV, watch it, and the TV hands it back
const TP=[{id:'move',n:'MOVING DAY',s:0,e:7,q:[[.6,'TV: footsteps, a sofa dragging'],[4.9,'TV: something stops']],f:[[.6,'thump'],[1.4,'scrape'],[2.2,'thump'],[3,'thump'],[3.8,'thump'],[5,'creak'],[6.1,'whisper']]},
{id:'party',n:'LOU, AGE 7',s:7,e:14,q:[[.3,'TV: a birthday song, slowing down'],[4.2,'TV: nobody is singing now']],f:[[.3,'jingle'],[3,'giggle'],[4.3,'thump'],[5.6,'screech']]},
{id:'copy',n:'COPY 9 OF 9',s:14,e:21,q:[[.5,'TV: a camera flash'],[4.6,'TV: somebody crying']],f:[[.9,'click'],[2.3,'click'],[3.7,'click'],[4.7,'sob']]},
{id:'stack',n:'DO NOT WATCH',s:21,e:29,q:[[.4,'TV: “If you found this, listen.”'],[3.2,'TV: “It is slow. It only needs to touch you once.”'],[6,'TV: the tape is chewed up']],f:[[.4,'whisper'],[2,'thump'],[2.9,'thump'],[3.8,'thump'],[4.7,'thump'],[5.6,'screech']]}];
let tpV=null,VP=null;const TH={own:[],seen:[]};try{for(const k of['own','seen'])TH[k]=(JSON.parse(localStorage.getItem('shift-tape-'+k))||[]).filter(i=>TP.some(t=>t.id===i))}catch{}
const tapeSave=()=>{try{for(const k of['own','seen'])localStorage.setItem('shift-tape-'+k,JSON.stringify(TH[k]))}catch{}};
function tapeMesh(T,n){rb(T,0,0,0,.2,.03,.11,.006,[.05,.05,.055],3);box(T,0,.016,.012,.15,.002,.05,[.93,.9,.78]);box(T,0,.0172,.004,.12,.001,.008,[.7,.1,.08]);box(T,0,.0172,.02,.1,.001,.006,[.15,.15,.2]);for(const s of[-1,1])tube(mul(T,xf(s*.045,0,-.032)),.017,.017,.012,.0165,10,[.75,.75,.72])}
// where each one is lying
function tapeSpots(){const l=[];if(L.k===16&&L.nt)l.push(['move',L.ups[L.sec][0]+12.6,.03,L.ups[L.sec][1]+6.35]);if(L.k===18){l.push(['party',16.2,.03,61.4],['copy',DK.x1-.7,DK.y+.03,DK.z0+.7]);if(L.tapeAt)l.push(['stack',...L.tapeAt])}return l}
function tapeStart(){tapeStop();L.tps=tapeSpots()}
function tapeStop(){if(VP){VP=null;try{tpV?.pause()}catch{}}}
function tapeVid(){if(tpV)return;tpV=document.createElement('video');Object.assign(tpV,{muted:true,playsInline:true,preload:'auto'});tpV.setAttribute('muted','');tpV.setAttribute('playsinline','');tpV.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';for(const[s,t]of[['tapes.mp4?v=22','video/mp4'],['tapes.webm?v=22','video/webm']]){const e=document.createElement('source');e.src=s;e.type=t;tpV.append(e)}document.body.append(tpV)}
const nearTV=()=>{let b=null,bd=2.7;for(const t of L.tvs||[]){const g=t[4]||1,d=hypot(t[0]-G.x,t[1]-G.z)-(g>1?5.4:0);if(d<bd&&los(G.x,G.z,mix(t[0],G.x,.35),mix(t[1],G.z,.35),0,1)){bd=d;b=t}}return b};
const nextTape=()=>TP.find(t=>TH.own.includes(t.id)&&!TH.seen.includes(t.id))||TP.filter(t=>TH.own.includes(t.id))[(TH.i=(TH.i||0))%max(1,TH.own.length)];
function tapePlay(tv){if(VP||!TH.own.length||G.mode!=='play')return;const t=nextTape();if(!t)return;TH.i++;tapeVid();VP={t,tv,p:'in',u:0,c:0,f:0};S0.clunk(tv[0],tv[1],.6);cap('You push in the tape: “'+t.n+'”.',2.4);
 // iOS only starts video from a touch, so start it now and hold it
 try{tpV.currentTime=t.s+.02;const p=tpV.play();p?.then?.(()=>{if(VP&&VP.p==='in')tpV.pause()}).catch(()=>{})}catch{}}
function tapeEject(){const p=VP;if(!p||p.p==='out')return;p.p='out';p.u=0;try{tpV.pause()}catch{}S0.clunk(p.tv[0],p.tv[1],.6);S0.scrape();if(!TH.seen.includes(p.t.id)){TH.seen.push(p.t.id);tapeSave()}G.st=opt.f?.1:.3}
function tapeTick(dt){for(const s of L.tps||[]){if(TH.own.includes(s[0]))continue;const d=hypot(s[1]-G.x,s[3]-G.z),up=abs((G.fy||0)-(s[2]>3?DK.y:0))<1.5;if(d<1.7&&up){const t=TP.find(q=>q.id===s[0]);G.use={t:'tp',lab:'Take the tape',f:()=>{TH.own.push(s[0]);tapeSave();S0.key(s[1],s[3]);cap('A tape: “'+t.n+'”. Tap a TV to play it.  '+TH.own.length+' of '+TP.length,4)}}}}
const p=VP;if(!p){if(TH.own.length&&!G.use&&!G.sit){const v=nearTV();if(v&&(v[0]-G.x)*sin(G.yaw)-(v[1]-G.z)*cos(G.yaw)>0)G.use={t:'tv',lab:'Play tape',f:()=>tapePlay(v)}}return}
p.u+=dt;const[x,z]=p.tv,d=hypot(x-G.x,z-G.z);if(p.p==='in'){if(p.u>.9){p.p='on';p.u=0;G.st=opt.f?.1:.35;S0.glitch();try{tpV.play()?.catch(()=>{})}catch{}}return}
if(p.p==='on'){const ok=tpV&&tpV.readyState>=2&&!tpV.seeking&&tpV.currentTime>=p.t.s-.1;const u=ok?tpV.currentTime-p.t.s:0;if(!ok&&p.u>7){cap('Just static. The tape will not play here.',3);tapeEject();return}
 while(p.c<p.t.q.length&&u>=p.t.q[p.c][0]){if(d<9)snd0(p.t.q[p.c][1],x,z);p.c++}while(p.f<p.t.f.length&&u>=p.t.f[p.f][0]){if(d<14)S0[p.t.f[p.f][1]](x,z,.6);p.f++}
 if(!G.use||G.use.t==='sit')if(d<3&&!G.sit)G.use={t:'tv',lab:'Eject',f:tapeEject};if(ok&&u>=p.t.e-p.t.s-.06||d>22)tapeEject();return}
if(p.p==='out'&&p.u>.9){VP=null;const n=TP.length-TH.own.length;cap(n?'It gives the tape back. '+n+(n===1?' more tape is':' more tapes are')+' out there.':'It gives the tape back. That was the last one.',3.4)}}
function tapeProps(){const t=G.t;for(const s of L.tps||[]){if(TH.own.includes(s[0])||hypot(s[1]-G.x,s[3]-G.z)>15)continue;const T=xf(s[1],s[2]+.012,s[3],.6);tapeMesh(T);if(sin(t*3)>.2)box(T,.085,.018,-.04,.014,.003,.014,[1,.2,.1],4,0,0)}
if(VP&&VP.p!=='on'){const v=VP.tv,g=v[4]||1,k=VP.p==='in'?clamp(VP.u/.8):1-clamp(VP.u/.8),e=k*k*(3-2*k),a=[G.x+sin(G.yaw)*.45,G.y+(G.fy||0)-.3,G.z-cos(G.yaw)*.45],T=xf(v[0],0,v[1],v[2]),b=ap(T,.05*g,.25*g,-.3*g),c=ap(T,.05*g,.25*g,-.1*g),p=e<.8?lp3(a,b,e/.8):lp3(b,c,(e-.8)/.2);const yw=mix(G.yaw,G.yaw,e);tapeMesh(xf(p[0],p[1],p[2],yw,mix(.5,0,e)))}}
const tapeTex=()=>{if(VP&&VP.p==='on'&&tpV&&tpV.readyState>=2&&!tpV.seeking&&tpV.currentTime>=VP.t.s-.1){tvPut(tpV);return true}return false};
