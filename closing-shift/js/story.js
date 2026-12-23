// After the kids' shop: the indoor road and the cat (4), Fou's rooms (6), and home (8)
const Q={},ST={};
LV[4]={N:44,S:8,tint:[1,.95,.76],strip:5.3};LV[6]={N:44,S:8,tint:[1,.97,.88],strip:2.6};LV[8]={N:60,S:5,tint:[1,1,1],strip:30,sun:1};
const lit4=(x,z,y,i=1,f=0,w=1.2,h=.4)=>{y-=.012;quad([[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2]],[0,-1,0],[1,.98,.88],4,1,f);L.lights.push([x,z,f,i,w,h])};
function stopSign(T,pole=0,r=.42){const k=mul(T,xf(0,0,0,0,-PI/2)),o=mul(k,xf(0,0,0,PI/8));disc(o,r,.012,8,[.9,.88,.82],3);disc(o,r*.92,.02,8,[.62,.05,.05],3);disc(o,r,-.012,8,[.55,.55,.53],3,-1);tube(o,r,r,-.012,.012,8,[.7,.7,.68],3);sign(mul(T,xf(0,0,-.026)),r*1.5,r*.5,'stop');if(pole)limb(ap(T,0,-r*.6,.03),ap(T,0,-pole,.03),.05,[.5,.52,.5])}
function kidsOn(s=.62){const a={...F},b=FB.slice(),c=WD.slice();FB.splice(0,9,[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45],[.72,.5,.82],[.98,.58,.35]);WD.splice(0,9,[.95,.9,.8],[.98,.8,.4],[.55,.8,.85],[.95,.6,.6]);for(const k in a)F[k]=(T,...q)=>a[k]({r:shade(T.r,s),u:shade(T.u,s),b:shade(T.b,s),t:T.t},...q);return()=>{Object.assign(F,a);FB.splice(0,9,...b);WD.splice(0,9,...c)}}
const toys=(x0,z0,x1,z1,n)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,R()),z=mix(z0,z1,R()),c=pick([[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45]]);if(R()<.5){const s=.16+R()*.12;rb(xf(x,s/2,z,R()*6),0,0,0,s,s,s,.02,c,3)}else ell(xf(x,.1,z),0,0,0,.1,.1,.1,c,3,12,8)}};
const cone=(x,z)=>{const T=xf(x,0,z,R());box(T,0,.02,0,.36,.04,.36,[.1,.1,.1]);tube(T,.13,.03,.04,.62,12,[.92,.36,.1],8);tube(T,.1,.075,.24,.36,12,[.92,.9,.85],8);L.circ.push([x,z,.17])};
function build(k){const I=xf(0,0,0);L.goal='';
if(k===4){// a street that somebody built indoors
 room(18,22,25,41,5.4,0,4,0);room(3,15,40,21,5.4,0,4,0);room(30,5,37,14,5.4,0,4,0);room(5,22,8,27,2.7,0,0,0);room(13,11,16,14,2.7,0,0,0);
 L.start=[22,39.5,0];const Y=[.85,.65,.15],Wt=[.82,.8,.74],ln=(x,z,w,d,c)=>box(I,x,.008,z,w,.008,d,c);
 for(let z=24;z<41;z+=2.6)ln(22,z,.13,1.4,Y);for(let x=5;x<40;x+=2.6)ln(x,18.5,1.4,.13,Y);for(let z=7;z<14;z+=2.6)ln(34,z,.13,1.4,Y);ln(23.9,22.3,3.4,.4,Wt);ln(34,14.6,7,.4,Wt);for(let i=0;i<7;i++)ln(18.9+i*.95,20.5,.5,1.6,Wt);
 for(const[x,z,w,d]of[[18.35,31.9,.7,19.8],[25.65,31.9,.7,19.8],[30.35,9.9,.7,9.8],[37.65,9.9,.7,9.8],[10,21.7,16,.6],[33.3,21.7,15,.6],[8,15.3,10,.6],[23.4,15.3,13,.6]])box(I,x,.05,z,w,.1,d,[.56,.55,.52]);
 for(const[x,z,f]of[[22,38,0],[22,33,0],[22,28,1],[22,23.5,0],[8,18.5,1],[14,18.5,0],[28,18.5,0],[34,18.5,0],[34,12,0],[34,7.5,0],[39,18,1]])lit4(x,z,5.4,2.5,f,2,.5);lit4(6.5,25,2.7,.8,1);lit4(14.5,12.5,2.7,.8);
 // signs where signs should not be
 for(const[x,y,z,a]of[[18.04,1.7,35,PI/2],[18.04,2.9,33.4,PI/2],[18.04,1.3,30,PI/2],[25.96,2.1,36,-PI/2],[25.96,3.4,31,-PI/2],[25.96,1.2,28,-PI/2],[25.96,2.3,26.4,-PI/2],[10,2,15.04,PI],[19,3.1,15.04,PI],[21.3,1.5,15.04,PI],[23.4,2.4,15.04,PI],[26,1.4,15.04,PI],[3.04,2.2,17,PI/2],[3.04,1.4,19.6,PI/2],[12,2.2,21.96,0],[28.6,1.8,21.96,0],[36,2.6,21.96,0],[40.96,2,18.4,-PI/2],[30.04,2.2,11,PI/2],[37.96,2.4,9,-PI/2]])stopSign(xf(x,y,z,a,0,(R()-.5)*.7),0,.36+R()*.16);
 for(const[x,z]of[[20.2,34.5],[24,31],[23.6,37.2],[20,26.3],[11.5,17.2],[16,20],[27.5,19.8],[36.5,17],[32,12.4],[22.8,29.4]])stopSign(xf(x,.035,z,R()*6,PI/2),0,.42);
 for(const[x,z,t]of[[24.9,24,.1],[31.3,14.2,-.12],[19,28.4,.5]]){stopSign(xf(x,2.1,z,R()-.5+PI,0,t),2.1);L.circ.push([x,z,.1])}
 for(const[x,z]of[[21,33],[21.5,33.4],[9,19],[29,17],[35.6,16]])cone(x,z);F.arm(xf(12,0,19.4,.8));L.circ.push([12,19.4,.55]);F.lamp(xf(12.9,0,19.8),true);L.circ.push([12.9,19.8,.2]);F.tv(xf(6.3,0,25.8,2));L.circ.push([6.3,25.8,.4]);F.chair(xf(14.4,0,12.2,3));L.circ.push([14.4,12.2,.35]);
 // Fou's little house at the end of the street
 const fz=5,fx=34,H=xf(fx,0,fz,PI);for(let y=0;y<3;y+=.25)for(const s of[-1,1])box(H,s*(y<2.25?2.05:1.45),y+.125,-.15,y<2.25?2.3:2.9,.24,.28,shade([.98,.78,.3],.86+R()*.2));for(let i=0;i<8;i++)box(H,0,3.05+i*.25,-.2,6.9-i*.85,.25,.5,shade([.9,.32,.36],.85+R()*.2),8);
 for(const s of[-1,1]){box(H,s*.94,1.14,-.32,.14,2.28,.1,[.95,.95,.9]);rb(H,s*2.1,1.45,-.32,1.1,1.1,.06,.03,[.95,.95,.9],3);box(H,s*2.1,1.45,-.36,.9,.9,.03,[1,.85,.5],4,1,0);box(H,s*2.1,1.45,-.38,.06,.9,.03,[.95,.95,.9]);box(H,s*2.1,1.45,-.38,.9,.06,.03,[.95,.95,.9])}box(H,0,2.28,-.32,2.02,.14,.1,[.95,.95,.9]);box(H,0,1.13,-.05,1.76,2.26,.02,[.02,.02,.03],4,0,0);sign(xf(fx,3.05,fz+.5,PI),3.2,.8,'kid',false,1.7);
 L.rects.push([fx-3.3,fz-1,fx-.88,fz+.42],[fx+.88,fz-1,fx+3.3,fz+.42]);L.lights.push([fx,fz+1.6,0,1.2,0,0]);L.tv=[20.3,33.3,2.75];L.circ.push([20.3,33.3,.62]);{const t=xf(20.3,0,33.3,2.75),w=[.3,.19,.11],k=[.09,.085,.08];rb(t,0,.5,0,1.15,.05,.62,.02,w,3);rb(t,0,.16,0,1.1,.04,.58,.02,w,3);for(const x of[-.52,.52])for(const z of[-.25,.25]){box(t,x,.27,z,.05,.5,.05,w);ell(t,x,.03,z,.035,.035,.035,[.05,.05,.05],3,8,6)}rb(t,0,.96,.0,1.08,.86,.5,.05,k,3);rb(t,0,.94,.32,.78,.62,.3,.08,[.07,.066,.062],3);rb(t,0,1.02,-.255,.94,.7,.03,.012,[.045,.043,.042],3);for(let i=0;i<3;i++)tube(mul(t,xf(.27+i*.08,.585,-.27,0,-PI/2)),.022,.018,-.01,.02,10,[.5,.48,.42]);ell(t,-.42,.585,-.262,.012,.012,.008,[1,.1,.05],4,8,5);for(let i=0;i<9;i++)box(t,-.25+i*.035,.585,-.258,.012,.05,.012,[.03,.03,.03]);for(const s of[-1,1])limb(ap(t,s*.03,1.39,.05),ap(t,s*.42,1.95,.12),.011,[.7,.7,.68]);rb(t,0,1.4,.05,.16,.05,.1,.02,k,3);rb(t,.05,.235,-.02,.5,.1,.36,.01,[.1,.1,.105],3)}L.house=[fx,fz];L.cat=[22.6,30.6];
}else if(k===6){// inside: Fou's rooms
 const a=(x0,z0,x1,z1,h=2.7)=>room(x0,z0,x1,z1,h,4,5,0);a(18,33,25,41);a(21,31,22,32,2.1);a(12,22,31,30);a(11,26,11,27,2);a(4,22,10,30);a(32,26,32,27,2);a(33,22,39,30);a(21,19,22,21,2.1);a(10,5,33,18,3.4);L.start=[22,39.6,0];
 for(const[x,z,y,f]of[[22,37,2.7,0],[16,26,2.7,0],[22,26,2.7,0],[28,26,2.7,1],[7,26,2.7,0],[36,26,2.7,1],[15,12,3.4,0],[22,12,3.4,0],[29,12,3.4,0],[18.5,8,3.4,0],[25.5,8,3.4,0],[22,16.5,3.4,0]])lit4(x,z,y,2,f);
 const off=kidsOn(),p=(f,x,z,y,r=.42,...q)=>{F[f](xf(x,0,z,y),...q);L.circ.push([x,z,r])};
 p('arm',19.2,35,-PI/2);p('arm',19.2,36.4,-PI/2);p('low',24.6,36,PI/2,.35);p('lamp',24.8,34.2,0,.18,true);
 for(const x of[14,17,26.5,29.5])p('sofa',x,23,PI,.6);p('table',16,27.6,0,.45);for(const s of[-1,1])p('chair',16+s*.7,27.6,s*PI/2,.22);p('table',27,28,.3,.45);p('chair',27,28.7,0,.22);p('cab',12.6,29.6,0,.32);p('cab',30.6,29.6,0,.32);
 for(const z of[23.4,26,28.6])p('bed',5.4,z,PI/2,.6);p('draw',9.4,23,PI,.3);p('lamp',9.6,29.4,0,.18,true);for(const x of[34.4,36,37.6])for(const z of[23.6,25])p('chair',x,z,PI,.22);p('tv',36,29.2,0,.3);
 for(const x of[11.4,32.2])for(const z of[7,10,13,16])p('arm',x,z,x<20?-PI/2:PI/2);p('sofa',16,6.2,PI,.6);p('sofa',28,6.2,PI,.6);off();
 toys(18.6,33.5,25.4,35,8);toys(12.6,24.2,31,29.8,46);toys(6.5,22.6,10.5,30.4,20);toys(33.5,26,39.5,30.4,18);toys(12.6,6,31.6,17.6,60);
 sign(xf(22,2.25,33.05,PI),3,.38,'nap');sign(xf(16,1.95,22.04,PI),2.6,.65,'kid');sign(xf(28,1.95,22.04,PI),2.6,.65,'kid');sign(xf(22,2.6,5.05,PI),5,.63,'nap');stopSign(xf(24.6,1.6,22.05,PI),0,.34);L.hole=[22,8.6];
}else if(k>8)finBuild(k);else{// home
 room(1,1,58,58,16,5,6,4);rct(27,1,32,58,i=>L.Fs[i]=4);rct(25,1,26,58,i=>L.Fs[i]=2);rct(33,1,34,58,i=>L.Fs[i]=2);L.start=[23,51,.35];for(let z=2;z<58;z+=2.8)box(I,30,.008,z,.13,.008,1.5,[.85,.65,.15]);
 const tree=(x,z,s=1)=>{const T=xf(x,0,z,R()*6);hose([[x,0,z],[x+.05,1.2*s,z],[x+.12,2.6*s,z+.05]],[.2*s,.15*s,.1*s],9,[.34,.24,.16],3);for(let i=0;i<6;i++){const a=R()*6.3,r=i?.75*s:0;ell(T,cos(a)*r,(2.6+R()*1.3)*s,sin(a)*r,(.85+R()*.4)*s,(.75+R()*.3)*s,(.85+R()*.4)*s,[.24+R()*.1,.42+R()*.12,.16],8,11,7)}L.circ.push([x,z,.26*s])};
 const house=(x,z,f,c)=>{const T=xf(x,0,z,f*PI/2);for(let y=0;y<3;y+=.25)box(T,0,y+.125,0,6.4,.24,5,shade(c,.92+R()*.12));for(const s of[-1,1]){const m=mul(T,xf(0,3.75,s*1.42,0,s*.5));box(m,0,0,0,7.1,.14,3.5,[.3,.24,.23],8)}for(let i=0;i<7;i++)for(const s of[-1,1])box(T,s*3.12,3.1+i*.22,0,.12,.23,5*(1-i/7.4),shade(c,.95));
  box(T,0,1.05,-2.53,.95,2.1,.08,[.42,.2,.14]);box(T,.36,1,-2.6,.06,.06,.06,[.85,.7,.3]);for(const s of[-1,1]){box(T,s*2,1.55,-2.53,1.3,1.2,.06,[.93,.92,.88]);box(T,s*2,1.55,-2.57,1.1,1,.03,[.3,.42,.5]);box(T,s*2,1.55,-2.6,.06,1,.03,[.93,.92,.88]);box(T,s*2,1.55,-2.6,1.1,.06,.03,[.93,.92,.88])}box(T,0,.08,-3.1,1.5,.16,1.1,[.6,.58,.55]);L.rects.push([x-2.6,z-3.3,x+2.6,z+3.3])};
 box(I,17.62,1.04,32,.05,2.06,.96,[.015,.012,.01],4,0,0);box(I,17.63,2.1,32,.06,.06,1.06,[1,.8,.45],4,0,0);for(const s of[-1,1])box(I,17.63,1.04,32+s*.51,.06,2.1,.05,[1,.8,.45],4,0,0);L.home=[17.9,32];
 for(const[z,c]of[[8,[.72,.76,.7]],[20,[.82,.74,.58]],[32,[.62,.7,.78]],[44,[.8,.66,.6]]])house(15,z,1,c);for(const[z,c]of[[6,[.84,.8,.7]],[17,[.66,.72,.62]],[29,[.8,.7,.72]],[41,[.72,.72,.76]],[53,[.8,.76,.62]]])house(45,z,-1,c);
 for(let i=0;i<34;i++){const s=R()<.5,x=s?2.5+R()*8:49.5+R()*8,z=2+R()*56;tree(x,z,.9+R()*.6)}for(const[x,z]of[[22,14],[22.4,26],[22,38],[37.6,12],[37.8,23],[37.4,35],[38,47],[20.5,55]])tree(x,z,.85);
 for(let z=3;z<58;z+=1.1)for(const x of[23.6,36.2])if(z%12>2.5&&!(x<30&&(z>46||abs(z-32)<1.9))){box(I,x,.42,z,.05,.84,.12,[.9,.89,.84]);if(z%2.2<1.1)box(I,x,.62,z+.55,.04,.07,2.2,[.9,.89,.84])}
 for(const z of[10,30,50]){limb([25.4,0,z],[25.4,4.6,z],.1,[.3,.32,.32]);limb([25.4,4.6,z],[26.8,4.75,z],.07,[.3,.32,.32]);rb(I,26.9,4.68,z,.6,.12,.24,.04,[.4,.42,.42],3)}
 for(let i=0;i<900;i++){const x=R()<.5?2+R()*22:36+R()*21,z=2+R()*56,h=.07+R()*.1;spike([x,0,z],[x+(R()-.5)*.08,h,z+(R()-.5)*.08],.018,[.3,.5,.18],8)}
 for(let i=0;i<70;i++){const x=R()<.5?17.8+R()*6:36.5+R()*5,z=2+R()*56,c=pick([[.95,.8,.2],[.95,.93,.9],[.85,.35,.5]]);ell(I,x,.13,z,.035,.03,.035,c,3,6,4)}}
for(const[x,z,r]of L.circ)rct(floor(x-r-.3),floor(z-r-.3),floor(x+r+.3),floor(z+r+.3),(i,a,b)=>{if(hyp(a+.5-x,b+.5-z)<r+.34)L.B[i]=1});for(const[a,b,c,d]of L.rects)rct(floor(a),floor(b),floor(c),floor(d),i=>L.B[i]=1)}

/* ---------- models ---------- */
function cat(x,z,y,pet){const t=G.t,T=xf(x,0,z,y),c=[.88,.55,.26],c2=[.6,.32,.14],w=[.95,.9,.8],br=1+.02*sin(t*3),hd=.36+(pet?.025*sin(t*7):0),P=(a,b,d)=>ap(T,a,b,d);
hose([P(0,.13,.15),P(0,.17,.09),P(0,.24,0),P(0,.31,-.05)],[.1*br,.125*br,.1*br,.06],12,c,8);ell(T,0,.19,-.055,.06,.1,.05,w,8,10,7);for(const s of[-1,1]){ell(T,s*.085,.07,.1,.055,.07,.1,c,8,10,6);ell(T,s*.07,.02,.0,.03,.022,.055,w,8,8,5);hose([P(s*.045,.22,-.07),P(s*.045,.1,-.1),P(s*.045,.015,-.1)],[.032,.024,.022],7,c,8);ell(T,s*.045,.016,-.12,.026,.018,.035,w,8,8,5)}
const K=mul(T,xf(0,hd,-.09,.12*sin(t*.7),pet?.25:0,pet?.18*sin(t*2):0));ell(K,0,0,0,.082,.07,.075,c,8,14,9);ell(K,0,-.022,-.055,.038,.028,.035,w,8,10,6);ell(K,0,-.008,-.088,.011,.008,.008,[.85,.45,.45],3,6,4);for(const s of[-1,1]){spike(ap(K,s*.05,.035,.005),ap(K,s*.066,.125,.01),.036,c,8);spike(ap(K,s*.05,.04,-.006),ap(K,s*.064,.108,-.004),.022,[.85,.55,.5],8);if(pet)limb(ap(K,s*.05,.012,-.066),ap(K,s*.018,.012,-.074),.005,[.1,.06,.04]);else{ell(K,s*.034,.014,-.062,.018,.017,.012,[.65,.75,.25],3,8,5);ell(K,s*.034,.014,-.072,.006,.014,.005,[.02,.02,.02],3,6,4)}for(let i=0;i<3;i++)limb(ap(K,s*.03,-.02,-.08),ap(K,s*.12,-.012-i*.014,-.07),.0025,w)}
for(let i=0;i<4;i++)hose([P(-.09,.2+i*.02,.12-i*.05),P(0,.262+i*.018,.1-i*.05),P(.09,.2+i*.02,.12-i*.05)],[.01,.014,.01],5,c2,8);const tl=[];for(let i=0;i<8;i++){const u=i/7;tl.push(P(.1+.13*sin(u*2.6),.05+u*u*.16,.16-u*.22+.05*sin(t*1.6+u*3)*u))}hose(tl,[.035,.033,.032,.03,.028,.026,.024,.012],8,c,8,c2)}
// the TV on the road: loops the recording, picture and sound
const TVt=gl.createTexture();let tvV=null,tvA=null,tvT=-1;
gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,TVt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,255,255]));for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
const tvPut=e=>{try{gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,TVt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e)}catch{}};
const tvPlay=()=>{if(tvV&&tvV.paused&&L&&L.k===4)tvV.play()?.catch(()=>{})};
function tvOn(){if(!tvV){const i=new Image();i.onload=()=>{if(tvT<0)tvPut(i)};i.src='tv.jpg';tvV=document.createElement('video');Object.assign(tvV,{muted:true,loop:true,playsInline:true,preload:'auto'});tvV.setAttribute('muted','');tvV.setAttribute('playsinline','');tvV.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';for(const[s,t]of[['tv.mp4','video/mp4'],['tv.webm','video/webm']]){const e=document.createElement('source');e.src=s;e.type=t;tvV.append(e)}document.body.append(tvV)}tvPlay();
if(ac&&!tvA){tvA={};fetch('tv.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(b=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.03;s.loopEnd=max(.5,b.duration-.05);f.type='bandpass';f.frequency.value=1300;f.Q.value=.45;g.gain.value=0;s.connect(f);f.connect(g);g.connect(p);p.connect(mas);s.start();tvA={g,p}}).catch(()=>{tvA=null})}}
function tvOff(){tvV?.pause();if(tvA?.g)tvA.g.gain.setTargetAtTime(0,ac.currentTime,.08)}
function tvTick(){const[x,z]=L.tv,dx=x-G.x,dz=z-G.z,d=hypot(dx,dz)||1;if(tvA?.g){const n=ac.currentTime;tvA.g.gain.setTargetAtTime(d>16?0:.75*(1-d/16)**2,n,.1);if(tvA.p.pan)tvA.p.pan.setTargetAtTime(clamp((dx*cos(G.yaw)+dz*sin(G.yaw))/d,-1,1)*.8,n,.08)}if(ac&&!tvA)tvOn();if(d<2.6)once('tv',()=>{if(ST.s>=2)cap('"That thing never gets a signal."',2.8)})}
function props(){if(!L||L.k<4)return;const t=G.t;
if(L.k===4){if(tvV&&tvV.readyState>=2&&tvV.currentTime!==tvT){tvT=tvV.currentTime;tvPut(tvV)}const T=xf(L.tv[0],1.02,L.tv[1],L.tv[2]),n=dr(T,0,0,-1),p=(a,b)=>ap(T,a,b,-.274);quadN([p(.43,-.31),p(-.43,-.31),p(-.43,.31),p(.43,.31)],[n,n,n,n],[1,1,1],12,[[0,1],[1,1],[1,0],[0,0]])}
if(L.k===4&&ST.s<2)cat(L.cat[0],L.cat[1],atan2(G.x-L.cat[0],-(G.z-L.cat[1])),ST.s===1);
if(Q.on)mascot(Q);
if(L.k===6&&ST.hole>0){const[x,z]=L.hole,r=1.05*ST.hole,T=xf(x,.012,z);disc(T,r,.004,28,[0,0,0],4);for(let i=0;i<22;i++){const a=i/22*6.283,w=.08+.05*sin(t*6+i*2);spike(ap(T,cos(a)*r*1.06,.01,sin(a)*r*1.06),ap(T,cos(a+.1)*r*(.75-w),.02,sin(a+.1)*r*(.75-w)),.05,pick([[1,.9,.6],[1,.8,.4]]),4)}}
if(L.k===8&&E.on&&E.hand){const h=E.hand;stopSign(xf(h[0],2.35,h[2],E.yaw,0,.05*sin(t*2)),2.35,.44)}
if(L.k>8)finProps()}

/* ---------- what happens ---------- */
const COU=['"Nice road. Weird spot for it."','"I count signs. I’m at a lot."','"You walk good. I like walking."','"I was the cat, yeah. Don’t make it weird."','"Fou lives past the last corner."','"We can go slow. Nobody’s timing us."'];
function storyStart(){if(L.k===4)tvOn();else tvOff();ST.s=0;ST.t=0;ST.n=0;ST.c=6;ST.hole=0;ST.h={};G.frz=0;G.fallT=0;E.wave=0;E.hand=null;if(L.k<4){Q.on=false;$('fire').hidden=true;G.armed=0;return}
if(L.k===4){Q.on=false;E.on=false}
if(L.k===6){Object.assign(Q,{on:true,skin:'cou',x:23.3,z:39.8,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0});E.on=false}
if(L.k===8){Q.on=false;G.torch=false;G.frz=1;G.y=.3;E.on=false}else G.torch=true;
if(L.k>8){finStart();goal();btns();return}$('fire').hidden=true;
L.goal=L.k===4?'See who is on the road':L.k===6?'Look around with Cou':'';goal();btns()}
const once=(k,f)=>{if(!ST.h[k]){ST.h[k]=1;f()}};
function stroll(o,tx,tz,sp,dt,near){const d=hypot(tx-o.x,tz-o.z);o.rt=(o.rt||0)-dt;if(o.rt<0||!o.map||o.map.length!==L.N*L.N){o.rt=.35;if(!o.map||o.map.length!==L.N*L.N)o.map=new Int16Array(L.N*L.N).fill(-1);const i=floor(tz)*L.N+floor(tx);if(!L.B[i])bfs(tx,tz,o.map)}let m=0;if(d>near)m=follow(o,o.map,sp,dt,6);else{let a=atan2(tx-o.x,-(tz-o.z))-o.yaw;o.yaw+=atan2(sin(a),cos(a))*min(1,dt*4)}o.ph+=m*1.1;o.gait=mix(o.gait||0,m>0?1:0,min(1,dt*8));return d}
function storyTick(dt){if(L.k<4)return;ST.t+=dt;for(const p of G.pt){p.vy-=5*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.a+=dt*p.vx*3;if(p.y<p.s*.4){p.y=p.s*.4;p.vx=p.vz=p.vy=0}}
const poof=(x,z,c)=>{for(let i=0;i<46;i++){const a=random()*6.3,v=.6+random()*2.4;G.pt.push({x,y:.3+random()*1.2,z,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2.6,s:.04+random()*.08,a,c:pick(c)})}};
if(L.k>8){finTick(dt,poof);return}
if(L.k===4){tvTick();
 if(ST.s===0){const[x,z]=L.cat,d=hypot(x-G.x,z-G.z);if((ST.c-=dt)<0){ST.c=5+random()*4;S.meow(x,z);snd('meow',x,z)}if(d<6)once('cat',()=>{cap('A cat?',2.5);L.goal='Pet the cat';goal()});if(d<1.5)G.use={t:'pet',lab:'Pet the cat'}}
 else if(ST.s===1){if((ST.p=(ST.p||0)-dt)<0){ST.p=.5;S.purr(...L.cat)}if(ST.t>2.8){ST.s=2;ST.t=0;const[x,z]=L.cat;poof(x,z,[[.95,.9,.8],[.9,.6,.3],[1,.85,.4]]);S.pop(x,z);S.toy(x,z);G.st=opt.f?.1:.4;Object.assign(Q,{on:true,skin:'cou',x,z,yaw:atan2(G.x-x,-(G.z-z)),mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,wave:1});cap('OH MY— ',1.4)}}
 else{if(ST.t>1.6)once('a',()=>cap('"Hey. I’m Cou."',2.4));if(ST.t>4.2)once('b',()=>cap('"I’m chill. You looked lonely."',2.6));if(ST.t<6){Q.yaw=atan2(G.x-Q.x,-(G.z-Q.z));Q.tilt=.12*sin(ST.t*2)}
  if(ST.t>6.5){once('c',()=>{Q.mode='stroll';Q.wave=0;L.goal='Explore with Cou';goal();ST.c=9});stroll(Q,G.x,G.z,G.noise>10?4.2:2.5,dt,1.9);if((ST.c-=dt)<0&&ST.n<COU.length){ST.c=11;cap(COU[ST.n++],3.2)}}
  const[hx,hz]=L.house,d=hypot(hx-G.x,hz-G.z);if(d<9)once('h',()=>{cap('"That’s his place. I’ll come with you."',3.5);S.giggle(hx,hz);L.goal='Go into Fou’s rooms';goal();ST.c=99})}
 const[hx,hz]=L.house;if(G.z<hz+.62&&abs(G.x-hx)<.9){if(ST.s>=2)enter(6);else{G.z=hz+.7;if(!(cap.t>0))cap('Not alone.',1.5)}}}
if(L.k===6){
 if(ST.s===0){stroll(Q,G.x,G.z,G.noise>10?4.2:2.6,dt,1.7);if(ST.t>1.5)once('a',()=>cap('"Shh. He naps a lot."',3));if(G.z<30.5)once('b',()=>cap('"Everything’s so tiny. I kinda love it."',3.2));if((ST.c-=dt)<0){ST.c=9+random()*5;const x=pick([7,22,36]);S.giggle(x,12);snd('giggling',x,12)}
  if(G.z<16){ST.s=1;ST.t=0;Object.assign(E,{on:true,fou:true,skin:'fou',x:22,z:20.4,yaw:0,mode:'hunt',fold:0,lamp:1,ph:0,open:.8,tilt:0,base:0,fall:0,step:0,map:null});S.sting();S.giggle(22,20);cap('"You didn’t finish your nap!"',2.6);L.goal='FOU IS BACK';goal()}}
 else{const d=hypot(E.x-Q.x,E.z-Q.z);if(ST.s===1){E.open=.6+.2*sin(ST.t*11);stroll(E,G.x,G.z,2.5,dt,2.4);if(floor(E.ph)!==E.step){E.step=floor(E.ph);S.squeak(E.x,E.z)}if(ST.t>1.1){once('go',()=>cap('"I got him. You go."',2.6));stroll(Q,E.x,E.z,5,dt,.7)}else stroll(Q,G.x,G.z,2,dt,1.5);
   if(ST.t>1.1&&d<1||ST.t>7){ST.s=2;ST.t=0;S.thump(E.x,E.z,1.2);Q.x=E.x+sin(E.yaw)*.62;Q.z=E.z-cos(E.yaw)*.62;S.warp();G.st=.5;L.goal='JUMP IN THE HOLE';goal()}}
  else{ST.hole=min(1,ST.hole+dt*1.2);E.mode=Q.mode='plead';E.run=Q.run=0;E.fold=Q.fold=0;Q.yaw=E.yaw+PI;const j=.05*sin(ST.t*13);E.tilt=.3+j*3;Q.tilt=-.2+j;E.open=.5+.4*sin(ST.t*9);E.x+=sin(ST.t*17)*.006;
   if(ST.t>.6)once('d',()=>cap('"The floor’s open. That’s the way home."',3));if(ST.t>4)once('e',()=>cap('"It was a good walk."',3));if(ST.t>7.5)once('f',()=>{cap('"Go. I’m good. Really."',4)});if((ST.sq=(ST.sq||0)-dt)<0){ST.sq=1.7;S.screech(E.x,E.z,.6);snd('Fou screeches',E.x,E.z)}
   const[hx,hz]=L.hole;if(!G.fallT&&hypot(hx-G.x,hz-G.z)<.95&&ST.hole>.6){G.fallT=.001;G.frz=1;S.warp();cap('"See ya, friend."',2)}}}
 if(G.fallT){G.fallT+=dt;G.x+=(L.hole[0]-G.x)*min(1,dt*6);G.z+=(L.hole[1]-G.z)*min(1,dt*6);G.y=max(-7,1.6-G.fallT*G.fallT*5);G.pi=min(1.2,G.pi+dt*1.6);if(G.fallT>1.15)enter(8)}}
if(L.k===8){G.pw=1;if(ST.s===0){G.y=.3;G.pi=.35-ST.t*.09;if(ST.t>1.2)once('a',()=>cap('Grass. Real grass.',2.6));if(ST.t>3.6){ST.s=1;ST.t=0;G.frz=0;L.goal='You are home. Walk';goal()}}
 if((ST.c-=dt)<0){ST.c=1.2+random()*3.2;const a=random()*6.3;S.bird(G.x+sin(a)*9,G.z+cos(a)*9)}
 if(ST.s===1){if(ST.t>2)once('b',()=>cap('The sky goes all the way up.',3));if(ST.t>9)once('c',()=>cap('Thank you, Cou.',3));
  if(ST.t>6&&G.z<43||ST.t>40){const a=[30,G.z-21];if(a[1]<3)a[1]=3;if(!E.on)Object.assign(E,{on:true,fou:true,skin:'fou',x:a[0],z:a[1],yaw:PI,mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:.15,base:0,fall:0,wave:1});E.yaw=atan2(G.x-E.x,-(G.z-E.z));if(inView(E.x,E.z)){ST.s=2;ST.t=0;L.goal='';goal();cap('Wait.',2);S.toy(E.x,E.z)}}}
 if(ST.s===2){E.yaw=atan2(G.x-E.x,-(G.z-E.z));E.tilt=.16*sin(ST.t*2.4);if(ST.t>2.4)once('w',()=>{cap('"Bye bye!"',3);S.giggle(E.x,E.z)});if(ST.t>6.2||hypot(E.x-G.x,E.z-G.z)<8){ST.s=3;ST.t=0;S.glitch();G.st=opt.f?.4:1;E.on=false}}
 if(ST.s===3){const[hx,hz]=L.home;say3(1.2,'h1','He’s gone.',2);if(ST.t>3.4)once('h2',()=>{S.meow(hx,hz);snd('a weak meow',hx,hz);cap('That house. The door is open.',3.4);L.goal='Go into the lit house';goal();ST.mw=5});if(ST.h.h2){if((ST.mw-=dt)<0){ST.mw=5;S.meow(hx,hz);snd('a weak meow',hx,hz)}if(hypot(hx-G.x,hz-G.z)<1.05)enter(10)}}}}
const say3=(t,k,s,d)=>{if(ST.t>t)once(k,()=>cap(s,d))};
function petCat(){if(ST.s===0){ST.s=1;ST.t=0;S.purr(...L.cat);cap('It is so soft.',2.4);snd('purring')}}
