# Aturan Gerak — Video Tutorial v10 (Claude-level + master = kepala HOST)

Perintah Mas 2026-12-09 12:40 WIB (v8): mulut harus sinkron narasi —
jangan bicara saat narasi diam. Perintah Mas 12:44 WIB (v8): video Wildan
punya DUA format karakter (kepala-saja-HOST DAN badan utuh) — jangan
buang salah satu. REWATCH PENUH 12:57-13:06 WIB (browser, reel
3647924238698984): badan utuh SELALU crossed, HOST hanya di 2 kartu
terakhir, pembuka 0-3 detik tanpa karakter. KOREKSI MAS 13:10 WIB soal
mulut: mulut BERGERAK seperti ngobrol, sinkron narasi (temuan browser
"tidak pernah bergerak" SALAH — browser nonton mute). Format tetap:
1080×1920, 30 fps,
1560 frame, ~52 detik, naskah sama seperti v5/v6/v7; voiceover cowok
Helio v7 45,72 detik DIPAKAI LAGI di v8/v9/v10 (jangan regenerate).
Karakter v8: crossed-only + HOST 2 beat terakhir — lihat `character-bible.md`.
Karakter v9: SATU IDENTITAS (M17) — kepala HOST = crop dari crossed.png.
Karakter v10: MASTER = KEPALA HOST (M18) — badan utuh DIBANGUN DARI
kepala master HOST; kedua mata terbuka normal (koreksi Mas 14:15 WIB).

## 0. Perubahan v8 (M13–M16) — PERBAIKAN setelah rewatch penuh

| # | Aturan | Implementasi |
|---|---|---|
| M13 | Mulut SINKRON NARASI (koreksi Mas 13:10 WIB): hanya buka saat voiceover bersuara. 17 segmen bicara (SPEECH_MAP), 16 jeda diam terukur (silencedetect -35dB), mulut tertutup total di jeda + ekor f1372-1560. Di dalam segmen: siklus 22f (12 buka / 10 tutup), fase dari awal segmen. Temuan browser "mulut tidak pernah bergerak" SALAH (nonton mute) — Mas yang nonton dengan suara yang benar. | `Character.tsx` (`SPEECH_MAP`, `mouthOpenAt()`), dipakai `MasCharacter` dan `HostBox`. |
| M14 | DUA FORMAT, PETA BARU TERVERIFIKASI: BADAN UTUH crossed di FIG.01/02/03/04/05/07B; kotak HOST kepala-saja HANYA di FIG.06 + FIG.07A (2 kartu padat terakhir); FIG.01 tanpa karakter 0-90f (~0-3 detik). Peta inferensi v8 pertama (HOST di FIG.02/03/05/07A) DIBATALKAN. | `Composition.tsx` (peta per beat) + `HostBox` di `Character.tsx`. |
| M15 | Garis putih di badan DIHAPUS: crossed.png baru 5 px nyaris-putih di region badan (sisa anti-alias, bukan garis). Celana abu-abu, tanda "muse" di pipi, earpiece biru. | `github-push/public/poses/crossed.png` (satu-satunya pose). |
| M16 | SpeechBubble kembali ke kiri (dekat karakter badan) di semua beat badan utuh; tidak ada bubble di beat HOST. Prop `right` tidak dipakai. | `Composition.tsx` (Beat1/2/4/7B). |

## 0b. Perubahan v9 (M17) — SATU IDENTITAS KARAKTER

| # | Aturan | Implementasi |
|---|---|---|
| M17 | SATU IDENTITAS (perintah Mas 13:58 WIB "karakter ga konsisten"): kepala HOST HARUS BERASAL DARI crossed.png yang sama — crop kepala + leher + kerah (x142-475, y78-530), upscale Lanczos 1.41593 ke 640x640, JANGAN generate ulang wajahnya. Patch mulut HOST = crossed-mouth.png di-scale faktor sama: (311,357), 212x156, swap_outside_px = 0. Arah hadap, warna kulit, hoodie, earpiece, tulisan "muse" otomatis sama karena satu sumber piksel. Verifikasi visual berdampingan SEBELUM laporan (bukan sesudah). | `character/build_v9_head.py`, `Character.tsx` (`HEAD_MOUTH_PATCH`), `public/heads/normal.png` + `normal-mouth.png` (baru), bukti `qa/qa-v9-consistency-side-by-side.jpg` + `character/reference-sheet-wildan-v9.png`. Yang diperbaiki vs v8: (1) rambut HOST: bervolume + highlight abu-abu -> pendek rata seperti crossed; (2) alis HOST jauh lebih tebal -> sedang seperti crossed; (3) mata HOST besar berkilau -> kiri bulat / kanan setengah terpejam seperti crossed; (4) wajah HOST depan chibi lebar -> 3/4 menghadap kanan seperti crossed; (5) telinga HOST besar -> kecil seperti crossed; (6) tulisan "muse" HOST lebih besar -> ukuran/posisi sama seperti crossed. |

## 0c. Perubahan v10 (M18) — MASTER = KEPALA HOST + MATA DIBETULKAN

| # | Aturan | Implementasi |
|---|---|---|
| M18 | MASTER = KEPALA HOST (perintah Mas 14:15 WIB "ambil tokohnya dr yg tampilan cm kotak", screenshot FIG.07 UC BROWSER): kepala HOST v8 = master (rambut hitam BESAR bervolume + highlight abu-abu, wajah depan, alis SANGAT tebal, mata besar berkilau). Arah v9 SALAH (kepala HOST di-crop dari crossed berambut pendek rata) — v10 membaliknya: badan utuh crossed DIBANGUN DARI kepala master itu; kepala crossed diganti ke kepala master, disejajarkan lewat pupil (scale 1.0077, offset (-1,24), crop hanya sampai dagu/leher supaya tidak ada garis potong ganda di kerah). KOREKSI MATA 14:15 WIB ("betulkan matanya ga usah merem sebelah gtu"): KEDUA MATA TERBUKA NORMAL, sama besar — mata kanan setengah terpejam di master v8 diperbaiki via media.generate_image (yang lain tidak diubah). Patch mulut HANYA elips di sekitar oval (bukan rect penuh) — hidung/"muse"/kulit tidak ikut tertukar, swap_inside turun dari ~26000 ke ~5000 px, swap_outside_px = 0. Latar dihapus flood-fill + erosi alpha 1px (bunuh halo terang tepi siluet; garis putih badan 30 px di y640-1150, sol sepatu putih di y>1150 memang detail karakter). Verifikasi visual berdampingan SEBELUM laporan. | `character/build_v10.py`, `Character.tsx` (`MOUTH_PATCH` (334,502), `HEAD_MOUTH_PATCH` (301,451)), `public/poses/crossed.png` + `crossed-mouth.png` (baru), `public/heads/normal.png` + `normal-mouth.png` (baru, mata diperbaiki), bukti `qa/qa-v10-consistency-side-by-side.jpg` + `character/reference-sheet-wildan-v10.png` + `qa/qa-v10-*-mouth-zoom.jpg`. |

## 1. Prinsip yang ditiru PERSIS dari referensi (tetap dari v5)

## 1. Prinsip yang ditiru PERSIS dari referensi (tetap dari v5)

| # | Ciri referensi | Penerapan di v6 |
|---|---|---|
| 1 | Frame statis total — tidak ada pan/zoom/tilt | TIDAK ADA wrapper kamera, TIDAK ADA evalCamChain. `TutorialMuse` me-render beat langsung di atas background. |
| 2 | Background navy blueprint persisten + grid samar | `GridBackground`: #0A1E3A + grid 48px rgba(147,197,253,0.10) + grid kasar 240px + vignette statis. Grid TIDAK bergerak. |
| 3 | Label "FIG. 0X" kecil cream di atas tiap beat | `FigLabel`: cream #EFE3B0, 26px, letter-spacing 5, top 52 / left 64. |
| 4 | SATU headline raksasa putih condensed all-caps | Anton (bundle `public/fonts/Anton-Regular.ttf`), 88–104px, 2–4 kata per baris, 1–2 baris, putih. |
| 5 | Headline muncul kata demi kata, pop kecil | `Row`: stagger 5 frame, dur 16, blur 14→0, naik 18→0, skala 0.94→1, EZ.amOut. |
| 6 | Diagram garis tipis putih ala figure teknis | `LineDiagram`: stroke 3, draw-in 20 frame (strokeDashoffset 1→0, EZ.power2Out), breathe opacity 0.60–0.80. |
| 7 | Kartu checklist putih | `StepCard`: kartu putih rounded 28, checklist centang hijau / field / tombol biru royal #1D4ED8. |
| 8 | Karakter di sepertiga bawah, gerakan TERBATAS | `Narrator`: karakter tampil 784px (M6, dulu 620px), kiri bawah. TIDAK ADA bob/tilt/goyang — hanya: (a) mulut sinkron narasi (M13), (b) slide masuk/keluar 48px + fade. Pose badan utuh SELALU crossed. |
| 9 | Speech bubble putih, teks hitam kecil | `SpeechBubble`: putih, border #16205C, teks 32px, left 400 / top 1330, hanya di beat kunci. |
| 10 | Sistem aksen | Putih = headline, cream #EFE3B0 = label, gold/tan #D2AC6B = banner "JANGAN CLOSE!", kuning #FFD166 = warning/dot, biru royal #1D4ED8 = aksi. |
| 11 | Banyak ruang kosong navy | Tidak ada CaptionBar dan tidak ada TopBar/progress bar. |

## 2. Aturan gerak v6 (M1–M12) — yang membedakan dari v5

| # | Aturan | Implementasi (file:baris konsep) |
|---|---|---|
| M1 | Overlap 70%: gerakan berikut mulai saat gerakan sebelumnya 70% jalan (bedah Alight Motion Project 22/23: 65–84%). Jangan tunggu berhenti total. | `overlapStart(base, i, dur, 0.7)` di `mograph_kit.tsx`. Baris checklist: delay 40, 48, 56, 64 (step 8f untuk dur 12f). Kata headline: stagger 5f / dur 16f. Diagram mulai draw-in selagi headline masih pop. |
| M2 | 3 fase per elemen + EXIT whip: 12 frame terakhir tiap beat blur-out 0→8px + naik 14px + fade (EZ.whip). | `BeatExit` di `Composition.tsx`, membungkus tiap beat di `TutorialMuse` (end 210/450/660/870/1020/1200/1560; sub-beat 7A end 1380). |
| M3 | Headline HIDUP: underline emas digambar (30f, power2.out, mulai saat kata terakhir ~70% masuk) + titik glow bolak-balik ping-pong 60f di sepanjang underline selama sisa beat. | `Headline` di `Composition.tsx` (`drawP`, `pingX`). |
| M4 | Diagram HIDUP: titik tracer emas mengorbit keliling diagram (perimeter persegi viewBox 120, siklus 60f) setelah draw-in selesai. | `LineDiagram` di `Composition.tsx` (tracer `tx`/`ty`, `tracerOp`). |
| M5 | Kartu HIDUP: sheen sweep diagonal (gradien emas samar) melintasi kartu tiap ~120f. | `StepCard` di `Composition.tsx` (`sheenX`). Pill sukses FIG.04: sheen tiap 60f + glow pulse (M5b). |
| M6 | Karakter LEBIH BESAR: tampil 784px (dulu 620px) supaya swap mulut terlihat (v5: sub-pixel di skala kecil). | `CHAR_SIZE = 784/1400` (0.56), `Narrator` height 784. |
| M7 | Easing GSAP (bukan linear/default): power2.out = bezier(0.25,0.46,0.45,0.94) untuk Pop/enter; back.out(1.7) = 1+c3(t-1)³+c1(t-1)² untuk stamp, pill, huruf kode (overshoot); elastic.out = 2^(-10t)·sin((10t-0.75)·2π/3)+1 untuk pill "Berhasil masuk!"; power3.inOut = bezier(0.65,0,0.35,1) untuk morph error→sukses. | `EZ.power2Out`, `EZ.power3InOut`, `backOut17()`, `elasticOut()` di `mograph_kit.tsx`. |
| M8 | Speech bubble HIDUP: masuk back.out(1.7), lalu breathe scale ±1.5% (sin/40). | `SpeechBubble` di `Composition.tsx`. |
| M9 | Latar HIDUP (grid tetap statis): sapuan cahaya diagonal sangat samar (opacity 0.05) melintasi navy tiap 360f. | `GridBackground` di `Composition.tsx` (`sweep`). BUKAN untuk mengakali metrik — center-crop diukur terpisah (lihat §3). |
| M10 | FIG.05 baris 2 diperbaiki: dulu wrap 2 baris tidak sengaja (fontSize 42, teks kepanjangan). Sekarang 2 baris SENGAJA yang rapi (baris 1 netral, baris 2 pink tebal). | Beat5 CardRow kedua di `Composition.tsx`. |
| M11 | Transisi antar beat: exit whip (M2) + blur-in masuk beat baru (Row blur-in kata). Tidak ada black flash: beat lama tetap opaque saat keluar (hanya blur + naik + fade di wrapper-nya sendiri, bukan crossfade dua layer). | `BeatExit` + `TutorialMuse`. |
| M12 | Mulut: siklus 36f (14 buka / 22 tutup), hard swap tanpa fade, tidak sinkron kata — bikin mulut bicara saat narasi diam (kritik Mas 12:40 WIB). | **DIGANTI di v8 oleh M13 (sinkron narasi) — M12 hanya sejarah.** |


## QA v7 (diukur 2026-12-09, metode SAMA seperti v6: sampling 10 fps,
threshold 0.15, full-frame + center-crop 50%)

| Probe | v6 FULL / CENTER | **v7 FULL / CENTER** | mean_diff v7 (FULL / CENTER) |
|---|---|---|---|
| f0–450 (Beat1+2) | 12.08% / 12.08% | **12.08% / 12.75%** | 1.548 / 2.890 |
| f660–1020 (Beat4+5) | 0.84% / 5.88% | **0.84% / 5.04%** | 1.631 / 2.634 |

- `tsc --noEmit`: **0 error** (remotion/ dan github-push/src byte-identik).
- JUJUR — run statis: probe 1 punya SATU run statis 18 frame sampel
  beruntun di f333–f384 (FIG.02 paruh kedua, ~1,8 detik); probe 2 maks
  1 frame (FULL) / 5 frame (CENTER, f816). Angka near_static v7 IDENTIK
  dengan v6 (12,08% / 0,84%), jadi run f333–384 ini WARISAN v6, bukan
  regresi v7 — klaim "0 frame statis" di laporan v6 tidak ter-reproduksi
  dengan pengukuran ini. Perbaikan butuh gerak tambahan di FIG.02 akhir
  (di luar brief v7: karakter + suara saja) — ditunda sebagai follow-up.
- Contact sheet 2fps diperiksa visual: tidak ada black frame, tidak ada
  teks terpotong, karakter v7 samping/3-4 tampil benar di semua beat,
  swap wave→crossed terlihat, transisi beat bersih.
- Voiceover v7 (Helio, cowok): 45,72 detik, 751.614 byte; chunk base64
  10 bagian, round-trip decode terverifikasi byte-identik (cmp OK).

## 3. QA terukur (jujur, angka bukan perasaan) (v6 — dipertahankan sebagai riwayat)

Tool: `qa_and_audio_tools.py` (kinetic skill), sampling **10 fps**,
threshold 0.15, full-frame + center-crop 50% — angka yang sama persis
dengan pengukuran v5, jadi bisa dibandingkan langsung:

| Probe | v5 FULL / CENTER | v6 FULL / CENTER | mean_diff v6 (FULL / CENTER) |
|---|---|---|---|
| f0–450 (Beat1+2) | 51.68% / 67.11% | **12.08% / 12.08%** | 1.556 / 2.865 |
| f660–1020 (Beat4+5) | 42.86% / 53.78% | **0.84% / 5.88%** | 1.635 / 2.602 |

- `tsc --noEmit`: 0 error.
- Aturan "maks 6 frame tanpa perubahan visual": probe 1 = **0 frame
  statis beruntun**; probe 2 = **maks 3 frame** (1 frame di f819).
  Sebelum perbaikan M5b, probe 2 punya run statis 18 frame (f783–798,
  fase lega FIG.04) — diperbaiki dengan sheen + glow pulse pada pill.
- Contact sheet 2fps (probe 1) diperiksa visual: tidak ada black frame,
  tidak ada teks terpotong, transisi beat bersih.
- Stills diperiksa di 6 frame kunci (f30/120/300/700/1100/1450):
  karakter Wildan tampil benar di semua beat, underline + dot headline
  terlihat, sheen kartu terlihat, huruf kode pop satu-satu.
- Catatan jujur: 0% TIDAK tercapai dan TIDAK diklaim. Frame statis +
  beat 7–12 detik membuat 0% mustahil tanpa gerakan kamera — persis
  yang Mas tolak di v4. Yang diperbaiki: subjek utama tidak pernah
  diam — center-crop kini sama hidupnya (bahkan lebih hidup, mean_diff
  center > full) dari full-frame, jadi metrik tidak lagi "dicurangi"
  latar.

## 4. Yang berubah vs v5 per scene

- **FIG.01 (0–210):** karakter wave→crossed (Wildan v7 samping/3-4, 784px);
  stamp "WAITING LIST?" masuk back.out(1.7); pill + bubble breathe;
  headline underline + dot; exit whip di f198–210.
- **FIG.02 (210–450):** baris checklist overlap 70% (40/48/56/64);
  kartu sheen sweep; diagram tracer; bubble breathe. v8: format HOST
  (kepala saja), bubble pindah kanan (M16).
- **FIG.03 (450–660):** sama seperti FIG.02 (baris overlap, sheen,
  tracer, underline). v8: format HOST.
- **FIG.04 (660–870):** morph error→sukses power3.inOut; pill sukses
  elastic.out + sheen 60f + glow pulse; banner gold tetap; shake +
  flash merah tetap di fase error; shrug→thumbsup badan utuh (v7).
- **FIG.05 (870–1020):** baris 2 diperbaiki (M10). v8: format HOST,
  mood lega.
- **FIG.06 (1020–1200):** huruf kode L3LAXJ pop back.out(1.7)
  satu-satu (stagger 9f); point badan utuh menunjuk kanan.
- **FIG.07A (1200–1380):** UC Browser, exit whip di f1368–1380.
  v8: format HOST.
- **FIG.07B (1380–1560):** CTA + kode besar L3LAXJ, wave badan utuh,
  bubble "Yuk, daftar sekarang!".

## 5. Karakter Wildan — ringkas (detail di character-bible.md)

Kartun 2D datar, hoodie biru, alis tebal miring ke bawah/dalam, mata
kiri lebar / mata kanan setengah terpejam (crossed), rambut hitam pendek
rapi. v7: SEMUA pose SAMPING / 3-4 menghadap kanan (bukan depan).
6 pose + patch mulut per pose. Centroid mulut terukur (detektor blob
gelap KOMPAK — aturan "blob terbesar" v6 SALAH di tampilan samping
karena outline hitam membentuk satu jaringan raksasa ~3100px; sudah
diperbaiki: pilih komponen kompak 80-600px, w<50, h<40, di zona mulut):
crossed (376,373), wave (366,367), chest (418,365), shrug (381,371),
thumbsup (369,364), point (365,368). Patch (x0,y0): crossed (301,318),
wave (291,312), chest (343,310), shrug (306,316), thumbsup (294,309),
point (290,313). swap_inside 722-967 px, swap_outside 0 px semua pose
(terverifikasi visual: oval "o" muncul bersih di semua pose).
Background dihapus flood-fill (latar render gradien abu-abu halus;
shrug & point butuh threshold 60) — rembg OOM di VM 6GB.

## QA v8 (diukur 2026-12-09, metode TERUKUR ULANG — baca dulu)

Metode v6/v7 (threshold 0.15) TIDAK bisa direproduksi — script QA-nya
tidak tersimpan di workspace, dan angka near_static v6/v7 (12,08% /
0,84%) tidak cocok dengan definisi apa pun yang bisa diverifikasi dari
mean_diff yang dilaporkan. Jadi v8 diukur dengan metode yang
didefinisikan eksplisit di `qa/qa_probe.py`: sampling 10 fps, mean abs
diff skala 0-255, near_static = pasangan frame dengan mean_diff < 1,0.
Angka v7 diukur ULANG dengan metode yang sama supaya bisa dibandingkan:

| Probe | v7 FULL (mean / near_static / max run) | v8 pertama FULL | **v8 perbaikan FULL** | v7 CENTER | v8 pertama CENTER | **v8 perbaikan CENTER** |
|---|---|---|---|---|---|---|
| f0–450 | 1.704 / 67,11% / 42 | 1.702 / 67,79% / 42 | **1.68 / 69,13% / 42** | 3.179 / 65,10% / 41 | 3.138 / 66,44% / 38 | **3.142 / 67,11% / 41** |
| f660–1020 | 1.839 / 62,18% / 28 | 1.830 / 61,34% / 28 | **1.80 / 63,03% / 28** | 3.103 / 43,70% / 26 | 3.034 / 46,22% / 26 | **3.056 / 44,54% / 26** |
| f1020–1380 (BARU) | — | — | **1.499 / 65,55% / 35** | — | — | **2.183 / 71,43% / 33** |

- `tsc --noEmit`: **0 error**; `remotion/src` dan `github-push/src`
  byte-identik; `public/poses` dan `public/heads` byte-identik.
- v8 perbaikan ≈ v8 pertama ≈ v7 dalam segala metrik (selisih < 2
  poin) — TIDAK ADA regresi dari peta format baru + mulut sinkron.
  Run statis panjang (42 pasangan sampel ≈ 4,2 detik) ada di v7 JUGA —
  warisan format frame-statis Wildan, bukan regresi v8. Kenaikan kecil
  near_static probe 1 (+1,3 poin) wajar: 90 frame pertama kini SENGAJA
  tanpa karakter (pembuka kosong ala Wildan).
- Verifikasi mulut sinkron (dicek visual per frame, v8 perbaikan):
  f290 (segmen bicara [192,306]) mulut TERBUKA oval "o" bersih, tanpa
  seam; f100 (jeda f94-107) mulut TERTUTUP garis; f800 (jeda f792-808)
  mulut TERTUTUP; f1070 (FIG.06 HOST, segmen [1066,1130]) mulut
  TERBUKA oval "o". Kritik Mas 12:40 WIB TERJAWAB — dan koreksi Mas
  13:10 WIB ("mulut bergerak seperti ngobrol, disesuaikan narasi")
  DITERAPKAN, bukan mulut diam total.
- Verifikasi peta format baru (dicek visual per still): f50 FIG.01 —
  TANPA karakter (grid kosong, sesuai pembuka Wildan); f250 FIG.02 +
  f800 FIG.04 — badan utuh CROSSED kiri bawah (bukan HOST, bukan
  wave/shrug/thumbsup); f1070 + f1100 FIG.06 — kotak HOST 300px kanan
  bawah, label HOST, kepala chibi, kartu kode jadi bintang.
- Garis putih badan: 5 px nyaris-putih di region badan crossed.png
  (sisa anti-alias tepi, bukan garis) — praktis 0.
- Contact sheet diperiksa visual (`qa/probe-v8fix-sheet.jpg`): tidak
  ada black frame, tidak ada teks terpotong, transisi beat bersih.
- Voiceover Helio v7 dipakai lagi (chunk part00-09 byte-identik
  dengan v7, cmp OK); workflow decode tetap cat eksplisit part00-09,
  JANGAN glob (part10 sisa di repo jangan disentuh).
