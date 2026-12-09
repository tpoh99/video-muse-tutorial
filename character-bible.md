# Character Bible — v8 "WILDAN REWATCH PENUH"

> REWATCH PENUH 2026-12-09 12:57-13:06 WIB (browser, reel 3647924238698984
> ditonton berulang kali, pause tiap 1-4 detik). Temuan ini MENGGANTIKAN
> semua catatan rewatch lama (05:38-05:42 WIB) dan membatalkan peta
> format v8 pertama (yang masih inferensi) serta klaim "mulut buka-tutup".
> Koreksi Mas 12:44 WIB: "lho, slh 1 nya kepala aja, tp ada jg yg badan
> utuh.. km ga cek lengkap videonya kyknya.." — benar, v8 pertama belum
> cek lengkap. Sekarang sudah.

## A. Temuan terverifikasi (rewatch penuh)

1. BADAN UTUH = SELALU lengan disilangkan, di semua beat badan utuh.
   TIDAK ADA wave, point, shrug, atau thumbsup di video Wildan.
   Berdiri kiri bawah / tengah-kiri, menghadap kamera (sedikit 3/4),
   rambut hitam poni menyamping, alis SANGAT tebal miring ke bawah,
   mata sipit, ekspresi tegas/cemberut, mulut garis kecil tertutup,
   tanda kecil "muse" di pipi kiri, earpiece biru di telinga kanan,
   hoodie biru terang, celana abu-abu.
2. KOTAK HOST kepala-saja HANYA di 2 kartu terakhir (~38-58 detik,
   "LEMBAR 03 - KANDUNGAN", kartu SLS/ALKOHOL + kartu kesimpulan).
   Kotak ~1/5 lebar video, ~1/8 tinggi, border biru gelap, label
   "HOST" kuning kapital di kiri atas kotak. BUKAN di banyak beat.
3. AWAL video ~0-3 detik: TIDAK ADA karakter sama sekali (grid kosong).
4. MULUT BERGERAK SEPERTI NGOBROL, SINKRON NARASI — koreksi Mas 13:10
   WIB (dia menonton langsung DENGAN SUARA). Temuan browser rewatch
   ("mulut tidak pernah bergerak") SALAH — browser nonton mute dan
   pause kasar tiap 1-4 detik, jadi gerakan mulut yang cepat/halus
   kelewat. Klaim lama "mulut buka-tutup garis <-> oval" tetap benar
   arahnya, yang salah adalah anggapan mulut bergerak terus tanpa
   henti — yang benar: bergerak HANYA saat narasi bersuara.
5. Urutan beat Wildan (9 segmen): (1) 0-3s kosong; (2) 3-6s "PASTA /
   JERAWAT DIOLESI" badan utuh tengah; (3) 6-12s "PASTA GIGI" badan
   utuh kiri bawah + tube; (4) 12-18s "BIAR CEPAT" + bubble "Biar
   cepat kering!" badan utuh; (5) 18-24s "KERING?" badan utuh besar
   kiri; (6) 24-32s "MASALAH BARU" + bubble "Lho, kok?!" badan utuh +
   diagram kulit; (7) 32-38s "TERNYATA KEBIASAAN" badan utuh + grafik
   kulit; (8) 38-48s kartu SLS/ALKOHOL HOST kepala-saja; (9) 48-58s
   kartu kesimpulan HOST kepala-saja, lalu loop.

## B. Peta format baru untuk naskah daftar Muse (FIG.01-07)

| Beat | Format | Alasan |
|---|---|---|
| FIG.01 hook (0-210f) | Badan utuh CROSSED, masuk frame 90 | Pembuka Wildan 0-3s tanpa karakter (grid kosong); setelah itu presenter crossed |
| FIG.02 Shifter (210-450f) | Badan utuh CROSSED | Segmen 3-4 Wildan: badan utuh + diagram, HOST belum muncul |
| FIG.03 email (450-660f) | Badan utuh CROSSED | Sama — badan utuh di semua beat non-kartu-akhir |
| FIG.04 Auth Error (660-870f) | Badan utuh CROSSED | Segmen 6 Wildan "MASALAH BARU": badan utuh + kartu error; yang berubah kartunya, bukan pose |
| FIG.05 login lagi (870-1020f) | Badan utuh CROSSED | Badan utuh di beat transisi |
| FIG.06 redeem L3LAXJ (1020-1200f) | HOST kepala-saja | Kartu padat pertama dari 2 kartu terakhir (setara segmen 8, kartu SLS/ALKOHOL) |
| FIG.07A UC Browser (1200-1380f) | HOST kepala-saja | Kartu padat kedua dari 2 kartu terakhir (setara segmen 9, kartu kesimpulan) |
| FIG.07B CTA (1380-1560f) | Badan utuh CROSSED | Penutup kembali presenter (bukan kartu) |

## C. Pose badan — HANYA crossed

- Satu file: `public/poses/crossed.png` (640×1280, transparan).
  Diregenerate dari crossed v7: wajah diputar sedikit ke kamera
  (3/4 ringan, dulu profil samping penuh), celana abu-abu (dulu navy
  gelap), tanda "muse" di pipi kiri, earpiece biru di telinga kanan.
  Lengan disilangkan, hoodie biru terang, alis sangat tebal, mata
  asimetris (kiri lebar, kanan setengah terpejam), mulut garis tertutup.
- Background dihapus flood-fill (thresh 60 — latar render gradien
  abu-abu 217-235): transparan 71,3%, bbox x142-475 y78-1215.
- Garis putih di badan: 5 px nyaris-putih di region y>640 (sisa
  anti-alias tepi, bukan garis) — praktis 0.
- Pose lain (wave/point/shrug/thumbsup/chest) DIHAPUS dari staging;
  patch mulut terbuka crossed DIPERTAHANKAN (diukur ulang untuk
  crossed baru: centroid (377,385), patch (302,330), 150×110,
  swap_outside_px = 0, dicek visual qa-crossed-swap-zoom.png).

## D. Kepala HOST — normal saja

- Satu file: `public/heads/normal.png` (640×640, transparan).
  Teks pipi "3MKZ61" yang ikut tergenerate di v8 pertama DIGANTI
  "muse" (rewatch penuh memastikan tanda di referensi berbunyi
  "muse"). Earpiece teal, mulut garis tertutup, alis sangat tebal.
- Kepala shock/relief DIHAPUS dari staging — HOST selalu ekspresi
  normal/tegas; patch mulut normal DIPERTAHANKAN (120×90,
  (352,494), swap_outside_px = 0, dicek visual qa-head-swap-zoom.png).

## E. Mulut — SINKRON NARASI (koreksi Mas 13:10 WIB)

Mulut bergerak seperti ngobrol, disesuaikan dengan narasi: hanya
buka (oval "o") saat voiceover Helio bersuara, TERTUTUP TOTAL saat
narasi diam. `SPEECH_MAP` di `Character.tsx`: 17 segmen bicara
(diukur silencedetect dari voiceover, -35dB d=0.25), 16 jeda diam;
di dalam segmen bicara siklus 22f (12 buka / 10 tutup), fase dari
awal segmen. Ini JUGA jawaban kritik Mas 12:40 WIB ("masak narasi
stop bicara gambar mu animasinya tetap bicara") — siklus 36f tetap
yang lama sudah dibuang; yang dipakai sekarang peta bicara/diam
terukur, jadi mulut tidak pernah bicara saat narasi diam.

## F. Gerakan (tetap setia referensi)

Kepala/badan DIAM TOTAL dalam satu pose. Gerakan: slide masuk/keluar
antar beat (48px + fade) + mulut sinkron narasi. TIDAK ADA bob, tilt,
kedip, goyang. Frame statis total, tanpa kamera.

## G. Arsitektur

- `Character.tsx`: `MasCharacter` (crossed saja) + `HostBox`
  (kepala normal saja) + `MasHead` (reference sheet).
- `Composition.tsx`: peta format per beat (lihat §B).
- Ganti karakter = ganti file PNG di `public/poses/` / `public/heads/`.
