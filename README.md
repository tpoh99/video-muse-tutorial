# Tutorial Daftar Muse AI — Video v4 (Remotion)

Video vertikal 1080x1920, 52 detik, suara cewek Indonesia (Aria).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Karakter: cowok ganteng BERBADAN PENUH "versi Mas" ala Tinton Setiawan —
**gambar 3D AI (Pixar-style), BUKAN karakter kode**: rambut hitam SPIKY
TINGGI, kemeja denim biru lengan panjang digulung + saku dada, celana
hitam, sepatu hitam, jam tangan di pergelangan kiri. 5 pose di
`public/poses/` (PNG transparan, background dihapus dengan rembg/u2netp):
`wave.png` (melambai "HAI"), `point.png` (menunjuk), `shrug.png`
(shrug bingung / kaget), `thumbsup.png` (jempol lega), `chest.png`
(tangan di dada / berdiri netral). TANPA kacamata, BUKAN robot,
BUKAN beanie, BUKAN karakter kode (modul kode lama diarsipkan di
`src/Character.code-v4.tsx`).
Bible: `character-bible.md`.

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.
Naskah voiceover: `naskah-v4.txt` (sama seperti v3).

## Apa yang baru di v4 (upgrade animasi dari v3)

- Background grid blueprint yang bergerak pelan (drift) + gradient hidup +
  glow Lissajous, dirender sekali di root supaya kontinu antar scene.
- Karakter narator gambar 3D lebih hidup: idle bobbing 2 frekuensi,
  squash & stretch saat muncul, goyang/tilt pelan, pergantian pose per
  scene (chest → shrug saat Auth Error → thumbsup saat sukses → point
  saat menunjuk kode), mini kepala yang sama (crop lingkaran) di TopBar
  tiap scene. Catatan jujur: ekspresi & mulut sudah "terbakar" di dalam
  tiap gambar pose — tidak ada lip-sync per kata atau kedipan seperti
  karakter kode; yang dianimasikan kode adalah gerakan + pergantian pose.
- Transisi antar scene: whip slide power3 (masuk dari kanan, keluar ke kiri
  dengan momentum) + slow camera push-in 1.00 → 1.06 per scene.
- Kinetic typography: caption muncul staggered per kata (elastic/back.out),
  kata kunci di-highlight kuning + glow, kata yang sedang diucapkan membesar.
- Anticipation + overshoot di semua tombol/kartu (tekan ke 0.94 dulu, lalu
  pop back.out), kartu HP masuk dengan tilt halus.
- Scene Auth Error: kartu bergetar + flash merah berdenyut, lalu morph halus
  (crossfade + scale elastic) ke layar hijau sukses.
- Kode L3LAXJ: huruf muncul satu-satu dengan bounce elastic + glow berdenyut.
- Confetti akhir: 56 keping, jatuh dengan sway + putaran bervariasi.
- Easing ala GSAP (power3.out/in, back.out, elastic) ditiru dengan
  bezier/spring Remotion — tidak ada lagi spring kaku default saja.

Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part10`) dan digabung + di-decode saat render. Chunk tersebut SUDAH ADA
di repo (dari v3, tidak berubah), jadi TIDAK disertakan lagi di staging v4 ini.

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v4**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau,
   default `tutorial-daftar-muse-ai-L3LAXJ-v4.mp4`).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v4`, retention 7 hari).

Repo ini public, jadi menit GitHub Actions-nya unlimited (gratis).
Satu render video ini kira-kira 2 menit (pengalaman render v3).

## Render lokal (hanya smoke test, JANGAN render full di VM)

```bash
npm ci
# decode voiceover dulu kalau baru clone (gabungkan chunk-nya dulu):
cat public/voiceover.mp3.b64.part* > public/voiceover.mp3.b64
base64 -d public/voiceover.mp3.b64 > public/voiceover.mp3
npx remotion render TutorialMuse out/tutorial-daftar-muse-ai-L3LAXJ-v4.mp4
```

Butuh Node.js 20/22+, ffmpeg/ffprobe (untuk verifikasi).
