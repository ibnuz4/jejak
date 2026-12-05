// JavaScript sederhana: menu HP, pencarian, galeri foto, dan pesan WhatsApp.

// 1. Menu di layar HP
var tombolMenu = document.querySelector('.tombol-menu');
var menu = document.querySelector('.menu');
if (tombolMenu && menu) {
  tombolMenu.addEventListener('click', function () {
    var terbuka = menu.classList.toggle('buka');
    tombolMenu.setAttribute('aria-expanded', terbuka);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('buka')) {
      menu.classList.remove('buka');
      tombolMenu.setAttribute('aria-expanded', 'false');
      tombolMenu.focus();
    }
  });
}

// 2. Pencarian produk
var kolom = document.getElementById('cari');
if (kolom) {
  var daftar = document.querySelector('.daftar');
  var semua = daftar.querySelectorAll('.produk');
  var jumlah = document.querySelector('.jumlah');
  var kosong = document.querySelector('.kosong');

  var saring = function () {
    var kata = kolom.value.trim().toLowerCase().split(/\s+/);
    var ketemu = 0;
    semua.forEach(function (p) {
      var isi = p.textContent.toLowerCase();
      var cocok = kata.every(function (k) { return isi.indexOf(k) !== -1; });
      p.hidden = !cocok;
      if (cocok) ketemu++;
    });
    daftar.classList.toggle('sedang-cari', kolom.value.trim() !== '');
    jumlah.textContent = 'Menampilkan ' + ketemu + ' model';
    kosong.hidden = ketemu !== 0;
  };

  kolom.addEventListener('input', saring);
  kolom.form.addEventListener('submit', function (e) { e.preventDefault(); });
  document.getElementById('hapus-cari').addEventListener('click', function () {
    kolom.value = '';
    saring();
    kolom.focus();
  });
  saring();
}

// 3. Galeri foto di halaman detail
var fotoBesar = document.getElementById('foto-besar');
if (fotoBesar) {
  var area = document.querySelector('.geser');
  var pilihan = document.querySelectorAll('.kecil button');
  var urutan = area.querySelector('.urutan');
  var sekarang = 0;
  var tanpaGerak = window.matchMedia('(prefers-reduced-motion: reduce)');

  // arah: 1 = maju, -1 = mundur. Nomor foto berputar (4 ke 1, 1 ke 4).
  var tampilkan = function (nomor, arah) {
    var baru = (nomor + pilihan.length) % pilihan.length;
    if (baru === sekarang) return;
    sekarang = baru;
    pilihan.forEach(function (t, i) { t.setAttribute('aria-pressed', i === baru ? 'true' : 'false'); });

    var tombol = pilihan[baru];
    var file = tombol.getAttribute('data-file');
    var nama = tombol.getAttribute('aria-label');
    var isi = fotoBesar.querySelector('.foto-isi');
    var kotak = fotoBesar.querySelector('.foto-kosong');
    isi.style.backgroundImage = "url('../images/" + file + "')";
    kotak.querySelector('strong').textContent = nama;
    kotak.querySelector('.nama-file').textContent = 'images/' + file;
    fotoBesar.setAttribute('aria-label', nama);
    urutan.textContent = (baru + 1) + ' / ' + pilihan.length;

    if (!tanpaGerak.matches && isi.animate) {
      [isi, kotak].forEach(function (el) {
        el.animate(
          [{ transform: 'translateX(' + (arah * 48) + 'px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
          { duration: 280, easing: 'ease-out' }
        );
      });
    }
  };

  pilihan.forEach(function (tombol, i) {
    tombol.addEventListener('click', function () { tampilkan(i, i > sekarang ? 1 : -1); });
  });
  area.querySelector('.arah-kiri').addEventListener('click', function () { tampilkan(sekarang - 1, -1); });
  area.querySelector('.arah-kanan').addEventListener('click', function () { tampilkan(sekarang + 1, 1); });

  // Geser jari di layar sentuh
  var awal = null;
  area.addEventListener('pointerdown', function (e) {
    awal = (e.pointerType !== 'mouse' && e.isPrimary) ? { x: e.clientX, y: e.clientY } : null;
  });
  area.addEventListener('pointerup', function (e) {
    if (!awal || !e.isPrimary) return;
    var dx = e.clientX - awal.x;
    var dy = e.clientY - awal.y;
    awal = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      var arah = dx < 0 ? 1 : -1;
      tampilkan(sekarang + arah, arah);
    }
  });
  area.addEventListener('pointercancel', function () { awal = null; });
}

// 4. Ukuran yang dipilih ikut masuk ke pesan WhatsApp
var wa = document.getElementById('wa-produk');
if (wa) {
  var isiPesan = function () {
    var dipilih = document.querySelector('input[name="ukuran"]:checked');
    var pesan = 'Halo Jejak, saya mau tanya soal ' + wa.getAttribute('data-model') +
      '. Ukuran yang saya cari: ' + (dipilih ? dipilih.value : '...');
    wa.href = 'https://wa.me/6287760589198?text=' + encodeURIComponent(pesan);
  };
  document.querySelectorAll('input[name="ukuran"]').forEach(function (i) {
    i.addEventListener('change', isiPesan);
  });
  isiPesan();
}
