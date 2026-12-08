# Tutorial Daftar Muse AI — Video v5 (Remotion)

Video vertikal 1080x1920, 52 detik, suara cewek Indonesia (Aria).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Karakter: cowok ganteng BERBADAN PENUH "versi Mas" — **gambar 3D AI
(Pixar-style), BUKAN karakter kode**: rambut hitam SPIKY TINGGI, kemeja
denim biru lengan panjang digulung + saku dada, celana hitam, sepatu
hitam, jam tangan di pergelangan kiri. 6 pose di `public/poses/` (PNG
transparan, background dihapus dengan rembg/u2netp): `wave.png`
(melambai "HAI"), `chest.png` (tangan di dada / berdiri netral),
`crossed.png` (lengan disilangkan, skeptis — BARU di v5),
`shrug.png` (shrug bingung / kaget), `thumbsup.png` (jempol lega),
`point.png` (menunjuk kode). TANPA kacamata, BUKAN robot, BUKAN beanie,
BUKAN karakter kode. Bible: `character-bible.md`.

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.
Naskah voiceover: `naskah-v5.txt` (sama seperti v3/v4).

## Apa itu v5 — remake SETIA referensi Wildan (koreksi atas v4)

v4 memakai kamera estafet (pan/zoom/tilt), grid drift, partikel,
confetti, kartu HP putih besar, TopBar, dan CaptionBar — semuanya
TIDAK ADA di video referensi (reel Muhamad Wildan, Muse AI Indonesia
Community) dan Bos bilang v4 "ga nyambung". v5 membangun ulang video
supaya PERSIS seperti referensi, hanya karakternya diganti pakai
karakter 3D kita dan isinya tutorial daftar Muse:

- **Frame STATIS total** — tidak ada gerakan kamera sama sekali
  (tidak ada pan, zoom, tilt, push-in). Background grid navy TIDAK
  bergerak. Yang bergerak hanya elemen di dalam frame.
- Background persisten: deep navy blueprint **#0A1E3A** + grid samar
  biru muda 48px, sama sepanjang video.
- Struktur beat **FIG. 01–07**: label kecil cream di atas, SATU
  headline raksasa putih condensed all-caps (Anton) 2–4 kata per baris
  yang muncul kata demi kata, diagram garis tipis putih ala figure
  teknis + anotasi cream, kartu checklist putih, karakter di sepertiga
  bawah. **Hard cut** antar beat.
- Karakter: TIDAK ADA bob/tilt/goyang (cek ulang referensi: posisi
  pixel-identik dalam satu pose). Yang bergerak hanya mulut buka-tutup
  2 bentuk (garis datar <-> oval "o", swap generik), slide masuk/keluar
  antar beat, dan ganti pose crossfade 6 frame. TIDAK ADA
  squash-stretch atau gerakan akrobatik.
- Speech bubble putih (teks hitam kecil, kata-kata dari naskah) di
  dekat karakter, hanya di beat kunci.
- Sistem aksen: putih = headline, cream = label, gold/tan = banner
  peringatan ("JANGAN CLOSE!"), kuning = warning, biru royal = aksi.
- Skill Kinetic Mograph Master diterapkan DI DALAM batas referensi:
  kurva EZ (amOut/amSym) untuk pop kata & draw-in diagram, overlapping
  elemen (diagram mulai selagi headline masih pop), garis progres
  figure teknis yang digambar sepanjang beat, QA terukur.
- Jujur: metrik near_static ~47–65% (lihat `motion-rules.md`) —
  konsekuensi frame statis + beat 7–12 detik (narasi 52 detik tetap);
  satu-satunya cara mencapai 0% adalah gerakan kamera, persis yang
  Bos tolak di v4.

Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part10`) dan digabung + di-decode saat render. Chunk tersebut SUDAH ADA
di repo (dari v3, tidak berubah), jadi TIDAK disertakan lagi di staging v5 ini.

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v5**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau,
   default `tutorial-daftar-muse-ai-L3LAXJ-v5.mp4`).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v5`, retention 7 hari).

Repo ini public, jadi menit GitHub Actions-nya unlimited (gratis).
Satu render video ini kira-kira 2–4 menit (pengalaman render v3/v4).

## Render lokal (hanya smoke test, JANGAN render full di VM)

```bash
npm ci
# decode voiceover dulu kalau baru clone (gabungkan chunk-nya dulu):
cat public/voiceover.mp3.b64.part* > public/voiceover.mp3.b64
base64 -d public/voiceover.mp3.b64 > public/voiceover.mp3
npx remotion render TutorialMuse out/tutorial-daftar-muse-ai-L3LAXJ-v5.mp4
```

Butuh Node.js 20/22+, ffmpeg/ffprobe (untuk verifikasi).
