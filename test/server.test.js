// npm test 로 실행. 임시 폴더와 빈 포트를 쓰므로 실제 기록은 건드리지 않는다.
import test from 'node:test'; import assert from 'node:assert/strict'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url'; import { valid, grade } from '../rare.js';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url))), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bsea-')), pub = path.join(tmp, 'pub'), PORT = 38000 + process.pid % 2000, U = 'http://127.0.0.1:' + PORT; let ch;
const start = (env = {}) => new Promise((ok, no) => { ch = spawn(process.execPath, ['server.js'], { cwd: ROOT, env: { ...process.env, PORT, DATA_DIR: path.join(tmp, 'd'), PUBLIC_DIR: pub, ADMIN_KEY: 'secret', ...env } }); let s = ''; const f = d => { s += d; if (process.env.SHOW) process.stdout.write(d); if (s.includes('[저장소]') && s.includes('· 랭킹') && s.includes('http://')) ok(); }; ch.stdout.on('data', f); ch.stderr.on('data', f); ch.on('exit', c => no(new Error('종료 ' + c + s))); });
const stop = () => new Promise(ok => { ch.removeAllListeners('exit'); ch.on('exit', ok); ch.kill('SIGTERM'); });
let ipn = 1; const post = (b, ip = '10.0.0.' + ipn++) => fetch(U + '/api/rank', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': ip }, body: typeof b === 'string' ? b : JSON.stringify(b) }).then(async r => ({ s: r.status, ...await r.json() })); const get = p => fetch(U + p).then(r => r.json());
const L = .749, base = { player: 'player_aaaaaaaaaaaa', nick: '바다왕', code: '8801043014809', species: '콜라톡참치', product: '콜라 <b>355ml</b>', fish: '아무거나', length: L, weight: 11.5 * L ** 3, perfect: true, unique: 0, manual: false };

test('서버 전체 흐름', async () => {
  fs.mkdirSync(pub, { recursive: true }); await start();
  let h = await get('/api/health'); assert.equal(h.ok, true); assert.equal(h.game, false); assert.match(await (await fetch(U + '/')).text(), /바코드 씨/);
  let r = await post(base); assert.deepEqual([r.s, r.ok, r.rank, r.total], [200, true, 1, 1]);
  r = await post({ ...base, player: 'player_bbbbbbbbbbbb', nick: '큰손', length: .8, weight: 11.5 * .512 }); assert.equal(r.rank, 1);
  const u = '8804994928928'; assert.equal(grade(u), 3); r = await post({ ...base, code: u, unique: 3, length: 1.2, weight: 11.5 * 1.728 }); assert.equal(r.rank, 1); assert.equal(r.total, 3);
  let l = await get('/api/rank?kind=size&period=all&player=' + base.player); assert.equal(l.rows.length, 3); assert.equal(l.me.rank, 1); assert.equal(l.rows[0].fish, '널(NULL) 콜라톡참치'); assert.equal(l.rows[2].product, '콜라 b355ml/b'); assert.ok(!JSON.stringify(l).includes(base.player), '플레이어 비밀번호 역할의 ID가 새면 안 된다');
  l = await get('/api/rank?kind=unique&period=week&player=none'); assert.equal(l.rows.length, 1); assert.equal(l.me, null);
  for (const [why, b] of Object.entries({ 검사숫자: { code: '8801043014808' }, 큰크기: { length: 99, weight: 11.5 * 99 ** 3 }, 무게: { weight: 500 }, 가짜유니크: { unique: 2 }, 모르는종: { species: '__proto__' }, 짧은이름: { nick: ' \u200b a' }, 욕: { nick: '운 영 자' }, 아이디: { player: 'x' }, 문자크기: { length: '1' }, 널: { length: null } })) { const x = await post({ ...base, ...b }); assert.equal(x.s, 400, why); assert.ok(x.error, why); }
  assert.equal((await post('{깨진')).s, 400); assert.equal((await post('[]')).s, 400); assert.equal((await post('null')).s, 400);
  const same = await post({ ...base, nick: '새이름' }); assert.equal(same.total, 3); assert.ok((await get('/api/rank')).rows.some(x => x.nick === '새이름'));
  let last; for (let i = 0; i < 14; i++) last = await post(base, '99.9.9.9'); assert.equal(last.s, 429);
  assert.equal((await fetch(U + '/api/product/123')).status, 400);
  const j = await fetch(U + '/StreamingAssets/labels/f000.jpg'); assert.equal(j.headers.get('content-type'), 'image/jpeg'); assert.ok((await j.arrayBuffer()).byteLength > 5000); assert.equal((await fetch(U + '/StreamingAssets/labels/f468.jpg')).status, 200);
  for (const p of ['/../server.js', '/%2e%2e/server.js', '/..%2fserver.js', '/site/../server.js', '/site/%2e%2e%2fstore.js', '/.git/config', '/%00']) { const x = await fetch(U + p); assert.equal(x.status, 404, p); }
  // 유니티 웹 빌드 흉내
  const n = 'a'.repeat(32); fs.mkdirSync(path.join(pub, 'Build')); fs.writeFileSync(path.join(pub, 'index.html'), '<title>게임</title>'); fs.writeFileSync(path.join(pub, 'Build', n + '.wasm.br'), zlib.brotliCompressSync(Buffer.from('wasm!'))); fs.writeFileSync(path.join(pub, 'Build', n + '.js.gz'), zlib.gzipSync('js!'));
  let w = await fetch(U + `/Build/${n}.wasm.br`); assert.equal(w.headers.get('content-type'), 'application/wasm'); assert.equal(await w.text(), 'wasm!'); assert.match(w.headers.get('cache-control'), /immutable/); w = await fetch(U + `/Build/${n}.js.gz`); assert.match(w.headers.get('content-type'), /javascript/); assert.equal(await w.text(), 'js!');
  assert.match(await (await fetch(U + '/')).text(), /게임/); assert.match(await (await fetch(U + '/ranking')).text(), /랭킹/); assert.equal((await get('/api/health')).game, true);
  // 재시작해도 남는지
  await stop(); await start(); l = await get('/api/rank'); assert.equal(l.total, 3);
  const id = l.rows[0].id, del = k => fetch(U + '/api/rank/' + id, { method: 'DELETE', headers: { 'x-admin-key': k } }); assert.equal((await del('wrong')).status, 403); assert.equal((await (await del('secret')).json()).ok, true); assert.equal((await get('/api/rank')).total, 2); await stop();
  await start({ ADMIN_KEY: '' }); assert.equal((await del('')).status, 403, '비밀번호를 안 정했으면 아무도 못 지운다'); await stop(); fs.rmSync(tmp, { recursive: true, force: true });
});
test('바코드 검사', () => { assert.ok(valid('8801043014809')); assert.ok(!valid('880104301480')); assert.equal(grade('8801043014809'), 0); });
