// 랭킹과 상품 기록 보관. MONGODB_URI가 있으면 MongoDB에, 없으면 파일(data/store.json)에 저장한다.
// Render 무료 서버의 파일은 재시작 때 지워지므로 실제 공개용으로는 MongoDB가 필요하다.
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';

export class Store {
  constructor(dir) { this.file = path.join(dir, 'store.json'); this.rank = new Map(); this.prod = new Map(); this.users = new Map(); this.meta = {}; this.dir = dir; this.photos = new Map(); this.ready = false; this.mode = 'file'; this.db = null; this.timer = null; }

  async open(uri) {
    if (uri) {
      this.mode = 'mongodb';
      for (let wait = 2000; ; wait = Math.min(60000, wait * 2)) {
        try {
          const { MongoClient } = await import('mongodb'); const cl = new MongoClient(uri, { serverSelectionTimeoutMS: 12000, appName: 'barcode-sea' }); await cl.connect(); const db = cl.db(process.env.MONGODB_DB || 'barcode_sea');
          for await (const r of db.collection('ranking').find()) this.rank.set(r._id, r);
          for await (const p of db.collection('products').find().sort({ at: -1 }).limit(20000)) this.prod.set(p._id, p);
          for await (const f of db.collection('photos').find({}, { projection: { b: 0 } })) this.photos.set(f._id, { p: f.p, at: f.at });
          this.db = db; break;
        } catch (e) { console.error('[저장소] MongoDB 연결 실패, 다시 시도합니다:', String(e.message || e).replace(/\/\/[^@\s]*@/g, '//***@')); await new Promise(r => setTimeout(r, wait)); }
      }
    } else {
      try { const j = JSON.parse(fs.readFileSync(this.file, 'utf8')); for (const r of j.rank) this.rank.set(r._id, r); for (const p of j.prod) this.prod.set(p._id, p); for (const u of j.users || []) this.users.set(u._id, u); this.meta = j.meta || {}; } catch (e) { if (e.code !== 'ENOENT') { console.error('[저장소] 기록 파일이 깨져 옆에 보관합니다:', e.message); try { fs.renameSync(this.file, this.file + '.broken-' + Date.now()); } catch { } } }
    }
    if (!uri) try { for (const f of fs.readdirSync(path.join(this.dir, 'photos'))) { const m = /^([0-9a-f]{20})-([0-9a-f]{16})\.jpg$/.exec(f); if (m) this.photos.set(m[1], { p: m[2], at: fs.statSync(path.join(this.dir, 'photos', f)).mtimeMs }); } } catch { }
    this.ready = true; console.log(`[저장소] ${this.mode} · 랭킹 ${this.rank.size}건 · 상품 ${this.prod.size}건`);
  }
  // MongoDB에 먼저 쓰고, 성공했을 때만 메모리에 반영한다.
  async #put(kind, map, doc) { if (this.db) await this.db.collection(kind).replaceOne({ _id: doc._id }, doc, { upsert: true }); map.set(doc._id, doc); this.#later(); }
  putRank(doc) { return this.#put('ranking', this.rank, doc); }
  putProduct(doc) { return this.#put('products', this.prod, doc); }
  async dropRank(id) { if (this.db) await this.db.collection('ranking').deleteOne({ _id: id }); const had = this.rank.delete(id); this.#later(); return had; }
  // ── 물고기에 입힌 사진 ── 무료 MongoDB 용량(512MB)을 넘지 않게 장수를 제한한다.
  #pf(id, p) { return path.join(this.dir, 'photos', `${id}-${p}.jpg`); }
  async putPhoto(id, p, b) {
    if (!this.photos.has(id)) { let mine = 0; for (const v of this.photos.values()) if (v.p === p) mine++; if (mine >= 400) return false; if (this.photos.size >= 2000) { const old = [...this.photos].filter(([k]) => !this.rank.has(k)).sort((a, b) => a[1].at - b[1].at)[0]; if (!old) return false; await this.dropPhoto(old[0]); } }
    const at = Date.now(); if (this.db) await this.db.collection('photos').replaceOne({ _id: id }, { _id: id, p, at, b }, { upsert: true }); else { await fs.promises.mkdir(path.join(this.dir, 'photos'), { recursive: true }); await fs.promises.writeFile(this.#pf(id, p), b); } this.photos.set(id, { p, at }); return true;
  }
  async getPhoto(id) { const v = this.photos.get(id); if (!v) return null; if (this.db) { const d = await this.db.collection('photos').findOne({ _id: id }); return d ? Buffer.from(d.b.buffer ?? d.b) : null; } return fs.promises.readFile(this.#pf(id, v.p)).catch(() => null); }
  async dropPhoto(id) { const v = this.photos.get(id); if (!v) return; if (this.db) await this.db.collection('photos').deleteOne({ _id: id }); else await fs.promises.rm(this.#pf(id, v.p), { force: true }); this.photos.delete(id); }
  // ── 계정 ──
  async secret() {
    const v = crypto.randomBytes(32).toString('hex'); if (this.db) { await this.db.collection('meta').updateOne({ _id: 'secret' }, { $setOnInsert: { v } }, { upsert: true }); return (await this.db.collection('meta').findOne({ _id: 'secret' })).v; }
    if (!this.meta.secret) { this.meta.secret = v; this.#later(); } return this.meta.secret;
  }
  async getUser(id) { return this.db ? await this.db.collection('users').findOne({ _id: id }) : this.users.get(id) || null; }
  /** 다른 기기가 먼저 저장했으면(rev가 다르면) 바꾸지 않고 false를 돌려준다. */
  async saveUser(id, rev, save) {
    const doc = { _id: id, rev: rev + 1, at: Date.now(), save };
    if (this.db) { if (rev === 0) { try { await this.db.collection('users').insertOne(doc); return true; } catch (e) { if (e.code === 11000) return false; throw e; } } return (await this.db.collection('users').replaceOne({ _id: id, rev }, doc)).matchedCount === 1; }
    if ((this.users.get(id)?.rev || 0) !== rev) return false; this.users.set(id, doc); this.#later(); return true;
  }
  #later() { if (this.db || this.timer) return; this.timer = setTimeout(() => { this.timer = null; this.flush(); }, 400); }
  flush() {
    if (this.mode !== 'file' || !this.ready) return; if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    try { fs.mkdirSync(path.dirname(this.file), { recursive: true }); fs.writeFileSync(this.file + '.tmp', JSON.stringify({ rank: [...this.rank.values()], prod: [...this.prod.values()], users: [...this.users.values()], meta: this.meta })); fs.renameSync(this.file + '.tmp', this.file); } catch (e) { console.error('[저장소] 파일 저장 실패:', e.message); }
  }
}
