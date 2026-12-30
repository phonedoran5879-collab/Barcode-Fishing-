// 바코드 → 상품 정보. 앱과 웹이 함께 쓰며, 한 번 찾은 상품은 기억해 둔다.
const UA = 'BarcodeSea/1.0 (barcode fishing game server)', DAY = 864e5;
async function json(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(5000), redirect: 'follow' });
  if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
}
const clean = (s, n = 200) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const hit = (name, category, quantity, dimension, source) => ({ found: true, name: clean(name), category: clean(category), quantity: clean(quantity, 60), dimension: clean(dimension, 80), source });

async function kfda(code, key) {
  const j = await json(`http://openapi.foodsafetykorea.go.kr/api/${encodeURIComponent(key)}/I2570/json/1/1/BRCD_NO=${code}`), w = j?.I2570?.row?.[0];
  return w && w.PRDT_NM ? hit(w.PRDT_NM, `${w.PRDLST_NM || ''} ${w.HRNK_PRDLST_NM || ''}`, '', '', '식품안전나라') : null;
}
async function off(code) {
  const j = await json(`https://world.openfoodfacts.org/api/v2/product/${code}?product_type=all&fields=product_name,product_name_ko,generic_name,quantity,categories,categories_tags`), p = j?.product; if (!p) return null;
  const name = p.product_name_ko || p.product_name || p.generic_name, tags = (p.categories_tags || []).slice(-3).map(t => String(t).replace(/^[a-z]{2}:/, '').replace(/-/g, ' ')).join(' ');
  return name || p.categories ? hit(name || '', tags || p.categories, p.quantity, '', 'Open Food Facts') : null;
}
async function upc(code) {
  const j = await json(`https://api.upcitemdb.com/prod/trial/lookup?upc=${code}`), p = j?.items?.[0]; if (!p || !p.title) return null;
  return hit(p.title, String(p.category || '').split('>').slice(-2).join(' '), p.size, p.dimension, 'UPCitemdb');
}
async function book(code) { const j = await json(`https://www.googleapis.com/books/v1/volumes?q=isbn:${code}`), b = j?.items?.[0]?.volumeInfo; return b && b.title ? hit(b.title, (b.categories || []).join(' '), '', '', 'ISBN') : null; }

export class Products {
  constructor(store, key) { this.store = store; this.key = key; this.wait = new Map(); }
  async find(code) {
    const c = this.store.prod.get(code); if (c && Date.now() - c.at < (c.p.found ? 60 * DAY : DAY)) return c.p;
    let w = this.wait.get(code); if (!w) { w = this.#look(code).finally(() => this.wait.delete(code)); this.wait.set(code, w); } return w;
  }
  async #look(code) {
    const isBook = /^97[89]/.test(code), list = isBook ? [book] : /^(2|977)/.test(code) && code.length === 13 ? [] : [...(this.key && code.startsWith('880') ? [c => kfda(c, this.key)] : []), off, upc]; let p = null, failed = false;
    for (const f of list) { try { p = await f(code); } catch (e) { failed = true; console.warn('[상품]', code, e.name === 'TimeoutError' ? '응답 없음' : e.message.replaceAll(this.key || '\0', '***')); } if (p) break; }
    p ??= { found: false, name: '', category: '', quantity: '', dimension: '', source: '' };
    // 외부 서비스가 잠깐 고장난 경우까지 "없는 상품"으로 기억하지는 않는다.
    if (this.store.ready && (p.found || !failed)) this.store.putProduct({ _id: code, at: Date.now(), p }).catch(e => console.error('[상품] 저장 실패:', e.message)); return p;
  }
}
