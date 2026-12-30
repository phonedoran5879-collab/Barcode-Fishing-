// 랭킹 등록과 조회.
import crypto from 'node:crypto'; import { valid, normalize, grade } from './rare.js';
const PREFIX = ['', '에러 ', '글리치 ', '널(NULL) '], WEEK = 7 * 864e5, BAD = /(운영자|관리자|admin|씨발|시발|병신|개새끼|좆|보지|자지|섹스|fuck|nigg)/i;
const text = (s, n) => typeof s === 'string' ? s.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const badNick = n => [...n].length < 2 ? '이름을 2자 이상으로 정해 주세요' : BAD.test(n.replace(/[\s._-]/g, '')) ? '쓸 수 없는 이름이에요' : '';
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
export const day = t => new Date(t + 9 * 36e5).toISOString().slice(0, 10).replaceAll('-', '.');   // 한국 날짜
const ORDER = {
  size: (a, b) => b.length - a.length || a.at - b.at,
  weight: (a, b) => b.weight - a.weight || a.at - b.at,
  unique: (a, b) => b.unique - a.unique || b.length - a.length || a.at - b.at,
};

export class Ranking {
  constructor(store, species) { this.store = store; this.species = species; this.memo = new Map(); this.version = 0; }

  /** 보낸 기록이 게임 규칙으로 나올 수 있는 값인지 확인한다. 문제가 있으면 사람이 읽을 이유를 돌려준다. */
  check(b) {
    if (!b || typeof b !== 'object') return '잘못된 요청이에요'; if (typeof b.player !== 'string' || !/^[\w-]{16,64}$/.test(b.player)) return '플레이어 정보가 없어요';
    const nick = text(b.nick, 10), bad = badNick(nick); if (bad) return bad;
    if (!valid(b.code)) return '바코드 번호가 올바르지 않아요'; const s = Object.hasOwn(this.species, String(b.species)) ? this.species[b.species] : null; if (!s) return '서버가 모르는 물고기예요. 서버를 새 버전으로 올려 주세요';
    const code = normalize(b.code), g = grade(code); if (g !== (b.unique | 0)) return '에러틱 판정이 서버와 달라요. 앱과 서버를 같은 버전으로 맞춰 주세요';
    const L = b.length, W = b.weight, boost = g > 0 ? 1.15 + .15 * g : 1; if (!Number.isFinite(L) || !Number.isFinite(W) || L < s.len * .16 * boost || L > s.len * 5.8 * boost) return '있을 수 없는 크기예요';
    const kg = 11.5 * L ** 3; if (W < kg * .83 || W > kg * 1.22) return '있을 수 없는 무게예요';
    return { player: b.player, nick, code, species: b.species, fish: PREFIX[g] + b.species, product: text(b.product, 40) || s.product, length: L, weight: W, unique: g, stars: g > 0 ? 5 : s.stars, perfect: !!b.perfect, manual: !!b.manual };
  }
  async add(b) {
    if (!this.store.ready) return { status: 503, body: { ok: false, error: '저장소에 연결하는 중이에요. 잠시 뒤 다시 해 주세요.' } }; const v = this.check(b); if (typeof v === 'string') return { status: 400, body: { ok: false, error: v } };
    const id = sha(v.player + '|' + v.code).slice(0, 20), old = this.store.rank.get(id); if (!old && this.store.rank.size >= 60000) return { status: 429, body: { ok: false, error: '랭킹이 가득 찼어요' } };
    if (!old || v.length > old.length || v.nick !== old.nick) {
      const doc = old && v.length <= old.length ? { ...old, nick: v.nick } : { _id: id, at: Date.now(), ...v };
      try { await this.store.putRank(doc); } catch (e) { console.error('[랭킹] 저장 실패:', e.message); return { status: 503, body: { ok: false, error: '저장하지 못했어요. 잠시 뒤 다시 해 주세요.' } }; } this.version++;
    }
    const all = this.#sorted('size', false); return { status: 200, body: { ok: true, rank: all.findIndex(r => r._id === id) + 1, total: all.length, error: '' } };
  }
  /** 물고기에 입힌 사진 저장. 기록과 같은 번호를 쓰므로 랭킹에서도, 같은 계정의 다른 기기에서도 찾을 수 있다. */
  async photo(player, code, b) {
    if (typeof player !== 'string' || !/^[\w-]{16,64}$/.test(player) || !valid(code)) return { status: 400, body: { ok: false, error: '잘못된 요청이에요' } }; let ok = b.length > 300 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff, w = 0, h = 0;
    for (let i = 2; ok && i + 9 < b.length;) { if (b[i] !== 0xff) { ok = false; break; } const m = b[i + 1]; if (m >= 0xc0 && m <= 0xc3) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; } i += 2 + b.readUInt16BE(i + 2); } if (!ok || w < 16 || h < 16 || w > 2048 || h > 2048) return { status: 400, body: { ok: false, error: '사진 파일이 아니에요' } };
    return await this.store.putPhoto(sha(player + '|' + normalize(code)).slice(0, 20), sha('photo:' + player).slice(0, 16), b) ? { status: 200, body: { ok: true } } : { status: 413, body: { ok: false, error: '사진 저장 공간이 가득 찼어요' } };
  }
  /** 이름을 바꾸면 이미 올라간 기록에도 적용한다. */
  async rename(b) {
    if (!this.store.ready) return { status: 503, body: { ok: false, error: '저장소에 연결하는 중이에요' } }; if (typeof b?.player !== 'string' || !/^[\w-]{16,64}$/.test(b.player)) return { status: 400, body: { ok: false, error: '플레이어 정보가 없어요' } };
    const nick = text(b.nick, 10), bad = badNick(nick); if (bad) return { status: 400, body: { ok: false, error: bad } }; try { for (const r of [...this.store.rank.values()].filter(r => r.player === b.player && r.nick !== nick)) await this.store.putRank({ ...r, nick }); } catch { return { status: 503, body: { ok: false, error: '저장하지 못했어요' } }; } this.version++; return { status: 200, body: { ok: true, error: '' } };
  }
  async remove(id) { await this.store.dropPhoto(id); const ok = await this.store.dropRank(id); this.version++; return ok; }
  #sorted(kind, week) {
    const key = kind + week, m = this.memo.get(key); if (m && m.v === this.version && (!week || Date.now() - m.at < 60000)) return m.list;
    let list = [...this.store.rank.values()]; if (week) { const since = Date.now() - WEEK; list = list.filter(r => r.at >= since); } if (kind === 'unique') list = list.filter(r => r.unique > 0); list.sort(ORDER[kind]); this.memo.set(key, { v: this.version, at: Date.now(), list }); return list;
  }
  list(kind, period, player, limit = 50) {
    if (!Object.hasOwn(ORDER, kind)) kind = 'size'; const all = this.#sorted(kind, period === 'week'), row = (r, i) => ({ rank: i + 1, id: r._id, nick: r.nick, fish: r.fish, species: r.species, code: r.code, photo: this.store.photos.has(r._id), product: r.product, date: day(r.at), length: r.length, weight: r.weight, unique: r.unique, stars: r.stars, manual: !!r.manual, mine: !!player && r.player === player });
    const mine = player ? all.findIndex(r => r.player === player) : -1; return { rows: all.slice(0, limit).map(row), me: mine < 0 ? null : row(all[mine], mine), total: all.length };
  }
}
