// After the kids' shop: the indoor road and the cat (4), Fou's rooms (6), and home (8)
const Q={},ST={};
LV[4]={N:64,S:5,tint:[1,.95,.76],strip:6.9};LV[6]={N:64,S:5,tint:[1,.97,.88],strip:4.3};LV[8]={N:60,S:5,tint:[1,1,1],strip:30,sun:1};
const lit4=(x,z,y,i=1,f=0,w=1.2,h=.4)=>{y-=.012;quad([[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2]],[0,-1,0],[1,.98,.88],4,1,f);L.lights.push([x,z,f,i,w,h])};
function stopSign(T,pole=0,r=.42){const k=mul(T,xf(0,0,0,0,-PI/2)),o=mul(k,xf(0,0,0,PI/8));disc(o,r,.012,8,[.9,.88,.82],3);disc(o,r*.92,.02,8,[.62,.05,.05],3);disc(o,r,-.012,8,[.55,.55,.53],3,-1);tube(o,r,r,-.012,.012,8,[.7,.7,.68],3);sign(mul(T,xf(0,0,-.026)),r*1.5,r*.5,'stop');if(pole)limb(ap(T,0,-r*.6,.03),ap(T,0,-pole,.03),.05,[.5,.52,.5])}
function kidsOn(s=.62){const a={...F},b=FB.slice(),c=WD.slice();FB.splice(0,9,[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45],[.72,.5,.82],[.98,.58,.35]);WD.splice(0,9,[.95,.9,.8],[.98,.8,.4],[.55,.8,.85],[.95,.6,.6]);for(const k in a)F[k]=(T,...q)=>a[k]({r:shade(T.r,s),u:shade(T.u,s),b:shade(T.b,s),t:T.t},...q);return()=>{Object.assign(F,a);FB.splice(0,9,...b);WD.splice(0,9,...c)}}
const toys=(x0,z0,x1,z1,n)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,R()),z=mix(z0,z1,R()),c=pick([[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45]]);if(R()<.5){const s=.16+R()*.12;rb(xf(x,s/2,z,R()*6),0,0,0,s,s,s,.02,c,3)}else ell(xf(x,.1,z),0,0,0,.1,.1,.1,c,3,12,8)}};
const cone=(x,z)=>{const T=xf(x,0,z,R());box(T,0,.02,0,.36,.04,.36,[.1,.1,.1]);tube(T,.13,.03,.04,.62,12,[.92,.36,.1],8);tube(T,.1,.075,.24,.36,12,[.92,.9,.85],8);L.circ.push([x,z,.17])};
// a big old TV on a stand. Every floor of the ending has one
function tvSet(x,z,y){(L.tvs=L.tvs||[]).push([x,z,y]);L.tv=L.tvs[0];L.circ.push([x,z,.62]);{const t=xf(x,0,z,y),w=[.3,.19,.11],k=[.09,.085,.08];rb(t,0,.5,0,1.15,.05,.62,.02,w,3);rb(t,0,.16,0,1.1,.04,.58,.02,w,3);for(const x of[-.52,.52])for(const z of[-.25,.25]){box(t,x,.27,z,.05,.5,.05,w);ell(t,x,.03,z,.035,.035,.035,[.05,.05,.05],3,8,6)}rb(t,0,.96,.0,1.08,.86,.5,.05,k,3);rb(t,0,.94,.32,.78,.62,.3,.08,[.07,.066,.062],3);rb(t,0,1.02,-.255,.94,.7,.03,.012,[.045,.043,.042],3);for(let i=0;i<3;i++)tube(mul(t,xf(.27+i*.08,.585,-.27,0,-PI/2)),.022,.018,-.01,.02,10,[.5,.48,.42]);ell(t,-.42,.585,-.262,.012,.012,.008,[1,.1,.05],4,8,5);for(let i=0;i<9;i++)box(t,-.25+i*.035,.585,-.258,.012,.05,.012,[.03,.03,.03]);for(const s of[-1,1])limb(ap(t,s*.03,1.39,.05),ap(t,s*.42,1.95,.12),.011,[.7,.7,.68]);rb(t,0,1.4,.05,.16,.05,.1,.02,k,3);rb(t,.05,.235,-.02,.5,.1,.36,.01,[.1,.1,.105],3)}}
function build(k){const I=xf(0,0,0);L.goal='';
if(k===4){// a street that somebody built indoors, far too big
 room(22,36,35,61,7,0,4,0);room(4,22,59,35,7,0,4,0);room(42,5,55,21,7,0,4,0);room(8,36,12,42,2.7,0,0,0);room(14,16,18,21,2.7,0,0,0);room(50,36,57,43,2.7,0,0,0);
 L.start=[28.5,59.4,0];const Y=[.85,.65,.15],Wt=[.82,.8,.74],pv=[.56,.55,.52],ln=(x,z,w,d,c)=>box(I,x,.008,z,w,.008,d,c);
 for(let z=38;z<61;z+=2.6)ln(29,z,.14,1.4,Y);for(let x=6;x<59;x+=2.6)if(x<21||x>36&&x<41||x>56)ln(x,29,1.4,.14,Y);for(let z=7;z<21;z+=2.6)ln(49,z,.14,1.4,Y);
 for(const x of[24.4,33.6])for(let z=37;z<61;z+=4)ln(x,z,.1,3,Wt);ln(31.4,36.2,4.6,.4,Wt);ln(49,21.6,11,.4,Wt);for(let i=0;i<12;i++){ln(23.6+i*.98,34.2,.5,2.2,Wt);ln(43.5+i*.98,23.4,.5,2,Wt)}
 for(const[x,z,w,d]of[[22.45,48.9,.9,25.8],[35.55,48.9,.9,25.8],[42.45,13.4,.9,16.8],[55.55,13.4,.9,16.8],[17.4,35.6,9,.8],[43,35.6,14,.8],[30.4,22.4,23,.8],[9,22.4,10,.8]])box(I,x,.06,z,w,.12,d,pv);
 for(const[x,z,f]of[[26,58,0],[32,58,0],[29,52,0],[29,46,1],[26,40,0],[32,40,0],[24,31,0],[33,31,0],[29,25.5,1],[16,29,0],[9,31,1],[7,25,0],[40,30,0],[47,27,0],[55,31,1],[49,18,0],[49,12,0],[46,8,0],[52,8,0]])lit4(x,z,7,3.3,f,2.4,.6);lit4(10.5,39,2.7,.9,1);lit4(16.5,18.5,2.7,.9);lit4(54,40,2.7,.9,1);
 // stop signs where stop signs should not be
 const wl=[[22.04,37,61,1],[35.96,37,61,-1],[42.04,6,21,1],[55.96,6,21,-1],[4.04,23,35,1],[59.96,23,35,-1]],hz=[[22.04,20,41,1],[35.96,13.5,21.5,-1],[35.96,37,49,-1]];
 for(let i=0;i<54;i++){const[x,a,b,q]=pick(wl);stopSign(xf(x,1+R()*4.6,mix(a+.5,b-.5,R()),q*PI/2,0,(R()-.5)*.8),0,.34+R()*.3)}for(let i=0;i<34;i++){const[z,a,b,q]=pick(hz);stopSign(xf(mix(a+.5,b-.5,R()),1+R()*4.6,z,q>0?PI:0,0,(R()-.5)*.8),0,.34+R()*.3)}
 for(let i=0;i<46;i++){const w=R(),x=w<.45?mix(23.6,34.4,R()):w<.8?mix(6,58,R()):mix(43.6,54.4,R()),z=w<.45?mix(38,58,R()):w<.8?mix(24,34.4,R()):mix(8,20,R());stopSign(xf(x,.03+R()*.02,z,R()*6,PI/2),0,.36+R()*.12)}
 for(let i=0;i<26;i++){const w=R(),x=w<.5?mix(23.6,34.4,R()):w<.75?mix(6,40,R()):mix(43.6,54.4,R()),z=w<.5?mix(37.5,54,R()):w<.75?mix(24,34,R()):mix(8,20,R());if(hyp(x-29.8,z-46.5)<2.6||abs(x-49)<1.4&&z<9)continue;stopSign(xf(x,2.1,z,PI+(R()-.5)*1.4,0,(R()-.5)*.5),2.12,.4);L.circ.push([x,z,.1])}
 // a whole heap of them
 for(let i=0;i<80;i++){const a=R()*6.3,q=R()*2.6,h=max(0,(2.6-q)*.72)*R();stopSign(xf(13+cos(a)*q,.06+h,28.6+sin(a)*q,R()*6,(R()-.2)*1.7,R()*2),0,.38+R()*.1)}L.circ.push([13,28.6,2.4]);
 for(const[x,z]of[[26.2,56],[26.8,55.6],[31.6,50.4],[20,31],[21,25.4],[38.6,31],[39.4,30.4],[45.4,24.8],[52.6,17]])cone(x,z);
 F.arm(xf(38,0,26.4,.8));L.circ.push([38,26.4,.55]);F.lamp(xf(39,0,26.8),true);L.circ.push([39,26.8,.2]);F.chair(xf(16.3,0,18.2,3));L.circ.push([16.3,18.2,.35]);F.sofa(xf(10.4,0,40.8,0));L.circ.push([10.4,40.8,.8]);pile(54.4,40.6);L.circ.push([54.4,40.6,1.1]);
 // Fou's little house at the end of the street
 const fz=5,fx=49,H=xf(fx,0,fz,PI);for(let y=0;y<3;y+=.25)for(const s of[-1,1])box(H,s*(y<2.25?2.05:1.45),y+.125,-.15,y<2.25?2.3:2.9,.24,.28,shade([.98,.78,.3],.86+R()*.2));for(let i=0;i<8;i++)box(H,0,3.05+i*.25,-.2,6.9-i*.85,.25,.5,shade([.9,.32,.36],.85+R()*.2),8);
 for(const s of[-1,1]){box(H,s*.94,1.14,-.32,.14,2.28,.1,[.95,.95,.9]);rb(H,s*2.1,1.45,-.32,1.1,1.1,.06,.03,[.95,.95,.9],3);box(H,s*2.1,1.45,-.36,.9,.9,.03,[1,.85,.5],4,1,0);box(H,s*2.1,1.45,-.38,.06,.9,.03,[.95,.95,.9]);box(H,s*2.1,1.45,-.38,.9,.06,.03,[.95,.95,.9])}box(H,0,2.28,-.32,2.02,.14,.1,[.95,.95,.9]);box(H,0,1.13,-.05,1.76,2.26,.02,[.02,.02,.03],4,0,0);sign(xf(fx,3.05,fz+.5,PI),3.2,.8,'kid',false,1.7);
 L.rects.push([fx-3.3,fz-1,fx-.88,fz+.42],[fx+.88,fz-1,fx+3.3,fz+.42]);L.lights.push([fx,fz+1.6,0,1.6,0,0]);
 tvSet(26,52.4,2.75);tvSet(24.2,27.4,PI-.5);tvSet(45.4,10.2,PI-.5);L.house=[fx,fz];L.cat=[29.8,46.5];
 // a front door at the dead end, behind the heap: easy to miss
 L.doors=[];L.ic=[];room(2,29,3,29,2.1,7,7,2);L.ic[29*64+2]=L.ic[29*64+3]=[.6,.5,.3];addDoor(3.5,29.5,PI/2,[.4,.14,.1],{k:'front'});for(const s of[-1,1])box(I,4.05,1.1,29.5+s*.56,.1,2.2,.12,[.86,.84,.76]);box(I,4.05,2.24,29.5,.1,.12,1.24,[.86,.84,.76]);sign(xf(4.06,1.7,28.1,PI/2),1.2,.3,'lane');L.lights.push([5,29.5,0,.8,0,0]);
}else if(k===6){// Fou's rooms: two halls as big as the shop, and a nursery
 const a=(x0,z0,x1,z1,h=4.4)=>room(x0,z0,x1,z1,h,4,5,1);a(26,54,37,61,3.2);a(31,52,32,53,2.2);a(16,30,47,51);a(31,28,32,29,2.2);a(16,4,47,27);a(3,34,13,47,3.2);a(14,40,15,41,2.2);L.start=[32,59.4,0];
 lit4(32,57.5,3.2,1.6,0);for(const z of[37,43])lit4(8.5,z,3.2,1.7,z>40?1:0);
 for(const z0 of[4,30])for(const x of[18.5,24.5,32,39.5,45.5]){const f=z0===4&&x===45.5||z0===30&&x===18.5?1:0,m=z0+11;box(I,x,3.86,m,.34,.1,20,[.95,.9,.8]);quad([[x-.13,3.8,m-9.9],[x+.13,3.8,m-9.9],[x+.13,3.8,m+9.9],[x-.13,3.8,m+9.9]],[0,-1,0],[1,.99,.9],4,1,f);for(let z=z0+1.5;z<z0+21.5;z+=2.6)L.lights.push([x,z,f,.95,.26,2.6])}
 for(const z of[10,20,36,46])for(const x of[22,42]){rb(I,x,2.2,z,.44,4.4,.44,.05,pick([[.92,.36,.4],[.3,.62,.85],[.98,.76,.25],[.45,.75,.45]]));L.rects.push([x-.24,z-.24,x+.24,z+.24])}
 for(const[x,z,n]of[[27,48,'kid'],[37,48,'kid'],[20,41,'nap'],[44,41,'nap'],[27,34,'kid'],[37,34,'kid'],[27,23,'kid'],[37,23,'kid'],[20,14,'nap'],[44,14,'nap']]){for(const s of[-.7,.7])limb([x+s,3.2,z],[x+s,3.95,z],.012,[.3,.3,.3]);for(const s of[0,PI])sign(xf(x,2.95,z+(s?-.012:.012),PI+s),2.2,n==='kid'?.55:.28,n)}
 const off=kidsOn(),p=(f,x,z,y,r=.42,...q)=>{F[f](xf(x,0,z,y),...q);L.circ.push([x,z,r])};
 for(const s of[-1,1]){p('arm',32+s*4.6,57,s*PI/2);p('arm',32+s*4.6,58.6,s*PI/2)}p('low',28.4,55.6,0,.35);p('lamp',36.6,55,0,.18,true);
 for(const z of[33,37.6,42.2,46.8])for(const x of[18.6,21,43.4,45.8]){p('bed',x,z,PI,.6);if(R()<.7)p('draw',x+1.05,z-.4,PI,.28)}
 for(const z of[33.4,38.4,43.4])for(const x of[26.4,37.6]){const c=pick(FB);p('sofa',x,z,PI,.6,c);p('low',x,z+.9,0,.35);p('arm',x+1.3,z+.6,PI+.9,.36,c);p('lamp',x-1.1,z,0,.16,R()<.8)}
 for(const s of[-1,1])for(let i=0;i<3;i++)p('table',28.6+(s>0?6.8:0),47+i*1.1,0,.42);
 for(const z of[7,11.6,16.2,21])for(const x of[18.4,20.4,43.6,45.6])p('arm',x,z,x<32?-PI/2:PI/2);for(const z of[19.6,14.6])for(const x of[25.6,38.4]){p('sofa',x,z,PI,.6);p('table',x,z+1.2,0,.42)}for(const x of[24,27,37,40])p('cab',x,5,PI,.34);
 for(const z of[36,38.6,43,45.4])p('bed',4.6,z,PI/2,.6);for(const x of[8,9.6,11.2])for(const z of[36,37.4])p('chair',x,z,PI,.22);p('lamp',12.4,46.2,0,.16,true);p('cab',8.6,46.8,0,.32);off();
 for(const[x0,z0,x1,z1,n]of[[17,31,29.5,50.5,60],[34.5,31,47,50.5,60],[17,5,28.5,26.5,56],[35.5,5,47,26.5,56],[6,35,13,46.5,34],[27,55,37,61,14]])toys(x0,z0,x1,z1,n);
 sign(xf(32,3.4,30.05,PI),6.4,.8,'nap');sign(xf(32,3.4,4.05,PI),6.4,.8,'nap');stopSign(xf(36,1.7,30.06,PI),0,.36);tvSet(35.8,49.6,.35+PI-.7);tvSet(27.6,9.6,PI-.35);L.hole=[32,8.4];
}else if(k===16)streetBuild();else if(k===18)townBuild();else if(k>8)finBuild(k);else{// home
 room(1,1,58,58,16,5,6,4);rct(27,1,32,58,i=>L.Fs[i]=4);rct(25,1,26,58,i=>L.Fs[i]=2);rct(33,1,34,58,i=>L.Fs[i]=2);L.start=[23,51,.35];for(let z=2;z<58;z+=2.8)box(I,30,.008,z,.13,.008,1.5,[.85,.65,.15]);
 const tree=(x,z,s=1)=>{const T=xf(x,0,z,R()*6);hose([[x,0,z],[x+.05,1.2*s,z],[x+.12,2.6*s,z+.05]],[.2*s,.15*s,.1*s],9,[.34,.24,.16],3);for(let i=0;i<6;i++){const a=R()*6.3,r=i?.75*s:0;ell(T,cos(a)*r,(2.6+R()*1.3)*s,sin(a)*r,(.85+R()*.4)*s,(.75+R()*.3)*s,(.85+R()*.4)*s,[.24+R()*.1,.42+R()*.12,.16],8,11,7)}L.circ.push([x,z,.26*s])};
 const house=(x,z,f,c)=>{const T=xf(x,0,z,f*PI/2);for(let y=0;y<3;y+=.25)box(T,0,y+.125,0,6.4,.24,5,shade(c,.92+R()*.12));for(const s of[-1,1]){const m=mul(T,xf(0,3.75,s*1.42,0,s*.5));box(m,0,0,0,7.1,.14,3.5,[.3,.24,.23],8)}for(let i=0;i<7;i++)for(const s of[-1,1])box(T,s*3.12,3.1+i*.22,0,.12,.23,5*(1-i/7.4),shade(c,.95));
  box(T,0,1.05,-2.53,.95,2.1,.08,[.42,.2,.14]);box(T,.36,1,-2.6,.06,.06,.06,[.85,.7,.3]);for(const s of[-1,1]){box(T,s*2,1.55,-2.53,1.3,1.2,.06,[.93,.92,.88]);box(T,s*2,1.55,-2.57,1.1,1,.03,[.3,.42,.5]);box(T,s*2,1.55,-2.6,.06,1,.03,[.93,.92,.88]);box(T,s*2,1.55,-2.6,1.1,.06,.03,[.93,.92,.88])}box(T,0,.08,-3.1,1.5,.16,1.1,[.6,.58,.55]);L.rects.push([x-2.6,z-3.3,x+2.6,z+3.3])};
 box(I,17.62,1.04,32,.05,2.06,.96,[.015,.012,.01],4,0,0);box(I,17.63,2.1,32,.06,.06,1.06,[1,.8,.45],4,0,0);for(const s of[-1,1])box(I,17.63,1.04,32+s*.51,.06,2.1,.05,[1,.8,.45],4,0,0);L.home=[17.9,32];tvSet(25.6,45.4,PI+.35);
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
const tvPlay=()=>{if(tvV&&tvV.paused&&L&&L.tvs)tvV.play()?.catch(()=>{})};
function tvOn(){if(!tvV){const i=new Image();i.onload=()=>{if(tvT<0)tvPut(i)};i.src='tv.jpg';tvV=document.createElement('video');Object.assign(tvV,{muted:true,loop:true,playsInline:true,preload:'auto'});tvV.setAttribute('muted','');tvV.setAttribute('playsinline','');tvV.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';for(const[s,t]of[['tv.mp4?v=20','video/mp4'],['tv.webm?v=20','video/webm']]){const e=document.createElement('source');e.src=s;e.type=t;tvV.append(e)}document.body.append(tvV)}tvPlay();
if(ac&&!tvA){tvA={};fetch('tv.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(b=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.03;s.loopEnd=max(.5,b.duration-.05);f.type='bandpass';f.frequency.value=1300;f.Q.value=.45;g.gain.value=0;s.connect(f);f.connect(g);g.connect(p);p.connect(mas);s.start();tvA={g,p}}).catch(()=>{tvA=null})}}
function tvOff(){tvV?.pause();lostOff();adN='';if(tvA?.g)tvA.g.gain.setTargetAtTime(0,ac.currentTime,.08)}
// no signal twice, then one clip, once: the advert, a lost man, a street camera
const TL=[{k:'ad',s:136/24,e:220/24},{k:'lost',s:356/24,e:584/24},{k:'cam',s:30,e:35}],CUES=[[.85,'TV: “Hello?”'],[3.25,'TV: “Is anybody there?”'],[5.3,'TV: something screeches'],[5.85,'TV: “No no no”'],[7.05,'TV: he screams']];let adN='',lostB=null,lostS=null,cueN=0;
const lostOff=()=>{if(lostS){const s=lostS;lostS=null;try{s.g.gain.setTargetAtTime(0,ac.currentTime,.02);s.s.stop(ac.currentTime+.1)}catch{}}};
function tvTick(){let b=null,bd=1e9,ld=1e9;for(const t of L.tvs){const d=hypot(t[0]-G.x,t[1]-G.z);if(d<ld){ld=d;L.tv=t}if(!t[3]&&d<bd){bd=d;b=t}}if(!b)return;const wl=L.houses&&!los(b[0],b[1],G.x,G.z,0,1)?.3:1;const[x,z]=b,dx=x-G.x,dz=z-G.z,d=bd||1,ct=tvV&&!tvV.paused?tvV.currentTime:0,cl=TL.find(c=>ct>=c.s&&ct<c.e-.02),u=cl?ct-cl.s:0,k=cl?cl.k:'',v=d>16?0:.75*wl*(1-d/16)**2,pn=clamp((dx*cos(G.yaw)+dz*sin(G.yaw))/d,-1,1)*.8;
if(tvA?.g){const n=ac.currentTime;tvA.g.gain.setTargetAtTime(cl?0:v,n,.05);if(tvA.p.pan)tvA.p.pan.setTargetAtTime(pn,n,.08)}if(ac&&!tvA)tvOn();if(ac&&!lostB){lostB=1;fetch('lost.mp3?v=20').then(r=>r.arrayBuffer()).then(q=>new Promise((ok,no)=>ac.decodeAudioData(q,ok,no))).then(q=>{lostB=q}).catch(()=>{setTimeout(()=>{lostB=null},4000)})}
if(k!==adN){adN=k;cueN=0;lostOff();if(d<15){if(k==='ad'){S.jingle(x,z,.9*wl);if(d<8)snd('a shop advert',x,z)}if(k==='cam'){S.thump(x,z,.3);if(d<8)snd('TV: an empty street',x,z)}}}
if(k==='lost'){if(!lostS&&lostB&&lostB.duration&&v>.004){const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();s.buffer=lostB;g.gain.value=0;s.connect(g);g.connect(p);p.connect(mas);s.start(0,min(u,lostB.duration-.05));lostS={s,g,p}}if(lostS){const n=ac.currentTime;lostS.g.gain.setTargetAtTime(min(1,v*1.7),n,.05);if(lostS.p.pan)lostS.p.pan.setTargetAtTime(pn,n,.08)}while(cueN<CUES.length&&u>=CUES[cueN][0]){if(d<8&&u<CUES[cueN][0]+.6)snd0(CUES[cueN][1],x,z);cueN++}}
if(k==='ad'&&u>2.95){if(!L.adS&&d<9)S.screech(x,z,.4);L.adS=1}else if(k==='cam'&&u>3.3){if(!L.adS&&d<9)S.whisper(x,z,.6);L.adS=1}else L.adS=0;
if(L.k===4&&d<2.6)once('tv',()=>{if(ST.s>=2)cap('"That thing never gets a signal."',2.8)})}
function props(){if(!L||L.k<4)return;const t=G.t;
if(L.tvs){if(tvV&&tvV.readyState>=2&&tvV.currentTime!==tvT){tvT=tvV.currentTime;tvPut(tvV)}for(const v of L.tvs){const T=xf(v[0],1.02,v[1],v[2]),n=dr(T,0,0,-1),p=(a,b)=>ap(T,a,b,-.274);quadN([p(.43,-.31),p(-.43,-.31),p(-.43,.31),p(.43,.31)],[n,n,n,n],[1,1,1],12,[[0,1],[1,1],[1,0],[0,0]])}}
if(L.k===4&&ST.s<2)cat(L.cat[0],L.cat[1],atan2(G.x-L.cat[0],-(G.z-L.cat[1])),ST.s===1);
if(Q.on)mascot(Q);
if(L.k===6&&ST.hole>0){const[x,z]=L.hole,r=1.05*ST.hole,T=xf(x,.012,z);disc(T,r,.004,28,[0,0,0],4);for(let i=0;i<22;i++){const a=i/22*6.283,w=.08+.05*sin(t*6+i*2);spike(ap(T,cos(a)*r*1.06,.01,sin(a)*r*1.06),ap(T,cos(a+.1)*r*(.75-w),.02,sin(a+.1)*r*(.75-w)),.05,pick([[1,.9,.6],[1,.8,.4]]),4)}}
if(L.k===8&&E.on&&E.hand){const h=E.hand;stopSign(xf(h[0],2.35,h[2],E.yaw,0,.05*sin(t*2)),2.35,.44)}
if(fin())finProps();if(L.doors)doorsDraw()}

/* ---------- what happens ---------- */
const COU=['"Nice road. Weird spot for it."','"I count signs. I’m at a lot."','"You walk good. I like walking."','"I was the cat, yeah. Don’t make it weird."','"Fou lives past the last corner."','"We can go slow. Nobody’s timing us."'];
function storyStart(){ST.gone=0;G.fy=0;if(L.tvs)tvOn();else tvOff();ST.s=0;ST.t=0;ST.n=0;ST.c=6;ST.hole=0;ST.h={};G.frz=0;G.fallT=0;E.wave=0;E.hand=null;if(L.k<4){Q.on=false;$('fire').hidden=true;G.armed=0;return}
if(L.k===4){Q.on=false;E.on=false;for(const d of L.doors)L.T[d.i]=1;const m=G.back4&&G.sv4;G.back4=0;if(m){G.x=5.4;G.z=29.5;G.yaw=G.ty=PI/2;if(m.met){ST.s=2;ST.t=99;ST.n=m.n;ST.c=5;ST.h={a:1,b:1,c:1,cat:1,...(m.h||{})};Object.assign(Q,{on:true,skin:'cou',x:6.6,z:30.6,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,wave:0,band:0,gun:0,aim:0,fall:0,gait:0})}}}
if(L.k===6){Object.assign(Q,{on:true,skin:'cou',x:33.4,z:59.8,yaw:0,mode:'stroll',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0});E.on=false}
if(L.k===8){Q.on=false;G.torch=false;G.frz=1;G.y=.3;E.on=false}else G.torch=true;
if(fin()){finStart();goal();btns();return}$('fire').hidden=true;if(L.k>=16){L.k===16?streetStart():townStart();goal();btns();return}
L.goal=L.k===4?(ST.s===2?'Explore with Cou':'See who is on the road'):L.k===6?'Look around with Cou':'';goal();btns()}
const once=(k,f)=>{if(!ST.h[k]){ST.h[k]=1;f()}};
function stroll(o,tx,tz,sp,dt,near){const d=hypot(tx-o.x,tz-o.z);o.rt=(o.rt||0)-dt;if(o.rt<0||!o.map||o.map.length!==L.N*L.N){o.rt=.35;if(!o.map||o.map.length!==L.N*L.N)o.map=new Int16Array(L.N*L.N).fill(-1);const i=floor(tz)*L.N+floor(tx);if(!L.B[i])bfs(tx,tz,o.map)}let m=0;if(d>near)m=follow(o,o.map,sp,dt,6);else{let a=atan2(tx-o.x,-(tz-o.z))-o.yaw;o.yaw+=atan2(sin(a),cos(a))*min(1,dt*4)}o.ph+=m*1.1;o.gait=mix(o.gait||0,m>0?1:0,min(1,dt*8));return d}
function storyTick(dt){if(L.k<4)return;ST.t+=dt;for(const p of G.pt){p.vy-=5*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.a+=dt*p.vx*3;if(p.y<p.s*.4){p.y=p.s*.4;p.vx=p.vz=p.vy=0}}
const poof=(x,z,c)=>{for(let i=0;i<46;i++){const a=random()*6.3,v=.6+random()*2.4;G.pt.push({x,y:.3+random()*1.2,z,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2.6,s:.04+random()*.08,a,c:pick(c)})}};
if(L.tvs)tvTick();
if(fin()){finTick(dt,poof);return}if(L.k>=16){L.k===16?streetTick(dt):townTick(dt);return}
if(L.k===4){doorTick(dt);if(G.x<9&&G.x>4&&abs(G.z-29.5)<5)once('dr',()=>cap('A front door. Tap it.',3));if(G.x<3&&G.x>1&&abs(G.z-29.5)<.7&&!ST.gone){ST.gone=1;enter(16);return}
 if(ST.s===0){const[x,z]=L.cat,d=hypot(x-G.x,z-G.z);if((ST.c-=dt)<0){ST.c=5+random()*4;S.meow(x,z);snd('meow',x,z)}if(d<8)once('cat',()=>{cap('A cat?',2.5);L.goal='Pet the cat';goal()});if(d<1.5)G.use={t:'pet',lab:'Pet the cat'}}
 else if(ST.s===1){if((ST.p=(ST.p||0)-dt)<0){ST.p=.5;S.purr(...L.cat)}if(ST.t>2.8){ST.s=2;ST.t=0;const[x,z]=L.cat;poof(x,z,[[.95,.9,.8],[.9,.6,.3],[1,.85,.4]]);S.pop(x,z);S.toy(x,z);G.st=opt.f?.1:.4;Object.assign(Q,{on:true,skin:'cou',x,z,yaw:atan2(G.x-x,-(G.z-z)),mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:0,base:0,step:0,map:null,wave:1});cap('OH MY— ',1.4)}}
 else{if(ST.t>1.6)once('a',()=>cap('"Hey. I’m Cou."',2.4));if(ST.t>4.2)once('b',()=>cap('"I’m chill. You looked lonely."',2.6));if(ST.t<6){Q.yaw=atan2(G.x-Q.x,-(G.z-Q.z));Q.tilt=.12*sin(ST.t*2)}
  if(ST.t>6.5){once('c',()=>{Q.mode='stroll';Q.wave=0;L.goal='Explore with Cou';goal();ST.c=9});stroll(Q,G.x,G.z,G.noise>10?4.2:2.5,dt,1.9);if((ST.c-=dt)<0&&ST.n<COU.length){ST.c=11;cap(COU[ST.n++],3.2)}}
  const[hx,hz]=L.house,d=hypot(hx-G.x,hz-G.z);if(d<9)once('h',()=>{cap('"That’s his place. I’ll come with you."',3.5);S.giggle(hx,hz);L.goal='Go into Fou’s rooms';goal();ST.c=99})}
 const[hx,hz]=L.house;if(G.z<hz+.62&&abs(G.x-hx)<.9){if(ST.s>=2)enter(6);else{G.z=hz+.7;if(!(cap.t>0))cap('Not alone.',1.5)}}}
if(L.k===6){
 if(ST.s===0){stroll(Q,G.x,G.z,G.noise>10?4.2:2.6,dt,1.7);if(ST.t>1.5)once('a',()=>cap('"Shh. He naps a lot."',3));if(G.z<48)once('b',()=>cap('"Everything’s so tiny. I kinda love it."',3.2));if((ST.c-=dt)<0){ST.c=9+random()*5;const x=pick([8,24,40]);S.giggle(x,14);snd('giggling',x,14)}
  if(G.z<21){ST.s=1;ST.t=0;Object.assign(E,{on:true,fou:true,skin:'fou',x:32,z:28.6,yaw:0,mode:'hunt',fold:0,lamp:1,ph:0,open:.8,tilt:0,base:0,fall:0,step:0,map:null});S.sting();S.giggle(32,27);cap('"You didn’t finish your nap!"',2.6);L.goal='FOU IS BACK';goal()}}
 else if(ST.s===1){const d=hypot(E.x-Q.x,E.z-Q.z);E.open=.6+.2*sin(ST.t*11);stroll(E,G.x,G.z,2.6,dt,2.6);if(floor(E.ph)!==E.step){E.step=floor(E.ph);S.squeak(E.x,E.z)}
  if(ST.t>1.1){once('go',()=>{cap('"Nah. I got this one."',2.4);S.hiss(Q.x,Q.z)});Q.lamp=1;stroll(Q,E.x,E.z,6,dt,.9)}else stroll(Q,G.x,G.z,2,dt,1.5);
  if(ST.t>1.1&&d<1.35||ST.t>8){ST.s=2;ST.t=0;ST.k=0;L.goal='COU vs FOU';goal();S.hiss(Q.x,Q.z);if(d>2){Q.x=E.x+sin(E.yaw)*1.1;Q.z=E.z-cos(E.yaw)*1.1}}}
 else if(ST.s===2){// Cou fights for real
  const BT=.82,n=floor(ST.t/BT),u=ST.t/BT%1,dx=E.x-Q.x,dz=E.z-Q.z,d=hypot(dx,dz)||1,sp=.95*dt,ux=(dx*cos(sp)-dz*sin(sp))/d,uz=(dx*sin(sp)+dz*cos(sp))/d,leap=n===3||n===7,face=(o,a,k)=>{const e=a-o.yaw;o.yaw+=atan2(sin(e),cos(e))*min(1,dt*k)};
  Q.mode='hunt';E.mode='hunt';E.fold=max(0,E.fold-dt*3);Q.fold=max(0,Q.fold-dt*5);Q.lamp=E.lamp=1;face(Q,atan2(ux,-uz),12);face(E,atan2(-ux,uz),7);const want=u<.5?mix(1.75,.72,sst(.1,.5,u)):mix(.72,1.75,sst(.55,1,u)),o={x:Q.x+(E.x-ux*want-Q.x)*min(1,dt*16),z:Q.z+(E.z-uz*want-Q.z)*min(1,dt*16)};collide(o,.25);Q.x=o.x;Q.z=o.z;Q.ph+=dt*4;Q.base=leap?sin(u*PI)*.95:0;Q.open=u<.6?.5:.12;E.open=.45+.35*abs(sin(ST.t*9));Q.tilt=.2*sin(ST.t*8);
  if(u>.5&&ST.k<=n){ST.k=n+1;if(n===4){S.thump(Q.x,Q.z,1.4);S.screech(E.x,E.z,.6);cap('"Ow. Okay. Now I’m awake."',2);G.st=.3;const q={x:Q.x-ux*.9,z:Q.z-uz*.9};collide(q,.3);Q.x=q.x;Q.z=q.z;ST.t-=.02}
   else{(n%2?S.hiss:S.meow)(Q.x,Q.z);S.pop(E.x,E.z);S.thump(E.x,E.z,.8);E.tilt=(random()-.5)*1.4;for(let i=0;i<(leap?30:13);i++){const a=random()*6.3,v=.6+random()*2.6;G.pt.push({x:E.x,y:.7+random()*.9,z:E.z,vx:cos(a)*v,vz:sin(a)*v,vy:1+random()*2.6,s:.05+random()*.08,a,c:pick([[.95,.93,.86],[.6,.82,.95],[.98,.85,.4]])})}if(G.pt.length>190)G.pt.splice(0,50);const q={x:E.x+ux*.35,z:E.z+uz*.35};collide(q,.3);E.x=q.x;E.z=q.z}
   if(n===7){ST.s=3;ST.t=0;E.mode='down';S.thump(E.x,E.z,1.6);S.giggle(E.x,E.z,.5);cap('"Nap... time..."',2.2);Object.assign(Q,{base:0,open:0,mode:'stroll',fold:1,tilt:0,map:null});L.goal='';goal()}}}
 else{E.fall=min(1,(ST.t/.55)**2);E.open=mix(E.open,.2,dt*3);E.lamp=max(0,E.lamp-dt);const[hx,hz]=L.hole,dh=hypot(hx-G.x,hz-G.z);
  if(ST.s===3){Q.lamp=max(0,(Q.lamp||0)-dt);const vis=inView(Q.x,Q.z)&&los(Q.x,Q.z,G.x,G.z,0,1);stroll(Q,G.x,G.z,G.noise>10?4.2:2.4,dt,2.3);if(ST.t>2.6)once('w',()=>cap('"Told you. I’m chill till I’m not."',3));if(ST.t>6)once('x',()=>{cap('"Look, the floor’s open. That’s the way home."',3.2);S.warp();L.goal='Go to the hole with Cou';goal()});if(ST.t>5.5)ST.hole=min(1,ST.hole+dt*.7);if(ST.t>10)once('y',()=>cap('"We make a good team."',2.6));
   ST.un=vis?0:(ST.un||0)+dt;const force=ST.t>24||ST.t>8&&dh<3;if(force&&vis&&!(G.dark>0))G.dark=opt.f?1.1:1.6;
   // somebody takes him, but only while you are not looking (or in the dark)
   if(ST.t>11&&ST.un>1&&dh<15||force&&(G.pw<.25||!vis||ST.t>28)){Q.on=false;ST.s=4;ST.t=0;S.meow(Q.x,Q.z,.9);wait(.35,()=>{S.thump(Q.x,Q.z,1.5);S.jingle(Q.x,Q.z,.5)});snd('a meow, cut short',Q.x,Q.z);G.dark=max(G.dark||0,.8);for(let i=0;i<16;i++){const a=random()*6.3;G.pt.push({x:Q.x+cos(a)*.3,y:.4,z:Q.z+sin(a)*.3,vx:cos(a)*.7,vz:sin(a)*.7,vy:1,s:.06,a,c:[.9,.6,.3]})}L.goal='';goal()}}
  else{ST.hole=1;if(ST.t>1.6)once('d',()=>cap('Cou?',1.8));if(ST.t>4)once('e',()=>{cap('COU?!',2.2);S.sting()});if(ST.t>7)once('f',()=>{cap('He’s gone. Somebody took him.',3);L.goal='Jump in the hole';goal()});
   if(!G.fallT&&ST.t>4.5&&dh<.95){G.fallT=.001;G.frz=1;S.warp();cap('I’ll find you.',2)}}}
 if(G.fallT){G.fallT+=dt;G.x+=(L.hole[0]-G.x)*min(1,dt*6);G.z+=(L.hole[1]-G.z)*min(1,dt*6);G.y=max(-7,1.6-G.fallT*G.fallT*5);G.pi=min(1.2,G.pi+dt*1.6);if(G.fallT>1.15)enter(8)}}
if(L.k===8){G.pw=1;if(ST.s===0){G.y=.3;G.pi=.35-ST.t*.09;if(ST.t>1.2)once('a',()=>cap('Grass. Real grass.',2.6));if(ST.t>3.6){ST.s=1;ST.t=0;G.frz=0;L.goal='You are home. Walk';goal()}}
 if((ST.c-=dt)<0){ST.c=1.2+random()*3.2;const a=random()*6.3;S.bird(G.x+sin(a)*9,G.z+cos(a)*9)}
 if(ST.s===1){if(ST.t>2)once('b',()=>cap('The sky goes all the way up.',3));if(ST.t>9)once('c',()=>cap('Where did they take you, Cou?',3));
  if(ST.t>6&&G.z<43||ST.t>40){const a=[30,G.z-21];if(a[1]<3)a[1]=3;if(!E.on)Object.assign(E,{on:true,fou:true,skin:'fou',x:a[0],z:a[1],yaw:PI,mode:'show',fold:1,lamp:0,ph:0,open:0,tilt:.15,base:0,fall:0,wave:1});E.yaw=atan2(G.x-E.x,-(G.z-E.z));if(inView(E.x,E.z)){ST.s=2;ST.t=0;L.goal='';goal();cap('Wait. He’s dead. Cou killed him.',2.3);S.toy(E.x,E.z)}}}
 if(ST.s===2){E.yaw=atan2(G.x-E.x,-(G.z-E.z));E.tilt=.16*sin(ST.t*2.4);if(ST.t>2.4)once('w',()=>{cap('"Bye bye!"',3);S.giggle(E.x,E.z)});if(ST.t>6.2||hypot(E.x-G.x,E.z-G.z)<8){ST.s=3;ST.t=0;S.glitch();G.st=opt.f?.4:1;E.on=false}}
 if(ST.s===3){const[hx,hz]=L.home;say3(1.2,'h1','He’s gone.',2);if(ST.t>3.4)once('h2',()=>{S.meow(hx,hz);snd('a weak meow',hx,hz);cap('That house. The door is open.',3.4);L.goal='Go into the lit house';goal();ST.mw=5});if(ST.h.h2){if((ST.mw-=dt)<0){ST.mw=5;S.meow(hx,hz);snd('a weak meow',hx,hz)}if(hypot(hx-G.x,hz-G.z)<1.05)enter(10)}}}}
const say3=(t,k,s,d)=>{if(ST.t>t)once(k,()=>cap(s,d))};
function petCat(){if(ST.s===0){ST.s=1;ST.t=0;S.purr(...L.cat);cap('It is so soft.',2.4);snd('purring')}}
