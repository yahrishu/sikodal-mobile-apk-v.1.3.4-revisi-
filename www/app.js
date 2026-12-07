/* SIKODAL Mobile v1.3.4 — aplikasi satu halaman (tanpa framework), TANPA LOGIN, dashboard berfilter
 * v1.3.4: tombol info (i) di tiap kartu dashboard, info NERONA AI di Beranda, halaman pengenalan NERONA AI
 * Rute: #/beranda  #/dasbor/{ncage|nsn|pscn|katalog}  #/cari/{tipe}  #/detail/{tipe}/{kunci}  #/nas/{ncage}/{path}
 *       #/namabaku/{nama|grup|kolokial}  #/nb/{inc}  #/fsc/{fsc}  #/nsg/{nsg}  #/nerona  #/tentang
 * NERONA tetap butuh token di server, jadi aplikasi otomatis meminta "token tamu" (aksi tamu) di belakang layar.
 */
(function () {
  'use strict';

  const VERSI = '1.3.4';
  // Di dalam APK (Capacitor) file aplikasi ada di HP, jadi API dipanggil ke alamat server lengkap.
  // Di browser/PWA: alamat /sikodal-mobile/ memanggil API lewat folder api/ (pembungkus ke sikodal-web/master),
  // alamat lama /sikodal-web/mobile/ tetap memanggil ../master/.
  const APK = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const SERVER_BAWAAN = 'http://192.168.113.9/sikodal-web/master/';
  const API_WEB = /\/sikodal-web\/mobile\//i.test(location.pathname) ? '../master/' : 'api/';
  function alamatServer() {
    let u = (APK ? SERVER_BAWAAN : API_WEB).trim();       // v1.3.4: alamat server tidak bisa diubah dari aplikasi
    return u.endsWith('/') ? u : u + '/';
  }
  const TIPE = {
    ncage:    { nama: 'NCAGE (Entitas Nasional)', pendek: 'NCAGE', label: 'NCAGE · Entitas Nasional', ikon: 'gedung', warna: '#7a0f1a', ph: 'Kode NCAGE, nama perusahaan, kota…' },
    nsn:      { nama: 'NSN',                      pendek: 'NSN', label: 'NSN · Nomor Sediaan Nasional', ikon: 'kode', warna: '#1f5f8b', ph: 'NSN, part number, nama item, NCAGE…' },
    pscn:     { nama: 'PSCN / NSN Sementara',     pendek: 'PSCN', label: 'PSCN · NSN Sementara', ikon: 'jam', warna: '#8a6100', ph: 'PSCN, NIIN, part number, nama item…' },
    namabaku: { nama: 'Pencarian Nama Baku',      pendek: 'Nama Baku', label: 'Nama Baku', ikon: 'buku', warna: '#2f7a4b', href: '#/namabaku' },
    katalog:  { nama: 'Katalog Materiil',         pendek: 'Katalog', label: 'Katalog Materiil', ikon: 'kotak', warna: '#5b3f8c', ph: 'NSN, nama materiil, nomor kontrak, penyedia…' }
  };
  const URUTAN = ['ncage', 'nsn', 'pscn', 'katalog'];          // tab pencarian & dashboard
  const IKON = {
    gedung: '<svg viewBox="0 0 24 24"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3M3 21h18"/></svg>',
    kode:   '<svg viewBox="0 0 24 24"><path d="M4 6v12M7 6v12M11 6v12M14 6v12M18 6v12M20 6v12"/></svg>',
    jam:    '<svg viewBox="0 0 24 24"><path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/></svg>',
    buku:   '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 1 2-2h13v2"/><path d="M9 7h6"/></svg>',
    kotak:  '<svg viewBox="0 0 24 24"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></svg>',
    grup:   '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    kolok:  '<svg viewBox="0 0 24 24"><path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4z"/><path d="M17 9h3v8h-1v3l-3-3h-4"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    file:   '<svg viewBox="0 0 24 24"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    gbr:    '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
    nas:    '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="14" width="16" height="7" rx="1.5"/><path d="M8 6.5h.01M8 17.5h.01M12 6.5h4M12 17.5h4"/></svg>',
    saring: '<svg viewBox="0 0 24 24"><path d="M4 5h16l-6 7.5V19l-4 2v-8.5z"/></svg>',
    cari:   '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>',
    kanan:  '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
    kiri:   '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
    bot:    '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg>',
    kamera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    kirim:  '<svg viewBox="0 0 24 24"><path d="M4 12 20 4l-6 16-3-7z"/></svg>',
    unduh:  '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    info:   '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg>',
    muat:   '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/></svg>',
    grafik: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
    atur:   '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
  };

  const $app = document.getElementById('app');
  const $tab = document.getElementById('tabbar');
  const NB_KOSONG = () => ({ item_name: '', inc: '', definisi: '', uraian: '', status: '', fsc: '', fiig: '', tipe_nama: '' });
  // v1.3: sisa sesi login dari versi lama dihapus — aplikasi kini tanpa login
  simpan('skd_token', null); simpan('skd_user', null);
  simpan('skd_server', null);                  // v1.3.4: alamat server kustom dari versi lama dihapus
  const S = {                                  // state aplikasi
    token: baca('skd_tamu'),                   // token tamu, hanya untuk NERONA
    nerona: baca('skd_nerona') !== '0',
    ringkas: null,                             // angka beranda
    dasbor: {},                                // tipe|filter -> data dashboard
    filter: {},                                // tipe -> filter dashboard yang sedang dipakai
    filterBuka: {},                            // tipe -> panel filter terbuka?
    opsi: {},                                  // tipe -> definisi & pilihan filter dari server
    cari: {},                                  // tipe -> { q, items, hal, lagi }
    nb: { tab: 'nama', f: NB_KOSONG(), items: [], hal: 0, lagi: false, total: null, sudah: false },
    grup: { q: '', data: null },
    kol: { q: '', items: [], hal: 0, lagi: false },
    chat: [],                                  // riwayat NERONA selama aplikasi terbuka
    draft: '',                                 // teks awal untuk NERONA
    neronaMulai: false,                        // v1.3.4: sudah lewat halaman pengenalan NERONA?
    kirimOtomatis: '',                         // contoh pertanyaan dari halaman pengenalan
    pasang: null                               // event beforeinstallprompt (Android)
  };

  /* ================= util ================= */
  function baca(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function simpan(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
  function enc(s) { return encodeURIComponent(s); }
  function angka(n) { return n == null ? '–' : Number(n).toLocaleString('id-ID'); }
  function toast(t) {
    const el = document.getElementById('toast');
    el.textContent = t; el.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), 2600);
  }
  function salin(t) {
    (navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(t) : Promise.reject())
      .then(() => toast('Tersalin: ' + t))
      .catch(() => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('Tersalin: ' + t); } catch (e) {} a.remove(); });
  }
  function lbl(arr) { return (arr || []).map(l => '<span class="lbl ' + esc(l[1]) + '">' + esc(l[0]) + '</span>').join(''); }
  function namaPerangkat() {
    const ua = navigator.userAgent;
    const os = /iPhone|iPad/.test(ua) ? 'iPhone/iPad' : /Android/.test(ua) ? 'Android' : 'Browser';
    return os + ' · ' + (APK ? 'APK' : window.matchMedia('(display-mode: standalone)').matches ? 'aplikasi' : 'browser');
  }
  function ukuran(b) {
    if (!b) return '';
    const s = ['B', 'KB', 'MB', 'GB']; let i = 0;
    while (b >= 1024 && i < 3) { b /= 1024; i++; }
    return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + s[i];
  }
  function tanggal(unix) { return unix ? new Date(unix * 1000).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; }
  function kembali(cadangan) { return () => (history.length > 1 ? history.back() : (location.hash = cadangan)); }
  function skel(n, tinggi) { return Array(n).fill('<div class="skel"' + (tinggi ? ' style="height:' + tinggi + 'px"' : '') + '></div>').join(''); }
  function galat(err, ulang) {
    return `<div class="kosong">${IKON.info}${esc(err.message || err)}${ulang ? '<br><br><button class="btn btn-garis" id="bUlang">Coba lagi</button>' : ''}</div>`;
  }
  /** teks biasa → paragraf HTML (baris kosong = paragraf baru, baris "• " = poin) */
  function paragraf(t) {
    return String(t || '').split(/\n{2,}/).map(p => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
  }
  /** lembar info dari bawah layar; isi = HTML */
  function lembar(judul, isi, aksi) {
    tutupLembar();
    const el = document.createElement('div');
    el.className = 'lembar'; el.id = 'lembar';
    el.innerHTML = `<div class="lembar-latar" data-tutup></div>
      <div class="lembar-kotak" role="dialog" aria-modal="true" aria-label="${esc(judul)}">
        <div class="lembar-pegangan"></div>
        <div class="lembar-kepala">${IKON.info}<b>${esc(judul)}</b><button type="button" class="lembar-x" data-tutup aria-label="Tutup">×</button></div>
        <div class="lembar-isi">${isi}</div>
        ${aksi ? `<div class="lembar-aksi">${aksi}</div>` : ''}
      </div>`;
    document.body.appendChild(el);
    document.body.classList.add('ada-lembar');
    requestAnimationFrame(() => el.classList.add('on'));
    el.querySelectorAll('[data-tutup]').forEach(b => b.onclick = tutupLembar);
    return el;
  }
  function tutupLembar() {
    const el = document.getElementById('lembar');
    document.body.classList.remove('ada-lembar');
    if (el) el.remove();
  }
  window.addEventListener('hashchange', tutupLembar);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutupLembar(); });

  /* ---------- NERONA AI: kepanjangan & penjelasan (dipakai di Beranda dan halaman NERONA) ---------- */
  const NERONA_SINGKATAN = [['N', 'Nomenclature'], ['E', 'Engine'], ['R', 'Recognition'], ['O', 'Of'], ['N', 'NATO'], ['A', 'Approved Item Name']];
  function neronaSingkatan() {
    return `<div class="akronim">${NERONA_SINGKATAN.map(x => `<div><b>${x[0]}</b><span><u>${esc(x[1].charAt(0))}</u>${esc(x[1].slice(1))}</span></div>`).join('')}</div>
      <p class="akronim-arti">Nomenclature Engine Recognition of NATO Approved Item Name: mesin pengenal tata nama untuk <b>Nama Barang Baku NATO</b> (Approved Item Name).</p>`;
  }
  function neronaPenjelasan() {
    return `<p><b>NERONA AI</b> adalah asisten kecerdasan buatan di SIKODAL yang membantu kataloger mencari <b>nama baku NATO</b> untuk sebuah materiel.</p>
      <p>Cukup ketik nama, ciri, atau fungsi barang, atau kirim <b>fotonya</b>. NERONA mencocokkannya dengan database nama baku di SIKODAL, lalu menyarankan
      nama baku (Approved Item Name), kode <b>INC</b>, kelompok <b>FSG/FSC</b>, dan penjelasannya.</p>
      <p class="catatan-kecil">Hasil NERONA bersifat saran. Penetapan nama baku tetap diputuskan kataloger sesuai ketentuan kodifikasi.</p>`;
  }
  function infoNerona() {
    lembar('Apa itu NERONA AI?', neronaSingkatan() + neronaPenjelasan(),
      `<a class="btn btn-ai blok" href="#/nerona">${IKON.bot} Buka NERONA AI</a>`);
  }

  /** footer pengembang */
  function footer() {
    return `<footer class="kaki"><small>Develop By :</small><b>Cahyadi Adiwijaya, S.Kom.,M.Si(Han)</b><span>&amp;</span><b>M. Haris Suhud, S.Kom</b>
      <div class="kaki-v">SIKODAL Mobile v${VERSI} · Puskod Baloghan Kemhan RI</div></footer>`;
  }
  /** kartu hasil pencarian */
  function kartuItem(href, ikon, it) {
    return `<a class="card item" href="${href}">
      <span class="ic">${IKON[ikon]}</span>
      <span class="bd"><div class="t">${esc(it.judul)}</div>${it.sub ? `<div class="s">${esc(it.sub)}</div>` : ''}
        ${it.info ? `<div class="m">${esc(it.info)}</div>` : ''}${lbl(it.label)}</span>
      ${IKON.kanan.replace('<svg', '<svg class="chev"')}
    </a>`;
  }
  /** tab NCAGE / NSN / PSCN / Katalog; awalan '#/cari/' atau '#/dasbor/' */
  function segData(aktif, awalan) {
    awalan = awalan || '#/cari/';
    return '<div class="seg">' + URUTAN.map(t => `<a href="${awalan + t}" class="${t === aktif ? 'on' : ''}" style="--warna:${TIPE[t].warna}">${esc(awalan === '#/cari/' ? TIPE[t].nama : TIPE[t].pendek)}</a>`).join('') + '</div>';
  }
  /** daftar [label, nilai] → <dl> */
  function dl(field) {
    return '<dl class="card field">' + (field && field.length ? field.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')
      : '<div><dd>Tidak ada data tambahan.</dd></div>') + '</dl>';
  }
  /** tombol tautan ke data lain: ['label','nb',inc] | ['label','detail',tipe,kunci] | ['label','cari',tipe,q] */
  function tautanHtml(list) {
    if (!list || !list.length) return '';
    return '<div class="tautan">' + list.map(t => {
      const href = t[1] === 'nb' ? '#/nb/' + enc(t[2]) : t[1] === 'detail' ? '#/detail/' + t[2] + '/' + enc(t[3]) : '#/cari/' + t[2];
      return `<a class="chip" href="${href}"${t[1] === 'cari' ? ` data-cari="${esc(t[2])}" data-q="${esc(t[3])}"` : ''}>${esc(t[0])}${IKON.kanan}</a>`;
    }).join('') + '</div>';
  }
  /** klik tombol yang membawa kata kunci ke halaman Cari */
  function pasangDataCari(root) {
    root.querySelectorAll('[data-cari]').forEach(a => a.addEventListener('click', () => {
      S.cari[a.dataset.cari] = { q: a.dataset.q, items: [], hal: 0, lagi: false }; S.qTerakhir = a.dataset.q;
    }));
  }

  /* ================= API ================= */
  async function api(aksi, data, file, sudahUlang) {
    if (!navigator.onLine) throw new Error(APK ? 'HP tidak tersambung ke jaringan. Sambungkan ke Wi-Fi kantor atau VPN.' : 'Tidak ada koneksi internet.');
    const fd = new FormData();
    if (file !== 'api_ai_namabaku.php') fd.append('aksi', aksi);
    Object.entries(data || {}).forEach(([k, v]) => fd.append(k, v));
    const headers = { 'X-Requested-With': 'XMLHttpRequest' };
    if (S.token) headers['X-Sikodal-Token'] = S.token;
    let res;
    try {
      res = await fetch(alamatServer() + (file || 'api_mobile.php'), { method: 'POST', body: fd, cache: 'no-store', headers });
    } catch (e) { throw new Error(APK ? 'Server tidak bisa dihubungi. Pastikan HP tersambung Wi-Fi kantor atau VPN.' : 'Server tidak bisa dihubungi. Periksa koneksi internet.'); }
    let j = null;
    try { j = await res.json(); } catch (e) { throw new Error('Respons server tidak valid (HTTP ' + res.status + ').'); }
    const pesan = j.pesan || j.error || '';
    // token tamu kedaluwarsa / ditolak → minta token baru sekali, lalu ulangi
    const sesiHabis = res.status === 401 || (file === 'api_ai_namabaku.php' && j.ok === false && /sesi|login|token|unauthori/i.test(pesan));
    if (sesiHabis && aksi !== 'tamu' && !sudahUlang) {
      S.token = null; simpan('skd_tamu', null);
      await tokenTamu();
      return api(aksi, data, file, true);
    }
    if (j.ok === false || j.error) throw new Error(pesan || 'Terjadi kesalahan.');
    return j;
  }

  /** Token tamu untuk NERONA — diminta otomatis, pengguna tidak perlu login */
  let mintaTamu = null;
  function tokenTamu() {
    if (S.token) return Promise.resolve(S.token);
    if (!mintaTamu) {
      mintaTamu = api('tamu', { perangkat: namaPerangkat() }).then(j => {
        S.token = j.token; simpan('skd_tamu', j.token);
        if (j.nerona === false) { S.nerona = false; simpan('skd_nerona', '0'); }
        return j.token;
      }).finally(() => { mintaTamu = null; });
    }
    return mintaTamu;
  }

  /* ================= router ================= */
  function rute() {
    const h = location.hash.replace(/^#\/?/, '').split('/').map(s => { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (h[0] === '' || h[0] === 'login') { location.replace('#/beranda'); return; }
    if (h[0] === 'akun') { location.replace('#/tentang'); return; }
    window.scrollTo(0, 0);
    const tab = { beranda: 'beranda', tentang: 'beranda', dasbor: 'dasbor', cari: 'cari', detail: 'cari', nas: 'cari',
      namabaku: 'namabaku', nb: 'namabaku', fsc: 'namabaku', nsg: 'namabaku', nerona: 'nerona' }[h[0]];
    $tab.hidden = !tab;
    $tab.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
    switch (h[0]) {
      case 'beranda': return halBeranda();
      case 'tentang': return halTentang();
      case 'dasbor': return halDasbor(URUTAN.includes(h[1]) ? h[1] : (S.dasborTipe || 'ncage'));
      case 'cari': return h[1] === 'namabaku' ? location.replace('#/namabaku') : halCari(URUTAN.includes(h[1]) ? h[1] : 'ncage');
      case 'detail': return h[1] === 'namabaku' ? location.replace('#/nb/' + enc(h[2] || '')) : halDetail(h[1], h.slice(2).join('/'));
      case 'nas': return halNas(h[1], h.slice(2).join('/'));
      case 'namabaku': return halNamaBaku(['nama', 'grup', 'kolokial'].includes(h[1]) ? h[1] : S.nb.tab);
      case 'nb': return halNb(h[1]);
      case 'fsc': return halFsc(h[1]);
      case 'nsg': return halNsg(h[1]);
      case 'nerona': return halNerona();
    }
    location.replace('#/beranda');
  }
  window.addEventListener('hashchange', rute);

  /* ================= BERANDA ================= */
  function halBeranda() {
    const jam = new Date().getHours();
    const salam = jam < 11 ? 'Selamat pagi' : jam < 15 ? 'Selamat siang' : jam < 18 ? 'Selamat sore' : 'Selamat malam';
    $app.innerHTML = `
      <div class="page">
        <div class="hero" style="padding-bottom:48px">
          <div class="brand"><img src="icons/logo.png" alt=""><div><b>SIKODAL</b><small>Puskod Baloghan Kemhan RI</small></div>
            <a class="hero-atur" href="#/tentang" aria-label="Tentang & pengaturan">${IKON.atur}</a></div>
          <h1>${esc(salam)}</h1>
          <p>Data kodifikasi materiel dalam genggaman.</p>
        </div>
        <div class="stats" id="stats">${skel(4)}<div class="skel lebar"></div></div>
        <div class="isi">
          <form class="kotak-cari" style="margin:4px 0 0" id="fCepat">${IKON.cari}<input id="qCepat" placeholder="Cari NCAGE, NSN, PSCN, nama baku, katalog…" enterkeyhint="search"></form>
          <div class="petunjuk" style="margin:6px 4px 0">Kode NCAGE, nomor NSN, dan INC dikenali otomatis.</div>
          ${S.nerona ? `<div class="ai-wrap"><a class="ai-banner" href="#/nerona"><span class="bot">${IKON.bot}</span><span><b>Tanya NERONA AI</b><small>Foto atau sebutkan materiel, NERONA carikan nama bakunya.</small></span></a>
            <button type="button" class="ai-info" id="bInfoNerona" aria-label="Apa itu NERONA AI?">${IKON.info}<span>Info</span></button></div>` : ''}
          <div class="judul-seksi">Dashboard</div>
          <div class="menu-dasbor">${URUTAN.map(t => `<a href="#/dasbor/${t}" style="--warna:${TIPE[t].warna}"><span class="ic">${IKON[TIPE[t].ikon]}</span><b>${esc(TIPE[t].pendek)}</b><small>Grafik &amp; statistik</small></a>`).join('')}</div>
          <div id="bannerPasang"></div>
        </div>
        ${footer()}
      </div>`;
    document.getElementById('fCepat').addEventListener('submit', e => {
      e.preventDefault();
      const q = document.getElementById('qCepat').value.trim();
      if (q.length < 2) return toast('Ketik minimal 2 karakter.');
      const d = q.replace(/\D/g, '');
      if (/^\d{3,6}$/.test(q)) {                                  // INC → Pencarian Nama Baku
        S.nb.f = Object.assign(NB_KOSONG(), { inc: q }); S.nb.items = []; S.nb.sudah = false;
        location.hash = '#/namabaku/nama'; return;
      }
      const tipe = /^(?=.*\d)(?=.*[A-Z])[0-9A-Z]{5}$/i.test(q) ? 'ncage'
        : (d.length === 13 || /^\d{4}-\d{2}-\d{3}-\d{4}$/.test(q)) ? 'nsn'
        : /[A-Z]{2,}-?\d/i.test(q) && q.includes('-') ? 'pscn' : 'ncage';
      S.cari[tipe] = { q, items: [], hal: 0, lagi: false }; S.qTerakhir = q;
      location.hash = '#/cari/' + tipe;
    });
    tampilBannerPasang();
    const bin = document.getElementById('bInfoNerona'); if (bin) bin.onclick = infoNerona;
    const isi = j => {
      const kartu = [
        ['ncage', j.ncage, angka(j.ncage_aktif) + ' NCAGESD A'],
        ['nsn', j.nsn, 'Nomor Sediaan Nasional'],
        ['pscn', j.pscn, 'Kode sementara'],
        ['katalog', j.katalog, angka(j.katalog_nsn) + ' NSN tercatat']];
      const nb = [['nama', 'Nama Baku', j.namabaku_total != null ? j.namabaku_total : j.namabaku], ['grup', 'Grup Kelas', j.grupkelas], ['kolokial', 'Coloquial Name', j.coloquial]];
      const el = document.getElementById('stats');
      if (el) el.innerHTML = kartu.map(k => `<a class="stat" href="#/dasbor/${k[0]}" style="--warna:${TIPE[k[0]].warna}"><small>${esc(TIPE[k[0]].nama)}</small><b>${angka(k[1])}</b><span>${esc(k[2])}</span></a>`).join('') +
        `<div class="stat lebar nb-stat" style="--warna:${TIPE.namabaku.warna}"><a class="nb-judul" href="#/namabaku/nama"><small>Pencarian Nama Baku</small>${IKON.kanan}</a>
          <div class="nb-tiga">${nb.map(x => `<a href="#/namabaku/${x[0]}"><b>${angka(x[2])}</b><span>${x[1]}</span></a>`).join('')}</div></div>`;
    };
    if (S.ringkas) isi(S.ringkas);
    api('ringkas').then(j => {
      S.ringkas = j;
      if (j.nerona === false && S.nerona) { S.nerona = false; simpan('skd_nerona', '0'); }
      if (j.nerona === true && !S.nerona) { S.nerona = true; simpan('skd_nerona', '1'); }
      if (location.hash.startsWith('#/beranda')) isi(j);
    }).catch(err => { if (S.ringkas) return; const el = document.getElementById('stats'); if (el) el.innerHTML = '<div class="card kosong" style="grid-column:1/-1;padding:16px">' + esc(err.message) + '</div>'; });
  }

  function tampilBannerPasang() {
    if (APK) return;
    const el = document.getElementById('bannerPasang');
    if (!el || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    if (S.pasang) {
      el.innerHTML = `<div class="banner">${IKON.unduh}<span>Pasang SIKODAL di layar utama supaya bisa dibuka seperti aplikasi.</span><button class="btn btn-emas" id="bPasang" style="height:34px;padding:0 12px">Pasang</button></div>`;
      document.getElementById('bPasang').onclick = () => { S.pasang.prompt(); S.pasang = null; el.innerHTML = ''; };
    } else if (ios) {
      el.innerHTML = `<div class="banner">${IKON.info}<span>Di iPhone: buka di <b>Safari</b>, ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas), lalu pilih <b>Tambah ke Layar Utama</b>.</span></div>`;
    }
  }

  /* ================= DASHBOARD BERFILTER (v1.3.3) =================
   * Seperti halaman Data NCAGE di sikodal-web: semua angka, grafik, dan daftar data mengikuti filter.
   * Filter dibuat dari definisi server (aksi dasbor_opsi). Mengetuk kartu status / bar grafik = menambah filter.
   */
  const WARNA_STATUS = { ok: '#2f7a4b', soon: '#d97706', exp: '#b42318', inv: '#b9adaf' };

  function filterAwal(tipe) {
    return tipe === 'ncage' ? { acuan: hariIni(), status: 'semua' } : {};
  }
  function hariIni() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function tglId(s) { if (!s) return ''; const p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function filterDari(tipe) { return S.filter[tipe] || (S.filter[tipe] = filterAwal(tipe)); }
  /** filter yang benar-benar aktif (beda dari bawaan) */
  function filterAktif(tipe) {
    const f = filterDari(tipe), awal = filterAwal(tipe);
    return Object.keys(f).filter(k => f[k] && f[k] !== awal[k]);
  }
  function paramFilter(tipe) {
    const p = { tipe }, f = filterDari(tipe);
    Object.keys(f).forEach(k => { if (f[k]) p['f_' + k] = f[k]; });
    return p;
  }
  /** label nilai filter untuk chip, mis. "Provinsi: JAWA BARAT" */
  function teksFilter(def, v) {
    if (!def) return v;
    if (def.jenis === 'tanggal') return def.label + ': ' + tglId(v);
    if (def.jenis === 'pilih') {
      const semua = (def.opsi || []).concat(...Object.values(def.peta || {}));
      const o = semua.find(x => x[0] === v);
      return def.label + ': ' + (o ? o[1] : v);
    }
    return def.label + ': ' + v;
  }

  function halDasbor(tipe) {
    S.dasborTipe = tipe;
    filterDari(tipe);
    const t = TIPE[tipe];
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><h2>Dashboard ${esc(t.pendek)}</h2><button class="ikon" id="bSegar" aria-label="Muat ulang">${IKON.muat}</button></div>
        ${segData(tipe, '#/dasbor/')}
        <div style="--warna:${t.warna}">
          <details class="saring fd" id="dFilter" ${S.filterBuka[tipe] ? 'open' : ''}>
            <summary>${IKON.saring}<span>Filter data</span><span class="lbl biru" id="jmlFilter" style="margin:0" hidden></span></summary>
            <div id="isiFilter"><div style="padding:0 14px 14px">${skel(2, 44)}</div></div>
          </details>
          <div class="fd-chip" id="chipFilter"></div>
          <div id="isiDasbor"><div class="kpi-grid">${skel(4, 84)}</div><div class="isi">${skel(2, 200)}</div></div>
        </div>
      </div>`;
    const $i = document.getElementById('isiDasbor'), $f = document.getElementById('isiFilter');
    const $chip = document.getElementById('chipFilter'), $det = document.getElementById('dFilter');
    let nomor = 0, nomorData = 0, timer = null;
    const daftar = { items: [], hal: 0, lagi: false, total: null };

    $det.addEventListener('toggle', () => { S.filterBuka[tipe] = $det.open; });

    /* ---------- panel filter ---------- */
    function defFilter(id) { return (S.opsi[tipe] || []).find(d => d.id === id); }
    function opsiUntuk(def) {
      if (def.induk) {
        const induk = filterDari(tipe)[def.induk];
        if (induk && def.peta) return def.peta[induk] || [];
      }
      return def.opsi || [];
    }
    function htmlField(def) {
      const f = filterDari(tipe), v = f[def.id] || '';
      const id = 'fd_' + def.id;
      let isi;
      if (def.jenis === 'tanggal') {
        isi = `<input type="date" id="${id}" data-f="${def.id}" value="${esc(v)}">`;
      } else if (def.jenis === 'pilih') {
        const list = opsiUntuk(def);
        const ada = !v || list.some(o => o[0] === v);
        isi = `<select id="${id}" data-f="${def.id}">${def.wajib ? '' : `<option value="">${esc(def.ph || 'Semua')}</option>`}
          ${ada ? '' : `<option value="${esc(v)}" selected>${esc(v)}</option>`}
          ${list.map(o => `<option value="${esc(o[0])}"${o[0] === v ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
      } else {
        isi = `<input type="search" id="${id}" data-f="${def.id}" value="${esc(v)}" placeholder="${esc(def.ph || '')}" autocomplete="off" enterkeyhint="search"${def.kapital ? ' autocapitalize="characters"' : ''}>`;
      }
      return `<div class="isian${def.jenis === 'tanggal' || def.jenis === 'teks' ? '' : ' pilih'}"><label for="${id}">${esc(def.label)}</label>${isi}</div>`;
    }
    function renderFilter() {
      const defs = S.opsi[tipe];
      if (!defs) return;
      $f.innerHTML = `<div class="fd-isi">
          <div class="grid2">${defs.map(htmlField).join('')}</div>
          <div class="fd-aksi">
            ${tipe === 'ncage' ? '<button type="button" class="btn btn-garis" id="bHariIni">Acuan hari ini</button>' : ''}
            <button type="button" class="btn btn-garis" id="bResetF">Reset filter</button>
          </div></div>`;
      $f.querySelectorAll('[data-f]').forEach(el => {
        const ubah = () => setFilter(el.dataset.f, el.value.trim(), el.tagName === 'INPUT' && el.type === 'search');
        el.addEventListener(el.type === 'search' ? 'input' : 'change', ubah);
        if (el.type === 'search') el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
      });
      const bh = document.getElementById('bHariIni');
      if (bh) bh.onclick = () => setFilter('acuan', hariIni());
      document.getElementById('bResetF').onclick = () => { S.filter[tipe] = filterAwal(tipe); renderFilter(); muatUlang(); toast('Filter direset'); };
    }
    function renderChip() {
      const aktif = filterAktif(tipe), f = filterDari(tipe);
      const $j = document.getElementById('jmlFilter');
      $j.hidden = !aktif.length; $j.textContent = aktif.length + ' aktif';
      $chip.innerHTML = aktif.length ? aktif.map(k => `<button type="button" class="chip fd-c" data-hapus="${esc(k)}">${esc(teksFilter(defFilter(k), f[k]))}<span aria-label="Hapus">×</span></button>`).join('') +
        (aktif.length > 1 ? '<button type="button" class="fd-semua" id="bHapusSemua">Hapus semua</button>' : '') : '';
      $chip.querySelectorAll('[data-hapus]').forEach(b => b.onclick = () => setFilter(b.dataset.hapus, filterAwal(tipe)[b.dataset.hapus] || ''));
      const hs = document.getElementById('bHapusSemua');
      if (hs) hs.onclick = () => { S.filter[tipe] = filterAwal(tipe); renderFilter(); muatUlang(); };
    }

    /** ubah satu filter (+ induk/anak) lalu muat ulang */
    function setFilter(id, nilai, ketik, indukId, indukNilai) {
      const f = filterDari(tipe);
      if (indukId) f[indukId] = indukNilai;
      f[id] = nilai || (filterAwal(tipe)[id] || '');
      if (tipe === 'ncage' && id === 'acuan' && !f.acuan) f.acuan = hariIni();
      if (f.dari && f.sampai && f.dari > f.sampai) { const x = f.dari; f.dari = f.sampai; f.sampai = x; }
      // pilihan anak (kota / FSC) harus sesuai induknya
      (S.opsi[tipe] || []).forEach(d => {
        if (d.induk && (d.induk === id || d.induk === indukId) && f[d.id] && f[d.induk] && d.peta && !(d.peta[f[d.induk]] || []).some(o => o[0] === f[d.id])) f[d.id] = '';
      });
      if (!ketik) renderFilter(); else renderChip();
      clearTimeout(timer);
      timer = setTimeout(muatUlang, ketik ? 500 : 0);
    }

    /* ---------- angka & grafik ---------- */
    async function muatUlang(paksa) {
      renderChip();
      const n = ++nomor;
      const kunci = tipe + '|' + JSON.stringify(paramFilter(tipe));
      daftar.items = []; daftar.hal = 0; daftar.lagi = false; daftar.total = null;
      if (!paksa && S.dasbor[kunci]) { render(S.dasbor[kunci]); return muatData(true); }
      $i.classList.add('memuat');
      try {
        const d = await api('dasbor', Object.assign(paramFilter(tipe), paksa ? { segar: Date.now() } : {}));
        if (n !== nomor) return;
        S.dasbor[kunci] = d;
        if (location.hash.startsWith('#/dasbor')) { render(d); muatData(true); }
      } catch (err) {
        if (n !== nomor) return;
        $i.innerHTML = galat(err, true); document.getElementById('bUlang').onclick = () => muatUlang(true);
      }
      $i.classList.remove('memuat');
    }

    function render(d) {
      const f = filterDari(tipe), stNcage = tipe === 'ncage' ? f.status : null;
      const ganjil = d.kpi.length % 2 === 1;
      $i.innerHTML = `<div class="dasbor">
          <div class="kpi-grid">${d.kpi.map((k, i) => {
            const kelas = 'kpi' + (i === 0 ? ' utama' : '') + (i === 0 && ganjil ? ' lebar' : '') + (k[3] ? ' klik st-' + k[3] : '') + (k[3] && k[3] === stNcage ? ' on' : '') + (k[4] ? ' ber-info' : '');
            const isi = `<small>${esc(k[0])}</small><b>${angka(k[1])}</b><span>${esc(k[2])}</span>`;
            const info = k[4] ? `<button type="button" class="kpi-i" data-info="${i}" aria-label="Penjelasan ${esc(k[0])}">${IKON.info}</button>` : '';
            return k[3] ? `<div class="${kelas}" role="button" tabindex="0" data-st="${esc(k[3])}">${isi}${info}</div>` : `<div class="${kelas}">${isi}${info}</div>`;
          }).join('')}</div>
          <div class="petunjuk" style="margin:6px 16px 0">Ketuk ikon ⓘ di kartu untuk melihat arti angkanya.</div>
          ${tipe === 'ncage' ? `<div class="petunjuk" style="margin:6px 16px 0">Ketuk kartu untuk memfilter status · acuan ${esc(tglId(f.acuan))} · masa berlaku 5 tahun sejak Date Last Change International</div>` : ''}
          <button type="button" class="btn btn-garis blok cari-dari-dasbor" id="bKeDaftar">${IKON.cari} Lihat daftar data sesuai filter</button>
          ${d.grafik.length ? d.grafik.map((g, i) => grafikHtml(g, i, tipe)).join('') : `<div class="kosong">${IKON.info}Tidak ada data yang cocok dengan filter.</div>`}
          <div class="judul-seksi" id="judulDaftar" style="margin:22px 16px 6px">Data sesuai filter</div>
          <div class="ringkas-hasil" id="infoDaftar" style="margin-top:0"></div>
          <div class="daftar" id="daftarDasbor">${skel(3)}</div>
          <div class="petunjuk" style="text-align:center;margin:14px 16px 4px">Semua angka, grafik, dan daftar mengikuti filter · data per ${esc(d.diperbarui || '-')}${tipe === 'pscn' ? '<br>Grafik & daftar PSCN tidak menampilkan 2 pabrikan yang dirahasiakan; total tetap menghitung semua.' : ''}</div>
        </div>`;
      $i.querySelectorAll('[data-st]').forEach(b => {
        const pilih = () => setFilter('status', b.dataset.st === stNcage ? 'semua' : b.dataset.st);
        b.onclick = pilih;
        b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(); } };
      });
      $i.querySelectorAll('[data-info]').forEach(b => b.onclick = e => {
        e.stopPropagation();
        const k = d.kpi[+b.dataset.info];
        lembar(k[0] + ' · ' + angka(k[1]), `<div class="info-angka"><b>${angka(k[1])}</b><span>${esc(k[2])}</span></div>` + paragraf(k[4]) +
          `<p class="catatan-kecil">Dashboard ${esc(TIPE[tipe].pendek)} · angka mengikuti filter yang sedang aktif${filterAktif(tipe).length ? ' (' + filterAktif(tipe).length + ' filter)' : ''}.</p>`);
      });
      $i.querySelectorAll('[data-fil]').forEach(b => b.onclick = () => {
        const x = JSON.parse(b.dataset.fil);
        setFilter(x[0], x[1], false, x[2], x[3]);
        toast('Filter: ' + teksFilter(defFilter(x[0]), x[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.getElementById('bKeDaftar').onclick = () => document.getElementById('judulDaftar').scrollIntoView({ behavior: 'smooth', block: 'start' });
      pasangDataCari($i);
      $i.querySelectorAll('.kl').forEach(pasangKolom);
    }

    /* ---------- daftar data sesuai filter ---------- */
    async function muatData(baru) {
      const n = ++nomorData;
      const $d = document.getElementById('daftarDasbor');
      if (!$d) return;
      if (baru) { daftar.items = []; daftar.hal = 0; $d.innerHTML = skel(3); }
      else { const bl = document.getElementById('bLagiD'); if (bl) { bl.disabled = true; bl.innerHTML = '<span class="spin" style="width:18px;height:18px;border-width:2px"></span>'; } }
      try {
        const j = await api('dasbor_data', Object.assign(paramFilter(tipe), { hal: daftar.hal + 1 }));
        if (n !== nomorData || !document.getElementById('daftarDasbor')) return;
        daftar.items = daftar.items.concat(j.items); daftar.hal = j.hal; daftar.lagi = !!j.lagi;
        if (j.total != null) daftar.total = j.total;
        renderData();
      } catch (err) {
        if (n !== nomorData) return;
        $d.innerHTML = galat(err, true); document.getElementById('bUlang').onclick = () => muatData(true);
      }
    }
    function renderData() {
      const $d = document.getElementById('daftarDasbor');
      document.getElementById('infoDaftar').innerHTML = daftar.total != null
        ? `<b>${angka(daftar.total)}</b> ${esc(TIPE[tipe].pendek)} cocok · menampilkan ${angka(daftar.items.length)}` : '';
      if (!daftar.items.length) { $d.innerHTML = `<div class="kosong">${IKON.info}Tidak ada data yang cocok dengan filter.</div>`; return; }
      $d.innerHTML = daftar.items.map(it => kartuItem('#/detail/' + tipe + '/' + enc(it.kunci), TIPE[tipe].ikon, it)).join('') +
        (daftar.lagi ? '<button class="btn btn-garis blok" id="bLagiD" style="margin-top:4px">Muat lebih banyak</button>' : '');
      const bl = document.getElementById('bLagiD'); if (bl) bl.onclick = () => muatData(false);
    }

    /* ---------- mulai ---------- */
    document.getElementById('bSegar').onclick = () => { S.dasbor = {}; muatUlang(true); };
    if (S.opsi[tipe]) renderFilter();
    else api('dasbor_opsi', { tipe }).then(j => {
      S.opsi[tipe] = j.filter;
      if (location.hash.startsWith('#/dasbor') && S.dasborTipe === tipe && document.getElementById('isiFilter')) { renderFilter(); renderChip(); }
    }).catch(err => { $f.innerHTML = `<div class="petunjuk" style="margin:0 14px 14px">Filter belum bisa dimuat: ${esc(err.message)}</div>`; });
    muatUlang(false);
  }

  function grafikHtml(g, i, tipe) {
    const kepala = `<div class="gr-kepala"><b>${esc(g.judul)}</b>${g.ket ? `<small>${esc(g.ket)}</small>` : ''}</div>`;
    if (g.jenis === 'donat') return `<div class="card grafik">${kepala}${donat(g)}</div>`;
    if (g.jenis === 'kolom') return `<div class="card grafik">${kepala}${kolom(g, i)}</div>`;
    if (g.jenis === 'daftar') return `<div class="card grafik">${kepala}<div class="gr-daftar">${g.items.map(it => `
        <a href="#/detail/${tipe}/${enc(it.d)}"><span><b>${esc(it.k)}</b><small>${esc(it.l)}</small></span><span class="lbl soon">${esc(it.l2)}</span></a>`).join('')}</div></div>`;
    return `<div class="card grafik">${kepala}${batang(g)}</div>`;
  }

  /** batang horizontal berperingkat; diketuk → tambah filter */
  function batang(g) {
    const maks = Math.max(1, ...g.items.map(x => x.n));
    return '<div class="bt">' + g.items.map(it => {
      const isi = `<span class="bt-lbl"><b>${esc(it.k)}</b>${it.l ? `<small>${esc(it.l)}</small>` : ''}</span><span class="bt-n">${angka(it.n)}</span>
        <span class="bt-trek"><i style="width:${Math.max(1.5, it.n / maks * 100).toFixed(1)}%"></i></span>`;
      if (it.f) return `<button type="button" class="bt-baris" data-fil='${esc(JSON.stringify(it.f))}'>${isi}</button>`;
      if (g.cari && it.q) return `<a class="bt-baris" href="#/cari/${g.cari}" data-cari="${esc(g.cari)}" data-q="${esc(it.q)}">${isi}</a>`;
      return `<div class="bt-baris">${isi}</div>`;
    }).join('') + '</div>';
  }

  /** kolom per tahun; ketuk kolom untuk melihat angkanya */
  function kolom(g) {
    const maks = Math.max(1, ...g.items.map(x => x.n));
    const pendek = g.items.length > 6;
    const akhir = g.items.length - 1;
    return `<div class="kl" data-items='${esc(JSON.stringify(g.items.map(x => [x.k, x.n])))}'>
      <div class="kl-info"><b>${angka(g.items[akhir].n)}</b><span>tahun ${esc(g.items[akhir].k)}</span></div>
      <div class="kl-area">${g.items.map((it, i) => `<button type="button" class="kl-col${i === akhir ? ' on' : ''}" data-i="${i}" aria-label="${esc(it.k)}: ${angka(it.n)}">
        <span class="kl-bar"><i style="height:${it.n ? Math.max(2, it.n / maks * 100).toFixed(1) : 0}%"></i></span>
        <small>${esc(pendek ? "'" + String(it.k).slice(-2) : it.k)}</small></button>`).join('')}</div></div>`;
  }
  function pasangKolom(el) {
    const items = JSON.parse(el.dataset.items);
    el.querySelectorAll('.kl-col').forEach(b => b.addEventListener('click', () => {
      el.querySelectorAll('.kl-col').forEach(x => x.classList.toggle('on', x === b));
      const it = items[+b.dataset.i];
      el.querySelector('.kl-info').innerHTML = `<b>${angka(it[1])}</b><span>tahun ${esc(it[0])}</span>`;
    }));
  }

  /** donat status + legenda (label & angka selalu tampil); legenda bisa diketuk untuk memfilter */
  function donat(g) {
    const total = g.items.reduce((a, x) => a + x.n, 0) || 1;
    const isi = g.items.filter(x => x.n > 0);
    let jalan = 0;
    const jarak = isi.length > 1 ? 0.8 : 0;
    const busur = isi.map(it => {
      const p = it.n / total * 100, pj = Math.max(0.01, p - jarak);
      const s = `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${WARNA_STATUS[it.s] || '#999'}" stroke-width="6"
        stroke-dasharray="${pj.toFixed(3)} ${(100 - pj).toFixed(3)}" stroke-dashoffset="${(25 - jalan).toFixed(3)}"/>`;
      jalan += p; return s;
    }).join('');
    return `<div class="donat"><div class="donat-svg"><svg viewBox="0 0 42 42">${busur}</svg>
        <div class="donat-tengah"><b>${angka(g.items.reduce((a, x) => a + x.n, 0))}</b><small>total</small></div></div>
      <div class="donat-leg">${g.items.map(it => `<${it.f ? `button type="button" data-fil='${esc(JSON.stringify(it.f))}'` : 'div'}><i style="background:${WARNA_STATUS[it.s] || '#999'}"></i><span>${esc(it.k)}</span>
        <b>${angka(it.n)}</b><small>${(it.n / total * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</small></${it.f ? 'button' : 'div'}>`).join('')}</div></div>`;
  }

  /* ================= CARI (NCAGE, NSN, PSCN, Katalog) ================= */
  function halCari(tipe) {
    const st = S.cari[tipe] || (S.cari[tipe] = { q: '', items: [], hal: 0, lagi: false });
    if (!st.q && S.qTerakhir) st.q = S.qTerakhir;          // bawa kata kunci saat pindah tab
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><h2>Cari Data Kodifikasi</h2></div>
        ${segData(tipe)}
        <form class="kotak-cari" id="fCari">${IKON.cari}<input id="q" value="${esc(st.q)}" placeholder="${esc(TIPE[tipe].ph)}" enterkeyhint="search" autocomplete="off" autocapitalize="characters">
          <button type="button" class="hapus" id="bHapus" ${st.q ? '' : 'hidden'}>×</button></form>
        <div class="daftar" id="daftar"></div>
      </div>`;
    const $q = document.getElementById('q'), $d = document.getElementById('daftar'), $h = document.getElementById('bHapus');
    let timer = null, nomor = 0;

    function render() {
      if (!st.q || st.q.length < 2) {
        $d.innerHTML = `<div class="kosong">${IKON.cari}Ketik minimal 2 karakter untuk mencari ${esc(TIPE[tipe].nama)}.</div>`; return;
      }
      if (!st.items.length) { $d.innerHTML = `<div class="kosong">${IKON.info}Tidak ada ${esc(TIPE[tipe].nama)} untuk “${esc(st.q)}”.</div>`; return; }
      $d.innerHTML = st.items.map(it => kartuItem('#/detail/' + tipe + '/' + enc(it.kunci), TIPE[tipe].ikon, it)).join('') +
        (st.lagi ? '<button class="btn btn-garis blok" id="bLagi" style="margin-top:4px">Muat lebih banyak</button>' : '');
      const bl = document.getElementById('bLagi');
      if (bl) bl.onclick = () => muat(false);
    }

    async function muat(baru) {
      const n = ++nomor;
      if (baru) { st.items = []; st.hal = 0; st.lagi = false; $d.innerHTML = skel(3); }
      else { const bl = document.getElementById('bLagi'); if (bl) { bl.disabled = true; bl.innerHTML = '<span class="spin" style="width:18px;height:18px;border-width:2px"></span>'; } }
      try {
        const j = await api('cari', { tipe, q: st.q, hal: st.hal + 1 });
        if (n !== nomor) return;
        st.items = st.items.concat(j.items); st.hal = j.hal || st.hal + 1; st.lagi = !!j.lagi;
        render();
      } catch (err) {
        if (n !== nomor) return;
        $d.innerHTML = galat(err, true);
        document.getElementById('bUlang').onclick = () => muat(true);
      }
    }

    $q.addEventListener('input', () => {
      st.q = $q.value.trim(); $h.hidden = !$q.value; S.qTerakhir = st.q;
      clearTimeout(timer);
      if (st.q.length < 2) { nomor++; st.items = []; render(); return; }
      timer = setTimeout(() => muat(true), 400);
    });
    document.getElementById('fCari').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); $q.blur(); if (st.q.length >= 2) muat(true); });
    $h.onclick = () => { $q.value = ''; st.q = ''; S.qTerakhir = ''; st.items = []; $h.hidden = true; render(); $q.focus(); };

    if (st.q.length >= 2 && !st.items.length) muat(true); else render();
    if (!st.q) setTimeout(() => $q.focus(), 150);
  }

  /* ================= DETAIL (NCAGE, NSN, PSCN, Katalog) ================= */
  async function halDetail(tipe, kunci) {
    if (!TIPE[tipe] || TIPE[tipe].href || !kunci) { location.replace('#/cari/ncage'); return; }
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Detail ${esc(TIPE[tipe].nama)}</h2></div>
        <div id="isiDetail"><div class="isi"><div class="skel" style="height:110px"></div><br><div class="skel" style="height:260px"></div></div></div>
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/cari/' + tipe);
    const $i = document.getElementById('isiDetail');
    try {
      const d = await api('detail', { tipe, kunci });
      let html = `<div class="detail-kepala"><small>${esc(TIPE[tipe].label)}</small><h3>${esc(d.judul)}</h3>${d.sub ? `<p>${esc(d.sub)}</p>` : ''}
        <button class="salin" id="bSalin">Salin</button></div>`;
      if (d.status) {
        const w = { ok: 'var(--ok)', soon: 'var(--warn)', exp: 'var(--bad)', inv: '#8a7a7c' }[d.status.kode];
        const sisa = d.status.sisa == null ? '' : d.status.sisa < 0 ? ' · lewat ' + angka(-d.status.sisa) + ' hari' : ' · sisa ' + angka(d.status.sisa) + ' hari';
        html += `<div class="card masa"><span class="dot" style="background:${w}"></span><div><b style="color:${w}">${esc(d.status.label)}</b>
          <small>Masa berlaku 5 tahun${d.status.sampai ? ', s.d. ' + esc(d.status.sampai) : ''}${sisa}</small></div></div>`;
      }
      if (d.nas) {
        html += `<a class="card nas-tombol" href="#/nas/${enc(kunci)}"><span class="ic">${IKON.nas}</span>
          <span><b>Dokumen NAS</b><small>Lihat berkas entitas ini di NAS Puskod</small></span>${IKON.kanan}</a>`;
      }
      if (d.jumlah) {
        const tombol = [['nsn', 'NSN entitas ini'], ['pscn', 'PSCN entitas ini'], ['katalog', 'item Katalog Materiil']]
          .filter(x => d.jumlah[x[0]] != null)
          .map(x => `<a class="btn btn-garis" href="#/cari/${x[0]}" data-cari="${x[0]}" data-q="${esc(kunci)}"><b>${angka(d.jumlah[x[0]])}</b>${x[1]}</a>`);
        html += `<div class="aksi-baris" style="grid-template-columns:repeat(${tombol.length},1fr)">${tombol.join('')}</div>`;
      }
      html += tautanHtml(d.tautan);
      if (d.ref && d.ref.length) {
        html += '<div class="judul-seksi" style="margin-left:16px">Referensi pabrikan</div>' + d.ref.map(r => `
          <div class="card ref"><div class="r1">${r.ncage ? `<a href="#/detail/ncage/${enc(r.ncage)}">${esc(r.ncage)}</a>` : '<span class="lbl">tanpa NCAGE</span>'}
          ${r.pn ? `<span class="lbl biru">P/N ${esc(r.pn)}</span>` : ''}</div>${r.mfr ? `<div class="m" style="font-size:.8rem;margin-top:4px">${esc(r.mfr)}</div>` : ''}</div>`).join('');
      }
      if (d.grup && d.grup.length) {
        html += d.grup.map(g => `<div class="judul-seksi" style="margin-left:16px">${esc(g[0])}</div>` + dl(g[1])).join('');
      } else {
        html += '<div class="judul-seksi" style="margin-left:16px">Data lengkap</div>' + dl(d.field);
      }
      $i.innerHTML = html;
      document.getElementById('bSalin').onclick = () => salin(d.salin || d.judul);
      pasangDataCari($i);
    } catch (err) {
      $i.innerHTML = galat(err);
    }
  }

  /* ================= DOKUMEN NAS ================= */
  async function halNas(ncage, path) {
    if (!ncage) { location.replace('#/cari/ncage'); return; }
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Dokumen NAS · ${esc(ncage)}</h2></div>
        <div id="isiNas"><div class="daftar">${skel(4, 64)}</div><div class="petunjuk" style="text-align:center">Menghubungi NAS…</div></div>
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/detail/ncage/' + enc(ncage));
    const $i = document.getElementById('isiNas');
    try {
      const j = await api('nas_daftar', path ? { path } : { ncage });
      if (!j.ada) { $i.innerHTML = `<div class="kosong">${IKON.folder}${esc(j.pesan || 'Folder dokumen belum ada.')}</div>`; return; }
      const rel = j.jalur.join('/'), dasar = j.path.slice(0, j.path.length - rel.length - 1);
      const jalur = j.jalur.map((s, i) => {
        if (i === j.jalur.length - 1) return `<b>${esc(s)}</b>`;
        const href = i === 0 ? '#/nas/' + enc(ncage) : '#/nas/' + enc(ncage) + '/' + enc(dasar + '/' + j.jalur.slice(0, i + 1).join('/'));
        return `<a href="${href}">${esc(s)}</a>`;
      }).join('<span>›</span>');
      const ikonFile = ext => /^(jpe?g|png|gif|webp|bmp)$/.test(ext) ? 'gbr' : 'file';
      const warnaFile = ext => ({ pdf: 'pdf', doc: 'doc', docx: 'doc', xls: 'xls', xlsx: 'xls', csv: 'xls' })[ext] || '';
      $i.innerHTML = `<div class="jalur">${IKON.folder}<div>${jalur}</div></div>
        <div class="daftar">${j.files.length ? j.files.map(f => f.isdir
          ? `<a class="card item berkas" href="#/nas/${enc(ncage)}/${enc(f.path)}"><span class="ic folder">${IKON.folder}</span>
              <span class="bd"><div class="t">${esc(f.name)}</div><div class="m">Folder${f.mtime ? ' · ' + tanggal(f.mtime) : ''}</div></span>${IKON.kanan.replace('<svg', '<svg class="chev"')}</a>`
          : `<button type="button" class="card item berkas" data-path="${esc(f.path)}"><span class="ic ${warnaFile(f.ext)}">${IKON[ikonFile(f.ext)]}</span>
              <span class="bd"><div class="t">${esc(f.name)}</div><div class="m">${esc([f.ext.toUpperCase(), ukuran(f.size), tanggal(f.mtime)].filter(Boolean).join(' · '))}</div></span>
              <span class="buka">Buka</span></button>`).join('')
          : `<div class="kosong">${IKON.folder}Folder ini kosong.</div>`}</div>
        <div class="petunjuk" style="text-align:center;margin-bottom:10px">Berkas dibuka di browser HP. Tautan berlaku 10 menit.</div>`;
      $i.querySelectorAll('[data-path]').forEach(b => b.addEventListener('click', () => bukaBerkas(b)));
    } catch (err) {
      $i.innerHTML = galat(err, true);
      document.getElementById('bUlang').onclick = () => halNas(ncage, path);
    }
  }
  async function bukaBerkas(b) {
    if (b.disabled) return;
    const $l = b.querySelector('.buka'); const asal = $l.textContent;
    b.disabled = true; $l.innerHTML = '<span class="spin" style="width:16px;height:16px;border-width:2px"></span>';
    try {
      const j = await api('nas_tiket', { path: b.dataset.path });
      const url = new URL(j.url, new URL(alamatServer(), location.href)).href;
      if (APK) location.href = url;                       // APK: dibuka oleh browser/aplikasi bawaan HP
      else if (!window.open(url, '_blank')) location.href = url;
    } catch (err) { toast(err.message); }
    b.disabled = false; $l.textContent = asal;
  }

  /* ================= PENCARIAN NAMA BAKU ================= */
  function halNamaBaku(tab) {
    S.nb.tab = tab;
    const sub = [['nama', 'Nama Baku', 'buku'], ['grup', 'Grup & Kelas', 'grup'], ['kolokial', 'Coloquial Name', 'kolok']];
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><h2>Pencarian Nama Baku</h2></div>
        <div class="subtab">${sub.map(s => `<a href="#/namabaku/${s[0]}" class="${s[0] === tab ? 'on' : ''}">${IKON[s[2]]}${s[1]}</a>`).join('')}</div>
        <div id="isiNb"></div>
      </div>`;
    const $w = document.getElementById('isiNb');
    if (tab === 'grup') return nbGrup($w);
    if (tab === 'kolokial') return nbKolokial($w);
    return nbNama($w);
  }

  function nbNama($w) {
    const st = S.nb, f = st.f;
    const lanjut = ['inc', 'definisi', 'uraian', 'status', 'fsc', 'fiig', 'tipe_nama'].filter(k => f[k]).length;
    const isian = (id, label, ph, extra) => `<div class="isian"><label for="nb_${id}">${label}</label><input id="nb_${id}" value="${esc(f[id])}" placeholder="${esc(ph)}" autocomplete="off" ${extra || ''}></div>`;
    $w.innerHTML = `
      <form class="kotak-cari" id="fNb">${IKON.cari}<input id="nb_item" value="${esc(f.item_name)}" placeholder="Item name, mis. BOLT MACHINE, atau INC" enterkeyhint="search" autocomplete="off" autocapitalize="characters">
        <button type="button" class="hapus" id="bHapus" ${f.item_name ? '' : 'hidden'}>×</button></form>
      <div class="petunjuk">Item name dicari per <b>kata utuh</b>: TABLE tidak cocok dengan TABLET, tapi cocok dengan TABLE LAMP.</div>
      <details class="saring" id="dSaring" ${lanjut ? 'open' : ''}>
        <summary>${IKON.saring}Filter lanjutan${lanjut ? ` <span class="lbl biru" style="margin:0">${lanjut} aktif</span>` : ''}</summary>
        <form id="fSaring">
          <div class="grid2">
            ${isian('inc', 'INC', 'mis. 02812', 'inputmode="numeric"')}
            ${isian('fsc', 'FSG / FSC', 'mis. 5305', 'inputmode="numeric"')}
          </div>
          ${isian('definisi', 'Item name definition (mengandung)', 'mis. threaded')}
          ${isian('uraian', 'Uraian singkat (mengandung)', 'mis. baut')}
          <div class="grid3">
            ${isian('status', 'Status INC', 'mis. A', 'maxlength="2" autocapitalize="characters"')}
            ${isian('fiig', 'FIIG', 'mis. A239')}
            ${isian('tipe_nama', 'Tipe nama', 'mis. 1', 'maxlength="3"')}
          </div>
          <div style="display:flex;gap:8px"><button class="btn btn-utama" style="flex:2" type="submit">Terapkan</button>
            <button class="btn btn-garis" style="flex:1" type="button" id="bResetNb">Reset</button></div>
        </form>
      </details>
      <div class="ringkas-hasil" id="nbInfo"></div>
      <div class="daftar" id="nbDaftar"></div>`;
    const $q = document.getElementById('nb_item'), $d = document.getElementById('nbDaftar'), $info = document.getElementById('nbInfo'), $h = document.getElementById('bHapus');
    let timer = null, nomor = 0;

    function bacaForm() {
      ['inc', 'definisi', 'uraian', 'status', 'fsc', 'fiig', 'tipe_nama'].forEach(k => { f[k] = document.getElementById('nb_' + k).value.trim(); });
      f.status = f.status.toUpperCase();
    }
    function kirimParam() {
      const p = Object.assign({}, f);
      if (/^\d{3,}$/.test(p.item_name)) { p.inc = p.inc || p.item_name; p.item_name = ''; }   // angka di kotak utama = INC
      return p;
    }
    function render() {
      if (!st.sudah) { $info.innerHTML = ''; $d.innerHTML = `<div class="kosong">${IKON.buku}Ketik item name atau INC, atau pakai filter lanjutan.</div>`; return; }
      $info.innerHTML = st.total != null ? `<b>${angka(st.total)}</b> nama baku ditemukan` : '';
      if (!st.items.length) { $d.innerHTML = `<div class="kosong">${IKON.info}Tidak ada nama baku yang cocok.<br><small>Coba kata lain, atau cari di tab Coloquial Name.</small></div>`; return; }
      $d.innerHTML = st.items.map(it => kartuItem('#/nb/' + enc(it.kunci), 'buku', it)).join('') +
        (st.lagi ? '<button class="btn btn-garis blok" id="bLagi" style="margin-top:4px">Muat lebih banyak</button>' : '');
      const bl = document.getElementById('bLagi'); if (bl) bl.onclick = () => muat(false);
    }
    async function muat(baru) {
      const p = kirimParam();
      if (!Object.values(p).some(v => v)) { nomor++; st.sudah = false; st.items = []; render(); return; }
      if (p.item_name && p.item_name.length < 2 && !Object.entries(p).some(([k, v]) => k !== 'item_name' && v)) return;
      const n = ++nomor;
      if (baru) { st.items = []; st.hal = 0; $info.innerHTML = ''; $d.innerHTML = skel(3); }
      else { const bl = document.getElementById('bLagi'); if (bl) { bl.disabled = true; bl.innerHTML = '<span class="spin" style="width:18px;height:18px;border-width:2px"></span>'; } }
      try {
        const j = await api('nb_cari', Object.assign(p, { hal: st.hal + 1 }));
        if (n !== nomor) return;
        st.items = st.items.concat(j.items); st.hal = j.hal; st.lagi = !!j.lagi; st.sudah = true;
        if (baru) st.total = j.total;
        render();
      } catch (err) {
        if (n !== nomor) return;
        $d.innerHTML = galat(err, true); document.getElementById('bUlang').onclick = () => muat(true);
      }
    }
    $q.addEventListener('input', () => {
      f.item_name = $q.value.trim(); $h.hidden = !$q.value;
      clearTimeout(timer); timer = setTimeout(() => muat(true), 500);
    });
    document.getElementById('fNb').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); $q.blur(); muat(true); });
    $h.onclick = () => { $q.value = ''; f.item_name = ''; $h.hidden = true; muat(true); $q.focus(); };
    document.getElementById('fSaring').addEventListener('submit', e => { e.preventDefault(); bacaForm(); document.activeElement.blur(); muat(true); });
    document.getElementById('bResetNb').onclick = () => { const it = f.item_name; S.nb.f = Object.assign(NB_KOSONG(), { item_name: it }); st.items = []; st.sudah = false; nbNama($w); };

    if (!st.sudah && Object.values(kirimParam()).some(v => v)) muat(true); else render();
    if (!st.sudah && !f.item_name && !lanjut) setTimeout(() => $q.focus(), 150);
  }

  function nbGrup($w) {
    const st = S.grup;
    $w.innerHTML = `
      <form class="kotak-cari" id="fGrup">${IKON.cari}<input id="qGrup" value="${esc(st.q)}" placeholder="Kode atau judul kelas, mis. 5305 atau baut" enterkeyhint="search" autocomplete="off"></form>
      <div class="petunjuk">Kosongkan untuk melihat semua grup (FSG). Ketuk grup untuk melihat kelasnya (FSC).</div>
      <div class="daftar" id="gDaftar">${skel(4, 60)}</div>`;
    const $q = document.getElementById('qGrup'), $d = document.getElementById('gDaftar');
    let timer = null, nomor = 0;
    function render(j) {
      if (!j.items.length) { $d.innerHTML = `<div class="kosong">${IKON.info}Tidak ada kelas yang cocok dengan “${esc(st.q)}”.</div>`; return; }
      $d.innerHTML = j.mode === 'grup'
        ? j.items.map(g => `<a class="card item" href="#/nsg/${enc(g.nsg)}"><span class="ic kode-ic">${esc(g.nsg)}</span>
            <span class="bd"><div class="t">${esc(g.judul || 'Grup ' + g.nsg)}</div><div class="m">${angka(g.n)} kelas</div></span>${IKON.kanan.replace('<svg', '<svg class="chev"')}</a>`).join('')
        : j.items.map(k => `<a class="card item" href="#/fsc/${enc(k.nsc)}"><span class="ic kode-ic">${esc(k.nsc)}</span>
            <span class="bd"><div class="t">${esc(k.judul)}</div>${k.judul_en && k.judul_en !== k.judul ? `<div class="s">${esc(k.judul_en)}</div>` : ''}
            <div class="m">Grup ${esc(k.nsg)}${k.grup ? ' · ' + esc(k.grup) : ''}</div></span>${IKON.kanan.replace('<svg', '<svg class="chev"')}</a>`).join('');
    }
    async function muat() {
      const n = ++nomor;
      $d.innerHTML = skel(4, 60);
      try { const j = await api('nb_grup', { q: st.q }); if (n !== nomor) return; st.data = j; render(j); }
      catch (err) { if (n !== nomor) return; $d.innerHTML = galat(err, true); document.getElementById('bUlang').onclick = muat; }
    }
    $q.addEventListener('input', () => { st.q = $q.value.trim(); clearTimeout(timer); if (st.q.length === 1) return; timer = setTimeout(muat, 400); });
    document.getElementById('fGrup').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); $q.blur(); muat(); });
    if (st.data) render(st.data); else muat();
  }

  function nbKolokial($w) {
    const st = S.kol;
    $w.innerHTML = `
      <form class="kotak-cari" id="fKol">${IKON.cari}<input id="qKol" value="${esc(st.q)}" placeholder="Coloquial name / sebutan lain, atau INC" enterkeyhint="search" autocomplete="off" autocapitalize="characters"></form>
      <div class="petunjuk">Coloquial name adalah sebutan sehari-hari yang merujuk ke nama baku resmi. Ketuk untuk membuka nama baku tujuannya.</div>
      <div class="daftar" id="kDaftar"></div>`;
    const $q = document.getElementById('qKol'), $d = document.getElementById('kDaftar');
    let timer = null, nomor = 0;
    function render() {
      if (st.q.length < 2) { $d.innerHTML = `<div class="kosong">${IKON.kolok}Ketik minimal 2 karakter.</div>`; return; }
      if (!st.items.length) { $d.innerHTML = `<div class="kosong">${IKON.info}Tidak ada coloquial name untuk “${esc(st.q)}”.</div>`; return; }
      $d.innerHTML = st.items.map(it => kartuItem('#/nb/' + enc(it.kunci), 'kolok', it)).join('') +
        (st.lagi ? '<button class="btn btn-garis blok" id="bLagi">Muat lebih banyak</button>' : '');
      const bl = document.getElementById('bLagi'); if (bl) bl.onclick = () => muat(false);
    }
    async function muat(baru) {
      const n = ++nomor;
      if (baru) { st.items = []; st.hal = 0; $d.innerHTML = skel(3); }
      try {
        const j = await api('nb_kol', { q: st.q, hal: st.hal + 1 });
        if (n !== nomor) return;
        st.items = st.items.concat(j.items); st.hal = j.hal; st.lagi = !!j.lagi; render();
      } catch (err) { if (n !== nomor) return; $d.innerHTML = galat(err, true); document.getElementById('bUlang').onclick = () => muat(true); }
    }
    $q.addEventListener('input', () => { st.q = $q.value.trim(); clearTimeout(timer); if (st.q.length < 2) { nomor++; st.items = []; render(); return; } timer = setTimeout(() => muat(true), 400); });
    document.getElementById('fKol').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); $q.blur(); if (st.q.length >= 2) muat(true); });
    if (st.q.length >= 2 && !st.items.length) muat(true); else render();
    if (!st.q) setTimeout(() => $q.focus(), 150);
  }

  /** catatan panjang (termasuk / tidak termasuk / catatan) yang bisa dibuka-tutup */
  function lipat(judul, isi, buka) {
    return isi ? `<details class="lipat" ${buka ? 'open' : ''}><summary>${esc(judul)}</summary><div>${esc(isi)}</div></details>` : '';
  }

  async function halNb(inc) {
    if (!inc) { location.replace('#/namabaku'); return; }
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Nama Baku · INC ${esc(inc)}</h2></div>
        <div id="isiNb"><div class="isi"><div class="skel" style="height:120px"></div><br><div class="skel" style="height:220px"></div></div></div>
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/namabaku');
    const $i = document.getElementById('isiNb');
    try {
      const d = await api('nb_detail', { inc });
      const w = d.status.kode === 'ok' ? 'var(--ok)' : '#8a7a7c';
      let html = `<div class="detail-kepala hijau"><small>Nama baku · INC ${esc(d.inc)}</small><h3>${esc(d.judul)}</h3>${d.uraian ? `<p>${esc(d.uraian)}</p>` : ''}
          <button class="salin" id="bSalin">Salin</button></div>
        <div class="card masa"><span class="dot" style="background:${w}"></span><div><b style="color:${w}">${esc(d.status.label)}</b>
          <small>Status INC${d.status.nilai ? ' (' + esc(d.status.nilai) + ')' : ''}</small></div></div>`;
      if (d.definisi) html += `<div class="judul-seksi" style="margin-left:16px">Item name definition</div><div class="card teks">${esc(d.definisi)}</div>`;
      html += tautanHtml([['NSN dengan INC ini', 'cari', 'nsn', d.inc], ['Katalog Materiil dengan INC ini', 'cari', 'katalog', d.inc]]);
      if (S.nerona) html += `<div class="tautan" style="margin-top:-4px"><a class="chip ai" href="#/nerona" id="bTanya">${IKON.bot} Tanya NERONA tentang nama baku ini</a></div>`;
      if (d.field.length) html += '<div class="judul-seksi" style="margin-left:16px">Data INC</div>' + dl(d.field);
      if (d.kelas.length) {
        html += '<div class="judul-seksi" style="margin-left:16px">Grup & kelas (FSG/FSC)</div>' + d.kelas.map(k => `
          <div class="card kelas">
            <a class="k1" href="#/fsc/${enc(k.nsc)}"><span class="kode-ic">${esc(k.nsc)}</span><span><b>${esc(k.judul || 'Kelas ' + k.nsc)}</b>
              ${k.judul_en && k.judul_en !== k.judul ? `<small>${esc(k.judul_en)}</small>` : ''}</span>${IKON.kanan}</a>
            <a class="k2" href="#/nsg/${enc(k.nsg)}">Grup ${esc(k.nsg)}${k.grup ? ' · ' + esc(k.grup) : ''}</a>
            ${lipat('Termasuk', k.termasuk)}${lipat('Tidak termasuk', k.tidak)}${lipat('Catatan kelas', k.catatan)}${lipat('Catatan grup', k.catatan_grup)}
          </div>`).join('');
      }
      if (d.rujukan.length) {
        html += '<div class="judul-seksi" style="margin-left:16px">INC ini merujuk ke</div><div class="daftar" style="padding-top:0">' +
          d.rujukan.map(r => kartuItem('#/nb/' + enc(r.INC), 'buku', { judul: r.ITEM_NAME || 'INC ' + r.INC, info: 'INC ' + r.INC })).join('') + '</div>';
      }
      if (d.kolokial.length) {
        html += `<div class="judul-seksi" style="margin-left:16px">Coloquial Name (${d.kolokial.length})</div><div class="card kolok-list">` +
          d.kolokial.map(k => `<span><b>${esc(k.ITEM_NAME)}</b><small>INC ${esc(k.INC)}</small></span>`).join('') + '</div>';
      }
      $i.innerHTML = html;
      document.getElementById('bSalin').onclick = () => salin(d.judul);
      pasangDataCari($i);
      const bt = document.getElementById('bTanya');
      if (bt) bt.onclick = () => { S.draft = `Jelaskan nama baku ${d.judul} (INC ${d.inc}) dan contoh materielnya.`; };
    } catch (err) {
      $i.innerHTML = galat(err);
    }
  }

  async function halFsc(fsc) {
    if (!fsc) { location.replace('#/namabaku/grup'); return; }
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Kelas FSC ${esc(fsc)}</h2></div>
        <div id="isiFsc"><div class="isi"><div class="skel" style="height:110px"></div><br>${skel(4)}</div></div>
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/namabaku/grup');
    const $i = document.getElementById('isiFsc');
    let items = [], hal = 0, lagi = false;
    function daftar() {
      const el = document.getElementById('fscDaftar');
      el.innerHTML = items.map(it => kartuItem('#/nb/' + enc(it.kunci), 'buku', it)).join('') +
        (lagi ? '<button class="btn btn-garis blok" id="bLagi">Muat lebih banyak</button>' : '') +
        (!items.length ? `<div class="kosong">${IKON.info}Belum ada nama baku di kelas ini.</div>` : '');
      const bl = document.getElementById('bLagi');
      if (bl) bl.onclick = async () => {
        bl.disabled = true; bl.innerHTML = '<span class="spin" style="width:18px;height:18px;border-width:2px"></span>';
        try { const j = await api('nb_fsc', { fsc, hal: hal + 1 }); items = items.concat(j.items); hal = j.hal; lagi = j.lagi; daftar(); }
        catch (err) { toast(err.message); bl.disabled = false; bl.textContent = 'Muat lebih banyak'; }
      };
    }
    try {
      const d = await api('nb_fsc', { fsc, hal: 1 });
      items = d.items; hal = d.hal; lagi = d.lagi;
      $i.innerHTML = `<div class="detail-kepala hijau"><small>FSC ${esc(d.nsc)}</small><h3>${esc(d.judul || 'Kelas ' + d.nsc)}</h3>
          ${d.judul_en && d.judul_en !== d.judul ? `<p>${esc(d.judul_en)}</p>` : ''}<button class="salin" id="bSalin">Salin</button></div>
        <div class="tautan"><a class="chip" href="#/nsg/${enc(d.nsg)}">Grup ${esc(d.nsg)}${d.grup ? ' · ' + esc(d.grup) : ''}${IKON.kanan}</a></div>
        ${d.termasuk || d.tidak || d.catatan ? `<div class="card kelas" style="padding-top:4px">${lipat('Termasuk', d.termasuk)}${lipat('Tidak termasuk', d.tidak)}${lipat('Catatan', d.catatan)}</div>` : ''}
        <div class="judul-seksi" style="margin-left:16px">Nama baku di kelas ini (${angka(d.total)})</div>
        <div class="daftar" id="fscDaftar" style="padding-top:0"></div>`;
      document.getElementById('bSalin').onclick = () => salin(d.nsc);
      daftar();
    } catch (err) { $i.innerHTML = galat(err); }
  }

  async function halNsg(nsg) {
    if (!nsg) { location.replace('#/namabaku/grup'); return; }
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Grup FSG ${esc(nsg)}</h2></div>
        <div id="isiNsg"><div class="isi"><div class="skel" style="height:110px"></div><br>${skel(4)}</div></div>
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/namabaku/grup');
    const $i = document.getElementById('isiNsg');
    try {
      const d = await api('nb_nsg', { nsg });
      $i.innerHTML = `<div class="detail-kepala hijau"><small>FSG ${esc(d.nsg)}</small><h3>${esc(d.judul || 'Grup ' + d.nsg)}</h3><p>${d.kelas.length} kelas</p></div>
        ${d.catatan ? `<div class="card kelas" style="padding-top:4px">${lipat('Catatan grup', d.catatan)}</div>` : ''}
        <div class="judul-seksi" style="margin-left:16px">Kelas (FSC)</div>
        <div class="daftar" style="padding-top:0">${d.kelas.map(k => `<a class="card item" href="#/fsc/${enc(k.nsc)}"><span class="ic kode-ic">${esc(k.nsc)}</span>
          <span class="bd"><div class="t">${esc(k.judul)}</div>${k.judul_en && k.judul_en !== k.judul ? `<div class="s">${esc(k.judul_en)}</div>` : ''}
          <div class="m">${angka(k.n)} nama baku</div></span>${IKON.kanan.replace('<svg', '<svg class="chev"')}</a>`).join('')}</div>`;
    } catch (err) { $i.innerHTML = galat(err); }
  }

  /* ================= NERONA ================= */
  /** v1.3.4: halaman pengenalan NERONA AI (sebelum masuk ke percakapan) */
  function halNeronaKenal() {
    const r = S.ringkas || {};
    const contoh = ['Baut baja heksagonal M10', 'Lampu navigasi kapal', 'Kampas rem kendaraan taktis', 'Ransum makanan kaleng'];
    const fitur = [
      ['cari', 'Tanya dengan kata-kata', 'Sebutkan nama, ciri, bahan, atau fungsi materiel dalam bahasa sehari-hari.'],
      ['kamera', 'Kenali dari foto', 'Foto materielnya langsung dari kamera HP, NERONA mencoba mengenali barangnya.'],
      ['buku', 'Nama baku resmi NATO', 'Saran nama baku, kode INC, dan kelompok FSG/FSC lengkap dengan penjelasannya.'],
      ['grup', 'Terhubung ke database SIKODAL', 'Jawaban dicocokkan dengan database nama baku di SIKODAL, bukan hanya tebakan AI.']];
    $app.innerHTML = `
      <div class="page nerona-kenal">
        <div class="nk-hero">
          <div class="nk-bot">${IKON.bot}</div>
          <div class="nk-label">Asisten AI Kodifikasi · Puskod Baloghan Kemhan RI</div>
          <h1>NERONA <span>AI</span></h1>
          <p>Temukan nama baku NATO untuk materiel apa pun, cukup dengan bertanya atau memotret.</p>
          <button type="button" class="btn nk-mulai" id="bMulaiAtas">${IKON.kirim} ${S.chat.length ? 'Lanjutkan percakapan' : 'Mulai bertanya'}</button>
        </div>
        <div class="isi">
          <div class="judul-seksi">Kepanjangan NERONA</div>
          <div class="card nk-kartu">${neronaSingkatan()}</div>
          <div class="judul-seksi">Apa itu NERONA AI?</div>
          <div class="card nk-kartu">${neronaPenjelasan()}
            ${r.namabaku ? `<div class="nk-angka"><div><b>${angka(r.namabaku)}</b><span>nama baku (INC) di database</span></div>${r.grupkelas ? `<div><b>${angka(r.grupkelas)}</b><span>grup &amp; kelas (FSG/FSC)</span></div>` : ''}</div>` : ''}
          </div>
          <div class="judul-seksi">Yang bisa dilakukan</div>
          <div class="nk-fitur">${fitur.map(f => `<div class="card"><span class="ic">${IKON[f[0]]}</span><b>${esc(f[1])}</b><small>${esc(f[2])}</small></div>`).join('')}</div>
          <div class="judul-seksi">Cara pakai</div>
          <ol class="card nk-langkah">
            <li><b>Ketik atau foto</b><span>Tulis nama/ciri materiel, atau ketuk ikon kamera untuk mengirim foto.</span></li>
            <li><b>NERONA menganalisis</b><span>NERONA memahami pertanyaan lalu mencocokkannya dengan database nama baku.</span></li>
            <li><b>Periksa sarannya</b><span>Cek nama baku, INC, dan FSG/FSC yang disarankan, lalu buka detailnya di menu Nama Baku.</span></li>
          </ol>
          <div class="judul-seksi">Coba langsung</div>
          <div class="saran nk-contoh">${contoh.map(c => `<button type="button">${esc(c)}</button>`).join('')}</div>
          <button type="button" class="btn btn-ai blok" id="bMulai" style="margin-top:18px">${IKON.bot} ${S.chat.length ? 'Lanjutkan percakapan' : 'Mulai bertanya ke NERONA'}</button>
        </div>
        ${footer()}
      </div>`;
    const mulai = teks => { S.neronaMulai = true; if (teks) S.kirimOtomatis = teks; halNerona(); window.scrollTo(0, 0); };
    document.getElementById('bMulai').onclick = () => mulai();
    document.getElementById('bMulaiAtas').onclick = () => mulai();
    $app.querySelectorAll('.nk-contoh button').forEach(b => b.onclick = () => mulai(b.textContent));
  }

  function halNerona() {
    if (!S.nerona) { $app.innerHTML = `<div class="page"><div class="topbar"><h2>NERONA AI</h2></div><div class="kosong">${IKON.bot}NERONA belum diaktifkan untuk aplikasi mobile.</div></div>`; return; }
    if (S.draft) S.neronaMulai = true;                     // dari halaman nama baku: langsung ke percakapan
    if (!S.neronaMulai) return halNeronaKenal();
    let foto = null;   // { b64, tipe, url }
    $app.innerHTML = `
      <div class="page" style="padding-bottom:0">
        <div class="topbar" style="background:linear-gradient(120deg,#1e1b4b,#3730a3)"><h2>NERONA AI</h2>
          <button class="ikon" id="bKenal" aria-label="Tentang NERONA AI">${IKON.info}</button>
          <button class="ikon" id="bBaru" aria-label="Percakapan baru">${IKON.muat}</button></div>
        <div class="chat" id="chat"></div>
      </div>
      <div class="input-ai">
        <div class="pratinjau" id="prev" hidden></div>
        <div class="baris">
          <button class="ik foto" id="bFoto" aria-label="Ambil atau pilih foto">${IKON.kamera}</button>
          <input type="file" id="fFoto" accept="image/*" hidden>
          <textarea id="tanya" rows="1" placeholder="Sebutkan materiel…" maxlength="1000"></textarea>
          <button class="ik kirim" id="bKirim" aria-label="Kirim">${IKON.kirim}</button>
        </div>
      </div>`;
    const $c = document.getElementById('chat'), $t = document.getElementById('tanya'), $k = document.getElementById('bKirim'), $p = document.getElementById('prev');

    function gelAI(isi, gagal) { return `<div class="gel ai ${gagal ? 'galat' : ''}"><div class="nama">${IKON.bot} NERONA</div>${isi}</div>`; }
    function gambar() {
      if (!S.chat.length) {
        const saran = ['Baut baja heksagonal M10', 'Lampu navigasi kapal', 'Kampas rem kendaraan taktis', 'Ransum makanan kaleng'];
        $c.innerHTML = gelAI('Halo, aku <b>NERONA</b> (Nomenclature Engine Recognition of NATO Approved Item Name). Sebutkan nama atau ciri materiel, atau kirim <b>foto</b>-nya. Aku carikan <b>nama baku NATO</b>, FSG/FSC, dan penjelasannya dari database SIKODAL.' +
          '<div class="saran">' + saran.map(s => `<button type="button">${esc(s)}</button>`).join('') + '</div>');
        $c.querySelectorAll('.saran button').forEach(b => b.onclick = () => { $t.value = b.textContent; kirim(); });
        return;
      }
      $c.innerHTML = S.chat.map(m => m.saya
        ? `<div class="gel saya">${esc(m.teks || '')}${m.foto ? `<img src="${m.foto}" alt="foto">` : ''}</div>`
        : gelAI(m.html, m.galat)).join('');
    }
    function gulir() { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }

    function setFoto(f) {
      foto = f;
      $p.hidden = !f;
      $p.innerHTML = f ? `<img src="${f.url}" alt=""><span>Foto siap dikirim</span><button type="button" id="bHapusFoto">Hapus</button>` : '';
      if (f) document.getElementById('bHapusFoto').onclick = () => setFoto(null);
    }
    function perkecil(file) {
      return new Promise((ok, gagal) => {
        const img = new Image(), u = URL.createObjectURL(file);
        img.onload = () => {
          const maks = 1280, s = Math.min(1, maks / Math.max(img.width, img.height));
          const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
          URL.revokeObjectURL(u);
          const url = c.toDataURL('image/jpeg', 0.82);
          ok({ url, b64: url.split(',')[1], tipe: 'image/jpeg' });
        };
        img.onerror = () => { URL.revokeObjectURL(u); gagal(new Error('Gambar tidak bisa dibaca.')); };
        img.src = u;
      });
    }

    async function kirim() {
      const teks = $t.value.trim();
      if ($k.disabled || (!teks && !foto)) return;
      S.chat.push({ saya: true, teks, foto: foto && foto.url });
      const data = { action: 'ask_ai', query: teks || '' };
      if (foto) { data.image_data = foto.b64; data.image_type = foto.tipe; }
      $t.value = ''; $t.style.height = ''; setFoto(null);
      gambar();
      $c.insertAdjacentHTML('beforeend', gelAI('<span class="ngetik"><i></i><i></i><i></i></span> <small style="color:#6b6b9a">menganalisis…</small>'));
      gulir();
      $k.disabled = true;
      try {
        await tokenTamu();                                  // token tamu otomatis (tanpa login)
        const j = await api('', data, 'api_ai_namabaku.php');
        S.chat.push({ html: j.ai_response || 'Tidak ada jawaban.' });
      } catch (err) {
        S.chat.push({ html: esc(err.message), galat: true });
      }
      $k.disabled = false;
      if (location.hash.startsWith('#/nerona')) { gambar(); gulir(); }
    }

    document.getElementById('bFoto').onclick = () => document.getElementById('fFoto').click();
    document.getElementById('fFoto').onchange = async e => {
      const f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      try { setFoto(await perkecil(f)); } catch (err) { toast(err.message); }
    };
    const tinggi = () => { $t.style.height = 'auto'; $t.style.height = Math.min($t.scrollHeight, 120) + 'px'; };
    $t.addEventListener('input', tinggi);
    $t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !/Android|iPhone|iPad/.test(navigator.userAgent)) { e.preventDefault(); kirim(); } });
    $k.onclick = kirim;
    document.getElementById('bBaru').onclick = () => { S.chat = []; setFoto(null); gambar(); };
    document.getElementById('bKenal').onclick = () => { S.neronaMulai = false; halNeronaKenal(); window.scrollTo(0, 0); };
    gambar(); if (S.chat.length) gulir();
    if (S.draft) { $t.value = S.draft; S.draft = ''; tinggi(); $t.focus(); }
    if (S.kirimOtomatis) { $t.value = S.kirimOtomatis; S.kirimOtomatis = ''; kirim(); }
  }

  /* ================= TENTANG & PENGATURAN ================= */
  function halTentang() {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    const terpasang = APK || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    $app.innerHTML = `
      <div class="page">
        <div class="topbar"><button class="ikon" id="bKembali" aria-label="Kembali">${IKON.kiri}</button><h2>Tentang &amp; Pengaturan</h2></div>
        <div class="card tentang">
          <img src="icons/logo.png" alt="">
          <div><b>SIKODAL Mobile</b><small>Versi ${VERSI} · Pusat Kodifikasi Baloghan Kemhan RI</small>
          <p>Dashboard &amp; pencarian NCAGE, NSN, PSCN, Katalog Materiil, Pencarian Nama Baku, dan asisten NERONA AI. Bisa langsung dipakai tanpa login.</p></div>
        </div>
        <div class="card menu-akun">
          ${!terpasang && S.pasang ? `<button id="bPasang">${IKON.unduh} Pasang aplikasi di HP ini</button>` : ''}
          ${!terpasang && ios ? `<div style="padding:14px;font-size:.84rem">${IKON.info} <b>Pasang di iPhone:</b> buka di Safari → ketuk <b>Bagikan</b> → <b>Tambah ke Layar Utama</b>.</div>` : ''}
          <button id="bMuatUlang">${IKON.muat} Muat ulang aplikasi</button>
        </div>
        ${footer()}
      </div>`;
    document.getElementById('bKembali').onclick = kembali('#/beranda');
    const bp = document.getElementById('bPasang');
    if (bp) bp.onclick = () => { S.pasang.prompt(); S.pasang = null; bp.remove(); };
    document.getElementById('bMuatUlang').onclick = () => location.reload();
  }

  /* ================= mulai ================= */
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.pasang = e; tampilBannerPasang(); });
  window.addEventListener('offline', () => toast('Koneksi internet terputus.'));
  window.addEventListener('online', () => toast('Kembali online.'));
  if (!APK && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  rute();
})();
