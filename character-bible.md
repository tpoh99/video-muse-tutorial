# Character Bible v7 — "KARAKTER WILDAN SAMPING / 3-4" (ganti pose depan v6)

> KEPUTUSAN MAS 2026-12-09 12:03 WIB: "jangan menghadap depan" — pose
> FRONT-FACING v6 DIBUANG. Ganti dengan pose **samping / 3-4 profile
> menghadap kanan**, semirip mungkin 1:1 dengan karakter di video
> referensi Wildan (reel 3647924238698984, Muhamad Wildan).
> JUJUR: orientasi karakter di referensi TIDAK tercatat di analisis
> rewatch 05:38-05:42 WIB (hanya pakaian/alis/mata/mulut yang dicatat).
> Arah samping/3-4 ini mengikuti perintah langsung Mas 12:03 WIB, bukan
> dari catatan rewatch. Pose contoh (crossed) harus dinilai Mas dulu.
> Pose depan v6 diarsipkan di `~/workspace/video-muse-tutorial-v6/`.

## A. Ciri yang TERVERIFIK dari analisis frame-by-frame (rewatch 05:38–05:42 WIB)

Sumber: browser rewatch 2 loop penuh, pause per frame, reel Wildan.

1. **Pakaian: hoodie biru.** Pose utama (arms-crossed) memakai hoodie
   biru. BUKAN kemeja denim, BUKAN kemeja — hoodie.
2. **Alis: tebal, miring ke bawah / ke dalam** (angled down/inward).
   Alis tidak bergerak di dalam satu pose; hanya beda antar pose.
3. **Mata: TIDAK berkedip, TIDAK melebar.** Di pose arms-crossed:
   mata kiri lebar terbuka, mata kanan setengah terpejam (half-lidded).
   Di pose lain (mis. "KERING?", "Lho, kok?!") kedua mata lebar,
   alis tetap miring ke bawah.
4. **Mulut: hanya 2 bentuk, swap generik** (bukan lip-sync):
   - tertutup: garis datar pendek, ujung sedikit turun (pressed lips);
   - terbuka: oval kecil "o", gelap, dengan bibir bawah warna tan.
   Tidak pernah terlihat: mulut terbuka lebar, senyum gigi, lidah,
   atau bentuk mulut lain.
5. **Kepala & badan: DIAM TOTAL dalam satu pose** (pixel-identik).
   Tidak ada bob, tilt, angguk, atau goyang. Satu-satunya gerakan:
   mulut swap + seluruh karakter slide masuk/keluar antar beat +
   ganti pose/ekspresi antar beat.
6. **Gaya gambar: karakter gambar datar (frozen drawing)** — bukan
   boneka 3D Pixar yang bergerak; wajahnya gambar beku yang hanya
   mulutnya diganti. Nuansa: kartun explainer 2D bersih.
7. **Pose utama (signature): lengan disilangkan**, sikap skeptis.

## B. Ciri yang BELUM terverifikasi (inferensi — harus dicek Mas)

Rewatch tidak mencatat ciri-ciri ini, dan tidak ada frame referensi
yang tersimpan di workspace. Yang di bawah ini adalah tebakan terbaik
berdasarkan gaya reel explainer sejenis — **bukan fakta terverifikasi**:

- Rambut: pendek gelap, rapi ke samping (tebakan; rambut spiky
  tinggi TIDAK dipakai — itu ciri karakter lama yang dibuang).
- Wajah: oval, pipi agak bulat, dagu lembut — gaya kartun muda.
- Kulit: sawo matang terang.
- Badan bawah: celana gelap polos + sepatu gelap (tidak terlihat
  jelas di rewatch; hoodie menutupi sebagian).
- Proporsi: badan terisi, tidak kurus-kering; karakter besar di frame.

**Risiko jujur:** tanpa foto/frame referensi Wildan yang bisa
dibandingkan piksel-per-piksel, kemiripan 100% tidak bisa dijamin.
Pose contoh (crossed) di bawah ini adalah checkpoint pertama — Mas
harus menilai mirip/tidaknya SEBELUM 5 pose lain dibuat.

## C. Pose v7 (6 pose SAMPING/3-4, gerakan sama seperti v5/v6)

| File | Pose | Dipakai di |
|---|---|---|
| `crossed.png` | Lengan disilangkan, skeptis (SIGNATURE Wildan) | FIG.01 hook |
| `wave.png` | Melambai tangan kanan, senyum ramah | FIG.01 salam, FIG.07 penutup |
| `chest.png` | Tangan di dada, tenang (presentasi) | FIG.02, FIG.03 |
| `shrug.png` | Shrug dua tangan, bingung/kaget | FIG.04 Auth Error |
| `thumbsup.png` | Jempol kanan, lega | FIG.04 sukses, FIG.05 |
| `point.png` | Menunjuk ke kanan | FIG.06 kode L3LAXJ |

Tiap pose: PNG transparan 640×1280 + patch mulut `<pose>-mouth.png`
(150×110, metode patch v5 — 0 piksel berubah di luar mulut).
Centroid v7: crossed (376,373), wave (366,367), chest (418,365),
shrug (381,371), thumbsup (369,364), point (365,368).
Patch (x0,y0): crossed (301,318), wave (291,312), chest (343,310),
shrug (306,316), thumbsup (294,309), point (290,313).
Gerakan: mulut swap 36 frame (terbuka 14f / tertutup 22f), slide
masuk/keluar 48px, ganti pose crossfade 6f. TIDAK ADA bob/tilt/kedip.

## D. Arsitektur ganti karakter (supaya mudah diganti lagi)

- `Character.tsx` hanya membaca 2 peta: `POSE_FILES` dan
  `MOUTH_PATCHES`. Ganti karakter = ganti file PNG di
  `public/poses/` + update bible ini. TIDAK ADA perubahan
  `Composition.tsx` untuk ganti karakter.
- Karakter lama (v5) TIDAK dipakai di v6 sama sekali — tidak ada
  file pose lama yang disalin ke `public/poses/` v6.
