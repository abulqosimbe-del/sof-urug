// Sof Gold Seeds server qismi: buyurtma qabul qilish, kirish, lidlar, narxlar.
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';
import { scrypt as sc, randomBytes, timingSafeEqual, createHmac } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(sc);

const blobStore = {
  async read(name) {
    const r = await get(name, { access: 'private', useCache: false });
    if (!r || !r.stream) return { data: null, etag: null };
    return { data: JSON.parse(await new Response(r.stream).text()), etag: r.blob.etag };
  },
  async write(name, data, etag) {
    // etag bo'lsa faqat o'zgarmagan faylga yozadi; bo'lmasa faqat yangi fayl yaratadi
    await put(name, JSON.stringify(data), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: !!etag, ...(etag ? { ifMatch: etag } : {}) });
  }
};
let store = blobStore;
export const _setStore = s => { store = s; };

async function edit(name, empty, fn) {
  for (let i = 0; ; i++) {
    const { data, etag } = await store.read(name);
    const d = data || structuredClone(empty), out = fn(d);
    if (out === false) return false;
    try { await store.write(name, d, etag); return out ?? true; }
    catch (e) { if (i >= 5 || !(e instanceof BlobPreconditionFailedError || /exist|precondition/i.test(e.message || ''))) throw e; await new Promise(r => setTimeout(r, 60 + Math.random() * 200)); }
  }
}

const secret = () => { const s = process.env.SESSION_SECRET; if (!s || s.length < 32) throw new Error('SESSION_SECRET yo‘q'); return s; };
const eq = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && timingSafeEqual(a, b); };
const sign = p => createHmac('sha256', secret()).update(p).digest('base64url');
const token = a => { const p = `${Date.now() + 12 * 36e5}.${a.salt.slice(0, 12)}`; return `${p}.${sign(p)}`; };
const cookie = (v, age) => `sg=${v}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;
function signedIn(req, a) {
  const t = /(?:^|;\s*)sg=([^;]+)/.exec(req.headers.cookie || '')?.[1]; if (!t || !a) return false;
  const i = t.lastIndexOf('.'), p = t.slice(0, i), [exp, salt] = p.split('.');
  return eq(sign(p), t.slice(i + 1)) && +exp > Date.now() && salt === a.salt.slice(0, 12);
}
const mk = async (login, pass) => { const salt = randomBytes(16).toString('hex'); return { login, salt, hash: (await scrypt(pass, salt, 64)).toString('hex') }; };
const good = async (a, login, pass) => { const h = (await scrypt(String(pass || ''), a.salt, 64)).toString('hex'); return eq(h, a.hash) && eq(login, a.login); };

const tries = new Map();
const tooMany = (k, max, ms) => { const n = Date.now(), a = (tries.get(k) || []).filter(t => n - t < ms); if (tries.size > 5000) tries.clear(); tries.set(k, [...a, n]); return a.length >= max; };
const s = (v, n = 120) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n);
const ID = /^[\w-]{1,40}$/, ST = ['new', 'call', 'deal', 'sold', 'lost'];
const id = () => Date.now().toString(36) + randomBytes(4).toString('hex');
const ORDERS_PER_DAY = 40; // saytdan kunlik chegara: spam bepul limitni tugatib qo'ymasin

const lead = v => ({ name: s(v.name), phone: s(v.phone, 30), prod: s(v.prod), qty: s(v.qty), region: s(v.region), src: s(v.src, 30), st: ST.includes(v.st) ? v.st : 'new', next: /^\d{4}-\d\d-\d\d$/.test(v.next) ? v.next : '', sum: Math.max(0, +v.sum || 0), note: s(v.note, 2000), hist: (Array.isArray(v.hist) ? v.hist : []).slice(-40).map(h => ({ t: +h.t || 0, s: ST.includes(h.s) ? h.s : 'new' })), at: +v.at || Date.now(), ...(v.soldAt ? { soldAt: +v.soldAt } : {}) });
const product = v => ({ n: s(v.n), k: ['makka', 'piyoz', 'kungaboqar'].includes(v.k) ? v.k : 'boshqa', s: s(v.s, 200), price: Math.max(0, +v.price || 0), unit: s(v.unit, 10), stock: ['bor', 'kam', 'yoq'].includes(v.stock) ? v.stock : '', f: (Array.isArray(v.f) ? v.f : []).slice(0, 6).map(x => s(x, 160)), hidden: !!v.hidden });
const conf = v => ({ banner: s(v.banner), phone: s(v.phone, 30), addr: s(v.addr, 200), hours: s(v.hours) });

export default async function handler(req, res) {
  const out = (c, o) => { res.statusCode = c; res.setHeader('Content-Type', 'application/json; charset=utf-8'); if (!res.getHeader('Cache-Control')) res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
  try {
    if (req.method === 'GET') {
      const { data } = await store.read('site.json');
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
      return out(200, data || { products: {}, config: {} });
    }
    if (req.method !== 'POST') return out(405, { error: 'method' });
    const o = req.headers.origin; if (o && new URL(o).host !== req.headers.host) return out(403, { error: 'origin' });
    if (!/^application\/json/.test(req.headers['content-type'] || '')) return out(415, { error: 'type' });
    const b = req.body && typeof req.body === 'object' ? req.body : {}, ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0];

    if (b.op === 'order') {
      if (b.web) return out(200, { ok: true }); // botlar uchun tuzoq maydon
      if (s(b.phone).replace(/\D/g, '').length < 9) return out(400, { error: 'phone' });
      if (tooMany('o' + ip, 4, 6e5)) return out(429, { error: 'many' });
      const t = Date.now();
      const ok = await edit('leads.json', { leads: {} }, d => {
        if (Object.values(d.leads).filter(x => x.web && t - x.at < 864e5).length >= ORDERS_PER_DAY) return false;
        d.leads[id()] = { ...lead({ name: b.name, phone: b.phone, prod: b.prod, qty: b.qty, region: b.region, src: 'Sayt', at: t, hist: [{ t, s: 'new' }] }), web: 1 };
      });
      return ok ? out(200, { ok: true }) : out(429, { error: 'many' });
    }

    const auth = (await store.read('auth.json')).data;
    if (b.op === 'me') return out(200, { setup: !auth, in: signedIn(req, auth), login: signedIn(req, auth) ? auth.login : '' });
    if (b.op === 'setup' || b.op === 'login') {
      if (tooMany('l' + ip, 8, 6e5) || tooMany('all', 60, 6e5)) return out(429, { error: 'many' });
      if (b.op === 'setup') {
        const code = process.env.SETUP_CODE || '';
        if (auth || code.length < 12 || !eq(s(b.code, 80), code)) return out(403, { error: 'code' });
        if (!s(b.login) || String(b.password || '').length < 8) return out(400, { error: 'weak' });
        const a = await mk(s(b.login), String(b.password)); await store.write('auth.json', a, null);
        res.setHeader('Set-Cookie', cookie(token(a), 43200)); return out(200, { ok: true });
      }
      if (!auth || !(await good(auth, s(b.login), b.password))) return out(401, { error: 'bad' });
      res.setHeader('Set-Cookie', cookie(token(auth), 43200)); return out(200, { ok: true });
    }
    if (b.op === 'logout') { res.setHeader('Set-Cookie', cookie('', 0)); return out(200, { ok: true }); }
    if (!signedIn(req, auth)) return out(401, { error: 'auth' });

    if (b.op === 'password') {
      if (tooMany('p' + ip, 8, 6e5)) return out(429, { error: 'many' });
      if (!(await good(auth, auth.login, b.old))) return out(403, { error: 'bad' });
      if (!s(b.login) || String(b.password || '').length < 8) return out(400, { error: 'weak' });
      const a = await mk(s(b.login), String(b.password)); await edit('auth.json', {}, d => { Object.assign(d, a); });
      res.setHeader('Set-Cookie', cookie(token(a), 43200)); return out(200, { ok: true });
    }
    if (b.op === 'leads') return out(200, (await store.read('leads.json')).data || { leads: {} });
    if (['add', 'set', 'update', 'delete'].includes(b.op)) {
      const [c, i = id()] = String(b.path || '').split('/');
      if (!ID.test(i) || i === '__proto__') return out(400, { error: 'path' });
      if (c === 'leads') { const r = await edit('leads.json', { leads: {} }, d => { const w = d.leads[i]?.web; if (b.op === 'delete') delete d.leads[i]; else { if (b.op === 'update' && !d.leads[i]) return false; d.leads[i] = lead({ ...(b.op === 'update' ? d.leads[i] : {}), ...b.data }); if (w) d.leads[i].web = 1; } }); return r ? out(200, { ok: true }) : out(404, { error: 'none' }); }
      if (c === 'products') { await edit('site.json', { products: {}, config: {} }, d => { if (b.op === 'delete') delete d.products[i]; else d.products[i] = product(b.data || {}); }); return out(200, { ok: true }); }
      if (c === 'config') { await edit('site.json', { products: {}, config: {} }, d => { d.config = conf(b.data || {}); }); return out(200, { ok: true }); }
    }
    return out(400, { error: 'op' });
  } catch (e) { console.error(e); res.setHeader('Cache-Control', 'no-store'); return out(500, { error: 'server' }); }
}
