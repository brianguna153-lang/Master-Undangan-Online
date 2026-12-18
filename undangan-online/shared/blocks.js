// Registri blok: dipakai bersama oleh editor (admin) dan halaman undangan publik.
(function () {
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PAL = {
  emas: { bg: '#faf5e8', t: '#3a2f1c', a: '#a87a22', d: '#2b2113' },
  hijau: { bg: '#f1f5ee', t: '#1f3326', a: '#4b7a4a', d: '#16271b' },
  marun: { bg: '#fbf1ee', t: '#43181c', a: '#9b2f3a', d: '#2d0f12' }
};
const FONT = { klasik: "'Cormorant Garamond',Georgia,serif", modern: "system-ui,-apple-system,'Segoe UI',sans-serif" };
const ini = s => e((s || '?').replace(/^(I|Ni|Dr|Ir)\.?\s+/, '')[0]), br = s => e(s).replace(/\n/g, '<br>');
const u = s => /^https:\/\//.test(s || '') ? e(s) : '';
const ytid = s => ((String(s || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || '');
const su = s => /^https:\/\/[\w.\-\/=%:?&]+$/.test(s || '') ? s : '';
// Peta: tombol selalu berfungsi. Memakai link Google Maps bila diisi, kalau tidak dibuat dari nama tempat/alamat.
const petaHref = (link, q) => u(link) || (String(q || '').trim() ? e('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(String(q).trim().slice(0, 200))) : '');
const petaBtn = h => h ? `<a class="bt" href="${h}" target="_blank" rel="noopener">Buka peta</a>` : '<span class="bt">Buka peta</span>';
const vfile = s => { s = String(s || '').trim(); return /^(https:\/\/[^\s"'<>]+|[\w-]+(?:\/[\w.-]+)*)\.(mp4|webm)$/i.test(s) && !s.includes('..') ? e(/^https:/.test(s) ? s : '/' + s) : ''; };
const T = {
cover: { n: 'Cover', v: ['surat', 'tengah', 'kiri'], f: [['sub', 'Teks atas'], ['judul', 'Judul'], ['tanggal', 'Tanggal'], ['foto', 'Foto latar', 'f']], d: { sub: 'Pawiwahan', judul: 'Dwi & Ayu', tanggal: '1 Oktober 2026' },
  r: (i, x) => { const im = u(i.foto) ? `<img class="cvimg" src="${u(i.foto)}" alt="">` : '';
  if ((x.g || {}).varian === 'surat') { const sl = (i.judul || '').split(/[\s&]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('&');
    return `${im}<div class="ac">${e(i.sub)}</div><div class="env" data-open><div class="env-back"></div><div class="letter"><div class="ac">${e(i.sub)}</div><h1>${e(i.judul)}</h1><div>${e(i.tanggal)}</div></div><div class="env-front"></div><div class="flap"></div><div class="seal">${e(sl)}</div></div><div class="tm">Kepada Yth.<br><b>${e(x.tamu)}</b></div><span class="bt" data-open>Buka undangan</span>`; }
  return `${im}<div class="ac">${e(i.sub)}</div><h1>${e(i.judul)}</h1><div>${e(i.tanggal)}</div><div class="tm">Kepada Yth.<br><b>${e(x.tamu)}</b></div><span class="bt" data-open>Buka undangan</span>`; } },
pembuka: { n: 'Pembuka', v: ['standar'], f: [['salam', 'Salam'], ['teks', 'Kalimat undangan', 'a']], d: { salam: 'Om Swastyastu', teks: 'Atas asung kertha wara nugraha Ida Sang Hyang Widhi Wasa, kami bermaksud mengundang Bapak/Ibu/Saudara/i pada upacara Manusa Yadnya Pawiwahan putra dan putri kami.' },
  r: i => `<h2>${e(i.salam)}</h2><p>${br(i.teks)}</p>` },
orang: { n: 'Profil orang', v: ['foto-atas', 'foto-samping'], f: [['peran', 'Peran'], ['nama', 'Nama lengkap'], ['ket', 'Keterangan'], ['ortu', 'Orang tua', 'a'], ['alamat', 'Alamat'], ['ig', 'Instagram'], ['foto', 'Foto', 'f']],
  d: { peran: 'Mempelai Pria', nama: 'I Made Dwi Pratama, S.Kom.', ket: 'Putra pertama dari pasangan', ortu: 'Bpk. I Wayan Contoh\n&\nIbu Ni Ketut Contoh', alamat: 'Br. Contoh, Mengwi, Badung', ig: '@dwipratama' },
  r: i => `<div class="ac">${e(i.peran)}</div><div class="org">${u(i.foto) ? `<img class="ft" src="${u(i.foto)}" alt="${e(i.nama)}" loading="lazy">` : `<div class="ft">${ini(i.nama)}</div>`}<div><h2>${e(i.nama)}</h2><p>${e(i.ket)}</p><p><b>${br(i.ortu)}</b></p><p>${e(i.alamat)}</p><p class="ac">${e(i.ig)}</p></div></div>` },
acara: { n: 'Acara', v: ['standar'], f: [['judul', 'Nama acara'], ['tgl', 'Hari dan tanggal'], ['jam', 'Jam'], ['tempat', 'Tempat'], ['alamat', 'Alamat', 'a'], ['peta', 'Link Google Maps']], d: { peta: '', judul: 'Resepsi', tgl: 'Kamis, 1 Oktober 2026', jam: '16.00 WITA - selesai', tempat: 'Kediaman Mempelai', alamat: 'Jl. Contoh No. 2, Mengwi, Badung' },
  r: i => `<div class="ac">Acara</div><h2>${e(i.judul)}</h2><p>${e(i.tgl)}<br>${e(i.jam)}</p><p><b>${e(i.tempat)}</b><br>${br(i.alamat)}</p>${petaBtn(petaHref(i.peta, (i.tempat || '') + ' ' + (i.alamat || '')))}` },
countdown: { n: 'Hitung mundur', v: ['standar'], f: [['judul', 'Judul'], ['waktu', 'Waktu acara (WITA)', 'd']], d: { judul: 'Menuju hari bahagia', waktu: '2026-10-01T16:00' },
  r: i => `<div class="ac">${e(i.judul)}</div><div class="cdw" data-w="${e(i.waktu)}">${['Hari', 'Jam', 'Menit', 'Detik'].map(x => `<div><b>0</b><small>${x}</small></div>`).join('')}</div><span class="bt" data-ics="${e(i.waktu)}">Simpan di kalender</span>` },
kutipan: { n: 'Kutipan/Doa', v: ['standar'], f: [['teks', 'Teks', 'a'], ['sumber', 'Sumber']], d: { teks: 'Semoga kalian tetap bersatu dan tidak terpisahkan, mencapai hidup penuh kebahagiaan, tinggal di rumah yang penuh kegembiraan bersama keturunanmu.', sumber: 'Rg Veda X.85.42' },
  r: i => `<p class="q">“${br(i.teks)}”</p><p class="ac">${e(i.sumber)}</p>` },
galeri: { n: 'Galeri', v: ['grid', 'slider'], f: [['judul', 'Judul'], ['fotos', 'Foto galeri', 'g']], d: { judul: 'Momen bahagia', fotos: '' },
  r: i => { const f = String(i.fotos || '').split('\n').filter(u); return `<h2>${e(i.judul)}</h2><div class="gl">${f.length ? f.map(s => `<img src="${u(s)}" alt="" loading="lazy">`).join('') : '<i></i>'.repeat(6)}</div>`; } },
peta: { n: 'Peta lokasi', v: ['standar'], f: [['judul', 'Judul'], ['lokasi', 'Lokasi (nama tempat, alamat, atau lat,lng)'], ['link', 'Link Google Maps untuk tombol (opsional)'], ['ket', 'Keterangan', 'a']],
  d: { judul: 'Lokasi acara', lokasi: 'Denpasar, Bali', link: '', ket: 'Ketuk tombol untuk petunjuk arah.' },
  r: i => { const q = String(i.lokasi || '').trim().slice(0, 200);
    return `<div class="ac">Lokasi</div><h2>${e(i.judul)}</h2>${q ? `<div class="mp"><iframe src="https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Peta lokasi" allowfullscreen></iframe></div>` : ''}${i.ket ? `<p>${br(i.ket)}</p>` : ''}${petaBtn(petaHref(i.link, q))}`; } },
foto: { n: 'Foto', v: ['standar'], f: [['foto', 'Foto', 'f'], ['ket', 'Keterangan']], d: { foto: '', ket: '' },
  r: i => `${u(i.foto) ? `<img class="ph1" src="${u(i.foto)}" alt="${e(i.ket)}" loading="lazy">` : '<div class="ph1 kos"></div>'}${i.ket ? `<p>${e(i.ket)}</p>` : ''}` },
video: { n: 'Video', v: ['otomatis', 'ketuk'], f: [['judul', 'Judul'], ['link', 'Link YouTube']], d: { judul: 'Cerita kami', link: 'https://youtube.com/watch?v=...' },
  r: (i, x) => { const y = ytid(i.link), f = vfile(i.link), a = (x.g || {}).varian === 'otomatis', h = `<h2>${e(i.judul)}</h2>`;
  if (f) return h + `<div class="vd vf"><video src="${f}" playsinline loop preload="metadata" controls${a ? ' muted data-auto' : ''}></video></div>`;
  if (y) return h + `<div class="vd" data-yt="${y}"${a ? ' data-auto' : ''}><img src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span></div>`;
  return h + '<div class="vd"><span>▶</span></div><p class="ac">Tempel link YouTube atau alamat berkas video (video/nama.mp4)</p>'; } },
amplop: { n: 'Amplop digital', v: ['standar'], f: [['judul', 'Judul'], ['teks', 'Kalimat', 'a'], ['b1', 'Bank 1'], ['r1', 'No. rekening 1'], ['n1', 'Atas nama 1'], ['b2', 'Bank 2'], ['r2', 'No. rekening 2'], ['n2', 'Atas nama 2']],
  d: { judul: 'Amplop digital', teks: 'Kehadiran dan doa restu Anda sudah menjadi hadiah terbaik. Bila ingin berbagi tanda kasih, dapat melalui rekening berikut.', b1: 'Bank A', r1: '0000000001', n1: 'Dwi Pratama', b2: 'Bank B', r2: '0000000002', n2: 'Ayu Lestari' },
  r: i => `<h2>${e(i.judul)}</h2><p>${br(i.teks)}</p>${[1, 2].map(k => `<div class="rk">${e(i['b' + k])}<b>${e(i['r' + k])}</b>a.n. ${e(i['n' + k])}<br><span class="bt" data-copy="${e(i['r' + k])}">Salin rekening</span></div>`).join('')}` },
rsvp: { n: 'RSVP & ucapan', v: ['standar'], f: [['judul', 'Judul']], d: { judul: 'Konfirmasi kehadiran dan ucapan' },
  r: (i, x) => x.live ? `<h2>${e(i.judul)}</h2><div class="rf"><input name="nama" value="${e(x.nama)}" placeholder="Nama Anda" maxlength="60"${x.kode ? ' readonly' : ''}><select name="hadir"><option>Hadir</option><option>Tidak hadir</option><option>Ragu</option></select><input name="jml" type="number" min="1" max="${+x.maks || 5}" value="1" aria-label="Jumlah orang"><textarea name="pesan" rows="3" maxlength="300" placeholder="Ucapan dan doa"></textarea><input name="web" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><span class="bt" data-kirim>Kirim</span><p class="rs" aria-live="polite"></p></div><div class="uc"></div>`
  : `<h2>${e(i.judul)}</h2><div class="fi">Nama</div><div class="fi">Hadir / Tidak hadir</div><div class="fi" style="height:70px">Ucapan dan doa</div><span class="bt">Kirim ucapan</span>` },
penutup: { n: 'Penutup', v: ['standar'], f: [['teks', 'Teks', 'a'], ['nama', 'Nama penutup']], d: { teks: 'Om Shanti Shanti Shanti Om', nama: 'Matur suksma' },
  r: i => `<p class="ac">${br(i.teks)}</p><h2>${e(i.nama)}</h2>` }
};
const uid = () => Math.random().toString(36).slice(2, 8);
const mk = (t, o = {}, l = 'polos', a = 'tidak') => ({ id: uid(), tipe: t, aktif: true, isi: { ...T[t].d, ...o }, gaya: { varian: T[t].v[0], latar: l, anim: a } });
const preset = () => ({ tema: { pal: 'emas', font: 'klasik' }, blok: [mk('cover', {}, 'gelap', 'muncul'), mk('pembuka'), mk('orang'),
  mk('orang', { peran: 'Mempelai Wanita', nama: 'Ni Luh Ayu Lestari, S.Pd.', ket: 'Putri pertama dari pasangan', ortu: 'Bpk. I Ketut Contoh\n&\nIbu Ni Made Contoh', ig: '@ayulestari' }),
  mk('acara'), mk('peta'), mk('countdown', {}, 'gelap'), mk('kutipan', {}, 'gradien'), mk('galeri'), mk('video'), mk('amplop', {}, 'gradien'), mk('rsvp'), mk('penutup', {}, 'gelap')] });

const ytLoad = (v, auto) => { v.innerHTML = `<iframe class="vy" src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${auto ? `&mute=1&loop=1&playlist=${v.dataset.yt}` : ''}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`; };
const ytCmd = (v, f) => { const i = v.querySelector('iframe'); if (i) i.contentWindow.postMessage(JSON.stringify({ event: 'command', func: f, args: [] }), '*'); };
function tick() {
  document.querySelectorAll('.cdw').forEach(w => {
    let d = new Date((w.dataset.w || '') + '+08:00') - Date.now(); d = isNaN(d) || d < 0 ? 0 : d;
    [...w.children].forEach((c, j) => { c.firstChild.textContent = Math.floor(d / [864e5, 36e5, 6e4, 1e3][j]) % [1e9, 24, 60, 60][j]; });
  });
}
setInterval(tick, 1000);

// Menggambar dokumen undangan ke dalam elemen. o: {tamu, sel, anim}
function paint(el, doc, o = {}) {
  el.classList.remove('pre', 'lock', 'rev');
  const p = PAL[(doc.tema || {}).pal] || PAL.emas, f = FONT[(doc.tema || {}).font] || FONT.klasik;
  el.style.cssText = `--bg:${p.bg};--t:${p.t};--a:${p.a};--d:${p.d};--ff:${f}`;
  el.innerHTML = (doc.blok || []).map((b, i) => {
    if (!b.aktif || !T[b.tipe]) return '';
    const g = b.gaya || {};
    return `<section data-i="${i}" class="b l-${e(g.latar || 'polos')} an-${e(g.anim || 'tidak')} v-${e(g.varian || 'standar')} t-${b.tipe}${i === o.sel ? ' sl' : ''}"${g.latar === 'foto' && su((b.isi || {}).bg) ? ` style="background-image:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url('${su(b.isi.bg)}')"` : ''}>${T[b.tipe].r(b.isi || {}, { tamu: o.tamu || 'Bapak/Ibu/Saudara/i', g, live: o.live, kode: o.kode, maks: o.maks, nama: o.nama })}</section>`;
  }).join('');
  const fx = (doc.tema || {}).efek;
  if (fx && o.fx !== false && !calm()) el.insertAdjacentHTML('afterbegin', `<div class="fx ${e(fx)}" style="--h:${el.clientHeight + 40}px">${Array.from({ length: 14 }, (_, k) => `<i style="left:${Math.round((k * 7 + Math.random() * 6) % 90)}%;width:${8 + Math.floor(Math.random() * 10)}px;height:${8 + Math.floor(Math.random() * 10)}px;animation-duration:${(7 + Math.random() * 7).toFixed(1)}s;animation-delay:-${(Math.random() * 12).toFixed(1)}s"></i>`).join('')}</div>`);
  if (el._io) el._io.disconnect();
  const els = el.querySelectorAll('.b');
  if (o.anim) {
    el.scrollTop = 0;
    el._io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add('on')), { root: el, threshold: .15 });
    els.forEach(x => el._io.observe(x));
  } else els.forEach(x => x.classList.add('on'));
  el._play = o.play !== false;
  if (el._vio) el._vio.disconnect();
  if (el._play) {
    el.querySelectorAll('video[data-auto]').forEach(v => { v.muted = true; });
    el._vio = new IntersectionObserver(es => es.forEach(x => {
      const v = x.target;
      if (v.tagName === 'VIDEO') { x.isIntersecting ? v.play().catch(() => {}) : v.pause(); }
      else if (x.isIntersecting) { v.querySelector('iframe') ? ytCmd(v, 'playVideo') : ytLoad(v, true); }
      else ytCmd(v, 'pauseVideo');
    }), { root: el, threshold: .6 });
    el.querySelectorAll('[data-auto]').forEach(x => el._vio.observe(x));
  }
  if (!el._vc) { el._vc = 1; ['play', 'volumechange'].forEach(t => el.addEventListener(t, ev => { if (ev.target.tagName === 'VIDEO' && !ev.target.muted) window.dispatchEvent(new Event('ud-video')); }, true)); }
  if (!el._yt) {
    el._yt = 1;
    el.addEventListener('click', ev => {
      const v = el._play && ev.target.closest('[data-yt]'); if (!v || v.querySelector('iframe')) return;
      window.dispatchEvent(new Event('ud-video'));
      ytLoad(v, false);
    });
  }
  tick();
}
// Gerbang surat: sebelum dibuka, hanya cover (amplop) yang tampak; setelah dibuka, pembaca "masuk" ke dalam surat.
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function gerbang(el) { if (el.querySelector('.t-cover.v-surat')) { el.classList.add('pre'); el.scrollTop = 0; } }
function buka(el) {
  const cv = el.querySelector('.t-cover.v-surat');
  if (!cv || !el.classList.contains('pre') || cv.classList.contains('open')) return false;
  el.classList.add('lock'); cv.classList.add('open');
  setTimeout(() => { cv.classList.add('gone'); el.classList.remove('pre', 'lock'); el.scrollTop = 0; el.classList.add('rev'); setTimeout(() => el.classList.remove('rev'), 1300); }, calm() ? 0 : 3300);
  return true;
}
window.UD = { e, PAL, FONT, T, mk, preset, paint, buka, gerbang };
})();
