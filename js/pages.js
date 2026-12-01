/* pages.js — Data halaman bawaan (built-in pages) — Teletext Bangkit Lagi
   -------------------------------------------------------
   Model data (identik untuk halaman bawaan & pengguna):
     Page    = { number, title, lines, fastext }
     lines   = [ Line, ... ]   TEPAT 22 baris isi (rows 1-22)
     Line    = [ Segment, ... ]  total teks MAKS 40 karakter
     Segment = { text, color, flash? }
     fastext = { red, green, yellow, blue }  (nomor halaman)
   ------------------------------------------------------- */

"use strict";

/* ---------- Helper ------------------------------------------ */
function seg(text, color, flash) {
  color = color || "white";
  return flash ? { text: text, color: color, flash: true }
               : { text: text, color: color };
}
/* single-segment line padded/truncated to exactly 40 chars */
function line40(text, color) {
  text = text.substring(0, 40);
  while (text.length < 40) text += " ";
  return [seg(text, color || "white")];
}
function blank() { return line40(""); }

/* klasemen: "  POS KLUB             M  W  D  L PTS" = 40 chars */
function tableHeaderRow() {
  /* "  #  KLUB               M  W  D  L PTS" */
  return line40("  #  KLUB               M  W  D  L PTS", "cyan");
}
function tableRow(pos, club, m, w, d, l, pts, color) {
  /* e.g. "   1 Persija Jakarta   12  9  2  1  29" */
  var text =
    "  " + String(pos).padStart(2) + " " +
    club.padEnd(16) +
    String(m).padStart(4) +
    String(w).padStart(3) +
    String(d).padStart(3) +
    String(l).padStart(3) +
    String(pts).padStart(4);
  return line40(text, color || "white");
}

/* ============================================================
   HALAMAN 100 — INDEKS (menu utama)                 22 baris
   ============================================================ */
var page100 = {
  number: 100,
  title: "INDEKS",
  lines: [
    line40("  \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", "cyan"),   // 1
    line40("       TELETEXT BANGKIT LAGI          ", "yellow"),                                                                                                                                                              // 2
    line40("  \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", "cyan"),   // 3
    blank(),                                                                                                                                                                                                                 // 4
    line40("   DAFTAR ISI                        ", "white"),                                                                                                                                                                // 5
    blank(),                                                                                                                                                                                                                 // 6
    [seg("   101", "red"),    seg("  Berita Utama               ", "white")],  // 7  = 6+30 = 36 → padded by renderer
    [seg("   102", "red"),    seg("  Berita Lengkap             ", "white")],  // 8
    [seg("   200", "green"),  seg("  Prakiraan Cuaca            ", "white")],  // 9
    [seg("   300", "yellow"), seg("  Sepak Bola: Klasemen       ", "white")],  // 10
    [seg("   301", "yellow"), seg("  Sepak Bola: Berita         ", "white")],  // 11
    [seg("   400", "cyan"),   seg("  Tentang Editor             ", "white")],  // 12
    [seg("   888", "magenta"),seg("  Kredit Proyek              ", "white")],  // 13
    blank(),                                                                                                                                                                                                                 // 14
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),          // 15
    line40("  Ketik 3 digit di papan angka       ", "white"),                                                                                                                                                                // 16
    line40("  atau tekan tombol Fastext warna    ", "white"),                                                                                                                                                                // 17
    line40("  di bawah layar untuk navigasi.     ", "white"),                                                                                                                                                                // 18
    blank(),                                                                                                                                                                                                                 // 19
    line40("  Halaman pengguna tersimpan di      ", "cyan"),                                                                                                                                                                 // 20
    line40("  peramban. Buat lewat editor (400). ", "cyan"),                                                                                                                                                                 // 21
    blank(),                                                                                                                                                                                                                 // 22
  ],
  fastext: { red: 101, green: 200, yellow: 300, blue: 888 }
};

/* ============================================================
   HALAMAN 101 — BERITA UTAMA                        22 baris
   ============================================================ */
var page101 = {
  number: 101,
  title: "BERITA UTAMA",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "red"),   // 1
    line40("  BERITA NASIONAL - SENIN 25 OKT 26 ", "yellow"),                                                                                                                                                                // 2
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "red"),   // 3
    blank(),                                                                                                                                                                                                                 // 4
    [seg(" \u25BA ", "cyan"), seg("JAKARTA: Pemerintah resmikan    ", "white")],                                                                                                                                             // 5  = 3+32 = 35
    line40("   proyek infra senilai Rp 50 T     ", "white"),                                                                                                                                                                 // 6
    blank(),                                                                                                                                                                                                                 // 7
    [seg(" \u25BA ", "cyan"), seg("BANDUNG: Festival budaya        ", "white")],                                                                                                                                             // 8  = 35
    line40("   Nusantara, 200 ribu pengunjung   ", "white"),                                                                                                                                                                 // 9
    blank(),                                                                                                                                                                                                                 // 10
    [seg(" \u25BA ", "cyan"), seg("SURABAYA: Banjir surut, warga   ", "white")],                                                                                                                                            // 11 = 35
    line40("   mulai kembali ke rumah           ", "white"),                                                                                                                                                                 // 12
    blank(),                                                                                                                                                                                                                 // 13
    [seg(" \u25BA ", "cyan"), seg("DENPASAR: Kunjungan wisatawan   ", "white")],                                                                                                                                            // 14 = 35
    line40("   naik 15 persen bulan ini         ", "white"),                                                                                                                                                                 // 15
    blank(),                                                                                                                                                                                                                 // 16
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),          // 17
    [seg("  Berita lengkap: ", "white"), seg("102", "yellow"), seg("             ", "white")],                                                                                                                              // 18 = 17+3+13 = 33
    [seg("  Olahraga: ", "white"), seg("300", "green"), seg("   Menu: ", "white"), seg("100", "cyan")],                                                                                                                     // 19 = 11+3+9+3 = 26
    blank(),                                                                                                                                                                                                                 // 20
    blank(),                                                                                                                                                                                                                 // 21
    blank(),                                                                                                                                                                                                                 // 22
  ],
  fastext: { red: 100, green: 102, yellow: 300, blue: 888 }
};

/* ============================================================
   HALAMAN 102 — BERITA LENGKAP                      22 baris
   ============================================================ */
var page102 = {
  number: 102,
  title: "BERITA LENGKAP",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "red"),
    line40("  PROYEK TOL TRANS-JAWA DIBUKA      ", "yellow"),
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "red"),
    blank(),
    line40("  JAKARTA — Pemerintah resmi        ", "white"),
    line40("  membuka Jalan Tol Trans-Jawa      ", "white"),
    line40("  ruas baru Jakarta-Cikampek        ", "white"),
    line40("  sepanjang 83 km, Senin pagi.      ", "white"),
    blank(),
    line40("  Presiden hadir langsung dalam     ", "white"),
    line40("  upacara peresmian di gerbang tol  ", "white"),
    line40("  Cikarang Utara bersama Menteri    ", "white"),
    line40("  Pekerjaan Umum dan PR.            ", "white"),
    blank(),
    line40("  Proyek senilai Rp 50 triliun      ", "white"),
    line40("  diharapkan memangkas waktu        ", "white"),
    line40("  tempuh Jakarta-Surabaya jadi      ", "white"),
    line40("  10 jam.                           ", "white"),
    blank(),
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
    [seg("  Headline: ", "white"), seg("101", "yellow"), seg("   Menu: ", "white"), seg("100", "cyan")],
    blank(),
  ],
  fastext: { red: 101, green: 100, yellow: 300, blue: 888 }
};

/* ============================================================
   HALAMAN 200 — PRAKIRAAN CUACA                     22 baris
   ============================================================ */
var page200 = {
  number: 200,
  title: "PRAKIRAAN CUACA",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "cyan"),
    line40("  PRAKIRAAN CUACA NUSANTARA          ", "yellow"),
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "cyan"),
    /* header baris tabel cuaca: 40 chars */
    line40("  KOTA          KONDISI       SUHU  ", "cyan"),
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
    /* cuaca kota: "  KOTA(14) KONDISI(14) SUHU(8)" = 2+14+14+8 = 38 */
    [seg("  Jakarta     ", "white"), seg("\u2591\u2591 Berawan    ", "white"), seg("  28\u00B0C ", "yellow")],
    [seg("  Bandung     ", "white"), seg("\u2593\u2593 Hujan Lbt  ", "white"), seg("  22\u00B0C ", "cyan")],
    [seg("  Surabaya    ", "white"), seg("\u2591\u2591 Cerah      ", "white"), seg("  32\u00B0C ", "red")],
    [seg("  Medan       ", "white"), seg("\u2593\u2592 Badai Ptr  ", "white"), seg("  27\u00B0C ", "magenta")],
    [seg("  Makassar    ", "white"), seg("\u2591\u2591 Cerah      ", "white"), seg("  34\u00B0C ", "red")],
    [seg("  Yogyakarta  ", "white"), seg("\u2591\u2592 Berawan    ", "white"), seg("  26\u00B0C ", "yellow")],
    [seg("  Denpasar    ", "white"), seg("\u2591\u2591 Cerah      ", "white"), seg("  31\u00B0C ", "red")],
    [seg("  Manado      ", "white"), seg("\u2593\u2591 Hujan Rng  ", "white"), seg("  28\u00B0C ", "cyan")],
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
    blank(),
    line40("  WASPADA: Gelombang tinggi di       ", "red"),
    line40("  Selat Sunda dan selatan Jawa.      ", "red"),
    line40("  Nelayan dimohon tidak melaut.      ", "red"),
    blank(),
    line40("  Sumber: BMKG Indonesia             ", "white"),
    [seg("  Menu: ", "white"), seg("100", "cyan"), seg("  Bola: ", "white"), seg("300", "yellow")],
    blank(),
  ],
  fastext: { red: 101, green: 100, yellow: 300, blue: 888 }
};

/* ============================================================
   HALAMAN 300 — SEPAK BOLA: KLASEMEN                22 baris
   ============================================================ */
var page300 = {
  number: 300,
  title: "SEPAK BOLA",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "green"),
    line40("  LIGA 1 — KLASEMEN PEKAN 12         ", "yellow"),
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "green"),
    tableHeaderRow(),
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
    tableRow(1, "Persija Jakarta", 12, 9, 2, 1, 29, "yellow"),
    tableRow(2, "Bali United",     12, 8, 2, 2, 26),
    tableRow(3, "Persib Bandung",  12, 7, 3, 2, 24),
    tableRow(4, "Arema Malang",    12, 7, 1, 4, 22),
    tableRow(5, "PSM Makassar",    12, 6, 2, 4, 20),
    tableRow(6, "Borneo FC",       12, 5, 3, 4, 18),
    tableRow(7, "Madura United",   12, 4, 4, 4, 16),
    tableRow(8, "Persikabo 1973",  12, 3, 5, 4, 14),
    blank(),
    line40("  HASIL PEKAN 12:                    ", "yellow"),
    line40("  Persija 3-1 Arema                  ", "white"),
    line40("  Bali Utd 2-2 Persib               ", "white"),
    line40("  PSM 1-0 Borneo                     ", "white"),
    blank(),
    [seg("  Berita bola: ", "white"), seg("301", "green"), seg("  Menu: ", "white"), seg("100", "cyan")],
    blank(),
    blank(),
  ],
  fastext: { red: 100, green: 301, yellow: 101, blue: 888 }
};

/* ============================================================
   HALAMAN 301 — SEPAK BOLA: BERITA                  22 baris
   ============================================================ */
var page301 = {
  number: 301,
  title: "SEPAK BOLA: BERITA",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "green"),
    line40("  PERSIJA TUNDUKKAN AREMA 3-1        ", "yellow"),
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "green"),
    blank(),
    line40("  Persija Jakarta meraih kemenangan  ", "white"),
    line40("  meyakinkan 3-1 atas Arema FC       ", "white"),
    line40("  dalam laga pekan ke-12 Liga 1      ", "white"),
    line40("  di Stadion GBK, Sabtu malam.       ", "white"),
    blank(),
    line40("  Penyerang Persija, Marco Siburian, ", "white"),
    line40("  mencetak dua gol di babak I.       ", "white"),
    line40("  Gol ketiga dilesakkan Ilham Udin   ", "white"),
    line40("  lewat tendangan bebas.             ", "white"),
    blank(),
    line40("  Arema memperkecil ketertinggalan   ", "white"),
    line40("  lewat gol penalti Samsul Arif.     ", "white"),
    blank(),
    line40("  Persija kini memimpin klasemen     ", "white"),
    line40("  dengan 29 poin dari 12 laga.       ", "white"),
    blank(),
    [seg("  Klasemen: ", "white"), seg("300", "green"), seg("  Menu: ", "white"), seg("100", "cyan")],
    blank(),
  ],
  fastext: { red: 100, green: 300, yellow: 101, blue: 200 }
};

/* ============================================================
   HALAMAN 400 — TENTANG EDITOR                      22 baris
   ============================================================ */
var page400 = {
  number: 400,
  title: "TENTANG EDITOR",
  lines: [
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "cyan"),
    line40("  EDITOR: SIARKAN HALAMAN SENDIRI    ", "yellow"),
    line40("  \u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501", "cyan"),
    blank(),
    line40("  1. Pilih nomor halaman (100-899)   ", "white"),
    line40("  2. Tulis judul, maks 20 baris      ", "white"),
    line40("  3. Beri warna tiap baris teks      ", "white"),
    line40("  4. Gambar dengan karakter blok:    ", "white"),
    line40("     \u2588 \u2580 \u2584 \u258C \u2590 \u2591 \u2592 \u2593                 ", "magenta"),
    blank(),
    line40("  Halaman tersimpan di peramban      ", "white"),
    line40("  (localStorage) dan bisa dibagikan  ", "white"),
    line40("  lewat tautan ?p=NNN.               ", "white"),
    blank(),
    line40("  Nomor bawaan (100-102, 200, 300,   ", "white"),
    line40("  301, 888) tidak dapat ditimpa.     ", "white"),
    blank(),
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
    [seg("  CATATAN: ", "white"), seg("EDITOR SEGERA HADIR     ", "magenta", true)],
    blank(),
    [seg("  Menu: ", "white"), seg("100", "cyan"), seg("   Kredit: ", "white"), seg("888", "magenta")],
    blank(),
  ],
  fastext: { red: 100, green: 101, yellow: 200, blue: 888 }
};

/* ============================================================
   HALAMAN 888 — KREDIT (easter-egg)                 22 baris
   ============================================================ */
var page888 = {
  number: 888,
  title: "KREDIT",
  lines: [
    line40("  \u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593", "magenta"),  // 1 exactly 36 ░ + 2+2 spaces = 40
    line40("       TELETEXT BANGKIT LAGI         ", "cyan"),                                                                                                                                                                 // 2
    line40("  \u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593\u2593", "magenta"),  // 3
    blank(),                                                                                                                                                                                                                 // 4
    line40("  Kategori: Resurrection             ", "yellow"),                                                                                                                                                               // 5
    line40("  Kiroween 2026                      ", "yellow"),                                                                                                                                                               // 6
    blank(),                                                                                                                                                                                                                 // 7
    line40("  Dibuat dengan:                     ", "white"),                                                                                                                                                                // 8
    line40("  HTML + CSS + JavaScript murni      ", "green"),                                                                                                                                                                // 9
    line40("  Tanpa framework, tanpa backend     ", "green"),                                                                                                                                                                // 10
    line40("  Sepenuhnya statis, 100% klien      ", "green"),                                                                                                                                                                // 11
    blank(),                                                                                                                                                                                                                 // 12
    line40("  Blok: \u2588 \u2580 \u2584 \u258C \u2590 \u2591 \u2592 \u2593             ", "cyan"),                                                                                                                         // 13
    line40("  kembali menghiasi layar.           ", "cyan"),                                                                                                                                                                 // 14
    blank(),                                                                                                                                                                                                                 // 15
    line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),          // 16
    [seg("  Lisensi: ", "white"), seg("MIT", "yellow"), seg("                          ", "white")],                                                                                                                         // 17 = 10+3+26 = 39
    [seg("  Menu: ", "white"), seg("100", "cyan"), seg("   Berita: ", "white"), seg("101", "red")],                                                                                                                         // 18 = 7+3+11+3 = 24
    blank(),                                                                                                                                                                                                                 // 19
    [seg("  ", "white"), seg("TELETEXT BANGKIT", "yellow"), seg(" LAGI         ", "white")],                                                                                                                                 // 20 = 2+16+14 = 32
    [seg("  ", "white"), seg("TERIMA KASIH MENONTON!", "magenta", true), seg("         ", "white")],                                                                                                                         // 21 = 2+22+9 = 33
    blank(),                                                                                                                                                                                                                 // 22
  ],
  fastext: { red: 100, green: 101, yellow: 200, blue: 300 }
};

/* ============================================================
   Registri halaman bawaan
   ============================================================ */
const BUILTIN_PAGES = new Map([
  [100, page100],
  [101, page101],
  [102, page102],
  [200, page200],
  [300, page300],
  [301, page301],
  [400, page400],
  [888, page888],
]);

/* ---------- Halaman tidak ditemukan (dibuat dinamis) --------- */
function buildNotFoundPage(requested) {
  var n = String(requested);
  return {
    number: n,
    title: "TIDAK DITEMUKAN",
    lines: [
      blank(),
      line40("  \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", "red"),
      line40("       HALAMAN TIDAK DITEMUKAN      ", "red"),
      line40("  \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", "red"),
      blank(),
      [seg("  Halaman ", "white"), seg(String(n).padStart(3,"0"), "yellow"), seg(" tidak ada.         ", "white")],
      blank(),
      line40("  Halaman yang tersedia:             ", "cyan"),
      line40("  100 101 102 200 300 301 400 888    ", "white"),
      blank(),
      line40("  Buat halamanmu sendiri lewat       ", "magenta"),
      line40("  editor — lihat halaman 400.        ", "magenta"),
      blank(),
      line40("  \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "blue"),
      line40("  Tekan MERAH untuk kembali ke       ", "white"),
      [seg("  halaman indeks ", "white"), seg("100", "red", true), seg(".                 ", "white")],
      blank(),
      blank(),
      blank(),
      blank(),
      blank(),
      blank(),
    ],
    fastext: { red: 100, green: 100, yellow: 100, blue: 100 }
  };
}
