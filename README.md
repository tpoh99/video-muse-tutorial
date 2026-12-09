# Tutorial Daftar Muse AI — Video v8 (Remotion, Claude-level)

Video vertikal 1080x1920, 52 detik, suara COWOK Indonesia (Helio, avocado_v2:MAI_03).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Naskah SAMA seperti v5/v6/v7 (`naskah-v8.txt`, isi sama). Voiceover cowok Helio
v7 DIPAKAI LAGI di v8 (45,72 detik, `public/voiceover.mp3`, chunk base64
`public/voiceover.mp3.b64.part00` … `part09`, 10 chunk — decode dulu sebelum
render, lihat workflow; JANGAN glob `part*`, repo masih berisi part10 basi).
Yang BARU di v8 (perbaikan setelah REWATCH PENUH video Wildan 12:57-13:06
WIB + koreksi Mas 13:10 WIB): badan utuh SELALU crossed (lengan
disilangkan), kotak HOST kepala-saja HANYA di 2 kartu terakhir (FIG.06 +
FIG.07A), pembuka 0-3 detik tanpa karakter, dan mulut SINKRON NARASI
(hanya buka saat voiceover bersuara, diam saat narasi diam) — lihat
`motion-rules.md` (M13–M16) dan `character-bible.md`.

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

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.

Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part09`, 10 chunk) dan digabung + di-decode saat render. PENTING: gabungkan
HANYA part00–part09 secara eksplisit, JANGAN glob `part*` — repo masih
berisi part10 basi dari v3/v6.

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v8**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau,
   default `tutorial-daftar-muse-ai-L3LAXJ-v8.mp4`).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v8`, retention 7 hari).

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
