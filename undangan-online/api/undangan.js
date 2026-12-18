// Menyisipkan meta Open Graph per undangan agar preview link di WhatsApp/IG menampilkan judul dan foto.
// Dirancang cepat dan tahan gagal: bila data undangan lambat/tidak ada, tetap memberi meta umum + gambar bawaan.
// Bila halaman dasar tidak bisa diambil, pengunjung dialihkan ke /index.html (undangan tetap berfungsi).
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tunggu = (p, ms) => { let t; return Promise.race([p, new Promise((_, rej) => { t = setTimeout(() => rej(new Error('timeout')), ms); })]).finally(() => clearTimeout(t)); };
const memo = new Map(); // slug -> { t, d } (cache dalam memori instance, 10 menit)
const TTL = 10 * 60 * 1000, DEADLINE = 4500;

// Foto terbaik untuk pratinjau: foto cover, lalu foto lain di undangan.
function cariFoto(dok) {
  const b = dok.blok || [], cv = (b.find(x => x.tipe === 'cover' && x.aktif) || {}).isi || {}, c = [cv.foto];
  b.forEach(x => { if (x.aktif && x.isi) c.push(x.isi.foto, x.isi.bg, String(x.isi.fotos || '').split('\n')[0]); });
  return c.find(u => /^https:\/\/lh3\.googleusercontent\.com\/d\/[\w-]+/.test(u || '')) || '';
}
// WhatsApp menolak gambar yang terlalu besar: pakai versi terpotong 1200x630 (<= ~450 KB), lalu 600x315, lalu gambar bawaan.
async function ukuran(url) {
  const r = await tunggu(fetch(url, { headers: { Range: 'bytes=0-0' } }), 2500);
  if (!(r.ok || r.status === 206) || !/^image\//.test(r.headers.get('content-type') || '')) return 0;
  const m = /\/(\d+)$/.exec(r.headers.get('content-range') || ''); return m ? +m[1] : -1;
}
async function pilihGambar(foto, base) {
  const bawaan = { url: base + '/og-default.png', w: 1200, h: 630 };
  const id = (/\/d\/([\w-]+)/.exec(foto || '') || [])[1]; if (!id) return bawaan;
  for (const [w, h] of [[1200, 630], [600, 315]]) {
    const url = `https://lh3.googleusercontent.com/d/${id}=w${w}-h${h}-c`;
    try { const s = await ukuran(url); if (s !== 0 && s <= 450000) return { url, w, h }; } catch (_) { /* coba berikutnya */ }
  }
  return bawaan;
}
async function dataUndangan(api, slug, base) {
  const hit = memo.get(slug); if (hit && Date.now() - hit.t < TTL) return hit.d;
  const r = await (await tunggu(fetch(api + '?aksi=ambil&slug=' + slug), 3000)).json();
  if (!r.ok) return null;
  const dok = r.undangan.dokumen, cv = (((dok.blok || []).find(b => b.tipe === 'cover' && b.aktif)) || {}).isi || {};
  const d = { judul: r.undangan.judul, tanggal: cv.tanggal || '', img: await pilihGambar(cariFoto(dok), base) };
  memo.set(slug, { t: Date.now(), d }); return d;
}

module.exports = async (req, res) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host, base = 'https://' + host;
  const qs = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  try {
    const get = async p => { const r = await tunggu(fetch(base + p), 6000); if (!r.ok) throw new Error(p); return r.text(); };
    const [html0, cfg] = await Promise.all([get('/index.html'), get('/config.js').catch(() => '')]);
    const api = (/API:\s*['"]([^'"]+)['"]/.exec(cfg) || [])[1];
    const slug = String(req.query.u || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
    const tamu = String(req.query.to || req.query.untuk || '').slice(0, 80);
    let d = null;
    try { if (api && /^https:\/\/script\.google\.com\//.test(api) && slug) d = await tunggu(dataUndangan(api, slug, base), DEADLINE); } catch (_) { d = null; }
    const judul = d ? d.judul : 'Undangan Digital', img = d ? d.img : { url: base + '/og-default.png', w: 1200, h: 630 };
    const desk = 'Kepada Yth. ' + (tamu || 'Bapak/Ibu/Saudara/i') + (d && d.tanggal ? ' · ' + d.tanggal : '');
    const meta = `<meta property="og:type" content="website"><meta property="og:site_name" content="Undangan Digital"><meta property="og:title" content="${esc(judul)}"><meta property="og:description" content="${esc(desk)}"><meta property="og:image" content="${esc(img.url)}"><meta property="og:image:width" content="${img.w}"><meta property="og:image:height" content="${img.h}"><meta property="og:url" content="${esc(base + (req.url || '/'))}"><meta name="twitter:card" content="summary_large_image"><meta name="description" content="${esc(desk)}">`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', d ? 'public, s-maxage=300, stale-while-revalidate=86400' : 'no-store');
    res.status(200).send(html0.replace('<title>Undangan</title>', `<title>${esc(judul)}</title>${meta}`));
  } catch (_) {
    res.writeHead(302, { Location: '/index.html' + qs }); res.end();
  }
};
