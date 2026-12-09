# Tutorial Daftar Muse AI — Video v10 (Remotion, Claude-level)

Video vertikal 1080x1920, 52 detik, suara COWOK Indonesia (Helio, avocado_v2:MAI_03).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Naskah SAMA seperti v5/v6/v7 (`naskah-v9.txt`, isi sama). Voiceover cowok Helio
v7 DIPAKAI LAGI di v8/v9/v10 (45,72 detik, `public/voiceover.mp3`, chunk base64
`public/voiceover.mp3.b64.part00` … `part09`, 10 chunk — decode dulu sebelum
render, lihat workflow; JANGAN glob `part*`, repo masih berisi part10 basi).
Yang BARU di v10 (perintah Mas 14:15 WIB "ambil tokohnya dr yg tampilan
cm kotak" + "betulkan matanya ga usah merem sebelah gtu"): MASTER =
KEPALA HOST v8 — badan utuh crossed DIBANGUN DARI kepala master itu
(kepala crossed diganti ke kepala master), jadi badan utuh dan HOST
kini karakter yang sama persis (rambut besar bervolume + highlight
abu-abu, alis sangat tebal, mata besar, hoodie biru, "muse") — lihat
`motion-rules.md` (M18) dan `character-bible.md` (§C–§D). KEDUA MATA
TERBUKA NORMAL, sama besar — mata merem sebelah sudah diperbaiki.
Yang lain TETAP v8/v9: badan utuh SELALU crossed, kotak HOST HANYA di
2 kartu terakhir (FIG.06 + FIG.07A), pembuka 0-3 detik tanpa karakter,
mulut SINKRON NARASI — lihat `motion-rules.md` (M13–M16).

## Apa itu v6 — Claude-level, BUKAN animasi biasa

Perintah Mas 2026-12-09: v5 "animasi biasa aja ga seperti claude" /
"acak adut", padahal skill sudah banyak diberikan tapi tidak dipakai.
v6 memakai skill **kinetic-mograph-master** (Claude Thought playbook +
keyframe overlapping physics), **GSAP easings**, dan
**motion-graphic-by-dmvtkn** BENAR-BENAR — lihat `motion-rules.md`
(12 aturan gerak berkode M1–M12 + hasil QA terukur).

### Karakter v8: Wildan DUA FORMAT (badan utuh + kepala-saja HOST)

Mas 2026-12-09 12:44 WIB: video referensi Wildan punya DUA format karakter —
ada beat yang kepala saja di kotak "HOST" kanan bawah, ada beat yang badan
utuh. v8 memakai keduanya (bible: `character-bible.md`):

- Kartun **2D datar** (bukan 3D Pixar), **hoodie biru**.
- **(A) BADAN UTUH** — SATU pose di `public/poses/` (PNG transparan
  640x1280): `crossed` (lengan disilangkan, signature). Dipakai
  FIG.01/02/03/04/05/07B. Celana abu-abu, tanda "muse" di pipi kiri,
  earpiece biru di telinga kanan, wajah 3/4 ringan menghadap kamera.
  Garis putih di badan sudah dihapus (5 px sisa anti-alias, bukan garis).
- **(B) KEPALA SAJA — kotak HOST** — kepala chibi 640x640 di
  `public/heads/` (`normal` saja): rambut hitam BESAR berponi, alis
  SANGAT tebal miring, mata kiri lebar / kanan setengah terpejam,
  mulut garis datar, tanda "muse" di pipi. Dipakai FIG.06 + FIG.07A.
- **MULUT SINKRON NARASI** (M13): mulut hanya 2 bentuk — garis datar
  tertutup <-> oval kecil "o" — dan hanya buka saat voiceover bersuara
  (SPEECH_MAP 17 segmen, 16 jeda diam terukur); tertutup total saat
  narasi diam.
- Gerakan karakter TETAP setia referensi: kepala/badan DIAM TOTAL,
  slide masuk/keluar 48px, mulut sinkron narasi. TIDAK ADA bob, tilt,
  kedip, atau goyang.

### Yang berubah vs v5 (per scene)

- **Semua beat:** tiap elemen punya 3 fase Masuk → Hidup → Keluar.
  12 frame terakhir tiap beat: blur-out 0→8px + naik 14px + fade
  (whip) — tidak ada lagi hard cut mentah.
- **Headline:** underline emas digambar + titik glow bolak-balik
  (ping-pong 60f) di sepanjang underline — headline tidak pernah diam.
- **Diagram:** titik tracer emas mengorbit keliling diagram (siklus 60f).
- **Kartu:** sheen sweep diagonal tiap ~120f; baris checklist masuk
  dengan overlap 70% (step 8f, bukan 12f).
- **Karakter:** tampil 784px (dulu 620px); pose badan utuh selalu crossed.
- **Easing GSAP:** power2.out (Pop/enter), back.out(1.7) (stamp, pill,
  huruf kode), elastic.out (pill "Berhasil masuk!"), power3.inOut
  (morph error→sukses). Tanpa linear/default.
- **Bubble:** breathe scale ±1.5% + masuk back.out(1.7).
- **Latar:** sapuan cahaya diagonal sangat samar tiap 360f (grid tetap
  statis — frame tetap fully static ala Wildan, TIDAK ADA kamera).
- **FIG.05:** baris 2 diperbaiki — dulu wrap 2 baris tidak sengaja,
  sekarang 2 baris sengaja yang rapi.
- **FIG.04 fase lega:** pill sukses diberi sheen 60f + glow pulse —
  QA menemukan 18 frame statis di sini sebelum perbaikan.

### Yang TETAP (referensi Wildan — tidak dilanggar)

- Frame STATIS total: tidak ada kamera pan/zoom/tilt, tidak ada
  evalCamChain untuk frame. Grid navy statis.
- Background navy blueprint **#0A1E3A** + grid samar 48px/240px.
- Struktur beat **FIG. 01–07**, headline Anton raksasa, label cream,
  banner gold "JANGAN CLOSE!", diagram garis tipis, kartu checklist.

## Hasil QA terukur (probe lokal, BUKAN full render)

Sampling 10 fps, threshold 0.15, tool kinetic skill
(`metrics --fps 10 --center 0.5`) — angka yang sama persis dengan
pengukuran v5, jadi bisa dibandingkan langsung:

| Probe | v5 FULL / CENTER | v6 FULL / CENTER |
|---|---|---|
| f0–450 (Beat1+2) | 51.68% / 67.11% | **12.08% / 12.08%** |
| f660–1020 (Beat4+5) | 42.86% / 53.78% | **0.84% / 5.88%** |

- `tsc --noEmit`: 0 error.
- Aturan "maks 6 frame tanpa perubahan visual": probe 1 = 0 frame
  statis beruntun; probe 2 = maks 3 frame (1 frame di f819).
- Contact sheet 2fps diperiksa visual: tidak ada black frame,
  tidak ada teks terpotong.
- Catatan jujur: 0% tidak tercapai (dan tidak diklaim) — frame statis
  + beat 7–12 detik membuat 0% mustahil tanpa gerakan kamera, yang
  Mas tolak di v4. Yang diperbaiki adalah subjek utama tidak pernah
  diam: center-crop kini sama hidupnya (bahkan lebih hidup) dari
  full-frame.

## Hasil QA v8 perbaikan (probe lokal, metode `qa/qa_probe.py`:
sampling 10 fps, mean abs diff 0–255, near_static = mean_diff < 1,0 —
angka ini TIDAK bisa dibandingkan langsung dengan tabel v6 di atas
yang pakai threshold 0,15 dari script yang tidak tersimpan)

| Probe | v8 perbaikan FULL (mean / near_static / max run) | v8 perbaikan CENTER |
|---|---|---|
| f0–450 (Beat1+2) | 1.68 / 69,13% / 42 | 3.142 / 67,11% / 41 |
| f660–1020 (Beat4+5) | 1.80 / 63,03% / 28 | 3.056 / 44,54% / 26 |
| f1020–1380 (Beat6+7A, HOST) | 1.499 / 65,55% / 35 | 2.183 / 71,43% / 33 |

Dibandingkan v8 pertama dengan metode yang sama: selisih < 2 poin,
tidak ada regresi. Verifikasi visual per still: f50 FIG.01 tanpa
karakter; f250 FIG.02 + f800 FIG.04 badan utuh CROSSED; f1070 FIG.06
kotak HOST; mulut TERBUKA di f290 + f1070 (segmen bicara), TERTUTUP
di f100 + f800 (jeda diam) — sinkron narasi, sesuai koreksi Mas
13:10 WIB.

## Hasil QA v9 (M17 — SATU IDENTITAS, perintah Mas 13:58 WIB)

- Kepala HOST v9 = crop dari crossed.png (x142-475, y78-530, scale
  1.41593 Lanczos) — rambut/alis/mata/kulit/hoodie/"muse" IDENTIK
  dengan badan utuh: sampel kulit pipi (250,198,152) vs (250,199,152),
  dahi (245,194,151) vs (246,194,152), rambut (36,36,36) sama persis.
  Bukti visual: `qa/qa-v9-consistency-side-by-side.jpg` +
  `character/reference-sheet-wildan-v9.png`.
- Patch mulut HOST v9 = crossed-mouth.png di-scale faktor sama:
  (311,357), 212x156, swap_outside_px = 0, oval tepat di tengah patch
  (417,435); dicek visual `qa/qa-v9-head-mouth-zoom.jpg`.
- Probe HOST f1020-1380 (metode sama seperti v8): FULL 1.507 /
  66,39% / max run 35; CENTER 2.187 / 71,43% / 33 — vs v8 perbaikan
  1.499 / 65,55% / 35 dan 2.183 / 71,43% / 33: selisih < 1 poin,
  TIDAK ADA regresi.
- Verifikasi visual per still (render lokal, `qa/stills-v9/`): f50
  FIG.01 tanpa karakter; f250 FIG.02 badan utuh CROSSED (render ulang
  kode v8 di mesin yang sama = pixel-identik 0.0 dengan v9, jadi
  FIG.01-05 TIDAK BERUBAH); f800 FIG.04 crossed, mulut TERTUTUP (jeda
  f792-808); f1070 FIG.06 kotak HOST dengan kepala crop baru, mulut
  TERBUKA oval "o" (segmen bicara); f1100 HOST, mulut TERTUTUP.
- `tsc --noEmit`: 0 error (di `remotion/` dan di `github-push/`).
- Reference sheet `CharacterSheet` (frame 20): judul + subjudul
  diperbaiki ke v9 ("satu identitas • mulut sinkron narasi" — teks v8
  "mulut tidak bergerak" di sheet itu SALAH dan sudah dibetulkan).

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.

Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part09`, 10 chunk) dan digabung + di-decode saat render. PENTING: gabungkan
HANYA part00–part09 secara eksplisit, JANGAN glob `part*` — repo masih
berisi part10 basi dari v3/v6.

## Hasil QA v10 (M18 — MASTER = KEPALA HOST, perintah Mas 14:15 WIB)

- Badan utuh crossed v10 = kepala master HOST (paste, disejajarkan
  lewat pupil: scale 1.0077, offset (-1,24)); kedua mata terbuka
  normal, sama besar — tidak ada lagi mata merem sebelah. Bukti
  visual: `qa/qa-v10-consistency-side-by-side.jpg` (zoom mata/alis
  crossed vs HOST sama persis) + `character/reference-sheet-wildan-v10.png`.
- Patch mulut crossed v10 (334,502), 150×110, centroid oval
  (408,557); patch mulut HOST v10 (301,451), 212×156, centroid oval
  (406,529); swap_outside_px = 0 di keduanya; patch HANYA elips di
  sekitar oval (swap_inside turun dari ~26000 ke ~5000 px — tidak ada
  flicker kulit). Dicek visual `qa/qa-v10-crossed-mouth-zoom.jpg` +
  `qa/qa-v10-head-mouth-zoom.jpg` (oval "o" bersih, tanpa seam).
- Garis putih badan: 30 px nyaris-putih di y640-1150 (sisa
  anti-alias, bukan garis); sol sepatu putih di y>1150 memang detail
  karakter.
- Probe HOST f1020-1380 (metode sama seperti v8/v9): FULL 1.497 /
  65,55% / max run 35; CENTER 2.186 / 71,43% / 33 — vs v9 1.507 /
  66,39% / 35 dan 2.187 / 71,43% / 33: selisih < 1 poin, TIDAK ADA
  regresi. Probe f0-450: FULL 1.724 / 67,79% / 42; CENTER 3.184 /
  66,44% / 41 — vs v8 perbaikan 1.68 / 69,13% / 42 dan 3.142 /
  67,11% / 41: selisih < 2 poin, TIDAK ADA regresi.
- Verifikasi visual per still (render lokal, `qa/still-v10-f*.png`):
  f50 FIG.01 tanpa karakter; f250 FIG.02 badan utuh CROSSED, mulut
  TERTUTUP (fase siklus 14); f800 FIG.04 crossed, mulut TERTUTUP
  (jeda f792-808); f1070 FIG.06 kotak HOST, mulut TERBUKA oval "o"
  (segmen bicara); f1100 HOST, mulut TERTUTUP (fase siklus 12).
  Kedua mata terbuka normal di semua still — tidak ada lagi mata
  merem sebelah.
- `tsc --noEmit`: 0 error (di `remotion/` dan di `github-push/`).

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v10**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau,
   default `tutorial-daftar-muse-ai-L3LAXJ-v10.mp4`).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v10`, retention 7 hari).

Repo ini public, jadi menit GitHub Actions-nya unlimited (gratis).
Satu render video ini kira-kira 2–4 menit (pengalaman render v3/v4/v5/v6/v7).

## Render lokal (hanya smoke test / probe, JANGAN render full di VM)

```bash
npm ci
# decode voiceover dulu kalau baru clone (gabungkan chunk-nya dulu —
# HANYA part00-09, JANGAN glob karena part10 basi ikut ke-glob):
cat public/voiceover.mp3.b64.part00 public/voiceover.mp3.b64.part01 public/voiceover.mp3.b64.part02 public/voiceover.mp3.b64.part03 public/voiceover.mp3.b64.part04 public/voiceover.mp3.b64.part05 public/voiceover.mp3.b64.part06 public/voiceover.mp3.b64.part07 public/voiceover.mp3.b64.part08 public/voiceover.mp3.b64.part09 > public/voiceover.mp3.b64
base64 -d public/voiceover.mp3.b64 > public/voiceover.mp3
npx remotion render TutorialMuse out/tutorial-daftar-muse-ai-L3LAXJ-v8.mp4
```

Butuh Node.js 20/22+, ffmpeg/ffprobe (untuk verifikasi).
