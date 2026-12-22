// Play Fangtide with people on the same Wi-Fi or cable network, with no internet needed.
// 1. Install Node.js on one computer.  2. In this folder run:  node lan-server.js
// 3. Everyone opens the address it prints, then Friends > Join the LAN game.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const PORT = +process.argv[2] || 8080, ROOT = __dirname, MAX_PLAYERS = 16, MAX_MSG = 64 * 1024;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const stop = (code, text) => { res.writeHead(code, { 'Content-Type': 'text/plain' }); res.end(text); };
  let p; try { p = decodeURIComponent(req.url.split('?')[0]); } catch { return stop(400, 'Bad address'); }
  if (p === '/lan.json') { res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); return res.end('{"fangtide":1}'); }
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(ROOT, p)), type = TYPES[path.extname(file)];
  if (!file.startsWith(ROOT + path.sep) || !type || p.split('/').some(s => s.startsWith('.'))) return stop(404, 'Not found');
  fs.readFile(file, (e, data) => { if (e) return stop(404, 'Not found'); res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(data); });
});
// ---- a small WebSocket relay: whatever one player sends goes to everyone else in the room
const rooms = new Map();
const frame = (data, op = 1) => { const b = Buffer.from(data), n = b.length, h = n < 126 ? Buffer.from([128 | op, n]) : n < 65536 ? Buffer.from([128 | op, 126, n >> 8, n & 255]) : null; return h && Buffer.concat([h, b]); };
server.on('upgrade', (req, sock) => {
  const url = new URL(req.url, 'http://lan'), key = req.headers['sec-websocket-key'], origin = req.headers.origin;
  if (url.pathname !== '/lan' || !key || origin && new URL(origin).host !== req.headers.host) return sock.destroy();
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64') + '\r\n\r\n');
  const name = (url.searchParams.get('room') || 'lan').replace(/[^a-z]/g, '').slice(0, 5) || 'lan', room = rooms.get(name) || rooms.set(name, new Map()).get(name), id = 'l' + crypto.randomBytes(4).toString('hex');
  const send = (s, o) => { const f = frame(JSON.stringify(o)); if (f && s.writable && s.writableLength < 1e6) s.write(f); }, all = o => { for (const [k, s] of room) if (k !== id) send(s, o); };
  sock.on('error', () => {}); if (room.size >= MAX_PLAYERS) { send(sock, { k: 'full' }); return sock.end(); }
  room.set(id, sock); sock.setNoDelay(true); send(sock, { k: 'id', id }); console.log(`Player joined (${room.size} in the ${name} room)`);
  let buf = Buffer.alloc(0), parts = [], size = 0, win = 0, n = 0, alive = true;
  const ping = setInterval(() => { if (!alive) return sock.destroy(); alive = false; sock.write(frame('', 9)); }, 20000);
  sock.on('close', () => { clearInterval(ping); if (!room.delete(id)) return; all({ k: 'x', f: id }); if (!room.size) rooms.delete(name); console.log('Player left'); });
  sock.on('data', d => {
    alive = true; buf = Buffer.concat([buf, d]);
    for (;;) {
      if (buf.length < 2) return; const op = buf[0] & 15, fin = buf[0] & 128, masked = buf[1] & 128; let len = buf[1] & 127, at = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); at = 4; } else if (len === 127) return sock.destroy();
      if (!masked || size + len > MAX_MSG) return sock.destroy(); if (buf.length < at + 4 + len) return;
      const mask = buf.subarray(at, at + 4), body = Buffer.from(buf.subarray(at + 4, at + 4 + len)); for (let i = 0; i < len; i++) body[i] ^= mask[i & 3]; buf = buf.subarray(at + 4 + len);
      if (op === 8) return sock.end(frame('', 8)); if (op === 9) { sock.write(frame(body.subarray(0, 125), 10)); continue; } if (op === 10) continue;
      parts.push(body); size += len; if (!fin) continue; const text = Buffer.concat(parts).toString(); parts = []; size = 0;
      const now = Date.now(); if (now - win > 1000) { win = now; n = 0; } if (++n > 90) continue;
      let m; try { m = JSON.parse(text); } catch { continue; } if (m && (m.k === 's' || m.k === 'e')) all({ k: m.k, f: id, d: m.d });
    }
  });
});
server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is busy. Try: node lan-server.js ${PORT + 1}` : e.message); process.exit(1); });
server.listen(PORT, '0.0.0.0', () => { console.log('Fangtide LAN server is running. Open one of these on any device on your network:\n'); for (const L of Object.values(os.networkInterfaces())) for (const a of L) if (a.family === 'IPv4' && !a.internal) console.log(`   http://${a.address}:${PORT}`); console.log(`   http://localhost:${PORT}  (this computer)\n\nKeep this window open while you play. Ctrl+C stops it.`); });
