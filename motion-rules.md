# Aturan Gerak — Video Tutorial v6 (Claude-level)

Perintah Mas 2026-12-09: v5 "animasi biasa aja ga seperti claude" /
"acak adut". v6 memakai skill kinetic-mograph-master (Claude Thought
playbook + keyframe overlapping physics), GSAP easings, dan
motion-graphic-by-dmvtkn BENAR-BENAR. Format tetap: 1080×1920, 30 fps,
1560 frame, ~52 detik, voiceover & naskah sama seperti v5.
Karakter diganti total: karakter Wildan baru (hoodie biru, 2D datar) —
lihat `character-bible.md`.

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
| 8 | Karakter di sepertiga bawah, gerakan TERBATAS | `Narrator`: karakter tampil 784px (M6, dulu 620px), kiri bawah. TIDAK ADA bob/tilt/goyang — hanya: (a) mulut buka-tutup 2 bentuk (garis datar <-> oval "o", siklus 36 frame), (b) slide masuk/keluar 48px + fade, (c) ganti pose crossfade 6 frame. |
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
| M12 | Mulut: siklus 36f (14 buka / 22 tutup), hard swap tanpa fade, tidak sinkron kata — sama seperti referensi. Patch mulut 150x110 per pose, 0 px berubah di luar mulut. | `Character.tsx` (`MOUTH_CYCLE`, `MOUTH_PATCHES` — centroid baru Wildan). |

## 3. QA terukur (jujur, angka bukan perasaan)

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

- **FIG.01 (0–210):** karakter wave→crossed (Wildan baru, 784px);
  stamp "WAITING LIST?" masuk back.out(1.7); pill + bubble breathe;
  headline underline + dot; exit whip di f198–210.
- **FIG.02 (210–450):** baris checklist overlap 70% (40/48/56/64);
  kartu sheen sweep; diagram tracer; bubble breathe.
- **FIG.03 (450–660):** sama seperti FIG.02 (baris overlap, sheen,
  tracer, underline).
- **FIG.04 (660–870):** morph error→sukses power3.inOut; pill sukses
  elastic.out + sheen 60f + glow pulse; banner gold tetap; shake +
  flash merah tetap di fase error; shrug→thumbsup.
- **FIG.05 (870–1020):** baris 2 diperbaiki (M10); thumbsup Wildan.
- **FIG.06 (1020–1200):** huruf kode L3LAXJ pop back.out(1.7)
  satu-satu (stagger 9f); point Wildan menunjuk kanan.
- **FIG.07A (1200–1380):** UC Browser, exit whip di f1368–1380.
- **FIG.07B (1380–1560):** CTA + kode besar L3LAXJ, wave Wildan,
  bubble "Yuk, daftar sekarang!".

## 5. Karakter Wildan — ringkas (detail di character-bible.md)

Kartun 2D datar, hoodie biru, alis tebal miring ke bawah/dalam, mata
kiri lebar / mata kanan setengah terpejam, rambut hitam pendek rapi.
6 pose + patch mulut per pose. Centroid mulut terukur (detektor blob
gelap — BUKAN mean diff seluruh wajah, yang pernah salah mendarat di
dagu/leher/hoodie dan sudah diperbaiki): crossed (322,358), wave
(329,356), chest (320,353), shrug (320,355), thumbsup (319,357),
point (288,349). Patch (x0,y0): crossed (247,303), wave (254,301),
chest (245,298), shrug (245,300), thumbsup (244,302), point (213,294).
swap_inside 1218–1768 px, swap_outside 0 px untuk semua pose.
Background dihapus flood-fill (latar render abu-abu seragam #E8E8E8) —
rembg OOM di VM 6GB, jadi tidak dipakai.
