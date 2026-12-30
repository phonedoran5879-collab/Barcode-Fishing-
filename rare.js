// 에러틱 바코드 판정. 게임의 Scripts/Data/RareCode.cs와 반드시 같은 규칙이어야 한다.
export function valid(c) {
  if (typeof c !== 'string' || !/^(\d{8}|\d{12}|\d{13})$/.test(c)) return false;
  let sum = 0; for (let i = 0; i < c.length; i++) sum += +c[i] * ((c.length - 1 - i) % 2 === 0 ? 1 : 3);
  return sum % 10 === 0;
}
export const normalize = c => c.length === 12 ? '0' + c : c;

const mirror = (p, s, len) => { for (let i = 0; i < len >> 1; i++) if (p[s + i] !== p[s + len - 1 - i]) return false; return true; };
export function grade(code) {
  const p = code.length === 13 && code[0] === '0' ? code.slice(1) : code, n = p.length; let top = 0, cnt = 0; const add = w => { cnt++; if (w > top) top = w; };
  let run = 1, best = 1, up = 1, dn = 1, stair = 1;
  for (let i = 1; i < n; i++) { const d = p[i] - p[i - 1]; run = d === 0 ? run + 1 : 1; up = d === 1 ? up + 1 : 1; dn = d === -1 ? dn + 1 : 1; best = Math.max(best, run); stair = Math.max(stair, up, dn); }
  if (mirror(p, 0, n)) add(3); else for (let i = 0; i + 7 <= n; i++) if (mirror(p, i, 7)) { add(2); break; }
  if (best >= 5) add(3); else if (best === 4) add(2);
  if (stair >= 5) add(2); else if (stair === 4) add(1);
  if (best < 4) for (let i = 0; i + 6 <= n; i++) if (p.slice(i, i + 3) === p.slice(i + 3, i + 6)) { add(2); break; }
  if (new Set(p).size <= 4) add(2);
  if (p.includes('777')) add(1);
  if (p[0] === p[n - 1]) add(1);
  return cnt === 0 ? 0 : Math.min(3, top + (cnt > 1 ? 1 : 0));
}
