// 구글 로그인과 계정별 저장. 구글에서 받은 이메일·이름은 저장하지 않고, 계정을 구분할 값만 남긴다.
import crypto from 'node:crypto';
const sha = s => crypto.createHash('sha256').update(s).digest('hex'), DAY = 864e5, KEEP = 60 * DAY;

export class Auth {
  constructor(store, clientId) { this.store = store; this.clientId = clientId; this.keys = null; this.keysEnd = 0; this.secret = null; }
  async #key(kid) {
    if (!this.keys || Date.now() > this.keysEnd || !this.keys.some(k => k.kid === kid) && Date.now() > this.keysEnd - 55 * 60000) { const r = await fetch('https://www.googleapis.com/oauth2/v3/certs', { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('구글 응답 ' + r.status); this.keys = (await r.json()).keys; this.keysEnd = Date.now() + 36e5; }
    return this.keys.find(k => k.kid === kid);
  }
  /** 구글이 서명한 로그인 증서를 확인하고 계정 구분값을 돌려준다. */
  async verify(jwt) {
    const p = String(jwt || '').split('.'); if (p.length !== 3 || jwt.length > 6000) return null; let h, b; try { h = JSON.parse(Buffer.from(p[0], 'base64url')); b = JSON.parse(Buffer.from(p[1], 'base64url')); } catch { return null; }
    if (h.alg !== 'RS256') return null; const k = await this.#key(h.kid); if (!k) return null; if (!crypto.verify('RSA-SHA256', Buffer.from(p[0] + '.' + p[1]), crypto.createPublicKey({ key: k, format: 'jwk' }), Buffer.from(p[2], 'base64url'))) return null;
    const now = Date.now() / 1000; if (b.aud !== this.clientId || !['accounts.google.com', 'https://accounts.google.com'].includes(b.iss) || !(b.exp > now - 60) || b.iat > now + 300 || !b.sub) return null; return sha('google:' + b.sub).slice(0, 32);
  }
  async #sec() { return this.secret ??= await this.store.secret(); }
  async cookie(uid, req) { const v = uid + '.' + (Date.now() + KEEP), m = crypto.createHmac('sha256', await this.#sec()).update(v).digest('base64url'), tls = req.headers['x-forwarded-proto'] === 'https'; return `bsea=${v}.${m}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${KEEP / 1000}${tls ? '; Secure' : ''}`; }
  async user(req) {
    const m = /(?:^|;\s*)bsea=([0-9a-f]{32})\.(\d{13})\.([\w-]{43})(?:;|$)/.exec(req.headers.cookie || ''); if (!m || +m[2] < Date.now()) return null; const want = crypto.createHmac('sha256', await this.#sec()).update(m[1] + '.' + m[2]).digest(), got = Buffer.from(m[3], 'base64url'); return got.length === want.length && crypto.timingSafeEqual(got, want) ? m[1] : null;
  }
}
/** 저장 내용이 게임 기록 모양인지 확인한다. */
export function goodSave(s) { if (typeof s !== 'string' || s.length > 900000) return false; try { const j = JSON.parse(s); return !!j && Array.isArray(j.fish) && Array.isArray(j.used) && Array.isArray(j.products) && Number.isFinite(j.coins); } catch { return false; } }
