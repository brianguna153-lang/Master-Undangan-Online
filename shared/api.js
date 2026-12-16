// Pemanggil API Apps Script. POST memakai text/plain agar tidak memicu preflight CORS.
window.API = {
  k: '',
  async get(p) {
    const r = await fetch(CFG.API + '?' + new URLSearchParams(p));
    return r.json();
  },
  async post(b) {
    const r = await fetch(CFG.API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...b, kunci: API.k }) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Gagal');
    return j;
  }
};
