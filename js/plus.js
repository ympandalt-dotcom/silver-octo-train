// Fangtide PLUS. Polar takes the payment and gives the buyer a membership key; the game checks that key with Polar.
// The perks live in each player's own save, so this keeps honest players honest. It cannot stop someone who edits their save.
import { S, G, coins, save, today } from './game.js';
const C = window.FANGTIDE_CONFIG.plus || {}, DAY = 864e5, MONTH = 30 * DAY, GRACE = 7 * DAY;
export const EVERY = 600, DRIP = 100, BONUS = 10000, MAKE = 1000;
export const open = () => !!(C.organizationId && (C.monthly?.link || C.annual?.link)), here = () => !window.claude?.use, conf = C;
export const active = () => !!(C.organizationId && S.plus?.key && S.plus.ok && Math.abs(Date.now() - S.plus.checked) < DAY + GRACE);
export const freeSkin = () => active() && S.plusFree !== today(), useFree = () => { S.plusFree = today(); };
// asks Polar about a key: {ok} or {ok: false, why}. Throws only when Polar cannot be reached.
export async function check(key) {
  const r = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, organization_id: C.organizationId, ...(C.benefitId ? { benefit_id: C.benefitId } : {}) }) });
  if (r.status >= 500 || r.status === 429) throw new Error('busy'); const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.status) return { ok: false, why: 'That key does not work. It may be mistyped, or the membership may have ended.' };
  if (j.status !== 'granted' || j.expires_at && new Date(j.expires_at).getTime() <= Date.now()) return { ok: false, why: 'That membership has ended.' };
  return { ok: true, ends: j.expires_at || '' };
}
export async function activate(raw) { const key = String(raw).trim(); if (!C.organizationId) throw new Error('PLUS is not open yet.'); if (!/^[A-Za-z0-9_-]{8,120}$/.test(key)) throw new Error('Paste the whole key.'); let r; try { r = await check(key); } catch { throw new Error('Could not reach the payment service. Check your connection and try again.'); } if (!r.ok) throw new Error(r.why); S.plus = { key, ok: 1, ends: r.ends, checked: Date.now() }; S.touched = 1; bonus(); save(); }
export async function refresh() { const p = S.plus; if (!p?.key || !C.organizationId || !here() || Date.now() - p.checked < DAY && p.checked <= Date.now()) return; try { const r = await check(p.key); if (S.plus !== p) return; p.ok = r.ok ? 1 : 0; if (r.ok) { p.ends = r.ends; } p.checked = Date.now(); save(); if (!r.ok) G.ui.toast('Your PLUS membership has ended. You keep everything you got.', 'crown', 6000); } catch {} }
export const remove = () => { S.plus = null; save(); };
function bonus() { if (!active() || Date.now() < (S.plusNext || 0)) return; S.plusNext = Date.now() + MONTH; coins(BONUS, true, 'plus'); G.ui.toast(`PLUS monthly bonus: ${BONUS.toLocaleString('en')} coins`, 'crown', 5000); save(); }
let ck = 0; export function tick(dt) { if (!active()) return; S.plusT = (S.plusT || 0) + dt; if (S.plusT >= EVERY) { S.plusT -= EVERY; coins(DRIP, false, 'plus'); save(); } if ((ck -= dt) < 0) { ck = 30; bonus(); refresh(); } }
