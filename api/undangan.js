// Menyisipkan meta Open Graph per undangan agar preview link di WhatsApp/IG menampilkan judul dan foto cover.
// Jika apa pun gagal, pengunjung dialihkan ke /index.html (halaman tetap berfungsi, hanya tanpa preview khusus).
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host, base = 'https://' + host;
  const qs = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  try {
    const get = async p => { const r = await fetch(base + p, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error(p); return r.text(); };
    let html = await get('/index.html');
    try {
      const api = (/API:\s*['"]([^'"]+)['"]/.exec(await get('/config.js')) || [])[1];
      const slug = String(req.query.u || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
      const tamu = String(req.query.to || req.query.untuk || '').slice(0, 80);
      if (api && /^https:\/\/script\.google\.com\//.test(api) && slug) {
        const r = await (await fetch(api + '?aksi=ambil&slug=' + slug, { signal: AbortSignal.timeout(8000) })).json();
        if (r.ok) {
          const u = r.undangan, cv = ((u.dokumen.blok || []).find(b => b.tipe === 'cover' && b.aktif) || {}).isi || {};
          const img = /^https:\/\//.test(cv.foto || '') ? cv.foto : base + '/og-default.png';
          const desk = 'Kepada Yth. ' + (tamu || 'Bapak/Ibu/Saudara/i') + (cv.tanggal ? ' · ' + cv.tanggal : '');
          const meta = `<meta property="og:type" content="website"><meta property="og:title" content="${esc(u.judul)}"><meta property="og:description" content="${esc(desk)}"><meta property="og:image" content="${esc(img)}"><meta property="og:url" content="${esc(base + (req.url || '/'))}"><meta name="twitter:card" content="summary_large_image"><meta name="description" content="${esc(desk)}">`;
          html = html.replace('<title>Undangan</title>', `<title>${esc(u.judul)}</title>${meta}`);
        }
      }
    } catch (_) { /* tanpa meta khusus */ }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).send(html);
  } catch (_) {
    res.writeHead(302, { Location: '/index.html' + qs }); res.end();
  }
};
