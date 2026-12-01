# Teletext Bangkit Lagi

**Menghidupkan kembali teleteks TV era 90-an di peramban modern** — lengkap
dengan editor halaman agar siapa pun bisa menerbitkan "siaran" teleteksnya
sendiri.

_Kiroween 2026 entry — Resurrection category. Built with Kiro
(spec-driven development: steering files + specs in [`.kiro/`](.kiro/))._

## Cara pakai

- Ketik nomor halaman 3 digit (keyboard atau papan angka di layar):
  - **100** Indeks utama
  - **101 / 102** Berita
  - **200** Cuaca kota-kota Indonesia
  - **300 / 301** Sepak bola
  - **400** Tentang editor — cara menerbitkan halamanmu sendiri
  - **888** Kredit proyek (telur paskah)
- Tombol warna **Fastext** (merah / hijau / kuning / biru) di bawah layar
  melompat ke halaman yang ditautkan halaman aktif.
- Setiap halaman bisa dibuka lewat tautan, contoh: `?p=200`.

## Editor halaman

Buka mode editor dari halaman 400 atau tombol mode di layar utama:

- Pilih nomor halaman bebas, judul, dan sampai 20 baris isi.
- Setiap baris punya pilihan warna sendiri; palet karakter blok
  (█ ▀ ▄ ▌ ▐ ░ ▒ ▓) untuk menggambar piksel kasar.
- Pratinjau langsung bergaya layar teleteks saat mengetik.
- Simpan → halamanmu bisa dibuka lewat nomornya dan tautan `?p=NNN`.
- Ekspor / impor semua halamanmu sebagai berkas JSON.
- Halaman tersimpan di `localStorage` peramban — tanpa server, tanpa akun.

## Teknologi

Satu situs statis: HTML + CSS + JavaScript vanilla. Tanpa langkah build,
tanpa kerangka kerja, tanpa backend. Cukup buka `index.html` atau sajikan
folder ini dari server statis mana pun (GitHub Pages termasuk).

Struktur:

| Berkas | Isi |
| --- | --- |
| `index.html` | Rangka penampil + editor |
| `css/teletext.css` | Kisi teleteks 40×24, warna, efek reveal, Fastext, editor |
| `js/pages.js` | Data 8 halaman bawaan + halaman 404 |
| `js/app.js` | Renderer, jam header, navigasi, router `?p=NNN` |
| `js/editor.js` | Editor halaman, localStorage, ekspor/impor JSON |
| `.kiro/` | Steering + specs yang memandu pembangunan dengan Kiro |

## Lisensi

MIT — lihat [LICENSE](LICENSE).
