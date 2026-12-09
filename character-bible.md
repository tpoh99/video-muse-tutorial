# Character Bible — v10 "MASTER = KEPALA HOST"

> v10 (perintah Mas 14:15 WIB "ambil tokohnya dr yg tampilan cm kotak",
> screenshot FIG.07 UC BROWSER): master karakter = kepala HOST v8
> (rambut hitam BESAR bervolume + highlight abu-abu, wajah depan, alis
> SANGAT tebal, mata besar berkilau). v9 SALAH ARAH (kepala HOST di-crop
> dari crossed berambut pendek rata) — v10 membaliknya: badan utuh
> crossed DIBANGUN DARI kepala master HOST. KOREKSI MATA 14:15 WIB:
> "betulkan matanya ga usah merem sebelah gtu" — KEDUA MATA TERBUKA
> NORMAL, sama besar; mata kanan setengah terpejam di master v8 sudah
> diperbaiki. Ciri mata merem sebelah yang selama ini dianggap ciri
> Wildan itu SALAH.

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

## C. Pose badan — HANYA crossed (v10: dibangun dari kepala master)

- Satu file: `public/poses/crossed.png` (640×1280, transparan).
  Di-generate dari kepala master HOST (media-generation-crossed-v10),
  lalu KEPALANYA DIGANTI ke kepala master (paste, disejajarkan lewat
  pupil: scale 1.0077, offset (-1,24); crop hanya sampai dagu/leher
  supaya tidak ada garis potong ganda di kerah). Wajah depan/3-4
  ringan, rambut hitam BESAR bervolume + highlight abu-abu, alis
  SANGAT tebal, KEDUA MATA TERBUKA NORMAL sama besar, celana abu-abu,
  tanda "muse" di pipi kiri, earpiece biru di telinga kanan.
  Lengan disilangkan, hoodie biru terang, mulut garis tertutup.
- Background dihapus flood-fill (thresh 60 — latar render gradien
  abu-abu 225-235) + erosi alpha 1px (bunuh halo terang tepi siluet).
- Garis putih di badan: 30 px nyaris-putih di region y640-1150
  (sisa anti-alias tepi, bukan garis) — praktis 0. Sol sepatu putih
  di y>1150 memang detail karakter, bukan cacat.
- Pose lain (wave/point/shrug/thumbsup/chest) DIHAPUS dari staging;
  patch mulut terbuka crossed DIPERTAHANKAN (diukur ulang untuk
  crossed v10: centroid (408,557), patch (334,502), 150×110,
  swap_outside_px = 0, dicek visual qa/qa-v10-crossed-mouth-zoom.jpg;
  patch hanya elips di sekitar oval — tidak ada flicker kulit).

## D. Kepala HOST — MASTER (v10, bukan crop dari crossed)

- Satu file: `public/heads/normal.png` (640×640, transparan) =
  kepala HOST v8 yang matanya diperbaiki via media.generate_image
  (mata kanan setengah terpejam -> kedua mata terbuka normal, sama
  besar; yang lain tidak diubah). Dibangun oleh
  `character/build_v10.py`.
- Ciri master: rambut hitam BESAR bervolume + highlight abu-abu
  menyapu ke samping, wajah depan chibi, alis SANGAT tebal miring
  tajam, mata besar berkilau (kini keduanya terbuka normal), tanda
  "muse" di pipi kiri, earpiece biru/teal di telinga kanan, kerah
  hoodie biru.
- Badan utuh memakai KEPALA YANG SAMA (paste kepala master) — jadi
  rambut/alis/mata/kulit/hoodie/"muse" IDENTIK dengan badan utuh.
  Bukti: sampel kulit pipi crossed vs head (246,194,152) vs
  (245,193,151) — selisih ±1; visual berdampingan
  `qa/qa-v10-consistency-side-by-side.jpg` (zoom mata/alis crossed
  vs HOST sama persis) dan reference sheet
  `character/reference-sheet-wildan-v10.png`.
- Patch mulut HOST v10: `public/heads/normal-mouth.png` 212×156 di
  (301,451) — dari varian mulut-terbuka kepala master; centroid
  oval (406,529) tepat di tengah patch; swap_outside_px = 0; dicek
  visual `qa/qa-v10-head-mouth-zoom.jpg` (oval "o" bersih, tanpa
  seam, tulisan "muse" utuh; patch hanya elips di sekitar oval).
- Kepala shock/relief tetap DIHAPUS dari staging — HOST selalu
  ekspresi normal/tegas.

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
