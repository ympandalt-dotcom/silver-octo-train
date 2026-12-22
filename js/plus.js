// Fangtide PLUS. Gumroad takes the payment and emails the buyer a membership key; the game checks that key with Gumroad.
// The perks live in each player's own save, so this keeps honest players honest. It cannot stop someone who edits their save.
import { S, G, coins, save, today } from './game.js';
const C = window.FANGTIDE_CONFIG.plus || {}, DAY = 864e5, MONTH = 30 * DAY, GRACE = 7 * DAY;
export const EVERY = 600, DRIP = 100, BONUS = 10000, MAKE = 1000;
export const open = () => !!(C.productId && (C.monthly?.link || C.annual?.link)), here = () => !window.claude?.use, conf = C;
export const active = () => !!(C.productId && S.plus?.key && S.plus.ok && Math.abs(Date.now() - S.plus.checked) < DAY + GRACE);
export const freeSkin = () => active() && S.plusFree !== today(), useFree = () => { S.plusFree = today(); };
const over = d => d && new Date(d).getTime() <= Date.now();
// asks Gumroad about a key: {ok, plan} or {ok: false, why}. Throws only when Gumroad cannot be reached.
export async function check(key, first) {
  const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body: new URLSearchParams({ product_id: C.productId, license_key: key, increment_uses_count: first ? 'true' : 'false' }) });
  if (r.status >= 500 || r.status === 429) throw new Error('busy'); const j = await r.json().catch(() => ({})), p = j.purchase;
  if (!j.success || !p) return { ok: false, why: 'That key does not work. Check it against the one in your receipt email.' };
  if (p.refunded || p.chargebacked || p.disputed && !p.dispute_won) return { ok: false, why: 'That purchase was refunded.' };
  if (over(p.subscription_ended_at) || over(p.subscription_cancelled_at) || over(p.subscription_failed_at)) return { ok: false, why: 'That membership has ended.' };
  if (first && j.uses > (C.maxDevices || 5)) return { ok: false, why: 'That key is already on too many devices.' };
  return { ok: true, plan: /year|annual/i.test(p.recurrence || '') ? 'annual' : 'monthly', ends: p.subscription_cancelled_at || '' };
}
export async function activate(raw) { const key = String(raw).trim().toUpperCase(); if (!C.productId) throw new Error('PLUS is not open yet.'); if (!/^[A-Z0-9-]{8,64}$/.test(key)) throw new Error('Paste the whole key from your receipt email.'); const again = S.plus?.key === key; let r; try { r = await check(key, !again); } catch { throw new Error('Could not reach the payment service. Check your connection and try again.'); } if (!r.ok) throw new Error(r.why); S.plus = { key, ok: 1, plan: r.plan, ends: r.ends, checked: Date.now() }; S.touched = 1; bonus(); save(); }
export async function refresh() { const p = S.plus; if (!p?.key || !C.productId || !here() || Date.now() - p.checked < DAY && p.checked <= Date.now()) return; try { const r = await check(p.key); if (S.plus !== p) return; p.ok = r.ok ? 1 : 0; if (r.ok) { p.plan = r.plan; p.ends = r.ends; } p.checked = Date.now(); save(); if (!r.ok) G.ui.toast('Your PLUS membership has ended. You keep everything you got.', 'crown', 6000); } catch {} }
export const remove = () => { S.plus = null; save(); };
function bonus() { if (!active() || Date.now() < (S.plusNext || 0)) return; S.plusNext = Date.now() + MONTH; coins(BONUS, true, 'plus'); G.ui.toast(`PLUS monthly bonus: ${BONUS.toLocaleString('en')} coins`, 'crown', 5000); save(); }
let ck = 0; export function tick(dt) { if (!active()) return; S.plusT = (S.plusT || 0) + dt; if (S.plusT >= EVERY) { S.plusT -= EVERY; coins(DRIP, false, 'plus'); save(); } if ((ck -= dt) < 0) { ck = 30; bonus(); refresh(); } }
