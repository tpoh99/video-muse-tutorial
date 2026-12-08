# Aturan Gerak — Video Tutorial v4 (Kinetic Mograph Master + gaya Wildan)

Format: 1080×1920, 30 fps, 1560 frame (~52 detik). Naskah, timing scene,
voiceover, dan karakter 3D TIDAK berubah — hanya sistem gerak + gaya visual.
File: `remotion/src/Composition.tsx` + `remotion/src/mograph_kit.tsx`
(kit disalin ke dalam project supaya GitHub Actions bisa memakainya).

## A. Aturan gerak (Kinetic Mograph Master) — 10 aturan

### 1. Kamera estafet (camera relay) — 21 gerakan, overlap 67–73%
Rantai `evalCamChain` / `add()` di `CAM_MOVES`: 21 gerakan sepanjang 1560 frame.
Setiap gerakan berikutnya mulai di **67–73%** progres gerakan sebelumnya
(syarat skill: 65–84%), jadi kecepatan kamera tidak pernah jatuh ke nol dan
belokan membentuk inertia arc. Arah dx/dy/ds/dr selang-seling supaya kamera
tidak hanyut: maks ±46 px, skala akhir 1.07, rotasi akhir +1.9°.
Satu wrapper dunia (`AbsoluteFill`, `transformOrigin 540px 960px`) membungkus
SEMUA scene; `GridBackground` tetap DI LUAR wrapper sebagai jembatan kontinu.
Verifikasi: script node — **21/21 gerakan overlap OK, 0 gagal**.

### 2. Transisi antar scene — `Trans`, overlap 8 frame, ANTI black flash
Scene baru mulai **8 frame sebelum scene lama selesai** (`TRANS_OVERLAP = 8`).
Scene lama tetap opaque, hanya blur (0→10px) + scale (1→1.04) saat keluar;
scene baru masuk dengan whip (±260 px, ±2.5°, 14 frame, `EZ.whip`).
DILARANG: `opacity inP * (1 - outP)` (itu penyebab black flash).
Cek visual frame 205/215: transisi blur-whip, tidak ada frame hitam.

### 3. Setiap elemen 3 fase: Masuk → Hidup → Keluar
Tiap elemen punya enter (spring/whip), fase hidup (drift kamera, grid
bergerak, bobbing karakter, pulse tombol), dan exit (Trans blur+scale).
**Maks ±6 frame tanpa perubahan visual pada subjek utama** — dijamin oleh
kamera estafet yang tidak pernah berhenti + grid drift + partikel.

### 4. Kinetic typography — kata per kata, `Row` + kurva EZ
Caption kata-per-kata: blur 14→0, naik 18→0, scale 0.94→1 dengan overshoot
1.14, durasi 14 frame, easing `EZ.amOut`. Headline memakai komponen `Row`
dari kit (blur-in per kata + re-center otomatis).
Headline: **stagger 5 frame (~167 ms)** — sesuai rentang 120–180 ms dari
referensi Wildan. Caption fade-out DIHAPUS (exit ditangani Trans).

### 5. Kurva EZ standar — tanpa easing generik
`amTail` bezier(0.42,0,0.356,1) untuk antisipasi (`Rise`),
`amMid` (0.42,0,0.439,1), `amSym` (0.42,0,0.58,1) untuk morph S4
(`reliefT`), `amSmooth` (0.42,0,0.498,1), `amOut` (0.42,0,0,1) untuk
pop-in, `whip` (0.68,0,0.28,1) untuk transisi & stamp.
Spring hanya untuk pop/overshoot organik (stamp, chips, huruf kode, tilt
Phone) — sesuai playbook.

### 6. Morph Scene 4 (Auth Error → Berhasil) — 14 frame
`reliefT` 14 frame (`EZ.amSym`): kartu error mengecil 1→0.92 + memudar,
flash merah memudar, overlay sukses masuk elastic (`elasticSpring`,
scale 0.6→1.08→1), pose karakter shrug → thumbsup di ambang `reliefT 0.5`.
Cek frame 770 (tengah morph, keduanya setengah transparan) dan 790
(sukses penuh + bubble "Jangan panik!").

### 7. Background PERSISTEN bergerak pelan (bridge)
Grid blueprint 48px drift 0.45 px/frame (x) dan 0.28 px/frame (y),
grid kasar 240px drift setengah kecepatan, glow navy Lissajous,
30 partikel naik (kecepatan 1.0–2.8 px/frame), vignette navy.
Tidak ada `AbsoluteFill inset:-80` di mana pun.

### 8. Audio — `<Audio>` dipertahankan, tanpa mux ffmpeg
Smoke test still + render probe: `<Audio src={staticFile("voiceover.mp3")}/>`
TIDAK error (tidak ada ECONNREFUSED), jadi pipeline audio v3 tidak diubah.
Solusi render-tanpa-audio + mux ffmpeg HANYA bila `<Audio>` terbukti gagal —
tidak terjadi di sini.

### 9. Font headline — tunggu Anton termuat, lalu render ulang
`@font-face` Anton di-bundle di `public/fonts/Anton-Regular.ttf` (170 KB).
`Row` mengukur lebar kata via canvas: kalau Anton belum termuat, ukurannya
memakai fallback Arial (lebih lebar) → headline bergeser ~90 px ke kiri dan
menabrak diagram (terbukti di frame 1300 sebelum perbaikan).
Perbaikan: `delayRender` + `document.fonts.load("400 84px Anton")`, lalu
`setFontsReady(true)` supaya React **render ulang** dan Row ukur ulang
dengan Anton, baru `continueRender`. Timeout 3 detik (fallback sans tebal
tetap jalan bila font gagal dimuat). Verifikasi piksel: setelah perbaikan,
headline S6 terpusat dalam ~3 px, S2 dalam ~9 px.

### 10. Zona aman kamera (pelajaran dari QA)
Kamera zoom sampai 1.07 + drift ±46 px mendorong konten di pojok keluar
layar (FIG. 06 di top:36 sempat hilang di frame 1300; diagram strip
terpotong di tepi). Aturannya: elemen di tepi ditarik ke dalam —
strip headline lebar **900 px** (bukan 984), `canvasWidth` Row **600**,
label FIG di **top:120, left:90**, bubble di **right:48**.
Verifikasi piksel setelah perbaikan: FIG. 06 terlihat penuh, diagram
check utuh, headline terpusat.

## B. Gaya visual (referensi Wildan — hanya gayanya, bukan isinya)

Karakter 3D kita TETAP. Naskah + timing + voiceover TETAP.

### Palet
| Peran | Hex |
|---|---|
| Background navy blueprint | `#0A1E3A` |
| Grid halus 48px (garis biru muda) | `rgba(147,197,253,0.10)` |
| Grid kasar 240px | `rgba(147,197,253,0.07)` |
| Headline putih | `#FFFFFF` |
| Label cream | `#EFE3B0` |
| Banner gold/tan | `#D2AC6B` (teks gelap `#231400`) |
| Segitiga warning kuning | `#FFD166` |
| Aksi / narator biru royal | `#1D4ED8` |
| Aksen cyan (baris 2 hook) | `#4DD8FF` |
| Kartu phone putih | `#FFFFFF`, teks navy `#16205C` |

### Font headline
Anton (bundled, `public/fonts/Anton-Regular.ttf`), fallback
`'Arial Narrow', Arial, sans-serif`. All-caps, tebal condensed, 2–4 kata
per baris. S1: 84 px (2 baris), strip scene 2–6: 60 px, S6: 60 px.

### Label FIG per scene
| Scene | Label | Posisi |
|---|---|---|
| 1 Hook | `FIG. 01 — SUSAH DAFTAR?` | absolute kiri-atas (top:120, left:90) |
| 2 Shifter | `FIG. 02 — BUKA SHIFTER` | baris cream di TopBar |
| 3 Email | `FIG. 03 — ISI EMAIL` | baris cream di TopBar |
| 4 Auth Error | `FIG. 04 — AUTH ERROR` | baris cream di TopBar |
| 5 Login | `FIG. 05 — LOGIN LAGI` | baris cream di TopBar |
| 6 Outro | `FIG. 06 — REDEEM L3LAXJ` | absolute kiri-atas (top:120, left:90) |

Gaya label: cream `#EFE3B0`, kapital, 26 px, weight 800, letter-spacing 5.
(Catatan: FIG. 01 disesuaikan ke isi hook; 5 label lain sesuai contoh Bos.
"FIG. 02 — PILIH SINGAPORE" jadi headline strip Scene 2.)

### Headline per scene (Row, stagger 5 frame)
| Scene | Headline | Diagram | Anotasi |
|---|---|---|---|
| 1 | `SUSAH DAFTAR / MUSE AI?` (84 px) | browser | `MUSE.AI` |
| 2 | `PILIH SINGAPORE` | browser | `SHIFTER` |
| 3 | `DAFTAR PAKAI EMAIL` | envelope | `EMAIL` |
| 4 | `JANGAN CLOSE!` (banner gold) | triangle kuning | `ERROR` |
| 5 | `KLAIM BONUSMU` | checklist | `REDEEM` |
| 6 | `PAKAI KODE REFERRALKU` | check | `SELESAI` |

### Banner per scene
- Scene 4: banner gold `#D2AC6B` berisi `JANGAN CLOSE!` (teks gelap
  `#231400`) + segitiga warning kuning `#FFD166` + anotasi `ERROR`.
- Tombol aksi (Browse, Continue, Continue lagi, Go Back): biru royal
  `#1D4ED8` (sebelumnya navy `#16205C` / pink).
- "Klaim Bonus" tetap pink (CTA bonus, dibedakan).

### Diagram garis tipis putih (figure teknis)
Komponen `LineDiagram` (SVG, stroke 3, opacity 0.6, ukuran 110 px):
browser (S1, S2), envelope (S3), triangle (S4, isi kuning di banner gold),
checklist (S5), check (S6). Diletakkan di strip headline, mengapit headline
bersama anotasi cream — tidak menutupi teks utama atau karakter.

### Speech bubble (kata-kata dari naskah, bukan karangan baru)
Putih rounded, border navy 3 px, teks hitam 32 px bold, ekor segitiga.
| Scene | Bubble | Posisi |
|---|---|---|
| 1 | `Tenang, ada triknya!` | kanan karakter, frame 85+ |
| 4 | `Jangan panik!` | di atas karakter thumbsup (overlay sukses) |
| 6 | `Yuk, daftar sekarang!` | kanan karakter, frame 1215+ |

## C. Hasil QA (probe frame 640–940, 540×960, 301 frame)

- `npx tsc --noEmit`: **bersih, exit 0**.
- 13 still frame dicek visual: f60, f150, f205, f215, f300, f460, f770, f790,
  f900, f1300, f1550 (+ f205/215 transisi, f770/790 morph S4).
  Tidak ada black flash di transisi, tidak ada teks terpotong, karakter 3D
  rapi di atas navy blueprint, FIG label + headline + diagram + bubble
  semua terlihat.
- Contact sheet 2 fps dari probe (21 tile): transisi whip S3→S4 dan S4→S5
  berupa blur-slide tanpa frame hitam; morph S4 error→sukses terlihat
  bertahap; tidak ada tile kosong/mati.
- Metrik (`qa_and_audio_tools.py metrics --fps 10 --center 0.5`,
  100 frame sampel):
  - FULL FRAME: mean_diff **8.437**, near_static **0.00%**, mean_jerk **6.243**
  - CENTER (50%×50%): mean_diff **7.693**, near_static **0.00%**, mean_jerk **7.512**
  - **near_static 0.00% di full-frame DAN center-crop** = tidak ada satu
    pun frame mati; subjek utama selalu bergerak (kamera estafet + drift).
- `<Audio>` tidak gagal di still maupun render probe → pipeline audio v3
  dipertahankan.

## D. Kekurangan yang tersisa

- Karakter tetap gambar statis: **tanpa lip-sync dan tanpa kedip** — hanya
  posisi/skala/rotasi + ganti pose yang bergerak. (Batasan `generate_video`
  tidak tersedia; hanya `generate_image`.)
- Kualitas gerak penuh 52 detik baru bisa dinilai setelah render GitHub
  Actions + menonton MP4-nya.
- Pinggiran tipis terang di ujung spike rambut (artefak mask u2netp) —
  terbaca sebagai rim light, tidak diperbaiki.
- Selama transisi whip 8 frame, caption bar scene lama & baru sempat
  bertumpuk blur (by design Trans overlap) — di 30 fps terbaca sebagai
  blur transisi, bukan teks ganda.
- Font Anton harus ikut ter-upload ke repo (`public/fonts/Anton-Regular.ttf`,
  170 KB, binary — via browser) supaya render Actions bisa memakainya.
