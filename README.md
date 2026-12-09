# Tutorial Daftar Muse AI — Video v6 (Remotion, Claude-level)

Video vertikal 1080x1920, 52 detik, suara cewek Indonesia (Aria).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Naskah & voiceover SAMA seperti v5 (`naskah-v6.txt`, isi sama dengan v5).

## Apa itu v6 — Claude-level, BUKAN animasi biasa

Perintah Mas 2026-12-09: v5 "animasi biasa aja ga seperti claude" /
"acak adut", padahal skill sudah banyak diberikan tapi tidak dipakai.
v6 memakai skill **kinetic-mograph-master** (Claude Thought playbook +
keyframe overlapping physics), **GSAP easings**, dan
**motion-graphic-by-dmvtkn** BENAR-BENAR — lihat `motion-rules.md`
(12 aturan gerak berkode M1–M12 + hasil QA terukur).

### Karakter BARU: Wildan (ganti total dari karakter 3D v5)

Mas 2026-12-09 08:40 WIB: karakter 3D lama "jelek", diganti —
**"Samain persis karakter Wildan"** (reel 3647924238698984, Muhamad Wildan).
Karakter baru (bible: `character-bible.md`):

- Kartun **2D datar** (bukan 3D Pixar), **hoodie biru**, rambut hitam
  pendek rapi, kulit sawo matang terang, celana + sepatu gelap.
- Alis tebal miring ke bawah/dalam; **mata kiri lebar, mata kanan
  setengah terpejam** (pose crossed — ciri khas yang terverifikasi
  dari analisis frame-by-frame referensi).
- Mulut hanya 2 bentuk: garis datar tertutup <-> oval kecil "o"
  (patch mulut 150x110, 0 piksel berubah di luar mulut — terverifikasi
  per pose).
- 6 pose di `public/poses/` (PNG transparan 640x1280, background
  dihapus flood-fill karena latar render abu-abu seragam #E8E8E8):
  `wave`, `chest`, `crossed` (signature, lengan disilangkan),
  `shrug`, `thumbsup`, `point` + patch `<pose>-mouth.png`.
- Gerakan karakter TETAP setia referensi: mulut swap 36 frame
  (14 buka / 22 tutup), slide masuk/keluar 48px, ganti pose crossfade
  6f. TIDAK ADA bob, tilt, kedip, atau goyang.

### Yang berubah vs v5 (per scene)

- **Semua beat:** tiap elemen punya 3 fase Masuk → Hidup → Keluar.
  12 frame terakhir tiap beat: blur-out 0→8px + naik 14px + fade
  (whip) — tidak ada lagi hard cut mentah.
- **Headline:** underline emas digambar + titik glow bolak-balik
  (ping-pong 60f) di sepanjang underline — headline tidak pernah diam.
- **Diagram:** titik tracer emas mengorbit keliling diagram (siklus 60f).
- **Kartu:** sheen sweep diagonal tiap ~120f; baris checklist masuk
  dengan overlap 70% (step 8f, bukan 12f).
- **Karakter:** tampil 784px (dulu 620px) supaya swap mulut terlihat.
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

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.

Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part10`) dan digabung + di-decode saat render. Chunk tersebut SUDAH ADA
di repo (dari v3, tidak berubah), jadi TIDAK disertakan lagi di staging v6 ini.

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v6**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau,
   default `tutorial-daftar-muse-ai-L3LAXJ-v6.mp4`).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v6`, retention 7 hari).

Repo ini public, jadi menit GitHub Actions-nya unlimited (gratis).
Satu render video ini kira-kira 2–4 menit (pengalaman render v3/v4/v5).

## Render lokal (hanya smoke test / probe, JANGAN render full di VM)

```bash
npm ci
# decode voiceover dulu kalau baru clone (gabungkan chunk-nya dulu):
cat public/voiceover.mp3.b64.part* > public/voiceover.mp3.b64
base64 -d public/voiceover.mp3.b64 > public/voiceover.mp3
npx remotion render TutorialMuse out/tutorial-daftar-muse-ai-L3LAXJ-v6.mp4
```

Butuh Node.js 20/22+, ffmpeg/ffprobe (untuk verifikasi).
