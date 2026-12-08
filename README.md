# Tutorial Daftar Muse AI — Video v3 (Remotion)

Video vertikal 1080x1920, 52 detik, suara cewek Indonesia (Aria).
Isi: daftar Muse tanpa VPN via Shifter.io (Singapore), Auth Error → Go Back,
login ulang, redeem kode referral **L3LAXJ**, fallback UC Browser.
Karakter: robot Muse (bukan kucing).

Komposisi Remotion: `TutorialMuse` — 1560 frame, 30 fps.
Naskah voiceover: `naskah-v3.txt`
Voiceover: `public/voiceover.mp3` — di repo disimpan sebagai base64 text
dipecah jadi chunk ~100 KB (`public/voiceover.mp3.b64.part00` …
`part10`) dan digabung + di-decode saat render, karena file binary
tidak bisa di-push lewat GitHub MCP dan satu file 1,08 MB terlalu
besar untuk satu push.

## Render di GitHub Actions (gratis, disarankan)

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Tutorial Muse v3**.
3. Klik **Run workflow** (bisa ganti nama file output kalau mau).
4. Tunggu sampai selesai, lalu download MP4 dari **Artifacts**
   (`tutorial-muse-v3`, retention 7 hari).

Repo ini public, jadi menit GitHub Actions-nya unlimited (gratis).
Satu render video ini kira-kira 8–12 menit.

## Render lokal

```bash
npm ci
# decode voiceover dulu kalau baru clone (gabungkan chunk-nya dulu):
cat public/voiceover.mp3.b64.part* > public/voiceover.mp3.b64
base64 -d public/voiceover.mp3.b64 > public/voiceover.mp3
npx remotion render TutorialMuse out/tutorial-daftar-muse-ai-L3LAXJ-v3.mp4
```

Butuh Node.js 20/22+, ffmpeg/ffprobe (untuk verifikasi).
