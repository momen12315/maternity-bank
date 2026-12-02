// compact item helpers -> bank JSON schema
const L = 'ABCDE';
const ex = (o, e) => { if (e) { if (e.flag) o.flag = e.flag; if (e.note) o.note = e.note; if (e.bank !== undefined) o.bank = e.bank; if (e.review) o.review = true; if (e.arnote) o.ar.note = e.arnote; if (e.x) o.x = e.x; if (e.arx) o.ar.x = e.arx; } return o; };
export const tf = (n, p, c, q, a, arq, x, arx, e = {}) => ex({ n, p, t: 'tf', q, a, ar: { q: arq }, c: [c] }, { x, arx, ...e });
export const mcq = (n, p, c, q, o, a, arq, aro, e) => ex({ n, p, t: 'mcq', q, o, a: L[a], ar: { q: arq, o: aro }, c: [c] }, e);
export const fill = (n, p, c, q, a, arq, ara, alt, e) => { const o = ex({ n, p, t: 'fill', q: q + ' ........', a, ar: { q: arq + ' ........', a: ara }, c: [c] }, e); if (alt) o.alt = alt; return o; };
export const def = (n, p, c, q, a, arq, ara, e) => ex({ n, p, t: 'define', q, a, ar: { q: arq, a: ara }, c: [c] }, e);
export const list = (n, p, c, q, a, arq, ara, e) => ex({ n, p, t: 'list', q, a, ar: { q: arq, a: ara }, c: [c] }, e);
export const match = (n, p, c, q, pairs, arq, arpairs, e) => ex({ n, p, t: 'match', q, pairs, ar: { q: arq, pairs: arpairs }, c: [c] }, e);
