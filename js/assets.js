// Loads the 3D models (json, already smoothed) and turns them into animated, re-colourable creatures.
import * as T from 'three';
import { dress } from './gear.js';
import { LOOKS } from './data.js';
const cache = {}, bytes = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
export async function loadAll(names, onProgress) {
  let n = 0;
  await Promise.all(names.map(async k => {
    const r = await fetch(new URL(`../models/${k}.json`, import.meta.url)); if (!r.ok) throw new Error('model ' + k + ' ' + r.status);
    cache[k] = await r.json(); onProgress(++n / names.length);
  }));
}
export const raw = k => cache[k];

// ---- skeleton
function makeBones(d) {
  const nodes = d.nodes.map((n, i) => { const b = new T.Bone(); b.name = n.n; b.position.fromArray(n.t); b.quaternion.fromArray(n.q); b.scale.fromArray(n.s); return b; });
  let root; d.nodes.forEach((n, i) => { if (n.p < 0) root = nodes[i]; else nodes[n.p].add(nodes[i]); });
  const sk = new T.Skeleton(d.bones.map(i => nodes[i]), d.inv.map(m => new T.Matrix4().fromArray(m)));
  return { nodes, root, sk };
}
function makeClips(d) {
  return d._clips ||= Object.fromEntries(d.clips.map(c => [c.n, new T.AnimationClip(c.n, c.d, c.t.map(t => {
    const nm = '.bones[' + t.i + ']'; // replaced by uuid-free path at bind time
    const K = t.p === 'q' ? T.QuaternionKeyframeTrack : T.VectorKeyframeTrack;
    return new K('n' + t.i + '.' + { q: 'quaternion', p: 'position', s: 'scale' }[t.p], t.t, t.v);
  }))]));
}

// ---- geometry: one per species, with rest-pose coordinates (aP) that the skins are painted in
const V = (x, y, z) => new T.Vector3(x, y, z);
export function buildGeometry(key, def, skin) {
  const d = cache[def.model], R = d.R / 32767;
  let pos = Array.from(bytes(d.pos, Int16Array), v => v * R), nor = Array.from(bytes(d.nor, Int8Array), v => v / 127);
  let slot = Array.from(bytes(d.slot, Uint8Array)), col = Array.from(bytes(d.col, Uint8Array), v => (v / 255) ** 2), ji = Array.from(bytes(d.ji, Uint8Array)), jw = Array.from(bytes(d.jw, Uint8Array), v => v / 255), idx = Array.from(bytes(d.idx, Uint16Array));
  if (def.drop) idx = idx.filter((_, i) => { const t = i - i % 3; return !def.drop.includes(slot[idx[t]]); });
  const { root, sk } = makeBones(d); root.updateMatrixWorld(true);
  const bm = sk.bones.map((b, i) => new T.Matrix4().multiplyMatrices(b.matrixWorld, sk.boneInverses[i]));
  const skinM = i => { const m = new T.Matrix4(); m.elements.fill(0); for (let a = 0; a < 4; a++) { const w = jw[i * 4 + a]; if (w) { const e = bm[ji[i * 4 + a]].elements; for (let k = 0; k < 16; k++) m.elements[k] += e[k] * w; } } const s = m.elements[15] || 1; for (let k = 0; k < 16; k++) m.elements[k] /= s; return m; };
  const n = pos.length / 3, W = [], used = new Set(idx), bb = new T.Box3();
  for (let i = 0; i < n; i++) { const w = V(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).applyMatrix4(skinM(i)); W.push(w); if (used.has(i)) bb.expandByPoint(w); }
  const len = bb.max.z - bb.min.z, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  const P = W.map(w => V((w.x - cx) / len, (w.y - bb.min.y) / len, (w.z - cz) / len)); // z: -.5 tail .. .5 nose
  const src = [...used];
  const nearest = p => { let b = 0, bd = 1e9; for (const i of src) { const q = P[i].distanceToSquared(p); if (q < bd) { bd = q; b = i; } } return b; };
  const top = (z, x = 0, tol = .03) => { let b = null; for (const i of src) { const p = P[i]; if (Math.abs(p.z - z) < tol && Math.abs(p.x - x) < tol * 1.2 && (!b || p.y > b.y)) b = p; } return b ? b.clone() : V(x, .2, z); };
  const nose = () => src.reduce((a, i) => P[i].z > a.z ? P[i] : a, P[src[0]]).clone(), tail = () => src.reduce((a, i) => P[i].z < a.z ? P[i] : a, P[src[0]]).clone();
  const addGeo = (g, sl, anchor, hex) => { const hc = hex ? new T.Color(hex) : { r: .5, g: .5, b: .5 }; // g in P space
    g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); const a = g.attributes, base = P.length; const fixed = anchor ? nearest(anchor) : -1;
    for (let i = 0; i < a.position.count; i++) {
      const p = V(a.position.getX(i), a.position.getY(i), a.position.getZ(i)), q = fixed >= 0 ? fixed : nearest(p), inv = skinM(q).invert();
      const w = V(p.x * len + cx, p.y * len + bb.min.y, p.z * len + cz).applyMatrix4(inv), nn = V(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)).transformDirection(inv);
      pos.push(w.x, w.y, w.z); nor.push(nn.x, nn.y, nn.z); slot.push(sl); col.push(hc.r, hc.g, hc.b); for (let k = 0; k < 4; k++) { ji.push(ji[q * 4 + k]); jw.push(jw[q * 4 + k]); } P.push(p); idx.push(base + i);
    }
  };
  const kit = { T, V, addGeo, top, nose, tail, P, src,
    cone(at, dir, r, h, sl, anchor) { const g = new T.ConeGeometry(r, h, 7, 2); g.translate(0, h / 2 - r * .3, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.clone().normalize())); g.translate(at.x, at.y, at.z); addGeo(g, sl, anchor || at); },
    ball(at, rx, ry, rz, sl, anchor) { const g = new T.SphereGeometry(1, 12, 9); g.scale(rx, ry, rz); g.translate(at.x, at.y, at.z); addGeo(g, sl, anchor || at); },
    eye(z, y, r = .011) { let hi = -9, lo = 9; for (const i of src) { const p = P[i]; if (Math.abs(p.z - z) < .028 && Math.abs(p.y - y) < .028) { hi = Math.max(hi, p.x); lo = Math.min(lo, p.x); } } if (hi < -1) return; const f = .82, mid = (hi + lo) / 2, a = V(mid, y, z); for (const s of [1, -1]) { const x = mid + s * (hi - lo) / 2 * f; this.ball(V(x, y, z), r, r, r, 15, a); this.ball(V(x + s * r * .62, y, z + r * .12), r * .5, r * .62, r * .42, 13, a); } },
    ribbon(pts, hs, t, sl) { // fin standing on a line of points
      const v = [], q = (a, b, c, e) => v.push(...a, ...b, ...c, ...a, ...c, ...e), sm = pts.map((p, i) => ({ p, h: hs[i] }));
      const sub = 4, L = []; for (let i = 0; i < sm.length - 1; i++) for (let s = 0; s < sub; s++) { const f = s / sub; L.push({ p: sm[i].p.clone().lerp(sm[i + 1].p, f), h: sm[i].h * (1 - f) + sm[i + 1].h * f }); } L.push(sm.at(-1));
      for (let i = 0; i < L.length - 1; i++) for (const s of [1, -1]) { const A = L[i], B = L[i + 1]; for (let r = 0; r < 3; r++) { const pt = (o, f) => [o.p.x + s * t * (1 - f), o.p.y - .012 + (o.h + .012) * f, o.p.z]; const a = pt(A, r / 3), b = pt(B, r / 3), c = pt(B, (r + 1) / 3), e = pt(A, (r + 1) / 3); s < 0 ? q(a, b, c, e) : q(b, a, e, c); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); addGeo(g, sl);
    } }; def.extra?.(kit); const hgt = Math.max(...src.map(i => P[i].y)); const gear = [...(def.gear || []), ...(skin?.gear || [])]; if (gear.length) dress(gear, def.model, skin || {}, kit);
  const g = new T.BufferGeometry(), F = T.Float32BufferAttribute;
  g.setAttribute('position', new F(pos, 3)); g.setAttribute('normal', new F(nor, 3)); g.setAttribute('color', new F(col, 3)); g.setAttribute('aSlot', new F(slot, 1));
  g.setAttribute('aP', new F(P.flatMap(p => [p.x, p.y, p.z]), 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(ji, 4)); g.setAttribute('skinWeight', new F(jw, 4)); g.setIndex(idx);
  const h = def.extra ? Math.max(hgt, ...(def.drop || def.model !== 'trex' ? [hgt] : [hgt])) : hgt; const back = top(def.seatZ ?? 0, 0, .05);
  return { g, len, ox: cx, oy: bb.min.y, oz: cz, height: h, back: back.y, backZ: def.seatZ ?? 0 };
}

// ---- skins
const PATTERNS = { plain: 0, stripes: 1, spots: 2, scales: 3, lava: 4, galaxy: 5, metal: 6, zebra: 7, camo: 8, rainbow: 9, ice: 10, bones: 11, circuit: 12, waves: 13, hex: 14, ombre: 15, bolt: 16, opal: 17 };
export const clock = { value: 0 };
export function skinMaterial() {
  const u = { uA: { value: new T.Color() }, uB: { value: new T.Color() }, uC: { value: new T.Color() }, uD: { value: new T.Color() }, uPat: { value: 0 }, uGlow: { value: 0 }, uFlash: { value: 0 }, uTime: clock, uMap: { value: new T.Vector4(0, 1, 2, 3) }, uMap2: { value: 3 }, uDen: { value: 1 } };
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, side: T.DoubleSide }); m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSlot;attribute vec3 aP;varying vec3 vP;varying float vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=aP;vS=aSlot;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP;varying float vS;uniform vec3 uA,uB,uC,uD;uniform float uPat,uGlow,uTime,uFlash,uMap2,uDen;uniform vec4 uMap;vec3 gEm;float gH;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}
vec2 cell(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=vec3(h3(i+g),h3(i+g+7.3),h3(i+g+3.1));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}`)
      .replace('#include <color_fragment>', `
float sl=vS<.5?uMap.x:vS<1.5?uMap.y:vS<2.5?uMap.z:vS<3.5?uMap.w:vS<4.5?uMap2:vS-10.;gEm=vec3(0.);
vec3 q=vP*vec3(1.25,1.,1.);float up=smoothstep(.02,.34,vP.y);vec2 ce=cell(q*58.*uDen);float sc=smoothstep(.0,.35,ce.y-ce.x);gH=sc;vec3 c;
float bd=1.;
if(sl<.5){c=mix(mix(uB,uA,.45),uA,smoothstep(.0,.5,up+fb(q*9.)*.35-.1));
 float t=0.;
 if(uPat<.5){t=smoothstep(.55,.75,fb(q*7.))*.55;}
 else if(uPat<1.5){t=smoothstep(.1,.35,sin(q.z*44.+fb(q*8.)*7.))*smoothstep(.25,.75,up);}
 else if(uPat<2.5){vec2 k=cell(q*15.);t=1.-smoothstep(.28,.4,k.x);}
 else if(uPat<3.5){vec2 k=cell(q*24.);t=1.-smoothstep(.03,.16,k.y-k.x);}
 else if(uPat<4.5){vec2 k=cell(q*11.+vec3(0,uTime*.03,0));t=1.-smoothstep(.02,.16,k.y-k.x);gEm=uC*t*(1.6+.7*sin(uTime*2.+q.z*20.));}
 else if(uPat<5.5){float a=fb(q*5.+uTime*.05);c=mix(uA,uB,a);t=smoothstep(.55,.8,fb(q*8.-uTime*.04));float st=step(.985,h3(floor(q*120.)));gEm=(vec3(st)*(.6+.6*sin(uTime*3.+q.z*90.))+uC*t*.35);}
 else if(uPat<6.5){t=smoothstep(.4,.7,fb(q*6.))*.35;}
 else if(uPat<7.5){t=smoothstep(-.05,.08,sin(q.z*52.+q.y*24.+fb(q*7.)*8.));}
 else if(uPat<8.5){float a=fb(q*9.);t=step(.52,a);c=mix(c,uD,step(.6,fb(q*9.+9.)));}
 else if(uPat<9.5){vec3 r=.5+.5*cos(6.283*(q.z*1.3+uTime*.08+vec3(0.,.33,.67)));c=r*r;gEm=c*.18;}
 else if(uPat<10.5){vec2 k=cell(q*13.);t=1.-smoothstep(.0,.12,k.y-k.x);gEm=uC*t*.35;}
 else if(uPat<11.5){float rb=smoothstep(.35,.6,sin(q.z*70.))*step(.12,vP.y)*step(-.45,vP.z)*step(vP.z,.27);t=max(rb,smoothstep(.55,.62,sin(vP.y*95.))*step(vP.y,.17)*step(.02,vP.y)*.9);gEm=uC*t*.25;}
 else if(uPat<12.5){vec3 g=abs(fract(q*17.)-.5);float l=step(.46,max(g.y,g.z))*step(.45,h3(floor(q*17.)));t=l;gEm=uC*l*(1.+sin(uTime*4.+q.z*30.));}
 else if(uPat<13.5){float w=q.y*30.+sin(q.z*26.+uTime*.8)*2.2+fb(q*6.)*4.;t=smoothstep(.55,.8,sin(w));gEm=uC*t*uGlow*(.7+.4*sin(uTime*2.+q.z*18.));}
 else if(uPat<14.5){vec2 h=q.zy*vec2(24.,20.8);vec2 r=vec2(1.,1.732);vec2 a=mod(h,r)-r*.5,b=mod(h-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 id=h-g;float d=max(abs(g.x),dot(abs(g),vec2(.5,.866)));float e=smoothstep(.40,.46,d),fi=step(.72,h3(vec3(id*.37,1.)));t=max(e,fi*.55);gEm=uC*uGlow*(e*.9+fi*.5*(.5+.5*sin(uTime*2.5+id.x)));}
 else if(uPat<15.5){float k=clamp(q.z+.5+fb(q*4.)*.25-.12,0.,1.);c=mix(mix(uA,uC,smoothstep(.1,.6,k)),uB,smoothstep(.55,1.,k));}
 else if(uPat<16.5){float n=abs(fb(q*8.+vec3(0.,0.,uTime*.06))-.5);t=1.-smoothstep(.0,.028,n);float fl=.6+.8*step(.82,fract(sin(floor(uTime*9.))*43.7))+.3*sin(uTime*6.);gEm=uC*(t*1.7*fl+(1.-smoothstep(.0,.10,n))*.25);}
 else{vec3 r=.5+.5*cos(6.283*(fb(q*7.+uTime*.04)*2.2+vec3(0.,.33,.67)));float m=smoothstep(.42,.6,fb(q*11.+4.));c=mix(uA,r,m*.85);gEm=r*m*.28;}
 c=mix(c,uC,t);c*=mix(.78,1.,sc)*(.88+.24*fb(q*20.));}
else if(sl<1.5){c=mix(uB,uB*1.12,sc);if(uPat>8.5&&uPat<9.5)c=uB;c*=.9+.2*fb(q*18.);}
else if(sl<2.5){c=uC*(.8+.3*fb(q*14.));gEm=uC*uGlow*.5;}
else if(sl<3.5){c=vec3(.045,.04,.035);}
else if(sl<4.5){c=vec3(.86,.82,.7);}
else if(sl>10.5){c=vColor.rgb;gEm=vColor.rgb*(.9+.25*sin(uTime*3.+vP.z*30.));}
else if(sl>9.5){c=vColor.rgb*(.86+.2*fb(vP*40.));}
else {c=uD;gEm=uD*(.25+uGlow);}
diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=uPat>5.5&&uPat<6.5?.28:uPat>9.5&&uPat<10.5?.22:mix(.55,.85,gH);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=uPat>5.5&&uPat<6.5?.85:0.;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(gH),hy=dFdy(gH);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);vec3 gr=sign(dt)*(hx*r1+hy*r2);float fade=clamp(1.-length(fwidth(vP))*60.,0.,1.);if(abs(dt)>1e-8)normal=normalize(abs(dt)*normal-gr*.012*fade*length(dx)/max(length(fwidth(vP)),1e-5)*.12);}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gEm+vec3(1.,.25,.15)*uFlash;');
  };
  m.customProgramCacheKey = () => 'skin1';
  return m;
}
export function paint(m, skin, def) { const u = m.userData.u; u.uA.value.set(skin.a); u.uB.value.set(skin.b); u.uC.value.set(skin.c); u.uD.value.set(skin.d || '#ffc83a'); u.uPat.value = PATTERNS[skin.p] || 0; u.uGlow.value = skin.glow || 0; const s = def.slots; u.uMap.value.set(s[0], s[1], s[2] ?? 3, s[3] ?? 3); u.uMap2.value = s[4] ?? 3; u.uDen.value = def.den || 1; }

// ---- instances
const geoCache = {};
class Actor {
  constructor(d, geo, mat, scale) {
    const { nodes, root, sk } = makeBones(d); nodes.forEach((n, i) => { n.userData.nm = n.name; n.name = 'n' + i; });
    this.nodes = nodes; this.group = new T.Group(); this.inner = new T.Group(); this.group.add(this.inner); this.inner.add(root); this.root = root;
    this.mesh = new T.SkinnedMesh(geo, mat); this.mesh.castShadow = true; this.mesh.frustumCulled = true; this.inner.add(this.mesh); this.inner.scale.setScalar(scale);
    this.mesh.bind(sk, new T.Matrix4()); this.mixer = new T.AnimationMixer(root); this.actions = {}; this.cur = null; this.once = null;
    this.mixer.addEventListener('finished', () => { const f = this.once; this.once = null; f?.(); });
  }
  node(n) { return this.nodes[this.index(n)]; }
  index(n) { n = n.replace(/\W/g, ''); return this.nodes.findIndex(x => x.userData.nm.replace(/\W/g, '') === n); }
  act(n) { const c = this.clips[n]; return c && (this.actions[n] ||= this.mixer.clipAction(c)); }
  play(n, speed = 1, fade = .18) { if (this.once) return; this.anim = n; const a = this.act(n); if (!a) return; a.timeScale = speed; if (this.cur === a) return; a.reset().setLoop(T.LoopRepeat).fadeIn(fade).play(); this.cur?.fadeOut(fade); this.cur = a; }
  hit(n, speed = 1, hold = false) { this.anim = n; this.hits = (this.hits || 0) + 1; const a = this.act(n); if (!a) return; if (this.cur === a) a.stop(); a.reset().setLoop(T.LoopOnce, 1).fadeIn(.08).play(); a.timeScale = speed; a.clampWhenFinished = true; this.cur?.fadeOut(.08); this.cur = a; this.once = hold ? () => {} : () => { this.cur = a; }; if (hold) this.held = true; }
  release() { this.once = null; this.held = false; }
}
export class Dino extends Actor {
  constructor(key, def, skin, size = 1) {
    const gk = key + (skin.gear ? '|' + skin.gear + (skin.sc || '') + (skin.cp || '') + (skin.pl || '') : ''), G = geoCache[gk] ||= buildGeometry(key, def, skin), d = cache[def.model], s = def.len * size / G.len, mat = skinMaterial();
    super(d, G.g, mat, s); this.G = G; this.def = def; this.gk = gk; this.key = key; this.inner.position.set(-G.ox * s, -G.oy * s, -G.oz * s); this.clips = makeClips(d); paint(mat, skin, def);
    this.L = def.len * size; this.H = G.height * this.L; this.mesh.geometry.boundingSphere ||= new T.Sphere(); this.mesh.boundingSphere = new T.Sphere(V(G.ox, G.oy + G.height * G.len * .5, G.oz), G.len * .75);
    if (def.bones) for (const k in def.bones) { const b = this.node(k); if (b) { b.scale.setScalar(def.bones[k]); } }
    if (def.bones) this.clips = d['_c' + key] ||= Object.fromEntries(Object.entries(this.clips).map(([n, c]) => { const drop = Object.keys(def.bones).map(k => this.index(k)).map(i => 'n' + i + '.scale'); return [n, new T.AnimationClip(n, c.duration, c.tracks.filter(t => !drop.includes(t.name)))]; }));
    this.play('Idle'); this.mixer.update(Math.random() * 2);
    if (def.wings) this.addWings(def, mat);
  }
  addWings(def, mat) { // two-joint bat wings, flapped in code
    const L = this.L, mk = side => { const A = new T.Group(), B = new T.Group(), sp = def.wings * L, a = sp * .42, b = sp * .58, ch = L * .3; const m = this.wingMat ||= new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .8, vertexColors: true }), bm = this.boneMat ||= new T.MeshStandardMaterial({ roughness: .7 });
        const mem = (w, top, bot, n) => { const U = 18, V = 7, p = [], c = [], q = []; for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) { const u = i / U, v = j / V, sc = Math.abs(Math.sin(n * Math.PI * u)), z0 = top(u), z1 = bot(u) + sc * ch * .15, k = .5 + .5 * Math.sin(Math.PI * Math.min(1, v * 1.1)) * (.45 + .55 * sc); p.push(side * u * w, Math.sin(Math.PI * v) * ch * (.05 + .09 * sc), z0 + (z1 - z0) * v); c.push(k, k, k); if (i < U && j < V) { const o = i * (V + 1) + j; q.push(o, o + 1, o + V + 1, o + 1, o + V + 2, o + V + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(q); g.computeVertexNormals(); return new T.Mesh(g, m); };
        const rib = (x0, z0, x1, z1, r) => { const f = new T.Vector3(side * x0, 0, z0), t = new T.Vector3(side * x1, 0, z1), q = f.clone().lerp(t, .5); q.y += ch * .07; return new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(f, q, t), 8, r, 5), bm); };
        const bone = (l, r0, r1, z0, z1) => { const g = new T.CylinderGeometry(r1, r0, Math.hypot(l, z1 - z0), 7); g.rotateZ(-side * Math.PI / 2); g.rotateY(-side * Math.atan2(z1 - z0, l)); g.translate(side * l / 2, 0, (z0 + z1) / 2); return new T.Mesh(g, bm); };
        A.add(mem(a, u => ch * (.35 + .2 * u), u => -ch * (.78 - .16 * u), 1), bone(a, L * .022, L * .016, ch * .35, ch * .55));
        B.add(mem(b, u => u < .35 ? ch * (.55 + .15 * u / .35) : ch * (.7 - .95 * (u - .35) / .65), u => -ch * (.62 - .34 * u), 3), rib(b * .02, ch * .55, b / 3, -ch * .5, L * .006), rib(b * .04, ch * .56, b * 2 / 3, -ch * .4, L * .005), rib(b * .3, ch * .68, b * .9, -ch * .3, L * .004), bone(b * .35, L * .016, L * .012, ch * .55, ch * .7)); const tip = bone(b * .65, L * .012, L * .004, ch * .7, -ch * .25); tip.position.x = side * b * .35; B.add(tip);
        B.position.x = side * a; A.add(B); A.position.set(side * L * (def.wingX ?? .06), this.G.back * L * (def.wingY ?? .95), L * (def.wingZ ?? .06)); A.traverse(o => { if (o.isMesh) o.castShadow = true; }); this.group.add(A); return { A, B, side }; };
    this.wings = [mk(1), mk(-1)]; this.wt = Math.random() * 9; this.flap = 0;
    this.colorWings();
  }
  colorWings() { const u = this.mesh.material.userData.u; if (!this.wings) return; this.wingMat.color.copy(u.uB.value).lerp(u.uC.value, .45); this.boneMat.color.copy(u.uA.value); this.wingMat.emissive.copy(u.uC.value).multiplyScalar(.12 + u.uGlow.value * .3); }
  setSkin(s) { const gk = this.key + (s.gear ? '|' + s.gear + (s.sc || '') + (s.cp || '') + (s.pl || '') : ''); if (gk !== this.gk) { this.gk = gk; this.mesh.geometry = (geoCache[gk] ||= buildGeometry(this.key, this.def, s)).g; } paint(this.mesh.material, s, this.def); this.colorWings(); }
  update(dt) { this.mixer.update(dt); if (this.wings) { this.wt += dt * (4 + 5 * this.flap); const f = this.flap, s = Math.sin(this.wt), s2 = Math.sin(this.wt - .9); for (const { A, B, side } of this.wings) { A.rotation.z = side * (f > .05 ? .15 + s * .55 * f : .72); B.rotation.z = side * (f > .05 ? -.1 + s2 * .5 * f : -2.5); A.rotation.y = side * (f > .05 ? 0 : .95); } } }
  dispose() { this.mesh.material.dispose(); this.mesh.skeleton.dispose(); this.wingMat?.dispose(); this.boneMat?.dispose(); }
}
const hgeo = {};
const hcol = {};
// which part of the outfit each point belongs to, worked out from its colour: 0 keep, 1 main, 2 trim, 3 leather and hair, 4 skin
function parts(model, d, col) {
  const ji = bytes(d.ji, Uint8Array), jn = d.bones.map(b => d.nodes[b].n.split('.')[0]), n = col.length / 3, P = new Uint8Array(n), c = new T.Color(), h = {}, bone = /^skeleton/.test(model), ref = [0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0], L = new Float32Array(n);
  for (let i = 0; i < n; i++) { c.setRGB(col[i * 3], col[i * 3 + 1], col[i * 3 + 2]).getHSL(h, T.SRGBColorSpace); const H = h.h * 360, grey = h.s < .14, J = jn[ji[i * 4]], head = J === 'head'; let k;
    if (head && h.l < .22 && !(model === 'skeleton_rogue' && h.s > .2)) k = model === 'mage' && h.s < .08 ? 3 : 0; else if (bone && h.l > .97) k = 0; else if (!grey && H >= (bone ? 24.5 : 14) && H < 48 && h.l > (bone ? .48 : .66)) k = 4; else if (grey || H > 175 && H < 215 && h.s < .22) k = model === 'knight' ? 1 : 2; else if (H < 48) k = model === 'skeleton_minion' ? J === 'chest' ? 1 : head ? 0 : 3 : 3; else k = model === 'knight' ? 2 : 1;
    P[i] = k; L[i] = .3 * col[i * 3] + .59 * col[i * 3 + 1] + .11 * col[i * 3 + 2]; ref[k] += L[i]; cnt[k]++; }
  return { P, L, ref: ref.map((r, k) => r / (cnt[k] || 1)) };
}
function dyed(model, base, d, look, id) { return hcol[model + '|' + id] ||= (() => {
  const src = base.attributes.color.array, q = base.userData.q ||= parts(model, d, src), out = new Float32Array(src.length), gl = new Float32Array(q.P.length), C = [null, look.a, look.b, look.c, look.s].map(v => v && new T.Color(v));
  for (let i = 0; i < q.P.length; i++) { const k = q.P[i], c = C[k]; if (!c) { out[i * 3] = src[i * 3]; out[i * 3 + 1] = src[i * 3 + 1]; out[i * 3 + 2] = src[i * 3 + 2]; continue; } const f = Math.min(1.7, Math.max(.4, Math.sqrt(q.L[i] / (q.ref[k] || .1)))); out[i * 3] = c.r * f; out[i * 3 + 1] = c.g * f; out[i * 3 + 2] = c.b * f; gl[i] = (look.gl || '').includes(' abcs'[k]) ? 1 : k === 4 ? 0 : .001; }
  const g = new T.BufferGeometry(); g.setIndex(base.index); for (const k of ['position', 'normal', 'skinIndex', 'skinWeight']) g.setAttribute(k, base.attributes[k]); g.setAttribute('color', new T.BufferAttribute(out, 3)); g.setAttribute('gl', new T.BufferAttribute(gl, 1)); return g; })(); }
function dyeMat(look) { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: look.m ? .32 : .75, metalness: look.m || 0 }); if (!look.gl && !look.shift) return m; const sh = look.shift ? 1 : 0;
  m.onBeforeCompile = s => { s.uniforms.uHT = clock; s.uniforms.uSh = { value: sh }; s.vertexShader = 'attribute float gl;varying float vGl;varying float vHy;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGl=gl;vHy=position.y;'); s.fragmentShader = 'varying float vGl;varying float vHy;uniform float uHT,uSh;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif(uSh>.5&&vGl>0.){vec3 rb=.5+.5*cos(6.2832*(vHy*.35-uHT*.25+vec3(0.,.33,.67)));diffuseColor.rgb=mix(diffuseColor.rgb,rb*rb,.85);}').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vGl>.5)totalEmissiveRadiance+=diffuseColor.rgb*(1.15+.35*sin(uHT*2.5+vHy*3.));'); }; m.customProgramCacheKey = () => 'dye'; return m; }
// extra gear, built in the same space as the body and hung on a joint
const gearG = {};
function extra(k) { return gearG[k] ||= (() => { const L = [], put = (g, x, y, z, o = {}) => { if (o.s) g.scale(...o.s); if (o.rx) g.rotateX(o.rx); if (o.ry) g.rotateY(o.ry); if (o.rz) g.rotateZ(o.rz); g.translate(x, y, z); L.push(g.index ? g.toNonIndexed() : g); };
  if (k === 'crown') { put(new T.CylinderGeometry(.36, .32, .16, 12, 1, true), 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; put(new T.ConeGeometry(.09, .24, 4), Math.sin(a) * .35, .18, Math.cos(a) * .35); } }
  if (k === 'halo') put(new T.TorusGeometry(.42, .05, 8, 28), 0, .06, 0, { rx: Math.PI / 2 });
  if (k === 'antlers') for (const f of [1, -1]) { put(new T.CylinderGeometry(.045, .065, .62, 6), f * .5, .1, 0, { rz: -f * .7 }); put(new T.CylinderGeometry(.03, .05, .36, 6), f * .62, .4, .02, { rz: f * .35 }); put(new T.CylinderGeometry(.03, .045, .3, 6), f * .84, .4, 0, { rz: -f * .15 }); }
  if (k === 'wings') for (const f of [1, -1]) for (let i = 0; i < 5; i++) put(new T.SphereGeometry(.5, 8, 6), f * (.42 + i * .1), .3 - i * .17, -.42 - i * .015, { s: [1.05 - i * .14, .2, .07], rz: f * (.75 - i * .27) });
  if (k === 'shell') { put(new T.SphereGeometry(.5, 14, 10), 0, .02, -.3, { s: [1, 1.1, .62] }); for (const [x, y] of [[0, .05], [.24, .24], [-.24, .24], [.24, -.18], [-.24, -.18], [0, .42], [0, -.34]]) put(new T.IcosahedronGeometry(.13, 0), x, y, -.3 - .29 * Math.sqrt(Math.max(.05, 1 - (x * x + y * y) * 3.4)), { s: [1, 1, .5] }); }
  if (k === 'pack') { put(new T.CylinderGeometry(.3, .36, .62, 10), 0, .02, -.5, { s: [1, 1, .75] }); put(new T.TorusGeometry(.2, .07, 6, 12), 0, .34, -.5, { rx: Math.PI / 2 }); put(new T.SphereGeometry(.14, 8, 6), 0, .43, -.5); }
  if (k === 'tail') { for (let i = 0; i < 7; i++) { const z = -.28 - i * .15, y = -.02 - .16 * Math.sin(i * .5) + i * i * .012; put(new T.SphereGeometry(.23 - i * .026, 10, 8), 0, y, z, { s: [1, 1, 1.25] }); if (i < 6) put(new T.ConeGeometry(.055, .15, 4), 0, y + .24 - i * .026, z, { rx: -.3 }); } }
  let n = 0; for (const g of L) n += g.attributes.position.count; const p = new Float32Array(n * 3), q = new Float32Array(n * 3); let o = 0; for (const g of L) { p.set(g.attributes.position.array, o); q.set(g.attributes.normal.array, o); o += g.attributes.position.array.length; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3)); return g; })(); }
const HANG = { crown: ['head', 1], halo: ['head', 1], antlers: ['head', 1], wings: ['chest', 0], shell: ['chest', 0], pack: ['chest', 0], tail: ['hips', 0] };
export class Human extends Actor {
  constructor(model, height = 1.85, look = 'plain') {
    const d = cache[model]; const g = hgeo[model] ||= (() => { const g = new T.BufferGeometry(), R = d.R / 32767, F = T.Float32BufferAttribute; g.setAttribute('position', new F(Array.from(bytes(d.pos, Int16Array), v => v * R), 3)); g.setAttribute('normal', new F(Array.from(bytes(d.nor, Int8Array), v => v / 127), 3)); g.setAttribute('color', new F(Array.from(bytes(d.col, Uint8Array), v => (v / 255) ** 2), 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(Array.from(bytes(d.ji, Uint8Array)), 4)); g.setAttribute('skinWeight', new F(Array.from(bytes(d.jw, Uint8Array), v => v / 255), 4)); g.setIndex(Array.from(bytes(d.idx, Uint16Array))); return g; })();
    const Q = LOOKS[look]?.a ? LOOKS[look] : null;
    super(d, Q ? dyed(model, g, d, Q, look) : g, Q ? dyeMat(Q) : new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), height / 2.45); this.mesh.frustumCulled = false; this.look = look;
    // every character shares one rig, so clips come from the first one, matched by joint name
    const src = cache.barbarian, map = src.nodes.map(n => d.nodes.findIndex(m => m.n === n.n)); this.clips = d._h ||= Object.fromEntries(Object.entries(makeClips(src)).map(([n, c]) => [n, new T.AnimationClip(n, c.duration, c.tracks.map(t => { const k = t.name.indexOf('.'), i = map[+t.name.slice(1, k)]; if (i < 0) return null; const q = t.clone(); q.name = 'n' + i + t.name.slice(k); return q; }).filter(Boolean))]));
    this.hand = this.node('handslot.r'); if (Q?.x) this.wear(d, g, Q); this.play('Idle');
  }
  wear(d, g, Q) { const top = d._top ||= (() => { const p = g.attributes.position; let y = 0; for (let i = 0; i < p.count; i++) y = Math.max(y, p.getY(i)); return y; })(); this.xm = new T.MeshStandardMaterial({ color: Q.xc, roughness: Q.m ? .3 : .65, metalness: Q.m || 0, side: T.DoubleSide, flatShading: true }); this.spins = [];
    for (const k of Q.x) { const [j, up] = HANG[k], b = d.bones.findIndex(n => d.nodes[n].n === j); if (b < 0) continue; const m = new T.Mesh(extra(k), this.xm); if (up && k !== 'antlers') { this.xm.emissive.set(Q.xc).multiplyScalar(.35); } m.castShadow = true; const inv = new T.Matrix4().fromArray(d.inv[b]), at = inv.clone().invert(), e = at.elements, y = k === 'antlers' ? Math.min(top, 2.25) - .12 : up ? top + (k === 'crown' ? .02 : .16) : e[13] + (j === 'chest' ? .12 : 0); const h = new T.Group(); h.matrixAutoUpdate = false; h.matrix.copy(inv).multiply(new T.Matrix4().makeTranslation(0, y, 0)); h.add(m); this.node(j).add(h); if (up && k !== 'antlers') this.spins.push(m); } }
  update(dt) { this.mixer.update(dt); if (this.spins) for (const m of this.spins) m.rotation.y += dt * .9; }
  dispose() { this.mesh.material.dispose(); this.mesh.skeleton.dispose(); this.xm?.dispose(); }
}
export function propMesh(k) { const d = cache[k], g = new T.BufferGeometry(); for (const [a, b] of [['position', 'pos'], ['normal', 'nor'], ['color', 'col']]) g.setAttribute(a, new T.Float32BufferAttribute(d[b], 3)); const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .6 })); m.castShadow = true; return m; }
