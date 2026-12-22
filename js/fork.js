// Copy guard: the official game only starts on the owner's own sites (js/config.js > allowedHosts).
// This stops casual re-uploads. It is not a lock: browsers download the code, so a determined person
// could remove it. LICENSE is what gives you the legal right to have a copied site taken down.
(() => {
  const c = window.FANGTIDE_CONFIG, h = location.hostname.toLowerCase();
  const preview = /(^|\.)(claude\.ai|claude\.com|claudeusercontent\.com|anthropic\.com)$/.test(h) || !!window.claude;
  const reupload = /\.(github\.io|gitlab\.io|netlify\.app|vercel\.app|pages\.dev|itch\.io|itch\.zone|web\.app|surge\.sh|glitch\.me|replit\.app)$/.test(h);
  // a private address means the game is being served by lan-server.js on this network
  window.FANGTIDE_LAN = location.protocol === 'http:' && (/^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(h) || /\.local$/.test(h));
  window.FANGTIDE_OK = window.FANGTIDE_LAN || c.allowedHosts.includes(h) || preview || !reupload && window.self !== window.top;
  if (window.FANGTIDE_OK) return;
  addEventListener('DOMContentLoaded', () => {
    document.body.replaceChildren(Object.assign(document.createElement('div'), { className: 'blocked', textContent: 'This is an unofficial copy of Fangtide, so it will not start here.' }));
    const a = Object.assign(document.createElement('a'), { href: 'https://github.com/' + c.owner, textContent: 'Go to the official game' }); document.querySelector('.blocked').append(a);
  });
})();
