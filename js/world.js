// The island: terrain, sea, sky, plants, rocks and everything you can gather.
import * as T from 'three';
import { mergeGeometries } from '../lib/BufferGeometryUtils.js';
export const SIZE = 760, N = 272, R = 300; const CELL = SIZE / N;
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
export const fbm = (x, y, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; } return s / n; };
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const VOLCANO = { x: 150, z: -120 }, PEAK = { x: -105, z: -125 }, LAKE = { x: -45, z: 55 };
function rawH(x, z) {
  const ang = Math.atan2(z, x), r = Math.hypot(x, z), edge = R * (.8 + .22 * fbm(Math.cos(ang) * 2.2 + 5, Math.sin(ang) * 2.2 + 5, 3)), land = 1 - ss(edge * .74, edge * 1.06, r);
  let h = -13 + land * 16.5 + land * (fbm(x * .012 + 3, z * .012 + 8) - .38) * 19 * ss(0, .9, land);
  const p = Math.hypot(x - PEAK.x, z - PEAK.z), rid = 1 - Math.abs(fbm(x * .02 + 40, z * .02) * 2 - 1); h += Math.exp(-p * p / 4600) * (38 + 30 * rid) * land;
  const v = Math.hypot(x - VOLCANO.x, z - VOLCANO.z), cone = Math.max(0, 1 - v / 100); h += Math.pow(cone, 1.45) * 74 * (.9 + .2 * fbm(x * .05, z * .05, 3)); if (v < 27) h = Math.min(h, 33 + Math.max(0, v - 15) * 1.7);
  const l = Math.hypot((x - LAKE.x) * .8, z - LAKE.z); h -= (1 - ss(16, 52, l)) * Math.max(0, h + 3.2); return h;
}
export const H = new Float32Array((N + 1) * (N + 1));
for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) H[j * (N + 1) + i] = rawH(i * CELL - SIZE / 2, j * CELL - SIZE / 2);
export function height(x, z) { const u = (x + SIZE / 2) / CELL, v = (z + SIZE / 2) / CELL; if (u < 0 || v < 0 || u >= N || v >= N) return -13; const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * (N + 1) + i, a = H[k], b = H[k + 1], c = H[k + N + 1], d = H[k + N + 2]; return f + g <= 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g); }
export const slope = (x, z) => Math.hypot(height(x + 1.5, z) - height(x - 1.5, z), height(x, z + 1.5) - height(x, z - 1.5)) / 3;
export function biome(x, z) { const h = height(x, z); if (h < 0) return 'sea'; if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < 98) return 'volcano'; if (h < 2.6) return 'beach'; if (h > 25) return 'mountain'; if (Math.hypot(x - LAKE.x, z - LAKE.z) < 62) return 'swamp'; const m = fbm(x * .009 + 70, z * .009 + 31, 3); return z < -20 && m > .42 ? 'pines' : m > .5 ? 'jungle' : 'plains'; }
export const BIOMES = { sea: 'Open water', volcano: 'The Cinder Crown', beach: 'Tideline', mountain: 'Whitefang Peak', swamp: 'Mirror Lake', pines: 'Tallpine Reach', jungle: 'Greenmaw Jungle', plains: 'Longgrass Plains' };
export const SPAWN = (() => { for (let z = 300; z > 0; z--) if (height(12, z) > 1.7) return { x: 12, z }; })();

const NOISE_GLSL = `float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float ns(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}`;
export function terrainColor(x, z, h, out) {
  const s = slope(x, z), n = fbm(x * .05, z * .05, 3), b = biome(x, z); const c = out;
  if (h < 2.3 + n) c.set('#e2cd98').lerp(TMP.set('#b89d6a'), h < .2 ? .75 : n * .25);
  else { c.set(b === 'jungle' ? '#3f7030' : b === 'pines' ? '#4d6b3a' : b === 'swamp' ? '#5a7038' : '#76963c'); c.lerp(TMP.set('#b0a850'), ss(.45, .75, n) * .55); c.lerp(TMP.set('#e2cd98'), 1 - ss(2.3, 4.6, h + n)); }
  c.lerp(TMP.set('#7d7568'), ss(.55, .95, s)); if (h > 27) { c.lerp(TMP.set('#837d75'), ss(27, 34, h)); c.lerp(TMP.set('#f4f8fb'), ss(36, 45, h + n * 8) * (1 - ss(.9, 1.6, s))); }
  const v = Math.hypot(x - VOLCANO.x, z - VOLCANO.z); if (v < 110) { c.lerp(TMP.set(n > .5 ? '#3b322e' : '#2a2422'), 1 - ss(70, 110, v + n * 22)); } return c;
}
const TMP = new T.Color();
export const fogU = { color: new T.Color('#a8d4dc') };
export function makeWorld(scene, low) {
  const W = { time: .36, res: [], chunks: [], uTime: { value: 0 } };
  // ---- terrain
  { const g = new T.PlaneGeometry(SIZE, SIZE, N, N); g.rotateX(-Math.PI / 2); const p = g.attributes.position, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) { p.setY(i, H[i]); terrainColor(p.getX(i), p.getZ(i), H[i], k); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals();
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;' + NOISE_GLSL).replace('#include <color_fragment>', `#include <color_fragment>
float a=ns(vW.xz*.35),b=ns(vW.xz*1.7),d=ns(vW.xz*7.),nr=1.-smoothstep(20.,70.,length(vViewPosition));float st=ns(vec2(vW.x*.6+vW.z*.6,vW.y*3.));vec3 nn=normalize(cross(dFdx(vW),dFdy(vW)));float cl=1.-smoothstep(.62,.82,abs(nn.y));
diffuseColor.rgb*=.80+.18*a+.14*b+.20*(d-.5)*nr;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,.98,.86)*(.62+.6*st),cl*.7);`); }; const t = new T.Mesh(g, m); t.receiveShadow = true; scene.add(t); W.terrain = t; }
  // ---- sea
  { const D = 256, d = new Uint8Array(D * D); for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) d[j * D + i] = Math.max(0, Math.min(255, (height((i + .5) / D * SIZE - SIZE / 2, (j + .5) / D * SIZE - SIZE / 2) + 13) / 15 * 255)); const tx = new T.DataTexture(d, D, D, T.RedFormat); tx.magFilter = tx.minFilter = T.LinearFilter; tx.needsUpdate = true;
    W.sea = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: W.uTime, hm: { value: tx }, sun: { value: new T.Vector3(0, 1, 0) }, sky: { value: new T.Color() }, li: { value: 1 }, sc: { value: new T.Color() } }, vertexShader: `varying vec3 w;uniform float t;void main(){w=(modelMatrix*vec4(position,1.)).xyz;w.y+=sin(w.x*.12+t*.9)*.09+sin(w.z*.17+t*1.2)*.08;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader: `varying vec3 w;uniform float t,li;uniform sampler2D hm;uniform vec3 sun,sky,sc;${NOISE_GLSL}float hh(vec2 p){return ns(p*.35+t*.35)*.6+ns(p*.8-t*.45)*.3+ns(p*2.1+t*.7)*.14;}
void main(){vec2 uv=w.xz/${SIZE.toFixed(1)}+.5;float g=(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)?-13.:texture2D(hm,uv).r*15.-13.;float dp=max(0.,-g);vec3 v=cameraPosition-w;float ds=length(v);v/=ds;float e=.25,k=1.-smoothstep(60.,260.,ds);float a=hh(w.xz);vec3 n=normalize(vec3((a-hh(w.xz+vec2(e,0)))*1.1*k,e*1.2,(a-hh(w.xz+vec2(0,e)))*1.1*k));
vec3 c=mix(vec3(.22,.78,.72),vec3(.02,.27,.42),smoothstep(.3,8.,dp));c*=li;float f=pow(1.-max(dot(n,v),0.),4.);c=mix(c,sky,f*.75);c+=sc*pow(max(dot(reflect(-sun,n),v),0.),140.)*1.6;
float fo=smoothstep(.75,.0,dp+sin(t*.8+ns(w.xz*.1)*8.)*.28)*smoothstep(.3,.62,ns(w.xz*1.4+t*.25)+.25);fo=max(fo,smoothstep(.12,0.,abs(dp-1.15-.4*sin(t*.5+ns(w.xz*.05)*9.)))*step(.5,ns(w.xz*.7+t*.1))*.55);c=mix(c,vec3(1.)*max(li,.25),fo*.85);
float al=mix(.42,.94,smoothstep(0.,4.5,dp));al=max(al,max(fo,f*.8));float fg=1.-exp(-ds*ds*.0000062);gl_FragColor=vec4(mix(c,sky,fg),max(al,fg));
#include <colorspace_fragment>
}` }); const s = new T.Mesh(new T.PlaneGeometry(2400, 2400, 90, 90).rotateX(-Math.PI / 2), W.sea); s.renderOrder = 2; scene.add(s); W.seaMesh = s; }
  // ---- lava
  { W.lava = new T.ShaderMaterial({ uniforms: { t: W.uTime }, vertexShader: 'varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform float t;${NOISE_GLSL}void main(){float a=ns(u*.35+t*.12)+.5*ns(u*.9-t*.2);float c=smoothstep(.55,.95,a);gl_FragColor=vec4(mix(vec3(.12,.02,.01),mix(vec3(1.,.25,.02),vec3(1.,.85,.25),smoothstep(.85,1.3,a)),c),1.);}` }); const l = new T.Mesh(new T.CircleGeometry(20, 40).rotateX(-Math.PI / 2), W.lava); l.position.set(VOLCANO.x, 34.6, VOLCANO.z); scene.add(l); }
  // ---- sky
  { W.sky = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { t: W.uTime, sun: { value: new T.Vector3() }, top: { value: new T.Color() }, hor: { value: new T.Color() }, night: { value: 0 }, glow: { value: new T.Color() } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform float t,night;uniform vec3 sun,top,hor,glow;${NOISE_GLSL}float fb(vec2 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.15+ns(p*8.7)*.08;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.6));float s=max(dot(v,sun),0.);c+=glow*(pow(s,6.)*.35+pow(s,60.)*.5)*(1.-night);c+=vec3(1.,.95,.8)*smoothstep(.9994,.9997,s)*(1.-night)*3.;float mo=dot(v,-sun);c+=vec3(.85,.92,1.)*smoothstep(.9990,.9993,mo)*night;c+=vec3(.3,.4,.6)*pow(max(mo,0.),40.)*.35*night;
if(night>.02&&v.y>0.){vec3 q=floor(v*170.);float h=fract(sin(dot(q,vec3(12.98,78.23,37.7)))*43758.5);c+=vec3(.9,.95,1.)*step(.9965,h)*night*(.5+.5*sin(t*2.+h*900.))*smoothstep(0.,.2,v.y);}
if(v.y>.015){vec2 p=v.xz/(v.y+.12)*1.15+t*.006;float cl=smoothstep(.5,.78,fb(p));float sh=fb(p+sun.xz*.12);vec3 cc=mix(mix(vec3(1.),glow+.35,.35),hor*.75,smoothstep(.45,.75,sh));cc=mix(cc,vec3(.10,.13,.2),night*.92);c=mix(c,cc,cl*.8*smoothstep(.015,.16,v.y));}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` }); const s = new T.Mesh(new T.SphereGeometry(500, 32, 20), W.sky); s.frustumCulled = false; s.renderOrder = -1; scene.add(s); }
  // ---- light
  W.hemi = new T.HemisphereLight('#cfeaff', '#7a6a45', 1.2); W.sun = new T.DirectionalLight('#fff2d8', 3); W.sun.castShadow = true; W.sun.shadow.mapSize.setScalar(low ? 1024 : 2048); const sc = W.sun.shadow.camera; sc.left = sc.bottom = -48; sc.right = sc.top = 48; sc.near = 1; sc.far = 260; W.sun.shadow.bias = -.0006; W.sun.shadow.normalBias = .06; scene.add(W.hemi, W.sun, W.sun.target); scene.fog = new T.FogExp2('#a8d4dc', .0030);
  plants(W, scene); grass(W, scene, low ? 1600 : 3600);
  const sunV = new T.Vector3(), a = new T.Color(), b = new T.Color(); const mix = (o, x, y, z, d, s) => o.set(x).lerp(a.set(y), d).lerp(b.set(z), s);
  W.update = (dt, focus, cam) => {
    W.uTime.value += dt; W.time = (W.time + dt / 720) % 1; const th = (W.time - .25) * Math.PI * 2, y = Math.sin(th); sunV.set(Math.cos(th) * .85, y, .42).normalize(); const day = ss(-.06, .28, y), dusk = Math.max(0, 1 - Math.abs(y - .04) / .3) ** 1.4, night = 1 - ss(-.22, .05, y); W.night = night;
    const k = W.sky.uniforms; k.sun.value.copy(sunV); k.night.value = night; mix(k.top.value, '#070d26', '#2f86cf', '#5a5a9a', day, dusk * .5); mix(k.hor.value, '#13203c', '#bfe6ee', '#ff9e63', day, dusk * .8); k.glow.value.set('#ffd9a0').lerp(a.set('#ff6a2a'), dusk);
    mix(scene.fog.color, '#131f38', '#b4dbe2', '#e8a57c', day, dusk * .62); fogU.color.copy(scene.fog.color);
    const up = y > -.08; W.sun.color.set(up ? '#fff0d6' : '#8fb0ff').lerp(a.set('#ff8a48'), up ? dusk * .75 : 0); W.sun.intensity = up ? .15 + 3.1 * ss(-.08, .3, y) : .55; W.hemi.intensity = .5 + 1.05 * day; W.hemi.color.set('#6f86c8').lerp(a.set('#d6f0ff'), day);
    const dir = up ? sunV : a && sunV.clone().negate(), q = 96 / W.sun.shadow.mapSize.x * 4, fx = Math.round(focus.x / q) * q, fz = Math.round(focus.z / q) * q; if (dir.y < .22) { dir.y = .22; dir.normalize(); } W.sun.target.position.set(fx, focus.y, fz); W.sun.position.set(fx, focus.y, fz).addScaledVector(dir, 130);
    const s = W.sea.uniforms; s.sun.value.copy(dir); s.sky.value.copy(scene.fog.color); s.li.value = .16 + .84 * day; s.sc.value.copy(W.sun.color).multiplyScalar(up ? 1 : .4); W.seaMesh.position.set(Math.round(cam.x / 20) * 20, 0, Math.round(cam.z / 20) * 20);
    W.moveGrass(focus); for (const r of W.regrow) if (r.back && W.uTime.value > r.back) { r.back = 0; r.hp = r.max; W.setRes(r, 1); W.regrow.delete(r); }
  };
  return W;
}

// ---- plants
const paintG = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) { f(k, p.getX(i), p.getY(i), p.getZ(i), i); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; };
const plain = g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; };
const trunk = (h, r0, r1, bend, c1, c2, seg = 6) => { const g = new T.CylinderGeometry(r1, r0, h, 8, seg, true); g.translate(0, h / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / h; p.setX(i, p.getX(i) * (1 + .7 * Math.max(0, .12 - y) * 6) + bend * y * y); p.setZ(i, p.getZ(i) * (1 + .7 * Math.max(0, .12 - y) * 6)); } g.computeVertexNormals(); return plain(paintG(g, (k, x, y) => k.set(c1).lerp(TMP.set(c2), .5 + .5 * Math.sin(y * 9)))); };
const frond = (len, wid, droop, n = 6) => { const v = [], ix = []; for (let i = 0; i <= n; i++) { const t = i / n, w = wid * Math.sin(Math.PI * Math.min(1, t * .92 + .08)) * (i % 2 ? .72 : 1), x = len * t * (1 - .12 * t), y = len * (.28 * t - droop * t * t); v.push(x, y - w * .35, -w, x, y, 0, x, y - w * .35, w); if (i < n) { const a = i * 3; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
const crown = (n, len, wid, droop, y, x0, c1, c2, tilt = 0) => { const o = []; for (let i = 0; i < n; i++) { const g = frond(len * (.85 + .3 * hash(i, 5)), wid, droop * (.8 + .5 * hash(i, 9))); g.rotateZ(tilt * (i % 2 ? 1 : .2)); g.rotateY(i / n * 6.283 * (1 + (i % 2) * .02)); g.translate(x0, y, 0); o.push(plain(paintG(g, (k, a, b, c) => k.set(c1).lerp(TMP.set(c2), Math.min(1, Math.hypot(a - x0, c) / len))))); } return mergeGeometries(o); };
const blob = (r, sx, sy, x, y, z, c1, c2, seed, det = 2, amp = .3) => { const g = new T.IcosahedronGeometry(r, det), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), f = 1 + amp * (fbm(a / r * 1.7 + seed, b / r * 1.7 + c / r * 1.3 + seed, 3) * 2 - 1); p.setXYZ(i, a * f * sx, b * f * sy, c * f * sx); } g.computeVertexNormals(); const n = g.attributes.normal; if (amp < .36) for (let i = 0; i < p.count; i++) { const v = new T.Vector3(p.getX(i), p.getY(i) / sy, p.getZ(i)).normalize().multiplyScalar(1.4).add(new T.Vector3(n.getX(i), n.getY(i), n.getZ(i))).normalize(); n.setXYZ(i, v.x, v.y, v.z); } paintG(g, (k, a, b, c) => k.set(c1).lerp(TMP.set(c2), ss(-r * sy, r * sy, b + (noise(a * 5 + 9, c * 5 + b * 4) - .5) * r))); g.translate(x, y, z); return plain(g); };
function plants(W, scene) {
  const M = mergeGeometries, conif = () => { const o = [trunk(13, .42, .1, 0, '#6b4630', '#4e3323', 3)]; for (let i = 0; i < 7; i++) { const t = i / 6, r = 2.9 * (1 - t * .8), g = new T.ConeGeometry(r, 2.9, 11, 2, true), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const y = p.getY(j); if (y < -1.2) { const f = j % 2 ? 1.12 : .8; p.setX(j, p.getX(j) * f); p.setZ(j, p.getZ(j) * f); p.setY(j, y - (j % 2 ? .35 : 0)); } } g.computeVertexNormals(); g.rotateY(i * 1.3); g.translate(0, 4.2 + i * 1.6, 0); o.push(plain(paintG(g, (k, x, y, z) => k.set('#1d4a34').lerp(TMP.set('#4f8a4a'), Math.min(1, Math.hypot(x, z) / 2.7))))); } return M(o); };
  const crystal = () => M([[0, 0, 1.5, .3], [.42, .35, 1, .22], [-.4, .2, .85, .2], [.1, -.42, .75, .18]].map(([x, z, h, r], i) => { const g = new T.CylinderGeometry(r * .55, r, h, 6), t = new T.ConeGeometry(r * .55, h * .3, 6); t.translate(0, h * .65, 0); const m = M([plain(g), plain(t)]); m.computeVertexNormals(); m.translate(0, h / 2 - .1, 0); m.rotateZ(-x * .8); m.rotateX(z * .8); m.translate(x, 0, z); return paintG(m, (k, a, y) => k.set('#4a2f9a').lerp(TMP.set('#8ff4ff'), Math.min(1, y / 1.4))); }));
  // k: which tool class it counts as, r: collision radius, d: drops
  const types = {
    palm: { g: M([trunk(7, .26, .15, 1.5, '#9a7a52', '#7a5c3a'), crown(11, 3.3, .42, .62, 6.95, 1.5, '#3f7d2c', '#9ac24a'), blob(.17, 1, 1, 1.35, 6.7, .2, '#5a3a20', '#7a5230', 1, 1, 0), blob(.17, 1, 1, 1.6, 6.65, -.18, '#5a3a20', '#7a5230', 2, 1, 0)]), k: 'tree', r: .35, hp: 5, d: { wood: 3, fiber: 1 } },
    jungle: { g: M([trunk(6.2, .5, .26, .3, '#6e5338', '#55402b'), blob(2.5, 1.15, .72, .3, 7.2, 0, '#1f4d22', '#6fae3f', 3), blob(1.7, 1.1, .75, 2.1, 6.1, .7, '#1f4d22', '#5f9d38', 5), blob(1.6, 1.1, .75, -1.6, 6.3, -.9, '#1f4d22', '#78b545', 8), blob(1.3, 1.1, .7, .2, 5.6, -2, '#1f4d22', '#5f9d38', 11)]), k: 'tree', r: .5, hp: 6, d: { wood: 4, fiber: 1 } },
    pine: { g: conif(), k: 'tree', r: .45, hp: 7, d: { wood: 5 } },
    dead: { g: M([trunk(4.5, .32, .08, .7, '#2c2420', '#3d322b'), (() => { const t = trunk(2, .11, .03, .2, '#2c2420', '#3d322b', 2); t.rotateZ(-.95); t.translate(.15, 2.4, 0); return t; })(), (() => { const t = trunk(1.7, .1, .03, .2, '#2c2420', '#3d322b', 2); t.rotateZ(.9); t.rotateY(.7); t.translate(.3, 3, 0); return t; })()]), k: 'tree', r: .3, hp: 3, d: { wood: 3 } },
    fern: { g: crown(9, 1.25, .2, .75, .1, 0, '#2f6b2a', '#86bd48', .5), k: 'bush', r: 0, hp: 1, d: { fiber: 3 } },
    bush: { g: M([blob(.72, 1.1, .8, 0, .5, 0, '#23552a', '#66a340', 21, 2), ...Array.from({ length: 12 }, (_, i) => { const a = i * 2.4, y = .35 + .5 * hash(i, 3), q = Math.sqrt(Math.max(.1, 1 - ((y - .5) / .62) ** 2)) * .8; return blob(.075, 1, 1, Math.cos(a) * q, y, Math.sin(a) * q, '#c01f3a', '#ff5a6a', i, 1, 0); })]), k: 'bush', r: 0, hp: 1, d: { berry: 5, fiber: 1 } },
    rock: { g: M([blob(1, 1.1, .8, 0, .45, 0, '#67625c', '#a39c92', 31, 2, .62), blob(.5, 1.2, .8, 1.05, .2, .4, '#67625c', '#98918a', 37, 1, .6)]), k: 'rock', r: 1, hp: 5, d: { stone: 4 } },
    ore: { g: M([blob(1, 1, .95, 0, .5, 0, '#4b4a50', '#7e7a80', 41, 2, .6), ...Array.from({ length: 9 }, (_, i) => { const a = i * 2.1, y = .3 + .75 * hash(i, 7); return blob(.17, 1, .8, Math.cos(a) * .82, y, Math.sin(a) * .82, '#c8742a', '#ffc46a', i, 0, .3); })]), k: 'ore', r: 1, hp: 6, d: { metal: 3, stone: 1 } },
    crystal: { g: crystal(), k: 'ore', r: .6, hp: 4, d: { crystal: 2 }, glow: 1 },
  };
  const S = 6, step = SIZE / S, wind = W.uTime, bins = {}; let seed = 1; const rnd = () => hash(seed++, 77); W.types = types;
  const put = (t, x, z, s) => { const q = types[t], r = { t, k: q.k, x, z, y: height(x, z) - .12, s, ry: rnd() * 6.28, r: q.r * s, hp: q.hp, max: q.hp, alive: 1 }; W.res.push(r); const c = t + '_' + Math.floor((x + SIZE / 2) / step) + '_' + Math.floor((z + SIZE / 2) / step); (bins[c] ||= []).push(r); };
  const taken = new Set(), free = (x, z, g) => { const k = Math.round(x / g) + '_' + Math.round(z / g); if (taken.has(k)) return false; taken.add(k); return true; };
  for (let i = 0; i < 5200 && W.res.length < 1750; i++) { const x = (rnd() - .5) * 600, z = (rnd() - .5) * 600, b = biome(x, z), h = height(x, z), sl = slope(x, z), u = rnd(), g = rnd(); if (h < .9 || Math.hypot(x - SPAWN.x, z - SPAWN.z) < 9 || !free(x, z, 3.4)) continue;
    if (b === 'volcano') { if (Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < 30) continue; put(u < .3 ? 'dead' : u < .55 ? 'ore' : u < .72 ? 'crystal' : 'rock', x, z, .8 + g * .8); continue; }
    if (sl > .85) { if (u < .5) put(u < .18 ? 'ore' : u < .24 ? 'crystal' : 'rock', x, z, .8 + g); continue; }
    if (b === 'beach') { if (u < .34) put('palm', x, z, .75 + g * .5); else if (u < .45) put('rock', x, z, .5 + g * .7); else if (u < .55) put('bush', x, z, .8 + g * .4); }
    else if (b === 'jungle') put(u < .42 ? 'jungle' : u < .52 ? 'palm' : u < .78 ? 'fern' : u < .93 ? 'bush' : 'rock', x, z, .8 + g * .65);
    else if (b === 'pines') { if (u < .82) put(u < .5 ? 'pine' : u < .62 ? 'fern' : u < .72 ? 'bush' : 'rock', x, z, .8 + g * .7); }
    else if (b === 'mountain') put(u < .22 && h < 38 ? 'pine' : u < .55 ? 'rock' : u < .85 ? 'ore' : 'crystal', x, z, .7 + g * .8);
    else if (b === 'swamp') put(u < .3 ? 'jungle' : u < .75 ? 'fern' : 'bush', x, z, .8 + g * .5);
    else if (u < .52) put(u < .1 ? 'jungle' : u < .3 ? 'bush' : u < .42 ? 'rock' : 'fern', x, z, .8 + g * .5); }
  const mat = (t, q) => { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: q.glow ? .25 : .88, side: q.k === 'tree' || q.k === 'bush' ? T.DoubleSide : T.FrontSide, flatShading: !!q.glow }); if (q.glow) { m.emissive.set('#3a6cff'); m.emissiveIntensity = .45; } if (q.k === 'tree' || q.k === 'bush') m.onBeforeCompile = s => { s.uniforms.wt = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wt;').replace('#include <begin_vertex>', `#include <begin_vertex>\nfloat wp=instanceMatrix[3].x*.3+instanceMatrix[3].z*.23;float wa=max(0.,position.y-${q.k === 'tree' ? '2.' : '.15'})*${q.k === 'tree' ? '.018' : '.09'};transformed.x+=sin(wt*1.3+wp+position.z*.6)*wa;transformed.z+=cos(wt*1.05+wp+position.x*.6)*wa*.7;`); }; return m; };
  const mats = {}, o = new T.Object3D(); W.grid = new Map();
  for (const c in bins) { const t = c.split('_')[0], q = types[t], L = bins[c], m = new T.InstancedMesh(q.g, mats[t] ||= mat(t, q), L.length); L.forEach((r, i) => { r.mesh = m; r.i = i; }); m.castShadow = q.k !== 'bush'; m.receiveShadow = q.k === 'rock' || q.k === 'ore'; scene.add(m); W.chunks.push(m); }
  W.setRes = (r, s) => { r.alive = s > 0 ? 1 : 0; o.position.set(r.x, r.y, r.z); o.rotation.set(0, r.ry, 0); o.scale.setScalar(r.s * s || .0001); o.updateMatrix(); r.mesh.setMatrixAt(r.i, o.matrix); r.mesh.instanceMatrix.needsUpdate = true; };
  for (const r of W.res) { W.setRes(r, 1); const k = Math.floor(r.x / 12) + '_' + Math.floor(r.z / 12); W.grid.get(k)?.push(r) || W.grid.set(k, [r]); } for (const m of W.chunks) m.computeBoundingSphere();
  W.regrow = new Set(); W.near = (x, z, d) => { const out = []; for (let i = Math.floor((x - d) / 12); i <= Math.floor((x + d) / 12); i++) for (let j = Math.floor((z - d) / 12); j <= Math.floor((z + d) / 12); j++) for (const r of W.grid.get(i + '_' + j) || []) if (r.alive && Math.hypot(r.x - x, r.z - z) - r.r < d) out.push(r); return out; };
  W.take = r => { W.setRes(r, 0); r.back = W.uTime.value + 150; W.regrow.add(r); };
}
function grass(W, scene, n) {
  const v = [], c = [], a = new T.Color('#4a7030'), b = new T.Color('#a3bd55'); for (let i = 0; i < 7; i++) { const t = i / 7 * 6.28, x = Math.cos(t) * .16, z = Math.sin(t) * .16, w = .045, h = .38 + .22 * hash(i, 2), lx = Math.cos(t) * .16, lz = Math.sin(t) * .16; const px = -Math.sin(t) * w, pz = Math.cos(t) * w; v.push(x - px, 0, z - pz, x + px, 0, z + pz, x + lx, h, z + lz); for (const k of [a, a, b]) c.push(k.r, k.g, k.b); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(v.map((_, i) => i % 3 === 1 ? 1 : 0), 3));
  const m = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 1 }); m.onBeforeCompile = s => { s.uniforms.wt = W.uTime; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wq=sin(wt*1.9+instanceMatrix[3].x*.5+instanceMatrix[3].z*.35);transformed.x+=wq*position.y*.28;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
  const mesh = new T.InstancedMesh(g, m, n); mesh.frustumCulled = false; mesh.receiveShadow = true; scene.add(mesh); const T0 = 78, pts = Array.from({ length: n }, (_, i) => [hash(i, 1) * T0, hash(i, 2) * T0, hash(i, 3) * 6.28, .7 + hash(i, 4) * .9]), o = new T.Object3D(); let lx = 1e9, lz = 0;
  W.moveGrass = f => { if (Math.hypot(f.x - lx, f.z - lz) < 5) return; lx = f.x; lz = f.z; pts.forEach((p, i) => { const x = p[0] + Math.round((f.x - p[0]) / T0) * T0, z = p[1] + Math.round((f.z - p[1]) / T0) * T0, h = height(x, z), d = Math.hypot(x - f.x, z - f.z), ok = h > 3 && h < 27 && Math.hypot(x - VOLCANO.x, z - VOLCANO.z) > 88 && !W.blocked?.(x, z) && slope(x, z) < .7; o.position.set(x, h - .03, z); o.rotation.y = p[2]; o.scale.setScalar(ok ? p[3] * (1 - ss(28, 39, d)) || .0001 : .0001); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }); mesh.instanceMatrix.needsUpdate = true; };
  W.regrass = () => { lx = 1e9; };
}
export function drawMap(cv) { const n = cv.width, x = cv.getContext('2d'), im = x.createImageData(n, n), k = new T.Color(); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const wx = (i / n - .5) * SIZE, wz = (j / n - .5) * SIZE, h = height(wx, wz); if (h < 0) k.set('#2f9aa6').lerp(TMP.set('#0d4a63'), ss(0, 9, -h)); else { terrainColor(wx, wz, h, k); k.multiplyScalar(.8 + (height(wx - 3, wz - 3) - h) * -.09 + .15); } const s = k.getStyle().match(/\d+/g); im.data.set([+s[0], +s[1], +s[2], 255], (j * n + i) * 4); } x.putImageData(im, 0, 0); }
