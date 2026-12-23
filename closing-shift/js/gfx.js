// Graphics: shaders, textures, mesh helpers
const $=i=>document.getElementById(i),cv=$('c'),{sin,cos,abs,min,max,PI,hypot,floor,ceil,atan2,random,sqrt}=Math;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let seed=1;const R=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(a,b)=>a+floor(R()*(b-a+1)),pick=a=>a[floor(R()*a.length)];
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){$('title').querySelector('p').textContent='This game needs WebGL 2. Try an up-to-date Chrome, Safari or Firefox.';$('start').hidden=true;throw Error('no webgl2')}
const NEAR=.05,FAR=90,ZA=(FAR+NEAR)/(FAR-NEAR),ZB=2*FAR*NEAR/(FAR-NEAR);
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec3 m;
uniform vec3 eye,cR,cU,cF;uniform vec2 pr;out vec3 P,N,C,M;
void main(){P=p;N=n;C=c;M=m;vec3 d=p-eye;float w=dot(d,cF);gl_Position=vec4(dot(d,cR)*pr.x,dot(d,cU)*pr.y,w*${ZA}-${ZB},w);}`;
const SF=`#version 300 es
precision mediump float;in vec3 M;void main(){if(M.x>3.5&&M.x<4.5||M.x>15.5)discard;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N,C,M;out vec4 o;
uniform vec3 eye,tint,lampP,lampC,tp,tR,tU,tF;uniform float siz,t,pw0,flk,torch,lampI,here,rip,shOn,stripH,expo,sun,fk;
uniform vec4 oT[3];uniform vec3 oD[3],wv;float pw;
uniform sampler2D tW,tC,tL,tM,tS,tE,tV;uniform sampler2DShadow tD;
float h21(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}
const vec3 SD=vec3(.42,.5,-.757);
vec3 sky(vec3 v){float y=v.y;vec3 c=mix(vec3(.86,.83,.76),vec3(.3,.53,.85),smoothstep(-.02,.5,y));vec2 p=v.xz/(max(y,0.)+.16);float f=fb(p*1.1+t*.008);c=mix(c,vec3(1.,.98,.95),smoothstep(.48,.78,f)*smoothstep(.03,.22,y)*.85);float s=max(0.,dot(v,SD));c+=vec3(1.,.85,.6)*(pow(s,500.)*2.+pow(s,12.)*.22);float h=.035+.05*fb(vec2(atan(v.x,v.z)*4.,1.))+.02*fb(vec2(atan(v.x,v.z)*17.,5.));return mix(c,mix(vec3(.36,.46,.36),vec3(.62,.68,.66),.4+.4*fb(v.xz*9.)),smoothstep(h+.004,h-.004,y));}
vec3 bump(vec3 n,float h,float k){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,n),b=cross(n,x);float d=dot(x,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(d)*n-g*k+1e-9*n);}
// one eye per cell, looking along lk
vec4 eyes(vec2 u,vec3 base,float dens,vec2 lk){vec2 id=floor(u),f=fract(u)-.5;float h=h21(id+.37),h2=h21(id*1.7+9.1);f-=(vec2(h,h2)-.5)*.2;float R=.32+.12*h2,x=fract(t*(.05+.09*h)+h2*7.),op=smoothstep(0.,.03,min(x,1.-x)),ed=R*.74*op*max(0.,1.-f.x*f.x/(R*R))-abs(f.y);
 if(h21(id+5.3)>dens)return vec4(base,0.);float k=smoothstep(0.,.025,ed),rim=smoothstep(-.07,0.,ed)*(1.-k);vec2 p=f-lk*R*.42;float d=length(p)/R;vec3 ir=mix(vec3(.62,.12,.08),mix(vec3(.25,.5,.3),vec3(.7,.5,.15),step(.6,h)),step(.35,h));vec3 c=mix(vec3(.92,.86,.74),vec3(.75,.25,.2),smoothstep(.55,1.05,length(f)/R)*.6);c=mix(c,ir*(.55+.6*vn(vec2(atan(p.y,p.x)*6.,h*9.))),smoothstep(.56,.5,d));c=mix(c,vec3(.01),smoothstep(.29,.24,d));c+=smoothstep(.09,.05,length(p-vec2(-.1,.12)*R)/R)*.8;return vec4(mix(mix(base,base*.35,rim),c,k),k);}
void main(){pw=pw0*smoothstep(wv.z+1.5,wv.z-1.5,length(P.xz-wv.xy));vec3 n=normalize(N);float m=M.x,D=length(P-eye);vec2 uv=abs(n.x)>.5?P.zy:P.xy;
vec3 a=C;float ht=0.,bk=0.,gl=0.,spw=24.,em=0.,H=2.7;
if(m<.5){H=M.y;float s=M.z;
 vec3 w=texture(tW,uv).rgb;float st=fb(uv*vec2(1.7,.42)+floor(n.xz+P.xz*.02)*3.);
 if(s<.5){a=w;ht=dot(w,vec3(.33));bk=.035;a*=mix(vec3(1.),vec3(.72,.6,.4),smoothstep(.55,.85,st)*.8);a*=mix(vec3(1.),vec3(.7,.56,.34),smoothstep(H-.55,H,uv.y+st*.45-.2)*.55);
  if(uv.y<.12){a=vec3(.64,.52,.31)*(uv.y>.108?.45:.9+.1*vn(uv*vec2(3.,60.)));ht=uv.y>.1?0.:.2;}}
 else if(s<1.5){float g=texture(tC,uv*.6).g;a=uv.y<1.?mix(vec3(.45,.3,.2),vec3(.52,.36,.24),step(.5,fract(uv.x*4.))):uv.y<1.07?vec3(.8,.72,.55):uv.y<3.1?vec3(.83,.78,.66):vec3(.36,.16,.13);a*=.86+.2*g;a*=1.-.3*smoothstep(.5,.9,st);if(uv.y<.12)a=vec3(.2,.16,.13);ht=g*.4;bk=.02;if(uv.y<1.&&fract(uv.x*4.)<.05)a*=.6;}
 else if(s<2.5){float g=texture(tC,uv*.35).g;a=vec3(.56,.58,.6)*(.62+.55*g)*(.75+.4*fb(uv*1.3));vec2 b=vec2(uv.x*2.5+.5*floor(mod(uv.y*5.,2.)),uv.y*5.);vec2 e=min(fract(b),1.-fract(b))/vec2(2.5,5.);float j=smoothstep(.004,.014,min(e.x,e.y));a*=mix(.62,1.,j);ht=j*.6+g*.3;bk=.03;}
 else if(s<3.5){float g=vn(vec2(uv.x*3.,uv.y*46.+sin(uv.x*4.)*2.));a=vec3(.5,.36,.21)*(.6+.5*g)*(.6+.6*fb(uv*3.));ht=g;bk=.02;if(fract(uv.x)<.05)a=vec3(.22,.15,.09);}
 else if(s>7.5){float g=texture(tC,uv*.5).g;vec3 e=eye-P;a=mix(vec3(.3,.2,.2),vec3(.22,.15,.19),fb(uv*.6))*(.55+.7*g);vec4 q=eyes(uv*.62+vec2(0.,.2),a,.62,vec2(abs(n.x)>.5?e.z:e.x,e.y)/D);vec4 r=eyes(uv*1.9+3.,q.rgb,.3*(1.-q.a),vec2(abs(n.x)>.5?e.z:e.x,e.y)/D);a=r.rgb;em=(q.a+r.a)*(.1+1.3*(1.-pw));ht=g*.5+fb(uv*3.);bk=.04;}
 else if(s>6.5){float g=texture(tC,uv*.7).g;a=C*(.84+.2*g);vec2 q=vec2(uv.x*3.2,uv.y*3.2);q.y+=.5*floor(mod(q.x,2.));vec2 f=fract(q)-.5;float fl=smoothstep(.2,.14,length(f*vec2(1.,1.25))+.05*sin(atan(f.y,f.x)*5.));a=mix(a,a*vec3(1.16,.86,.78),fl*.55);a*=1.-.34*smoothstep(.5,.9,st);if(uv.y<.13)a=vec3(.78,.74,.62)*(uv.y>.115?.6:1.);ht=g*.4;bk=.014;}
 else if(s>5.5){float y=fract(uv.y*5.),g=vn(vec2(uv.x*5.,uv.y*70.));a=C*(.8+.2*g)*mix(.55,1.,smoothstep(0.,.14,y));a*=1.-.35*smoothstep(.45,.9,st)-.25*smoothstep(.7,0.,uv.y);ht=y*.9+g*.2;bk=.03;}
 else if(s>4.5){o=vec4(sky(normalize(P-eye)),1.);return;}
 else{float g=texture(tC,uv*.6).g;vec2 q=uv*1.6;q.x+=.5*floor(mod(q.y,2.));vec2 id=floor(q);float dt=smoothstep(.2,.17,length(fract(q)-.5));vec3 dc=mix(vec3(.98,.55,.6),mix(vec3(1.,.85,.35),vec3(.45,.75,.95),step(.5,h21(id+3.))),step(.33,h21(id)));a=uv.y<.9?mix(vec3(.45,.78,.7),vec3(.95,.93,.85),step(.5,fract(uv.x*2.))):uv.y<1.?vec3(1.,.8,.3):mix(vec3(.72,.86,.95),dc,dt);a*=.84+.22*g;ht=g*.3;bk=.015;}
}else if(m<1.5){float s=M.y;
 if(s>7.5){float g=texture(tC,P.xz*1.3).g;a=vec3(.19,.17,.175)*(.4+1.*g);vec4 q=eyes(P.xz*.8,a,.13,(eye-P).xz/D);a=q.rgb;em=q.a*(.08+1.2*(1.-pw));ht=g*2.;bk=.04;gl=smoothstep(.5,.75,fb(P.xz*.4))*.9;spw=60.;}
 else if(s<.5){vec3 f=texture(tC,P.xz*.7).rgb;ht=f.g*1.5;bk=.03;float q=fb(P.xz*.55);a=f*mix(vec3(1.),vec3(.62,.52,.36),smoothstep(.5,.8,q)*.75);}
 else if(s<1.5){vec2 q=P.xz*2.,e=min(fract(q),1.-fract(q))*.5;float j=smoothstep(.004,.011,min(e.x,e.y));a=mix(vec3(.45,.42,.33),vec3(.8,.76,.64)*(.9+.12*h21(floor(q)))*(.92+.1*fb(P.xz*3.)),j);gl=j*(.75+.25*fb(P.xz*1.3));spw=70.;}
 else if(s<2.5){float g=texture(tC,P.xz*.4).g;a=vec3(.42,.43,.44)*(.6+.5*g)*(.7+.45*fb(P.xz*.8));ht=g;bk=.02;gl=.1;}
 else if(s<3.5){float g=texture(tC,P.xz*.9).g;a=mix(vec3(.4,.19,.17),vec3(.5,.25,.2),step(.5,vn(floor(P.xz*7.)*1.7)))*(.55+.6*g);ht=g*1.4;bk=.03;}
 else if(s>6.5){vec2 q=P.xz*vec2(6.,.8);q.y+=h21(vec2(floor(q.x),3.))*7.;float id=h21(vec2(floor(q.x),floor(q.y))),g=vn(vec2(P.x*60.,P.z*5.+id*40.)),e=min(min(fract(q.x),1.-fract(q.x))/6.,min(fract(q.y),1.-fract(q.y))/.8);a=mix(vec3(.42,.27,.15),vec3(.56,.38,.22),id)*(.72+.4*g)*mix(.35,1.,smoothstep(.0,.006,e));ht=g*.3;bk=.012;gl=.35;spw=40.;}
 else if(s>5.5){float g=texture(tC,P.xz*1.1).g,q=fb(P.xz*.7),r=vn(P.xz*vec2(38.,31.));a=mix(vec3(.27,.36,.17),vec3(.42,.44,.24),q)*(.45+.55*g+.35*r);ht=r*1.2+g;bk=.05;}
 else if(s>4.5){vec2 q=P.xz,i=floor(q),f=fract(q);float k=mod(i.x+i.y*2.,4.);a=k<.5?vec3(.93,.4,.42):k<1.5?vec3(.98,.8,.3):k<2.5?vec3(.35,.68,.88):vec3(.5,.8,.5);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y))+.018*sin((q.x+q.y)*25.);a*=mix(.5,1.,smoothstep(.0,.025,e));float g=texture(tC,P.xz*2.).g;a*=.75+.35*g;ht=g*.4;bk=.015;gl=.15;}
 else{float g=texture(tC,P.xz*1.3).g;a=vec3(.19,.185,.18)*(.4+1.*g);ht=g*2.;bk=.04;gl=smoothstep(.55,.75,fb(P.xz*.4))*.8;spw=60.;}
}else if(m<2.5){float s=M.y;
 if(s>4.5){a=vec3(.1,.07,.1)*(.5+.8*fb(P.xz*.5));vec4 q=eyes(P.xz*.2,a,.7,(eye-P).xz/D);vec4 r=eyes(P.xz*.75+4.,q.rgb,.4*(1.-q.a),(eye-P).xz/D);a=r.rgb;em=(q.a+r.a)*.22;}
 else if(s<.5){a=texture(tL,P.xz).rgb;ht=dot(a,vec3(.33));bk=.03;a*=mix(vec3(1.),vec3(.74,.62,.42),smoothstep(.62,.8,fb(P.xz*.6)));}
 else if(s<1.5){float r=abs(fract(P.z*3.)-.5)*2.;a=vec3(.74,.72,.64)*(.55+.45*smoothstep(.1,.5,r))*(.85+.2*fb(P.xz));ht=smoothstep(.2,.6,r);bk=.03;}
 else if(s<2.5){a=vec3(.4)*(.7+.4*fb(P.xz*2.));}
 else if(s>3.5){o=vec4(sky(normalize(P-eye)),1.);return;}
 else{a=vec3(.4,.28,.16)*(.6+.5*vn(P.xz*vec2(4.,40.)));}
}else if(m<3.5){vec2 e=min(M.yz,1.-M.yz);float b=min(e.x,e.y),g=vn(vec2(M.y*5.+C.r*90.,M.z*44.+sin(M.y*7.)*2.));a*=.72+.28*smoothstep(0.,.05,b);a*=.8+.32*g;ht=g*.3+smoothstep(0.,.05,b)*.6;bk=.008;gl=.16;spw=30.;}
else if(m<4.5){float k=M.y>.5?pw*mix(1.,flk,M.z):1.;vec3 c=C*k;float fx=fwidth(P.x);if(M.y>.5&&N.y<-.5){vec2 q=abs(fract(P.xz*36.)-.5);c*=mix(1.,.8+.28*smoothstep(.05,.4,q.x)*smoothstep(.05,.4,q.y),step(fx,.01));}float f=1.-exp(-D*(.012+fk*.7));o=vec4(mix(c,tint*.4*here*pw,f*.6),1.);return;}
else if(m<5.5){vec2 q=uv-vec2(M.y,1.25);float d=length(q*vec2(1.,.75)),g=texture(tC,uv*.35).g;float r=sin(d*17.-t*3.5+sin(uv.x*5.+t))*exp(-d*1.3);vec3 w=texture(tW,uv+vec2(r*.02)).rgb;float k=smoothstep(1.4,.35,d+.14*sin(uv.y*7.+t)+.2*fb(uv*4.+t*.2));a=mix(vec3(.56,.58,.6)*(.62+.55*g),w,k)*(1.+r*.3);em=k*.07;}
else if(m<6.5){vec2 u=M.yz;float v=abs(fb(u*vec2(9.,7.)+1.5*fb(u*5.+t*.05))-.5),k=smoothstep(.055,.0,v);float b=fb(u*vec2(16.,12.)+4.);a=mix(a,vec3(.38,.05,.12),k*.75);a=mix(a,a*vec3(1.05,.72,.66),smoothstep(.45,.7,b));a*=.75+.5*b;ht=b+k*.4;bk=.03;gl=1.5;spw=46.;}
else if(m<7.5){vec4 s=texture(tS,M.yz);a=s.rgb;if(C.x>1.5){o=vec4(s.rgb*C.x*.62*pw,1.);return;}gl=.12;}
else if(m<8.5){float g=vn(M.yz*70.)*.5+.5*vn(M.yz*23.);a*=.7+.42*g;a*=.85+.25*fb(M.yz*4.);ht=g;bk=.012;}
else if(m>15.5){vec2 q=M.yz*7.,e=abs(fract(q)-.5);float w=fwidth(q.x)+fwidth(q.y),l=max(smoothstep(.41-w*.5,.43,e.x),smoothstep(.41-w*.5,.43,e.y));if(l<.35)discard;a*=.8+.3*vn(q*6.);ht=0.;bk=0.;}
else if(m>14.5){vec2 q=P.xz*4.6;float bd=9.;vec2 bi=vec2(0.),bo=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=floor(q)+vec2(i,j),o=c+.5+(vec2(h21(c+.3),h21(c*1.7+4.))-.5)*.55;float d=length(q-o)-(h21(c+9.)-.5)*.1;if(d<bd){bd=d;bi=c;bo=q-o;}}float k=h21(bi*1.31+2.);a=k<.17?vec3(.95,.32,.36):k<.34?vec3(.25,.62,.92):k<.51?vec3(1.,.78,.2):k<.68?vec3(.4,.8,.42):k<.84?vec3(1.,.55,.2):vec3(.68,.45,.88);float z=sqrt(max(0.,.36-bd*bd))/.6;n=normalize(vec3(bo.x*1.5,.35+z,bo.y*1.5));a*=mix(.28,1.05,z)+.35*smoothstep(.93,1.,dot(n,normalize(vec3(-.35,1.,-.3))));bk=0.;gl=.12;}
else if(m>13.5){vec2 q=P.xz;float w=fb(q*1.3+t*.16)+.6*fb(q*2.7-t*.21);vec2 r=q+vec2(fb(q*1.7+t*.3),fb(q*1.7+9.-t*.27))*.5;vec2 e=min(fract(r*2.),1.-fract(r*2.));float j=smoothstep(.02,.09,min(e.x,e.y)),ca=pow(1.-abs(fb(q*1.9+t*.25)*2.-1.),7.);a=mix(vec3(.3,.62,.68),vec3(.42,.74,.78),j)*(.8+.2*fb(q*.3))+ca*.3;ht=w;bk=.14;em=.04+ca*.1;gl=1.7;spw=80.;}
else if(m>12.5){vec3 dx=dFdx(P),dy=dFdy(P),e=(eye-P)/D;vec2 q=M.yz*vec2(13.,8.),ux=dFdx(M.yz),uy=dFdy(M.yz);float dt0=ux.x*uy.y-ux.y*uy.x;vec3 T=normalize((dx*uy.y-dy*ux.y)*sign(dt0)+1e-6),B=normalize((dy*ux.x-dx*uy.x)*sign(dt0)+1e-6);vec2 lk=vec2(dot(e,T),dot(e,B));float b=fb(q*1.5+4.);vec4 r=eyes(q,a*(.5+.7*b),.93,lk);r=mix(eyes(q*2.3+7.,r.rgb,.55,lk),r,step(.5,r.a));a=r.rgb;em=r.a*(.12+.9*(1.-pw));ht=b*.8+r.a*.8;bk=.02;gl=1.6;spw=50.;}
else if(m>11.5){vec2 q=M.yz-.5;float r=dot(q,q);q*=1.+r*.12;vec2 e=smoothstep(vec2(.5),vec2(.47),abs(q));vec3 c=texture(tV,q+.5).rgb;c*=(.88+.12*sin(q.y*620.))*(1.-r*.55)*(.96+.04*sin(t*50.))*e.x*e.y;float bar=smoothstep(.09,0.,abs(fract(q.y+t*.12)-.5));o=vec4(c*(1.+.14*bar)+.012,1.);return;}
else if(m>10.5){vec2 q=M.yz*vec2(150.,190.);float g=vn(q)*.5+.5*vn(q.yx*.5+3.);a*=.82+.2*g;a*=.86+.24*fb(M.yz*vec2(5.,9.));ht=g*.35+fb(M.yz*vec2(4.,11.))*1.4;bk=.006;}
else if(m>9.5){float g=fb(M.yz*vec2(14.,12.));a*=.93+.14*g;a=mix(a,a*vec3(1.08,.86,.82),smoothstep(.5,.8,fb(M.yz*5.+2.))*.45);ht=g*.12;bk=.002;gl=.22;spw=14.;}
else{vec2 q=M.yz*vec2(9.,7.);vec2 s=step(.62,fract(q)),l=step(.9,fract(q*2.));a=mix(a,vec3(.86,.72,.36),(s.x+s.y)*.32);a=mix(a,vec3(.08,.12,.1),max(l.x,l.y)*.6);float g=vn(M.yz*90.);a*=.65+.45*g;a*=1.-.55*smoothstep(.55,.75,fb(M.yz*6.));ht=g;bk=.01;}
if(m>2.5){a=mix(vec3(dot(a,vec3(.35,.5,.15))),a,.8);if(m<6.5||m>7.5&&m<9.5)a*=mix(1.,.62,smoothstep(.5,.85,fb(P.xz*2.3+P.y*3.1))*.6);}
a*=a;
vec3 bn=bk>0.&&D<9.?bump(n,ht,bk*(1.-D/9.)):n;
vec4 L=texture(tM,(P.xz+n.xz*.24)/siz);
float dir=(L.r+L.g*flk)*2.2*pw,am=L.b*1.6*mix(.12,1.,pw);
if(m>2.5){vec4 q1=texture(tM,(P.xz+bn.xz*.75)/siz),q2=texture(tM,(P.xz-bn.xz*.75)/siz);float x=q1.r+q1.g*flk,y=q2.r+q2.g*flk;dir*=clamp(1.+(x-y)/(x+y+.05)*1.6,.35,1.7);}
float k=n.y>.5?1.:mix(.3,.74,smoothstep(-1.,0.,n.y))+max(n.y,0.)*.26;
if(m<.5)k*=mix(.78,1.,smoothstep(0.,.6,P.y))*(1.-.45*smoothstep(H-.8,H,P.y));
if(m>2.5)k*=mix(.5,1.,smoothstep(0.,.9,P.y));
k*=1.+dot(bn-n,vec3(.5,.6,.4))*1.2;
vec3 warm=vec3(1.,.94,.77),li=warm*(dir*k*.62+am*.4)*mix(1.,L.a,n.y>.5?1.:.4)+tint*.008,v=(P-eye)/D,sp=vec3(0);
li+=sun*(vec3(1.5,1.32,1.02)*max(0.,dot(bn,SD))*.95+vec3(.36,.44,.58)*(.65+.35*bn.y))*mix(.35,1.,L.a);
vec3 r0=reflect(v,bn);
if(gl>.05){float cei=m>.5&&m<1.5?1.:.35;if(r0.y>.03){float q=(stripH-P.y)/r0.y;if(q>0.&&q<60.){vec2 e=(P.xz+r0.xz*q)/siz;sp+=warm*texture(tE,e,1.5+gl*0.+q*.06).r*pw*gl*cei*(.06+.5*pow(1.-max(0.,dot(-v,bn)),3.))*2.2;}}}
if(torch>0.){vec3 d=P-tp;float w=dot(d,tF),l=length(d);vec3 q=d/l;float c=w/l,b=smoothstep(.80,.93,c)*.5+smoothstep(.93,.985,c)*.6;
 if(b>0.){float s=1.;if(shOn>.5){vec3 u=vec3(vec2(dot(d,tR),dot(d,tU))/w*.6+.5,((w*${ZA}-${ZB})/w)*.5+.5-.00022-.0006/w);float an=h21(gl_FragCoord.xy)*6.28;vec2 e=vec2(cos(an),sin(an))*.0016;s=(texture(tD,vec3(u.xy+e,u.z))+texture(tD,vec3(u.xy-e,u.z))+texture(tD,vec3(u.xy+e.yx*vec2(1,-1),u.z))+texture(tD,vec3(u.xy-e.yx*vec2(1,-1),u.z)))*.25;}
 float f=torch*b*s/(1.+l*l*.075);li+=vec3(1.,.96,.86)*f*(.1+.9*max(0.,dot(-q,bn)))*1.2;vec3 h=normalize(-q-v);sp+=vec3(1.,.97,.9)*f*gl*pow(max(0.,dot(bn,h)),spw)*1.6;}}
for(int i=0;i<3;i++)if(oT[i].w>.5){vec3 d=P-oT[i].xyz;float l=length(d);d/=l;float b=smoothstep(.8,.96,dot(d,oD[i]))/(1.+l*l*.075);li+=vec3(1.,.96,.86)*b*(.1+.9*max(0.,dot(-d,bn)))*1.2;}
vec3 q=lampP-P;float e=length(q);li+=lampC*lampI*max(0.,dot(q/e,bn)*.8+.2)*exp(-e*.5)*2.;
if(m>5.5&&m<6.5){float rim=pow(1.-max(0.,dot(-v,n)),3.);li+=vec3(.5,.16,.18)*rim*(.12+am);}
if(rip>0.)li*=1.+rip*sin(D*4.-t*14.);
vec3 col=a*mix(tint,vec3(1.),.25)*li+sp+a*em;
float fg=1.-exp(-D*(mix(.017,.03,1.-pw)+fk));
col=mix(col,tint*tint*vec3(.32,.26,.13)*mix(.03,1.,here*pw),fg*(1.-sun));if(sun>.5)col=mix(col,vec3(.42,.48,.5),(1.-exp(-D*.008))*.7);
col*=1.25*expo;col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);o=vec4(pow(clamp(col,0.,1.),vec3(.4545)),1.-step(.85,n.y)*clamp(gl*.55,0.,.9)*(1.-smoothstep(18.,34.,D)));}`;
const PV=`#version 300 es
out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,0.,1.);}`;
// grade: contact shadows, glow, colour
const PF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D s;uniform highp sampler2D z;uniform float t,red,ao,rf;uniform vec3 up;uniform vec2 pr,rs;
float h(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x*7.7);}
vec3 pos(vec2 q){float w=${ZB}/(${ZA}-(texture(z,q).r*2.-1.));return vec3((q*2.-1.)/pr*w,w);}
void main(){vec3 a=textureLod(s,u,0.).rgb;
if(ao>.5){vec3 p=pos(u);if(p.z<26.){vec2 e=1./rs;vec3 l=p-pos(u-vec2(e.x,0)),r=pos(u+vec2(e.x,0))-p,d=p-pos(u-vec2(0,e.y)),q=pos(u+vec2(0,e.y))-p;vec3 dx=abs(l.z)<abs(r.z)?l:r,dy=abs(d.z)<abs(q.z)?d:q,n=normalize(cross(dy,dx));if(dot(n,p)>0.)n=-n;
 float k=0.,an=h(gl_FragCoord.xy)*6.28;for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,g=an+float(i)*2.4;vec2 c=vec2(cos(g),sin(g))*pr*sqrt(f)*.42/p.z*.5;vec3 v=pos(u+c)-p;k+=max(0.,dot(v,n)-.012*p.z)/(dot(v,v)+.012)*step(length(v),.8);}
 a*=mix(1.,clamp(1.-k*.05,.25,1.),1.-smoothstep(.75,1.,dot(a,vec3(.33))));}}
// floors that shine show what is standing on them
float gs=1.-textureLod(s,u,0.).a;if(rf>.5&&gs>.03){vec3 p=pos(u),v=normalize(p),r=reflect(v,up);float fr=pow(1.-max(0.,dot(-v,up)),2.5),st=.12,hit=0.;vec3 q=p+up*.02,c=vec3(0);float jt=h(gl_FragCoord.xy+t);q+=r*st*jt;for(int i=0;i<22;i++){q+=r*st;st*=1.17;if(q.z<.1)break;vec2 w=q.xy/q.z*pr*.5+.5;if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)break;float z0=pos(w).z,dz=q.z-z0;if(dz>.0&&dz<st*1.6+.25){vec2 e=min(w,1.-w);hit=smoothstep(0.,.12,min(e.x,e.y+.04));c=textureLod(s,w,1.6).rgb;break;}}a=mix(a,c*1.02+a*.12,hit*gs*(.16+.78*fr));}
vec3 b=textureLod(s,u,3.).rgb*.35+textureLod(s,u,4.5).rgb*.35+textureLod(s,u,6.).rgb*.3;a+=b*b*b*.46;
a=mix(a,a*a*(3.-2.*a),.3);a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,.7);a=mix(a,a*vec3(1.3,.15,.1),red);o=vec4(a,1.);}`;
// tape: soft luma, smeared colour, tracking noise, dropouts
const PT=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D s;uniform float t,st,k,calm;uniform vec2 rs;
float h(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.3);return fract((p.x+p.y)*p.x*7.7);}
float n1(float x,float y){float i=floor(x),f=fract(x);return mix(h(vec2(i,y)),h(vec2(i+1.,y)),f*f*(3.-2.*f));}
const mat3 Y=mat3(.299,.596,.211,.587,-.274,-.523,.114,-.322,.312);
const mat3 B=mat3(1.,1.,1.,.956,-.272,-1.106,.621,-.647,1.703);
void main(){vec2 c=u-.5;float r=dot(c,c);vec2 q=.5+c*(.975+.09*r);float N=rs.y>rs.x?520.:400.,ln=floor(q.y*N),fr=floor(t*24.);
float ty=fract(t*.045+.3*sin(t*.11)),bd=smoothstep(.055,0.,abs(q.y-ty))*step(.52,n1(t*.6,9.))*calm;
q.x+=k*((n1(q.y*70.,fr)-.5)*.0022+(n1(q.y*6.+t*2.,3.)-.5)*.003+bd*(.012+.03*(h(vec2(ln,fr))-.5)))+st*(h(vec2(ln,fr))-.5)*.05+st*.02*step(.93,h(vec2(floor(q.y*18.),floor(t*13.))));
float hs=smoothstep(.028,.0,q.y)*k;q.x+=hs*(.07+.05*h(vec2(ln,fr)));
float px=1./320.;vec3 m=Y*texture(s,q).rgb;
float l=0.,w=0.;for(int i=-2;i<=2;i++){float g=exp(-float(i*i)*.5);l+=dot(texture(s,q+vec2(float(i)*px*.42*k,0)).rgb,vec3(.299,.587,.114))*g;w+=g;}l/=w;
float ed=dot(texture(s,q-vec2(px*2.2,0)).rgb,vec3(.299,.587,.114));l+=(l-ed)*.24*k;
vec2 ch=vec2(0);w=0.;for(int i=-4;i<=4;i++){float g=1.-abs(float(i))*.18;ch+=(Y*texture(s,q+vec2((float(i)*1.5-1.8)*px,(mod(float(i),2.)-.5)*1.6/N)*k).rgb).yz*g;w+=g;}ch/=w;
ch+=k*(vec2(n1(q.x*26.+fr*7.,floor(ln*.5)+fr),n1(q.x*22.+fr*3.,floor(ln*.5)-fr))-.5)*(.035+.12*bd);ch*=1.-.06*k;
float g=h(vec2(floor(q.x*rs.x*.55),ln)+fract(t*7.3)*91.);l+=(g-.5)*(.05+.045*k*(1.3-l)+st*.5);
l+=k*bd*(step(.72,h(vec2(floor(q.x*60.),ln)+fr))*.32-.05);
float dr=step(.9986,h(vec2(ln,fr*1.7)))*step(.35,n1(q.x*7.+fr,ln));l+=dr*k*.55*calm;
l=mix(l,h(vec2(floor(q.x*90.),ln+fr))*.6,hs*.75);l=mix(l,l*.93+.035,k);
l*=1.-.07*k*step(.5,fract(q.y*N));l*=1.-r*1.15;l=mix(l,g*.8,clamp(st-.75,0.,1.)*2.);
o=vec4(clamp(B*vec3(l,ch),0.,1.),1.);}`;
function prog(v,f){const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
const P1=prog(VS,FS),P2=prog(PV,PF),P4=prog(PV,PT),P3=prog(VS,SF);

function tex(unit,src,t){t=t||gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
function canv(s,fn,nz){const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d');fn(x,s);if(nz){const d=x.getImageData(0,0,s,s);for(let i=0;i<d.data.length;i+=4){const n=(random()-.5)*nz;for(let k=0;k<3;k++)d.data[i+k]+=n}x.putImageData(d,0,0)}return c}
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
tex(1,canv(1024,(x,s)=>{x.fillStyle='#d9c582';x.fillRect(0,0,s,s);const w=s/8;for(let i=0;i<8;i++){x.fillStyle=i%2?'#d0ba72':'#dccb8c';x.fillRect(i*w,0,w,s);x.fillStyle='#ac925088';x.fillRect(i*w,0,3,s);x.fillStyle='#efe0a466';x.fillRect(i*w+4,0,2,s);x.strokeStyle='#ad955488';x.lineWidth=5;for(let y=-1;y<9;y++){const o=(i%2)*w/2,Y=y*w+o;x.beginPath();x.moveTo(i*w+30,Y+78);x.lineTo(i*w+w/2,Y+48);x.lineTo(i*w+w-30,Y+78);x.stroke();x.beginPath();x.arc(i*w+w/2,Y+92,6,0,7);x.stroke()}}},9));
tex(2,canv(1024,(x,s)=>{x.fillStyle='#b8a272';x.fillRect(0,0,s,s);for(let i=0;i<26000;i++){x.fillStyle=pick(['#a08a5a66','#cdb98a66','#8f794966','#bda87a66']);x.fillRect(R()*s,R()*s,2+R()*6,2+R()*4)}},44));
tex(3,canv(1024,(x,s)=>{x.fillStyle='#d6cda6';x.fillRect(0,0,s,s);for(let i=0;i<5000;i++){x.fillStyle=pick(['#a2966c66','#8d815a55','#e6deb855']);x.beginPath();x.ellipse(R()*s,R()*s,2+R()*6,1.5+R()*2,R()*3,0,7);x.fill()}for(const[a,b,w,h]of[[0,0,s,9],[0,s/2,s,9],[0,0,9,s]]){x.fillStyle='#8e8259';x.fillRect(a,b,w,h);x.fillStyle='#f3ebc9aa';x.fillRect(a+(h>20?9:0),b+(h>20?0:9),h>20?3:w,h>20?h:3)}},10));
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
// sign lettering, all for an invented store
const SG={};tex(5,canv(2048,(x,s)=>{const put=(k,X,Y,w,h,bg,fg,l,f='900 78px "Arial Black",Impact,sans-serif',bd)=>{x.fillStyle=bg;x.fillRect(X,Y,w,h);if(bd){x.strokeStyle=bd;x.lineWidth=10;x.strokeRect(X+12,Y+12,w-24,h-24)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=f;l.forEach((t,i)=>x.fillText(t,X+w/2,Y+h*(i+.5+.15*(l.length>1?(i?-1:1):0))/l.length,w-50));SG[k]=[(X+2)/s,(Y+2)/s,(X+w-2)/s,(Y+h-2)/s]};
put('main',0,0,1024,256,'#f1e6c4','#9c1f17',["LOU'S",'FUN BARN'],'900 118px "Arial Black",Impact,sans-serif','#2c5a3a');
put('a',0,256,512,256,'#f3ead0','#b3261b',['SIT-DOWN','SALE'],undefined,'#b3261b');put('b',512,256,512,256,'#2c5a3a','#f3ead0',['NO','REFUNDS'],undefined,'#f3ead0');
put('c',0,512,512,256,'#e8b530','#3a1a10',['STAY','A WHILE'],undefined,'#3a1a10');put('d',512,512,512,256,'#b3261b','#f3ead0',['LAST DAY','(AGAIN)'],undefined,'#f3ead0');
put('stock',0,768,512,128,'#3b3b38','#e6e2d2',['STOCKROOM'],'900 62px "Arial Black",Impact,sans-serif');put('exit',512,768,512,128,'#0d5a2b','#c9ffd9',['EXIT'],'900 92px "Arial Black",Impact,sans-serif');
put('wayR',0,1024,1024,256,'#c9b98a','#9c1f17',['SHOP >>>'],'900 150px "Arial Black",Impact,sans-serif','#9c1f17');put('wayL',0,1280,1024,256,'#c9b98a','#9c1f17',['<<< SHOP'],'900 150px "Arial Black",Impact,sans-serif','#9c1f17');
put('kid',0,1536,1024,256,'#ffe9a8','#2f7fb8',['FOU KIDS'],'900 150px "Arial Black",Impact,sans-serif','#e8606a');put('bomb',1024,0,512,192,'#0a0503','#ff3b2a',['BOMB'],'900 130px "Arial Black",Impact,sans-serif');put('pol',1536,0,512,128,'#141d33','#f2f2ee',['POLICE'],'900 104px "Arial Black",Impact,sans-serif');put('one',1024,192,1024,256,'#0d3a5a','#e8f6ff',['FITS ONE'],'900 150px "Arial Black",Impact,sans-serif','#e8f6ff');put('miss',1024,448,512,512,'#efe9d8','#8c1512',['MISSING','SINCE 1990'],'900 76px "Arial Black",Impact,sans-serif','#8c1512');
put('go',1024,1920,512,128,'#0f6b29','#f4f1e8',['GO'],'900 118px "Arial Black",Impact,sans-serif');put('lost',1536,1920,512,128,'#1a1014','#e9c9a0',['THE LOST TIME'],'900 58px "Arial Black",Impact,sans-serif','#7a1c1c');put('cou',1024,1728,1024,192,'#1f7a6c','#ffe9b0',['COU’S PLAY HOUSE'],'900 92px "Comic Sans MS","Marker Felt","Arial Black",cursive','#ffe9b0');put('bank',1536,1088,512,128,'#24302a','#e9d9a0',['BANK OF NOBODY'],'900 52px "Arial Black",Impact,sans-serif','#e9d9a0');for(let i=1;i<8;i++)put('n'+i,1024+(i-1)*128,960,128,128,'#1c1a16','#e6d7a4',[''+i],'900 96px "Arial Black",Impact,sans-serif');put('lane',1024,1088,512,128,'#1d5a3a','#f3efe0',['LOST LANE'],'900 78px "Arial Black",Impact,sans-serif','#f3efe0');put('note',1024,1216,1024,512,'#d9caa0','#2a1710',['WE MOVED UPSTAIRS','SO HE STOPS KNOCKING'],'700 78px "Comic Sans MS","Marker Felt",cursive');
{const c=document.createElement('canvas');c.width=510;c.height=508;c.getContext('2d').drawImage(x.canvas,1026,1218,1020,508,0,0,510,508);x.drawImage(c,1026,1218);SG.note=[1027/2048,1219/2048,1534/2048,1725/2048]}
{const Z=[['mall','LOST LANE MALL'],['hosp','HOSPITAL'],['hotel','THE HOTEL'],['libr','LIBRARY'],['swim','SWIMMING BATHS'],['train','STATION'],['super','SUPERMARKET'],['muse','MUSEUM'],['arca','ARCADE'],['offi','OFFICES'],['far','THE FAR SIDE'],['bigp','BIGGER PLAY'],['base','PLAY BASEMENT'],['f2','FLOOR 2'],['f3','FLOOR 3'],['f1','FLOOR 1']];Z.forEach(([k,t],i)=>{const y=1217+(i%8)*64,X=1538+(i>>3)*255;x.fillStyle=['#14354a','#7a1d18','#3b1f4a','#2c4a3a'][i%4];x.fillRect(X,y,253,62);x.fillStyle='#fbf0cf';x.textAlign='center';x.textBaseline='middle';x.font='900 '+(t.length>12?27:33)+'px "Arial Black",Impact,sans-serif';x.fillText(t,X+126,y+33,238);SG[k]=[(X+1)/2048,(y+1)/2048,(X+252)/2048,(y+61)/2048]})}
{const c=document.createElement('canvas');c.width=512;c.height=256;const X=SG.wayL?0:0,q=c.getContext('2d');q.drawImage(x.canvas,0,1280,1024,256,0,0,512,256);x.drawImage(c,0,1280);SG.wayL=[SG.wayL[0],SG.wayL[1],511/2048,SG.wayL[3]];const RF='"Arial Rounded MT Bold","Hiragino Maru Gothic ProN","Comic Sans MS",sans-serif';put('kmain',512,1280,512,128,'#d9c3bd','#a8415f',['Kou’s Dream Beds'],'900 56px '+RF);put('kbye',512,1408,256,128,'#cdb6b0','#7c2540',['Closed for','a little nap'],'900 40px '+RF);put('kcou',768,1408,256,128,'#cdb6b0','#7c2540',['Cou','last one left'],'900 36px '+RF)}
{// make room: some old boards are drawn half as wide
const RF='"Arial Rounded MT Bold","Hiragino Maru Gothic ProN","Comic Sans MS",sans-serif';window.LATE=()=>{for(const[k,Y,H]of[['wayR',1024,256],['nap',1792,128],['lou',896,128]]){const c=document.createElement('canvas');c.width=512;c.height=H;c.getContext('2d').drawImage(x.canvas,0,Y,1024,H,0,0,512,H);x.drawImage(c,0,Y);SG[k]=[2/2048,(Y+2)/2048,510/2048,(Y+H-2)/2048]}
put('koud',512,1024,512,128,'#d6406a','#fff1ec',['Koudonald’s'],'900 76px '+RF,'#fff1ec');put('sully',512,1152,512,128,'#0f5a2c','#f6ffe6',['Sully’s','Yummy Treats!'],'900 50px '+RF,'#f7d94c');put('nolook',512,1792,512,128,'#f7d94c','#123a1e',['PLEASE DO NOT','LOOK AT SULLY'],'900 50px "Arial Black",Impact,sans-serif','#123a1e');put('sexe',512,896,256,128,'#031a09','#5dff7a',['SULLY.EXE','RUN? _'],'700 38px Menlo,monospace');put('oldt',768,896,256,128,'#d9c3bd','#a8415f',['Kou Town','pop. 0'],'900 42px '+RF);window.POUSG?.(put,x)}}
for(const[k,y,bg,fg,t,f]of[['louse',450,'#9c1f17','#f3ead0','LOU’S HOUSE',66],['school',576,'#2c4a3a','#f1e6c4','LOST LANE SCHOOL',48],['motel',702,'#1d5a66','#ffe9a8','MOTEL  NO VACANCY',46],['gasst',828,'#f1e6c4','#9c1f17','GAS',96]])put(k,1536,y,512,124,bg,fg,[t],'900 '+f+'px "Arial Black",Impact,sans-serif');
put('stop',0,1920,512,128,'#9e0d0d','#f4f1e8',['STOP'],'900 118px "Arial Black",Impact,sans-serif');
put('nap',0,1792,1024,128,'#4fa9c9','#fff6d8',['FOU SAYS: NAP TIME!'],'900 74px "Arial Black",Impact,sans-serif');
put('lou',0,896,1024,128,'#9c1f17','#f3ead0',['LOU SAYS: YOU LOOK TIRED'],'900 62px "Arial Black",Impact,sans-serif');LATE()},8));
const lm=gl.createTexture(),emt=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,lm);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
// flashlight shadow map
const SMS=1024,smt=gl.createTexture(),smf=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,smt);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SMS,SMS);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,smf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smt,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);

/* ---------- mesh building ---------- */
const buf=n=>({a:new Float32Array(n*12),n:0}),DYN=buf(60000);let O=buf(100);
function V(p,n,c,m,a,b){let i=O.n*12,A=O.a;if(i+12>A.length){A=new Float32Array(A.length*2);A.set(O.a);O.a=A}A[i]=p[0];A[i+1]=p[1];A[i+2]=p[2];A[i+3]=n[0];A[i+4]=n[1];A[i+5]=n[2];A[i+6]=c[0];A[i+7]=c[1];A[i+8]=c[2];A[i+9]=m;A[i+10]=a;A[i+11]=b;O.n++}
const xf=(x,y,z,yaw=0,pi=0,ro=0)=>{const s=sin(yaw),c=cos(yaw),S=sin(pi),K=cos(pi);let r=[c,0,s],u=[-s*S,K,c*S],b=[-s*K,-S,c*K];if(ro){const a=cos(ro),q=sin(ro),r2=r.map((v,i)=>v*a+u[i]*q);u=u.map((v,i)=>v*a-r[i]*q);r=r2}return{r,u,b,t:[x,y,z]}};
const ap=(T,x,y,z)=>{const{r,u,b,t}=T;return[t[0]+r[0]*x+u[0]*y+b[0]*z,t[1]+r[1]*x+u[1]*y+b[1]*z,t[2]+r[2]*x+u[2]*y+b[2]*z]},dr=(T,x,y,z)=>{const{r,u,b}=T;return[r[0]*x+u[0]*y+b[0]*z,r[1]*x+u[1]*y+b[1]*z,r[2]*x+u[2]*y+b[2]*z]};
const mul=(a,b)=>({r:dr(a,...b.r),u:dr(a,...b.u),b:dr(a,...b.b),t:ap(a,...b.t)});
const nm=v=>{const l=hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],lp3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)],shade=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
const UV=[[0,0],[1,0],[1,1],[0,1]],QI=[0,1,2,0,2,3];
function quad(ps,n,c,m,a,b){for(const i of QI)V(ps[i],n,c,m,a??UV[i][0],b??UV[i][1])}
function quadN(ps,ns,c,m,us){for(const i of QI)V(ps[i],ns[i],c,m,us[i][0],us[i][1])}
const FC=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],SQ=[[-1,-1],[1,-1],[1,1],[-1,1]];
function box(T,cx,cy,cz,sx,sy,sz,c,m=3,a,b){sx/=2;sy/=2;sz/=2;for(const[n,u,v]of FC)quad(SQ.map(([i,j])=>ap(T,cx+(n[0]+u[0]*i+v[0]*j)*sx,cy+(n[1]+u[1]*i+v[1]*j)*sy,cz+(n[2]+u[2]*i+v[2]*j)*sz)),dr(T,...n),c,m,a,b)}
// rounded box: soft cushions, car bodies
let LO=0;
function rb(T,cx,cy,cz,sx,sy,sz,r,c,m=8){if(LO&&(r<.062||max(sx,sy,sz)<.3))return box(T,cx,cy,cz,sx,sy,sz,c,m);sx/=2;sy/=2;sz/=2;r=min(r,sx,sy,sz);const h=[sx,sy,sz],st=[-1,-.5,.5,1];for(const[n,u,v]of FC){const hu=abs(u[0])*sx+abs(u[1])*sy+abs(u[2])*sz,hv=abs(v[0])*sx+abs(v[1])*sy+abs(v[2])*sz,g=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=[-hu,-hu+r,hu-r,hu][i],b=[-hv,-hv+r,hv-r,hv][j],p=[0,1,2].map(k=>n[k]*h[k]+u[k]*a+v[k]*b),q=p.map((x,k)=>clamp(x,-h[k]+r,h[k]-r)),d=nm(sub(p,q));g.push([ap(T,cx+q[0]+d[0]*r,cy+q[1]+d[1]*r,cz+q[2]+d[2]*r),dr(T,...d),[(a/hu+1)/2,(b/hv+1)/2]])}
for(let j=0;j<3;j++)for(let i=0;i<3;i++){const k=[j*4+i,j*4+i+1,j*4+i+5,j*4+i+4].map(q=>g[q]);quadN(k.map(q=>q[0]),k.map(q=>q[1]),c,m,k.map(q=>q[2]))}}}
function limb(p,q,w,c,d=w,m=3){const b=nm(sub(q,p)),r=nm(cr(abs(b[1])>.95?[0,0,1]:[0,1,0],b)),u=cr(b,r);box({r,u,b,t:lp3(p,q,.5)},0,0,0,w,d,hypot(...sub(q,p)),c,m)}
function tube(T,r0,r1,y0,y1,k,c,m=3,inn){if(LO&&k>8&&k<20)k=8;const s=inn?-1:1,sl=(r0-r1)/(abs(y1-y0)||1);for(let i=0;i<k;i++){const a=i/k*2*PI,b=(i+1)/k*2*PI,na=nm(dr(T,cos(a)*s,sl*s,sin(a)*s)),nb=nm(dr(T,cos(b)*s,sl*s,sin(b)*s));quadN([ap(T,cos(a)*r0,y0,sin(a)*r0),ap(T,cos(b)*r0,y0,sin(b)*r0),ap(T,cos(b)*r1,y1,sin(b)*r1),ap(T,cos(a)*r1,y1,sin(a)*r1)],[na,nb,nb,na],c,m,[[i/k,0],[(i+1)/k,0],[(i+1)/k,1],[i/k,1]])}}
const disc=(T,r,y,k,c,m=3,up=1)=>{for(let i=0;i<k;i++){const a=i/k*2*PI,b=(i+1)/k*2*PI,o=ap(T,0,y,0);quad([o,ap(T,cos(a)*r,y,sin(a)*r),ap(T,cos(b)*r,y,sin(b)*r),o],dr(T,0,up,0),c,m,.5,.5)}};
// smooth ellipsoid, v0..v1 of its height (0 bottom, 1 top)
function ell(T,x,y,z,a,b,c,col,m=8,k=14,h=9,v0=0,v1=1,inn){if(LO){k=max(5,ceil(k*.6));h=max(3,ceil(h*.6))}const P=(i,j)=>{const f=i/k*2*PI,g=mix(v0,v1,j/h)*PI,s=sin(g),n=[cos(f)*s,-cos(g),sin(f)*s],q=inn?-1:1;return[ap(T,x+n[0]*a,y+n[1]*b,z+n[2]*c),nm(dr(T,n[0]/a*q,n[1]/b*q,n[2]/c*q)),[i/k,j/h]]};let pr=[];for(let i=0;i<=k;i++)pr.push(P(i,0));for(let j=1;j<=h;j++){const nx=[];for(let i=0;i<=k;i++)nx.push(P(i,j));for(let i=0;i<k;i++){const q=[pr[i],pr[i+1],nx[i+1],nx[i]];quadN(q.map(e=>e[0]),q.map(e=>e[1]),col,m,q.map(e=>e[2]))}pr=nx}}
// smooth tube along points
function hose(ps,rs,k,c,m=6,c2=c,uo=0){let pr=null,ref=[.13,.98,.1];const n=ps.length;for(let i=0;i<n;i++){const d=nm(sub(ps[min(n-1,i+1)],ps[max(0,i-1)]));let r=cr(ref,d);if(hypot(...r)<.15)r=cr([1,0,.2],d);r=nm(r);const u=cr(d,r);const ring=[];for(let j=0;j<=k;j++){const a=j/k*2*PI,q=[r[0]*cos(a)+u[0]*sin(a),r[1]*cos(a)+u[1]*sin(a),r[2]*cos(a)+u[2]*sin(a)],R0=typeof rs[i]==='function'?rs[i](a,q):rs[i];ring.push([[ps[i][0]+q[0]*R0,ps[i][1]+q[1]*R0,ps[i][2]+q[2]*R0],q,[j/k+uo,i/n*1.5]])}
if(pr){const col=c===c2?c:lp3(c,c2,i/n);for(let j=0;j<k;j++){const q=[pr[j],pr[j+1],ring[j+1],ring[j]];quadN(q.map(e=>e[0]),q.map(e=>e[1]),col,m,q.map(e=>e[2]))}}pr=ring}}
// smooth body: stacked ovals [height, half width, half depth, forward shift]
function loft(T,R,k,c,m=8){let pr=null;for(let i=0;i<R.length;i++){const[y,a,b,z=0]=R[i],p=R[max(0,i-1)],n=R[min(R.length-1,i+1)],sl=((p[1]+p[2])-(n[1]+n[2]))/2/(n[0]-p[0]||1),g=[];for(let j=0;j<=k;j++){const t=j/k*2*PI,C=cos(t),S=sin(t);g.push([ap(T,C*a,y,S*b+z),nm(dr(T,C/a*b,sl,S/b*a>9?9:S/b*a)),[j/k,i/R.length]])}if(pr)for(let j=0;j<k;j++){const q=[pr[j],pr[j+1],g[j+1],g[j]];quadN(q.map(e=>e[0]),q.map(e=>e[1]),c,m,q.map(e=>e[2]))}pr=g}}
function spike(p,q,r,c,m=3){const b=nm(sub(q,p)),s=nm(cr(abs(b[1])>.9?[1,0,0]:[0,1,0],b)),u=cr(b,s);for(let i=0;i<4;i++){const a=i*PI/2,e=a+PI/2,f=k=>[s[0]*cos(k)+u[0]*sin(k),s[1]*cos(k)+u[1]*sin(k),s[2]*cos(k)+u[2]*sin(k)],A=f(a),B=f(e);V([p[0]+A[0]*r,p[1]+A[1]*r,p[2]+A[2]*r],A,c,m,.3,.5);V([p[0]+B[0]*r,p[1]+B[1]*r,p[2]+B[2]*r],B,c,m,.7,.5);V(q,b,c,m,.5,.5)}}
function sign(T,w,h,k,mir,glow){const u=SG[k],[a,b]=mir?[u[2],u[0]]:[u[0],u[2]],n=dr(T,0,0,-1),c=glow?[glow,1,1]:[1,1,1];quadN([ap(T,w/2,-h/2,0),ap(T,-w/2,-h/2,0),ap(T,-w/2,h/2,0),ap(T,w/2,h/2,0)],[n,n,n,n],c,7,[[a,u[3]],[b,u[3]],[b,u[1]],[a,u[1]]])}

const vb=gl.createBuffer(),vao=gl.createVertexArray(),db=gl.createBuffer(),dao=gl.createVertexArray();
for(const[a,b]of[[vao,vb],[dao,db]]){gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,48,i*12)}}
