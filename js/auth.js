// Sign in with Apple. It runs only when js/config.js holds the owner's Apple Services ID.
// Signing in gives each Apple account its own save on this device. Syncing between devices needs a server.
const A = window.FANGTIDE_CONFIG.apple; export const ready = () => !!(A.clientId && A.redirectURI);
let user = null; try { user = JSON.parse(localStorage.getItem('fangtide.user') || 'null'); } catch {}
export const current = () => user; export const saveKey = () => 'fangtide.save' + (user ? '.' + user.id : '');
const load = () => new Promise((ok, no) => { if (window.AppleID) return ok(); const s = document.createElement('script'); s.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js'; s.onload = ok; s.onerror = () => no(new Error('Apple sign-in could not load here.')); document.head.append(s); });
export async function signIn() {
  if (!ready()) throw new Error('setup'); await load(); const nonce = crypto.randomUUID();
  AppleID.auth.init({ clientId: A.clientId, scope: 'name', redirectURI: A.redirectURI, state: crypto.randomUUID(), nonce, usePopup: true });
  const r = await AppleID.auth.signIn(), p = JSON.parse(atob(r.authorization.id_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  if (p.nonce !== nonce || p.aud !== A.clientId || p.iss !== 'https://appleid.apple.com' || p.exp * 1000 < Date.now()) throw new Error('Apple returned a sign-in that does not match this game.');
  user = { id: p.sub, name: r.user?.name?.firstName || user?.name || 'Survivor' }; try { localStorage.setItem('fangtide.user', JSON.stringify(user)); } catch {} return user;
}
export function signOut() { user = null; try { localStorage.removeItem('fangtide.user'); } catch {} }
