// World: furniture, the store, the maze, its crawl spaces, baked light
const WD=[[.98,.92,.89],[.98,.8,.84],[.96,.87,.8],[.93,.7,.76]],FB=[[.96,.6,.7],[.99,.86,.86],[.84,.74,.94],[.76,.9,.86],[.99,.9,.74],[.86,.36,.5]];
const F={
chair(T,c=pick(WD)){rb(T,0,.45,0,.44,.05,.42,.02,c,3);for(const x of[-.19,.19]){box(T,x,.22,-.18,.04,.44,.04,c);box(T,x,.5,.18,.04,1,.04,c)}for(const y of[.62,.76,.92])box(T,0,y,.18,.36,.07,.025,c);box(T,0,.2,-.18,.36,.03,.03,c);box(T,0,.16,.18,.36,.03,.03,c)},
arm(T,c=pick(FB)){rb(T,0,.26,.02,.9,.34,.82,.07,c);rb(T,0,.68,.34,.74,.74,.24,.11,c);rb(T,0,.9,.25,.62,.26,.18,.09,shade(c,1.06));for(const x of[-.4,.4])rb(T,x,.42,-.02,.22,.48,.84,.1,c);rb(T,0,.47,-.09,.56,.17,.64,.08,shade(c,1.1));for(const x of[-.36,.36])for(const z of[-.32,.32])box(T,x,.05,z,.06,.1,.06,[.2,.12,.07])},
sofa(T,c=pick(FB)){rb(T,0,.25,.02,2.05,.32,.86,.07,c);for(const x of[-.56,0,.56]){rb(T,x,.66,.3,.56,.6,.26,.11,c);rb(T,x,.47,-.08,.56,.18,.66,.08,shade(c,1.1))}for(const x of[-.95,.95])rb(T,x,.42,0,.24,.5,.88,.11,c);for(const x of[-.9,.9])box(T,x,.05,-.34,.07,.1,.07,[.2,.12,.07])},
bed(T,c=pick(FB)){const w=pick(WD);rb(T,0,.62,1.05,1.7,1.24,.09,.03,w,3);box(T,0,.2,0,1.6,.2,2,w);rb(T,0,.43,0,1.56,.28,1.98,.1,[.82,.78,.68]);rb(T,0,.5,-.28,1.64,.2,1.44,.08,c);for(const x of[-.38,.38])rb(T,x,.63,.74,.66,.16,.4,.08,[.88,.84,.74])},
cab(T,c=pick(WD)){box(T,0,.62,.17,.8,1.24,.03,c);for(const x of[-.4,.4])box(T,x,.62,0,.04,1.24,.38,c);for(const y of[.03,.42,.82,1.22])box(T,0,y,0,.8,.04,.38,c);for(let i=0;i<5;i++)if(R()<.7)box(T,-.3+i*.07,.55,.02,.05,.2+R()*.05,.18,pick(FB))},
draw(T,c=pick(WD)){box(T,0,.42,0,.8,.84,.46,c);rb(T,0,.85,-.01,.86,.05,.52,.02,c,3);for(const y of[.2,.45,.69]){box(T,0,y,-.24,.72,.2,.03,shade(c,1.15));box(T,0,y,-.265,.14,.03,.03,[.25,.2,.12])}},
tv(T){rb(T,0,.27,.04,.66,.52,.5,.05,[.15,.13,.12],3);rb(T,-.05,.29,-.2,.46,.38,.06,.05,[.18,.23,.22],3);box(T,.25,.29,-.22,.07,.36,.02,[.3,.28,.24])},
table(T,c=pick(WD)){rb(T,0,.73,0,1.2,.06,.7,.03,c,3);for(const x of[-.52,.52])for(const z of[-.27,.27])box(T,x,.36,z,.06,.72,.06,c)},
low(T,c=pick(WD)){rb(T,0,.4,0,1.1,.06,.55,.03,c,3);box(T,0,.14,0,1,.03,.45,c);for(const x of[-.48,.48])for(const z of[-.2,.2])box(T,x,.2,z,.05,.4,.05,c)},
lamp(T,on){tube(T,.17,.15,0,.04,14,[.3,.24,.14]);disc(T,.15,.04,14,[.3,.24,.14]);tube(T,.016,.016,.04,1.4,6,[.4,.32,.18]);tube(T,.25,.14,1.33,1.66,16,on?[1,.8,.48]:[.78,.69,.5],on?4:8);tube(T,.24,.13,1.33,1.66,16,on?[1,.9,.65]:[.5,.42,.3],on?4:8,true)},
tlamp(T,on){ell(T,0,.14,0,.1,.14,.1,pick(FB),3,10,6);tube(T,.02,.02,.26,.36,6,[.4,.32,.18]);tube(T,.2,.11,.32,.56,14,on?[1,.8,.48]:[.78,.69,.5],on?4:8);tube(T,.19,.1,.32,.56,14,on?[1,.9,.65]:[.5,.42,.3],on?4:8,true)},
crate(T){const c=[.62,.46,.28];box(T,0,.36,0,.9,.72,.7,c);for(const x of[-.4,0,.4])box(T,x,.36,0,.08,.74,.73,shade(c,.82));for(const y of[.06,.66])box(T,0,y,0,.93,.09,.74,shade(c,.9))},
cart(T){const c=[.6,.46,.3];rb(T,0,.25,0,.6,.5,.5,.01,c,8);box(T,0,.505,0,.08,.006,.5,[.78,.66,.42])},
rug(T,c=pick(FB)){tube(T,.12,.12,0,2,14,c,8);disc(T,.12,2,14,shade(c,.6),8)},
stool(T){tube(T,.17,.17,.48,.54,14,[.45,.3,.18]);disc(T,.17,.54,14,[.5,.34,.2]);for(let i=0;i<4;i++){const a=i*PI/2+.4;limb(ap(T,cos(a)*.12,.48,sin(a)*.12),ap(T,cos(a)*.19,0,sin(a)*.19),.03,[.4,.26,.15])}}};
// exact on every phone, so everyone in a co-op game builds the same maze
const hyp=(x,y)=>sqrt(x*x+y*y);
let L=null;
const LV={};
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
const tile=(x,z)=>{x=floor(x);z=floor(z);return x<0||z<0||x>=L.N||z>=L.N?1:L.T[z*L.N+x]};
const hgt=(x,z)=>{x=floor(x);z=floor(z);return x<0||z<0||x>=L.N||z>=L.N?0:L.H[z*L.N+x]};
function los(ax,az,bx,bz,low,cr){const d=hyp(bx-ax,bz-az),n=max(1,ceil(d/.18)),N=L.N,T=L.T,H=L.H;for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n|0,z=az+(bz-az)*i/n|0,j=z*N+x;if(x<0||z<0||x>=N||z>=N||T[j]===1||(!cr&&H[j]<1.2)||(low&&L.V[j]))return false}return true}
// flood distances; wide also goes through crawl spaces
function bfs(sx,sz,out,wide){const N=L.N,q=[floor(sz)*N+floor(sx)];out.fill(-1);out[q[0]]=0;for(let h=0;h<q.length;h++){const i=q[h],x=i%N,z=i/N|0;for(const[a,b]of D4){const X=x+a,Z=z+b,j=Z*N+X;if(X<0||Z<0||X>=N||Z>=N||out[j]>=0||L.T[j]===1||L.B[j]||(!wide&&L.C[j]))continue;out[j]=out[i]+1;q.push(j)}}return q}
function base(k){const v=LV[k],N=v.N,n2=N*N,U=()=>new Uint8Array(n2);L={...v,k,T:U().fill(1),H:new Float64Array(n2).fill(2.7),B:U(),V:U(),C:U(),St:U(),Fs:U(),Cs:U(),halfs:[],rects:[],circ:[],lights:[],brk:[],tape:[],pd:new Int16Array(n2),seats:[],closets:[],items:[],doors:null,lift:null,soft:null,exit:null,tick:0,door:null}}
const rct=(x0,z0,x1,z1,f)=>{for(let z=max(0,z0);z<=min(L.N-1,z1);z++)for(let x=max(0,x0);x<=min(L.N-1,x1);x++)f(z*L.N+x,x,z)};
const room=(x0,z0,x1,z1,h,st,fs,cs)=>rct(x0,z0,x1,z1,i=>{L.T[i]=0;L.H[i]=h;L.St[i]=st;L.Fs[i]=fs;L.Cs[i]=cs});

function gen(k){let q=0;for(;q<60;q++){O=buf(420000);base(k);LO=0;const ok=BUILD[k]();LO=0;if(ok!==false)break}
window.genN=q;const N=L.N,T=L.T,H=L.H,W=[1,1,1],K=12;
const wall=(x0,z0,x1,z1,y0,y1,n,st,m=0,a=y1,c=W)=>quad([[x0,y0,z0],[x1,y0,z1],[x1,y1,z1],[x0,y1,z0]],n,c,m,a,st);
for(let z=0;z<N;z++)for(let x=0;x<N;x++){const i=z*N+x;if(T[i]===1)continue;const h=H[i];for(const[a,b]of D4){const q=tile(x+a,z+b),h2=q===1?0:hgt(x+a,z+b),X=x+(a>0?1:0),Z=z+(b>0?1:0);const j=(z+b)*N+x+a,o=L.W&&L.W[j]&&!L.W[i],tp=o?min(h,L.W[j]):h;if((q===1||h2<h-.01)&&h2<tp)wall(X,Z,a?X:x+1,a?z+1:Z,h2,tp,[-a,0,-b],o?6:L.St[i],0,tp,o?L.hc[j]:L.ic&&L.ic[i]||W)}}
for(let z=0;z<N;z++)for(let x=0;x<N;){const i=z*N+x;if(T[i]===1){x++;continue}let e=x+1;while(e<N&&e%K&&T[z*N+e]===0&&H[z*N+e]===H[i]&&L.Fs[z*N+e]===L.Fs[i]&&L.Cs[z*N+e]===L.Cs[i])e++;const h=H[i];if(L.Fs[i]!==255)quad([[x,0,z],[e,0,z],[e,0,z+1],[x,0,z+1]],[0,1,0],W,1,L.Fs[i],0);if(h===2.1)quad([[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1]],[0,-1,0],[.97,.76,.8],8,.5,.5);else quad([[x,h,z],[e,h,z],[e,h,z+1],[x,h,z+1]],[0,-1,0],W,2,L.Cs[i],0);x=e}
// sort triangles into chunks so only nearby ones are drawn
const A=O.a,nt=O.n/3,Kn=ceil(N/K),cnt=new Int32Array(Kn*Kn+1),id=new Uint16Array(nt);for(let t=0;t<nt;t++){const o=t*36,x=(A[o]+A[o+12]+A[o+24])/3,z=(A[o+2]+A[o+14]+A[o+26])/3;id[t]=clamp(floor(z/K),0,Kn-1)*Kn+clamp(floor(x/K),0,Kn-1);cnt[id[t]+1]++}for(let i=0;i<Kn*Kn;i++)cnt[i+1]+=cnt[i];const out=new Float32Array(nt*36),pos=cnt.slice();for(let t=0;t<nt;t++)out.set(A.subarray(t*36,t*36+36),pos[id[t]]++*36);
L.ch=[];for(let i=0;i<Kn*Kn;i++)if(cnt[i+1]>cnt[i])L.ch.push([(i%Kn+.5)*K,((i/Kn|0)+.5)*K,cnt[i]*3,(cnt[i+1]-cnt[i])*3]);L.nv=O.n;
gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,out,gl.STATIC_DRAW);O=DYN;
bake()}

function bake(){const N=L.N,S=L.S,M=N*S,T=L.T,r=new Float32Array(M*M),g=new Float32Array(M*M),ao=new Float32Array(M*M).fill(1),op=new Uint8Array(M*M);
for(let z=0;z<M;z++)for(let x=0;x<M;x++)op[z*M+x]=T[(z/S|0)*N+(x/S|0)]!==1?1:0;
const tl=new Float32Array(N*N);
for(const[lx,lz,f,pw]of L.lights){if(f===2)continue;const R0=6.5,x0=max(0,floor((lx-R0)*S)),x1=min(M-1,floor((lx+R0)*S)),z0=max(0,floor((lz-R0)*S)),z1=min(M-1,floor((lz+R0)*S)),o=f?g:r;
 for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const i=z*M+x;if(!op[i])continue;const X=(x+.5)/S,Z=(z+.5)/S,d2=(X-lx)**2+(Z-lz)**2;if(d2>R0*R0||!los(lx,lz,X,Z))continue;const c=5.5/(5.5+d2),w=c*c*(1-d2/(R0*R0))*.62*pw;o[i]+=w;tl[(z/S|0)*N+(x/S|0)]+=w*(f?.5:1)/(S*S)}}
let am=tl.slice();for(let p=0;p<14;p++){const n=new Float32Array(N*N);for(let z=1;z<N-1;z++)for(let x=1;x<N-1;x++){const i=z*N+x;if(T[i]===1)continue;let s=am[i]*2,c=2;for(const j of[i-1,i+1,i-N,i+N])if(T[j]!==1){s+=am[j];c++}n[i]=s/c*(L.C[i]===1?.55:.985)}am=n}
const b=new Float32Array(M*M);for(let z=0;z<M;z++)for(let x=0;x<M;x++){const i=z*M+x;if(!op[i])continue;b[i]=am[(z/S|0)*N+(x/S|0)];let d=1;const q=S*.7|0;for(let e=1;e<=q;e++)if((x>=e&&!op[i-e])||(x+e<M&&!op[i+e])||(z>=e&&!op[i-e*M])||(z+e<M&&!op[i+e*M])){d=.42+e/q*.5;break}ao[i]=d}
for(const[x,z,q]of L.circ){const e=q+.35;for(let j=floor((z-e)*S);j<(z+e)*S;j++)for(let i=floor((x-e)*S);i<(x+e)*S;i++)if(i>=0&&j>=0&&i<M&&j<M){const d=hyp((i+.5)/S-x,(j+.5)/S-z);if(d<e)ao[j*M+i]*=mix(.3,1,clamp((d-q*.5)/(e-q*.5)))}}
const blur=(a,rad,times)=>{for(let p=0;p<times;p++)for(const st of[1,M]){const n=new Float32Array(M*M);for(let i=0;i<M*M;i++){if(!op[i])continue;let s=0,c=0;for(let e=-rad;e<=rad;e++){const j=i+e*st;if(j>=0&&j<M*M&&op[j]){s+=a[j];c++}}n[i]=s/c}a.set(n)}};
blur(r,1,2);blur(g,1,2);blur(b,3,2);
let cur=op.slice();const Q=[r,g,b,ao];for(let p=0;p<2;p++){const n=cur.slice();for(let i=M;i<M*M-M;i++){if(cur[i])continue;let c=0,q=[0,0,0,0];for(const j of[i-1,i+1,i-M,i+M])if(cur[j]){c++;for(let k=0;k<4;k++)q[k]+=Q[k][j]}if(c){for(let k=0;k<4;k++)Q[k][i]=q[k]/c;n[i]=1}}cur=n}
const px=new Uint8Array(M*M*4);for(let i=0;i<M*M;i++){px[i*4]=min(255,r[i]*116);px[i*4+1]=min(255,g[i]*116);px[i*4+2]=min(255,b[i]*159);px[i*4+3]=ao[i]*255}
L.px=px;L.M=M;gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,lm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,M,M,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
tex(6,canv(1024,(x,s)=>{x.fillStyle='#000';x.fillRect(0,0,s,s);x.fillStyle='#fff';const k=s/N;for(const[a,b,f,p,w,h]of L.lights)if(f!==2&&w)x.fillRect((a-w/2)*k,(b-h/2)*k,w*k,h*k)}),emt)}
const lightAt=(x,z)=>{const i=(clamp(floor(z*L.S),0,L.M-1)*L.M+clamp(floor(x*L.S),0,L.M-1))*4;return(L.px[i]+L.px[i+1]*.6+L.px[i+2])/255};
