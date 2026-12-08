# Aturan Gerak — Video Tutorial v5 (Remake Setia Referensi Wildan + Kinetic Mograph Master)

Koreksi atas v4: v4 memakai kamera estafet (pan/zoom/tilt + grid drift +
partikel + confetti + kartu HP putih besar + TopBar + CaptionBar). Referensi
Wildan (reel 3647924238698984, Muhamad Wildan) TIDAK punya semua itu —
frame-nya STATIS TOTAL, yang bergerak hanya elemen di dalam frame. v5
menghapus semua gerakan kamera dan membangun ulang video sebagai remake
yang setia pada referensi, dengan skill Kinetic Mograph Master diterapkan
DI DALAM batas referensi (EZ easings, overlapping elemen, anti black
flash, QA terukur).

Format tetap: 1080×1920, 30 fps, 1560 frame, ~52 detik, voiceover sama
dari v3, narasi sama. Karakter 3D kita (6 pose PNG transparan).

## 1. Prinsip yang ditiru PERSIS dari referensi

| # | Ciri referensi | Penerapan di v5 |
|---|---|---|
| 1 | Frame statis total — tidak ada pan/zoom/tilt | TIDAK ADA wrapper kamera, TIDAK ADA evalCamChain. `TutorialMuse` me-render beat langsung di atas background. |
| 2 | Background navy blueprint persisten + grid samar | `GridBackground` STATIS: #0A1E3A + grid 48px rgba(147,197,253,0.10) + grid kasar 240px + vignette statis. TIDAK ADA drift, glow bergerak, atau partikel. Terverifikasi piksel: band background y0–48 identik (maxdiff 0) antara f300 dan f315. |
| 3 | Label "FIG. 0X" kecil cream di atas tiap beat | `FigLabel`: cream #EFE3B0, 26px, letter-spacing 5, top 52 / left 64. |
| 4 | SATU headline raksasa putih condensed all-caps | Anton (bundle `public/fonts/Anton-Regular.ttf`), 88–104px, 2–4 kata per baris, 1–2 baris, putih (FIG.04 di atas banner gold, teks #231400). |
| 5 | Headline muncul kata demi kata, pop kecil | `Row` dari mograph_kit: stagger 5 frame (≈167ms), dur 16, blur 14→0, naik 18→0, skala 0.94→1, kurva EZ.amOut. |
| 6 | Diagram garis tipis putih ala figure teknis | `LineDiagram` (browser / envelope / triangle / checklist / check): stroke 3, draw-in progresif 20 frame (strokeDashoffset 1→0, EZ.amOut), lalu breathe opacity 0.60–0.80. Anotasi cream kecil di bawahnya. |
| 7 | Kartu checklist putih | `StepCard`: kartu putih rounded 28, checklist dengan centang hijau / field / tombol biru royal #1D4ED8. BUKAN kartu HP putih besar seperti v4. |
| 8 | Karakter di sepertiga bawah, gerakan TERBATAS | `Narrator`: karakter tinggi tampil 620px (~32% frame), kiri bawah. Gerakan (koreksi cek ulang 2026-12-09, lihat §2A): TIDAK ADA bob, TIDAK ADA tilt, TIDAK ADA goyang kepala/badan — posisi pixel-identik dalam satu pose. Yang bergerak hanya: (a) mulut buka-tutup 2 bentuk (garis datar <-> oval "o", swap generik siklus 36 frame), (b) slide masuk/keluar antar beat (geser 48px + fade), (c) ganti pose crossfade 6 frame. TIDAK ADA squash-stretch, tilt besar, goyangan kaget, atau spring. |
| 9 | Speech bubble putih, teks hitam kecil | `SpeechBubble`: putih, border #16205C, teks 32px, di kanan kepala karakter (left 400, top 1330), kata-kata dari naskah, hanya di beat kunci (FIG.01, 02, 04, 07B). |
| 10 | Hard cut antar beat | Beat dipilih kondisional per frame (`frame < 210 && <Beat1/>` dst). TIDAK ADA Trans/whip/slide antar beat. Terverifikasi: f209→f210 mean luminance 45.7→27.4 (bukan frame hitam). |
| 11 | Sistem aksen | Putih = headline, cream #EFE3B0 = label/anotasi, gold/tan #D2AC6B = banner peringatan (FIG.04 "JANGAN CLOSE!"), kuning #FFD166 = warning/dot, biru royal #1D4ED8 = aksi. |
| 12 | Banyak ruang kosong navy | Tidak ada CaptionBar (narasi dibawa voiceover, bukan teks panjang di layar) dan tidak ada TopBar/progress bar. |

## 2. Pemetaan beat FIG → frame narasi + pose + diagram

| Beat | Frame | Label | Headline | Diagram | Pose karakter | Bubble |
|---|---|---|---|---|---|---|
| FIG.01 | 0–210 | SUSAH DAFTAR? | SUSAH DAFTAR / MUSE AI? + stamp ⛔ WAITING LIST? + pill "Tenang, ada triknya!" + "Simpel, tanpa VPN ✨" | browser | wave (0–45) → crossed (45–210, crossfade 6f) | "Tenang, ada triknya!" (f110) |
| FIG.02 | 210–450 | BUKA SHIFTER | BUKA SHIFTER.IO / PILIH SINGAPORE | browser | chest | "Pilih Singapore!" (f300) |
| FIG.03 | 450–660 | ISI EMAIL | MASUKKAN EMAIL / KLIK CONTINUE | envelope | chest | — |
| FIG.04 | 660–870 | AUTH ERROR | Banner gold "JANGAN CLOSE!" + kartu error (shake ±5px, flash merah) → morph hijau "✓ Berhasil masuk!" (crossfade 14f, EZ.amSym) | triangle (di banner) | shrug (660–765) → thumbsup (765–870, crossfade 6f) | "Jangan panik!" (f769) |
| FIG.05 | 870–1020 | LOGIN LAGI | LOGIN LAGI / DI LUAR SHIFTER | check | thumbsup | — |
| FIG.06 | 1020–1200 | REDEEM L3LAXJ | KLAIM BONUSMU + huruf kode L3LAXJ satu-satu (stagger 9f) | checklist | point | — |
| FIG.07A | 1200–1380 | UC BROWSER | GAGAL? COBA / UC BROWSER | browser | wave | — |
| FIG.07B | 1380–1560 | UC BROWSER | YUK, DAFTAR / SEKARANG! + kotak gold L3LAXJ besar | — | wave | "Yuk, daftar sekarang!" (f1420) |

Split FIG.05/FIG.06 (login vs redeem) dan FIG.07A/FIG.07B (UC Browser
vs CTA) mengikuti urutan kata di narasi; timing keseluruhan tetap 1560
frame mengikuti voiceover.

## 2A. Aturan mulut & gerak karakter — KOREKSI cek ulang 2026-12-09

Hasil cek ulang referensi Wildan frame-demi-frame (2 loop penuh, pause
per frame) membalikkan asumsi draf v5 pertama:

- **Mulut memang buka-tutup, TAPI hanya 2 bentuk yang ditukar-tukar:**
  (1) garis datar tertutup, (2) oval kecil terbuka "o". Bukan lip-sync
  kata-per-kata, bukan flutter cepat — swap generik yang jalan terus,
  kadang di dalam satu beat yang sama.
- **Mata TIDAK berkedip, alis TIDAK bergerak dalam satu pose** (hanya
  beda antar pose). **Kepala/badan TIDAK goyang, TIDAK mengangguk,
  TIDAK bob — posisi pixel-identik dalam satu pose.** Satu-satunya
  gerakan karakter: mulut buka-tutup + seluruh karakter slide
  masuk/keluar antar beat + ganti pose/ekspresi antar beat.
- **Koreksi atas draf v5 pertama:** bob pelan ±6px dan head tilt ±1°
  yang masih ada di draf itu DIHAPUS TOTAL. Karakter diam total kecuali
  (a), (b), (c) di bawah.

**Aturan mulut (M1–M5):**
- **M1 — 2 bentuk saja:** tertutup (garis datar) dan terbuka (oval
  kecil "o"). Tidak ada bentuk ketiga, tidak ada lip-sync per kata.
- **M2 — Interval swap generik:** siklus 36 frame — terbuka 14 frame,
  tertutup 22 frame (ganti tiap ~15–20 frame). Tidak sinkron dengan
  kata narasi; swap boleh terjadi di dalam satu beat yang sama.
  Hard swap (opacity 0/1, tanpa fade) — seperti referensi yang menukar
  bentuk, bukan morph.
- **M3 — Fase per kemunculan pose:** fase dihitung dari `enter` tiap
  pose, jadi tiap pose memulai siklusnya sendiri.
- **M4 — Pixel-identik (syarat mutlak):** saat swap, TIDAK BOLEH ada
  lompatan/goyang gambar — hanya mulut yang berubah. Dipenuhi dengan
  cara PATCH MULUT (bukan swap gambar utuh): varian "mulut terbuka"
  hasil generate_image ternyata re-render penuh (bukan edit pixel-
  identik): 11,5% piksel subjek berbeda >30 walau sudah di-align
  dengan shift terbaik (dx=+2, dy=+4); swap utuh akan membuat seluruh
  karakter berkedip. Maka dari varian terbuka diambil hanya patch
  150×110 px di sekitar mulut (feather smoothstep 14px), ditempel ke
  gambar pose tertutup aslinya. Hasil `<pose>-open.png` = gambar pose
  asli yang HANYA mulutnya berubah (diff >30 = 0 px di luar patch,
  terverifikasi; crop wajah dicek visual, tanpa jahitan). Yang dipakai
  di video adalah crop patch `<pose>-mouth.png` dari gambar itu
  (alpha dipaksa 255 di mana wajah opaque, 0 di luar) yang ditumpuk
  tepat di atas area mulut — menumpuk dua gambar utuh membuat piksel
  tepi semi-transparan (ujung spike rambut) ter-blend ganda dan
  berkedip halus saat swap (terukur 55 px di luar mulut berubah >25
  saat swap f58→f59; setelah patch: 0 px di luar zona mulut).
  - crossed-open: centroid mulut (331,567), diff 4114 px
  - wave-open: centroid mulut (297,572), diff 4084 px
  - shrug-open: centroid mulut (317,572), diff 3565 px
  - point-open: centroid mulut (318,556), diff 5249 px
  - thumbsup-open: centroid mulut (332,538), diff 4337 px
  - chest-open: centroid mulut (327,549), diff 2823 px
  (diff = jumlah px berbeda >30 antara `<pose>-open.png` dan pose
  asli — semuanya di dalam patch box 150×110, 0 px di luar.)
- **M5 — Pose yang dapat mulut bergerak:** KEENAM pose — crossed,
  wave, shrug, point, thumbsup, chest. Thumbsup & chest dilengkapi
  2026-12-09 dari varian terbuka baru (poses-open/), metode patch yang
  sama persis (centroid di atas; shift alignment hasil pencarian
  mean-diff jendela mulut: thumbsup (1,2), chest (5,9) — tiap varian
  re-render bergeser sedikit berbeda). Tidak ada lagi pose tanpa mulut
  bergerak; `stand` adalah alias chest.

**Aturan slide (S1–S2):**
- **S1 — Slide masuk:** geser naik 48px + fade-in, 12 frame, EZ.amOut,
  di awal tiap beat (dan di awal pose baru setelah crossfade).
- **S2 — Slide keluar:** geser turun 48px + fade-out, 10 frame
  terakhir sebelum hard cut (exitAt = akhir beat). Keluarnya di dalam
  beat lama, lalu hard cut ke beat berikutnya.

## 3. Aturan gerak berkode (Kinetic Mograph, di dalam batas referensi)

1. **Kamera: TIDAK ADA.** Satu-satunya hal yang bergerak adalah elemen
   di dalam frame statis. (Skill: overlapping kamera TIDAK diterapkan —
   sengaja, karena referensi tidak pakai kamera.)
2. **Overlapping ELEMEN (bukan kamera):** diagram mulai draw-in di
   start+8 selagi kata headline masih pop (overlap ~10–18 frame);
   baris checklist masuk staggered (delay 40/52/64/76) selagi diagram
   masih draw-in; elemen beat berikutnya TIDAK pre-roll (hard cut).
3. **Kurva EZ:** amOut (pop kata, kartu, pill, huruf kode), amTail
   (tidak dipakai lagi untuk kamera — hanya anticipation kecil di Pop),
   amSym (morph error→sukses 14 frame). TIDAK ADA spring untuk gerakan
   karakter (v4 pakai spring squash-stretch — dihapus).
4. **3 fase per elemen:** Masuk (pop/draw-in 12–20 frame, slide
   karakter 12 frame) → Hidup (mulut buka-tutup, diagram breathe,
   glow headline, BeatRule menggambar) → Keluar (slide karakter 10
   frame + hard cut antar beat).
5. **BeatRule (garis progres figure teknis):** garis cream tipis yang
   digambar kiri→kanan sepanjang beat (start+30 → end-10) dengan titik
   emas menyala di ujungnya. Satu-satunya gerakan kontinu di area tengah
   — menjaga frame tetap hidup tanpa menggerakkan kamera/latar.
6. **Ganti pose = crossfade 6 frame**, bukan pop/slide. Pose berubah
   hanya di momen narasi (FIG.01 f45, FIG.04 f765). Slide masuk pose
   baru mengikuti crossfade (enter = swapAt).
7. **Anti black flash:** tidak ada crossfade antar beat (hard cut),
   tidak ada opacity ganda; morph FIG.04 hanya di dalam satu beat.

## 4. Hasil QA (bukti, bukan klaim)

- `npx tsc --noEmit`: **bersih, exit 0**.
- **Stills dicek visual (13 frame):** f30, f100, f180, f300, f315, f350,
  f400, f550, f700, f800, f950, f1100, f1300, f1450, f1500 — tidak ada
  teks terpotong, tidak ada black flash, karakter 3D rapi di atas navy,
  FIG/headline/diagram/kartu/bubble semua terlihat.
- **Background statis terverifikasi piksel:** band y0–48 dan corner
  kanan-atas identik (maxdiff 0) antara f300 dan f315.
- **Hard cut terverifikasi:** f209→f210 mean luminance 45.7→27.4
  (bukan frame hitam).
- **Contact sheet 2 fps** (probe 0–450): tidak ada tile kosong/mati,
  pergantian FIG.01→FIG.02 bersih, pose wave→crossed terlihat.
- **Metrik** (`metrics --fps 10 --center 0.5`, probe 540×960) —
  SETELAH koreksi mulut (bob dihapus, slide + mulut ditambah):
  - Probe 1 (f0–450): FULL mean_diff 0.975, **near_static 51.68%**;
    CENTER mean_diff 1.816, **near_static 67.11%**.
  - Probe 2 (f660–1020): FULL mean_diff 1.123, **near_static 42.86%**;
    CENTER mean_diff 1.669, **near_static 53.78%**.
  - (Sebelumnya, draf dengan bob: probe 1 FULL 51.01% / CENTER
    65.10%; probe 2 FULL 47.06% / CENTER 52.94% — praktis sama:
    mulut hanya ~200 px di skala 160px, bob ±6px juga sub-piksel.)
  - **JUJUR: standar 0% skill TIDAK tercapai — dan itu konsekuensi
    langsung dari frame statis referensi.** Metrik mengukur di downscale
    160×160: bob ±6px, diagram breathe, dan BeatRule nyaris tidak
    terlihat di skala itu (sub-piksel). Satu-satunya cara mencapai 0%
    adalah gerakan kamera — persis yang v4 lakukan dan Bos tolak
    ("ga nyambung"). Beat referensi sendiri hanya 2–3 detik (elemen
    baru terus masuk); beat kita 7–12 detik karena narasi 52 detik
    sudah tetap, jadi paruh kedua tiap beat memang tenang seperti
    referensi di antara pergantian beat. BeatRule + mulut buka-tutup +
    breathe menjaga frame tetap hidup di resolusi penuh (terlihat di
    contact sheet dan probe 540p), walau metrik 160px tidak menangkapnya.
- **Verifikasi mulut (baru, koreksi 2026-12-09):**
  - Swap boundary f58→f59 (crossed, mulut terbuka→tertutup): diff
    **213 px, SEMUANYA di zona mulut, 0 px di luar zona mulut**
    (still 540×960, threshold >25). Sebelum perbaikan patch: 55 px
    di luar mulut (ujung spike rambut — double-blend alpha parsial
    karena dua gambar utuh ditumpuk); setelah patch mulut: 0 px.
  - Sama-sama terbuka f58 vs f81 (23 frame berjarak): **0 px diff**
    di kotak karakter — TIDAK ADA bob/tilt/goyang, pixel-identik.
  - Crop wajah dicek visual: mulut oval "o" bersih tanpa jahitan di
    keempat pose (crossed, wave, shrug, point); mata/alis/rambut
    identik antara terbuka dan tertutup.
  - **Thumbsup & chest (baru 2026-12-09, metode patch yang sama):**
    swap boundary f883→f884 (thumbsup): **294 px, SEMUANYA di zona
    mulut, 0 px di luar zona mulut** di kotak karakter; f223→f224
    (chest): **153 px, semuanya di zona mulut, 0 px di luar**.
    Sama-sama terbuka f910 vs f946 (thumbsup) dan f250 vs f286
    (chest): **0 px diff** di kotak karakter — pixel-identik, tidak
    ada bob/tilt/goyang. Crop wajah dicek visual: mulut oval "o"
    bersih tanpa jahitan di kedua pose; mata/alis/rambut identik
    antara terbuka dan tertutup.
  - Slide masuk terverifikasi di f215 (FIG.02, karakter naik + fade
    5/12 jalan); slide keluar di f445 (5 frame sebelum hard cut,
    karakter turun + fade ~50%).

## 5. Bug yang ditemukan & diperbaiki saat QA

- **Speech bubble TIDAK MUNCUL (f800, f1450):** bubble dibungkus `Pop`
  yang memakai `transform` — transform membuat Pop jadi containing
  block sehingga bubble absolute jatuh di luar layar (y ~2230).
  Perbaikan: `SpeechBubble` fade-in pakai opacity saja, tanpa wrapper
  ber-transform. Terverifikasi muncul di f180, f800, f1500.
- **Kode FIG.07B baru lengkap di f1483:** stagger huruf + CTA
  dirapatkan (delayBase 44→34, CTA 110/130→90/110) supaya kode penuh
  terlihat ~77 frame sebelum akhir.
- **Swap mulut mengedipkan tepi rambut (f58→f59):** overlay gambar
  utuh `<pose>-open.png` membuat piksel tepi semi-transparan (ujung
  spike rambut, telinga — alpha parsial mask rembg) ter-blend ganda:
  55 px di luar mulut berubah >25 saat swap. Perbaikan: yang
  ditumpuk hanya PATCH mulut 150×110 (`<pose>-mouth.png`, alpha
  dipaksa 255 di mana wajah opaque / 0 di luar) tepat di atas area
  mulut. Terverifikasi: 0 px di luar zona mulut saat swap.
  (Jebakan saat membuat patch: alpha interior rembg = 254, bukan
  255 — mask awal `alpha==255` hampir mengosongkan patch; dipakai
  threshold >200.)
- **rembg OOM 3× (Des 2026):** `rembg` u2netp di VM ini mati OOM
  (cgroup 6 GB) — bahkan untuk 1 gambar 640×1280. Solusi: varian
  mulut-terbuka TIDAK di-rembg sama sekali; patch mulut ditempel ke
  gambar pose asli yang mask-nya sudah bersih, jadi tidak butuh
  rembg untuk varian baru.

## 6. Kekurangan yang tersisa (jujur)

- Mulut bergerak (2 bentuk, swap generik) di KEENAM pose, TAPI
  **tanpa lip-sync per kata dan tanpa kedipan** — sama seperti
  referensi.
- Metrik near_static ~47–65% (lihat §4) — tenang di paruh kedua tiap
  beat, sesuai bahasa referensi, bukan bug.
- Kualitas gerak penuh 52 detik baru bisa dinilai setelah render
  GitHub Actions + menonton MP4-nya.
- Pinggiran tipis terang di ujung spike rambut (artefak mask u2netp),
  terbaca sebagai rim light.
- FIG.05 baris checklist kedua membungkus 2 baris (tick agak naik) —
  kosmetik, tidak diperbaiki.
