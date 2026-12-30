// 바코드 씨 서버. 한 프로그램이 게임(웹)·상품 조회·랭킹을 모두 맡는다.
import http from 'node:http'; import zlib from 'node:zlib'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { Store } from './store.js'; import { Products } from './products.js'; import { Ranking } from './rank.js'; import { valid, normalize } from './rare.js'; import { Auth, goodSave } from './auth.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url)), WEB = unpackWeb(), PUB = path.resolve(process.env.PUBLIC_DIR || path.join(WEB, 'public')), SITE = path.join(WEB, 'site'), PORT = +process.env.PORT || 3000, ADMIN = process.env.ADMIN_KEY || '';
// 화면 파일은 web.pack 하나에 들어 있다. 폴더째 올리지 않아도 되도록 켤 때 임시 폴더에 푼다.
function unpackWeb() {
  let b; try { b = fs.readFileSync(path.join(ROOT, 'web.pack')); } catch { return ROOT; } const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bsea-web-')), n = b.readUInt32LE(0);
  for (const [name, at, len] of JSON.parse(b.toString('utf8', 4, 4 + n))) { const f = path.join(dir, name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b.subarray(4 + n + at, 4 + n + at + len)); } return dir;
}
const store = new Store(process.env.DATA_DIR || path.join(ROOT, 'data')), products = new Products(store, (process.env.KFDA_KEY || '').trim()), ranking = new Ranking(store, JSON.parse(fs.readFileSync(path.join(ROOT, 'species.json'), 'utf8')));

const GOOGLE = (process.env.GOOGLE_CLIENT_ID || '').trim(), auth = new Auth(store, GOOGLE);

// ── 포장 그림 묶음: 파일 469개를 두 개로 묶어 두어 GitHub에 올리기 쉽다 ──
const labels = new Map(); for (const f of ['labels1.pack', 'labels2.pack']) {
  let b; try { b = fs.readFileSync(path.join(ROOT, f)); } catch { continue; } const n = b.readUInt32LE(0), idx = JSON.parse(b.toString('utf8', 4, 4 + n)); for (const [name, at, len] of idx) labels.set(name, b.subarray(4 + n + at, 4 + n + at + len));
}

const TYPES = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', wasm: 'application/wasm', data: 'application/octet-stream', symbols: 'application/octet-stream', png: 'image/png', mp3: 'audio/mpeg', jpg: 'image/jpeg', svg: 'image/svg+xml', ico: 'image/x-icon', woff2: 'font/woff2', apk: 'application/vnd.android.package-archive', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8' };
const BASIC = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(self), microphone=(), geolocation=()' };
const send = (res, status, type, body, head = {}) => { res.writeHead(status, { ...BASIC, 'Content-Type': type, 'Content-Length': Buffer.byteLength(body), ...head }); res.end(res.req.method === 'HEAD' ? undefined : body); };
const json = (res, status, o, head = {}) => send(res, status, TYPES.json, JSON.stringify(o), { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*', ...head });

// ── 너무 잦은 요청 막기 ──
const hits = new Map(); setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.end < now) hits.delete(k); }, 60000).unref();
const ip = req => String(req.headers['cf-connecting-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket.remoteAddress).trim();
const over = (req, what, max) => { const k = what + ip(req), now = Date.now(); let v = hits.get(k); if (!v || v.end < now) hits.set(k, v = { n: 0, end: now + 60000 }); return ++v.n > max; };
const body = (req, max = 4096, raw = false) => new Promise((ok, no) => { let n = 0; const a = []; req.on('data', c => { n += c.length; if (n > max) { no(new Error('너무 큰 요청')); req.destroy(); } else a.push(c); }); req.on('end', () => ok(raw ? Buffer.concat(a) : Buffer.concat(a).toString('utf8'))); req.on('error', no); });
const same = (a, b) => { const h = s => crypto.createHash('sha256').update(String(s)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };

async function api(req, res, url) {
  const p = url.pathname, m = req.method;
  if (m === 'OPTIONS') { res.writeHead(204, { ...BASIC, 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, DELETE', 'Access-Control-Allow-Headers': 'content-type, x-admin-key', 'Access-Control-Max-Age': '86400' }); return res.end(); }
  if (p === '/api/health') return json(res, 200, { ok: true, store: store.mode, ready: store.ready, permanent: store.mode === 'mongodb', game: hasGame(), ranking: store.rank.size });
  if (p.startsWith('/api/product/') && m === 'GET') {
    const code = p.slice(13); if (!valid(code)) return json(res, 400, { found: false, error: '바코드 번호가 올바르지 않아요' }); if (over(req, 'p', 40)) return json(res, 429, { found: false, error: '조금 천천히 해 주세요' }); return json(res, 200, await products.find(normalize(code)));
  }
  if (p === '/api/rank' && m === 'GET') { if (over(req, 'g', 120)) return json(res, 429, { error: '조금 천천히 해 주세요' }); if (!store.ready) return json(res, 503, { error: '저장소에 연결하는 중이에요' }); const q = url.searchParams; return json(res, 200, ranking.list(q.get('kind') || 'size', q.get('period') || 'all', q.get('player') || '')); }
  if (p === '/api/rank' && m === 'POST') { if (over(req, 'r', 60)) return json(res, 429, { ok: false, wait: true, error: '조금 천천히 등록해 주세요' }); let b; try { b = JSON.parse(await body(req)); } catch { if (!res.destroyed) json(res, 400, { ok: false, error: '잘못된 요청이에요' }); return; } const r = await ranking.add(b); return json(res, r.status, r.body); }
  if (p === '/api/photo' && m === 'PUT') { if (over(req, 'f', 60)) return json(res, 429, { ok: false }); if (!store.ready) return json(res, 503, { ok: false }); let b; try { b = await body(req, 300000, true); } catch { return; } const r = await ranking.photo(req.headers['x-player'], url.searchParams.get('code') || '', b); return json(res, r.status, r.body); }
  if (p.startsWith('/api/photo/') && m === 'GET') { const id = p.slice(11); if (over(req, 'h', 300)) return json(res, 429, {}); if (!store.ready) return json(res, 503, {}); const b = /^[0-9a-f]{20}$/.test(id) ? await store.getPhoto(id) : null; return b ? send(res, 200, TYPES.jpg, b, { 'Cache-Control': 'public, max-age=120', 'Content-Security-Policy': "default-src 'none'" }) : json(res, 404, {}); }
  if (p === '/api/nick' && m === 'POST') { if (over(req, 'n', 10)) return json(res, 429, { ok: false, error: '조금 천천히 바꿔 주세요' }); let b; try { b = JSON.parse(await body(req)); } catch { if (!res.destroyed) json(res, 400, { ok: false, error: '잘못된 요청이에요' }); return; } const r = await ranking.rename(b); return json(res, r.status, r.body); }
  if (['/api/me', '/api/login', '/api/logout', '/api/save'].includes(p)) return account(req, res, p, m);
  if (p.startsWith('/api/rank/') && m === 'DELETE') { if (over(req, 'a', 20)) return json(res, 429, { ok: false, error: '잠시 뒤 다시 해 주세요' }); if (!ADMIN || !same(req.headers['x-admin-key'] || '', ADMIN)) return json(res, 403, { ok: false, error: '운영자 비밀번호가 달라요' }); return json(res, 200, { ok: await ranking.remove(p.slice(10)) }); }
  json(res, 404, { error: '없는 주소예요' });
}

// ── 계정 ── 다른 사이트에서 몰래 보내는 요청은 받지 않는다(같은 주소에서 온 JSON만).
async function account(req, res, p, m) {
  const own = (s, o, h = {}) => send(res, s, TYPES.json, JSON.stringify(o), { 'Cache-Control': 'no-store', ...h }); if (m !== 'GET') { const o = req.headers.origin; let host = ''; try { host = new URL(o).host; } catch { } if (!o || host !== (req.headers['x-forwarded-host'] || req.headers.host) || !/^application\/json/.test(req.headers['content-type'] || '')) return own(403, { error: '허용되지 않은 요청이에요' }); }
  if (over(req, 'u', 90)) return own(429, { error: '조금 천천히 해 주세요' }); if (!store.ready) return own(503, { error: '저장소에 연결하는 중이에요' });
  if (p === '/api/logout' && m === 'POST') return own(200, { ok: true }, { 'Set-Cookie': 'bsea=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' });
  if (p === '/api/login' && m === 'POST') {
    if (!GOOGLE) return own(400, { error: '구글 로그인이 켜져 있지 않아요' }); let b; try { b = JSON.parse(await body(req, 8192)); } catch { return res.destroyed ? undefined : own(400, { error: '잘못된 요청이에요' }); }
    let uid; try { uid = await auth.verify(b.credential); } catch (e) { console.error('[로그인]', e.message); return own(502, { error: '구글에 확인하지 못했어요. 잠시 뒤 다시 해 주세요.' }); } if (!uid) return own(401, { error: '로그인을 확인하지 못했어요. 다시 해 주세요.' }); const u = await store.getUser(uid); return own(200, { user: uid.slice(0, 12), rev: u?.rev || 0, save: u?.save || null }, { 'Set-Cookie': await auth.cookie(uid, req) });
  }
  const uid = await auth.user(req); if (p === '/api/me' && m === 'GET') { const u = uid && await store.getUser(uid); return own(200, { google: GOOGLE, user: uid ? uid.slice(0, 12) : null, rev: u?.rev || 0, save: u?.save || null }); }
  if (p === '/api/save' && m === 'PUT') {
    if (!uid) return own(401, { error: '로그인이 필요해요' }); let b; try { b = JSON.parse(await body(req, 2e6)); } catch { return res.destroyed ? undefined : own(400, { error: '잘못된 요청이에요' }); } if (!Number.isInteger(b?.rev) || b.rev < 0 || !goodSave(b.save)) return own(400, { error: '저장할 수 없는 기록이에요' });
    if (await store.saveUser(uid, b.rev, b.save)) return own(200, { rev: b.rev + 1 }); const u = await store.getUser(uid); return own(409, { rev: u?.rev || 0, save: u?.save || null });
  } own(405, { error: '지원하지 않는 요청' });
}

const hasGame = () => fs.existsSync(path.join(PUB, 'index.html'));
// 게임 파일은 압축해서 보내고, 압축한 것은 기억해 둔다
const packs = new Map();
function packed(f, tag, kind) {
  const k = kind + f + tag; let p = packs.get(k); if (!p) { if (packs.size > 60) packs.clear(); p = fs.promises.readFile(f).then(b => new Promise((ok, no) => { const cb = (e, r) => e ? no(e) : ok([kind, r]); if (kind === 'br') zlib.brotliCompress(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } }, cb); else zlib.gzip(b, { level: 8 }, cb); })); p.catch(() => packs.delete(k)); packs.set(k, p); } return p;
}
/** 유니티 웹 빌드의 .br/.gz 파일은 압축 종류를 알려 줘야 브라우저가 연다. */
function file(req, res, base, rel) {
  let f; try { f = path.resolve(base, '.' + path.posix.normalize('/' + decodeURIComponent(rel))); } catch { return false; } if (f !== base && !f.startsWith(base + path.sep) || path.basename(f).startsWith('.')) return false; let st; try { st = fs.statSync(f); } catch { return false; } if (!st.isFile()) return false;
  const h = { ...BASIC }; let n = path.basename(f), enc = n.endsWith('.br') ? 'br' : n.endsWith('.gz') ? 'gzip' : null; if (enc) { n = n.slice(0, -3); h['Content-Encoding'] = enc; } const ext = n.split('.').pop().toLowerCase(); h['Content-Type'] = TYPES[ext] || 'application/octet-stream'; if (ext === 'apk') h['Content-Disposition'] = 'attachment; filename="BarcodeSea.apk"';
  const tag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`; h.ETag = tag; h['Cache-Control'] = /^[0-9a-f]{32}\./.test(n) ? 'public, max-age=31536000, immutable' : ext === 'woff2' || ext === 'png' ? 'public, max-age=86400' : 'no-cache';
  const small = !enc && ['js', 'wasm', 'html', 'css', 'json', 'svg'].includes(ext) && /\bgzip\b|\bbr\b/.exec(String(req.headers['accept-encoding'] || '')); if (small) h.Vary = 'Accept-Encoding';
  if (req.headers['if-none-match'] === tag) { res.writeHead(304, h); res.end(); return true; } if (small) { packed(f, tag, /\bbr\b/.test(req.headers['accept-encoding']) ? 'br' : 'gzip').then(([k, b]) => { h['Content-Encoding'] = k; h['Content-Length'] = b.length; res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : b); }).catch(() => res.destroy()); return true; }
  h['Content-Length'] = st.size; res.writeHead(200, h); if (req.method === 'HEAD') res.end(); else fs.createReadStream(f).on('error', () => res.destroy()).pipe(res); return true;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x'), p = url.pathname; if (p.startsWith('/api/')) return await api(req, res, url); if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, TYPES.txt, '지원하지 않는 요청');
    const lb = /^\/StreamingAssets\/labels\/(f\d{3}\.jpg)$/.exec(p); if (lb && labels.has(lb[1])) return send(res, 200, TYPES.jpg, labels.get(lb[1]), { 'Cache-Control': 'public, max-age=604800', 'Access-Control-Allow-Origin': '*' });
    if (p === '/') { if (hasGame() ? file(req, res, PUB, 'index.html') : file(req, res, SITE, 'index.html')) return; }
    if (p === '/ranking' || p === '/ranking/') { if (file(req, res, SITE, 'index.html')) return; } if (p.startsWith('/site/') && file(req, res, SITE, p.slice(6))) return; if (file(req, res, PUB, p)) return;
    if (p === '/' || p === '/ranking') return send(res, 500, TYPES.html, '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>파일이 빠졌어요</title><p style="font:18px sans-serif;padding:40px;line-height:1.6">서버는 켜졌는데 게임 화면 파일이 없어요.<br>GitHub 저장소에 <b>web.pack</b> 파일을 올려 주세요.</p>');
    send(res, 404, TYPES.html, '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>없는 주소</title><p style="font:18px sans-serif;padding:40px">없는 주소예요. <a href="/">바코드 씨로 가기</a></p>');
  } catch (e) { console.error('[오류]', e); if (!res.headersSent) json(res, 500, { error: '서버 오류' }); else res.destroy(); }
});
server.listen(PORT, '0.0.0.0', () => console.log(`[바코드 씨] http://localhost:${PORT} · 게임 ${hasGame() ? '있음' : '아직 없음(안내 화면 표시)'} · 포장 그림 ${labels.size}장`));
store.open((process.env.MONGODB_URI || '').trim()).then(() => { if (store.mode === 'file' && process.env.RENDER) console.warn('[저장소] MONGODB_URI가 없어서 서버가 재시작되면 랭킹이 사라집니다.'); });
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { store.flush(); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); });
