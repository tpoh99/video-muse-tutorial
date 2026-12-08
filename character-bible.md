# Character Bible — Narator v4 FINAL "VERSI MAS" (GAMBAR 3D AI)

Sumber referensi: reel Tinton Setiawan, "Claude Content Skills" —
https://www.facebook.com/reel/1617757443011627
(dibagikan Mas 2026-12-08 23:12 WIB: "ini lho keren, atm konten ini,
termasuk karakternya, pelajari semua seluk beluk karakternya dan buat
versi aku yg ganteng").
Mas menyetujui gambar 3D-nya 2026-12-08 23:26 WIB ("Suka, lanjut buat
pose-pose 3D lainnya") dan pose-pose-nya 23:27 WIB ("Cocok, rakit
videonya pakai pose ini").

## Karakter ini GAMBAR 3D AI — BUKAN karakter kode lagi
Modul kode (div/CSS) yang digambar tangan di `src/Character.tsx` sudah
DIGANTI TOTAL dengan komponen berbasis `<Img>` (Remotion `staticFile`).
Modul kode lama diarsipkan di `src/Character.code-v4.tsx` (juga ada
`Character.hisvill-v4.tsx` dan `Character.beanie-v4.tsx` dari revisi
sebelumnya) — JANGAN dicampur, JANGAN di-import.

Gambar dibuat dengan media.generate_image (Pixar-style 3D) dari satu
gambar referensi yang sama, supaya wajah/baju konsisten di semua pose.
Snapshot gambar utama: `f5188aae-5a5d-4153-a584-b7f1acaa84d4:atksci`
(gambar melambai). Video generation AI TIDAK tersedia untuk akun ini
(403, batasan wilayah — dicoba 23:24 WIB, gagal), jadi jalur 3D yang
dipakai adalah gambar statis + animasi kode (bobbing, tilt, squash &
stretch, pergantian pose). BUKAN video AI, BUKAN lip-sync.

## File pose (semua di `remotion/public/poses/`, PNG transparan 640x1280)
Background abu-abu asli dihapus dengan rembg (model u2netp, downscale
2x dulu karena model u2net penuh kehabisan memori/OOM di VM ini).
Alpha terverifikasi dengan PIL: sudut alpha=0, ~57-60% piksel transparan,
~36-38% opaque, bbox menutupi karakter penuh. Total 5 file = 3,3 MB.
- `wave.png` (686 KB) — melambai "HAI", tangan kanan terangkat (gambar utama)
- `point.png` (648 KB) — menunjuk ke kanan (presentasi). Catatan: jam
  terlihat di DUA pergelangan di gambar ini (kelebihan AI) — tidak
  terlihat di ukuran tampil video, dibiarkan.
- `shrug.png` (677 KB) — shrug bingung, kedua telapak ke atas, mulut
  terbuka (kaget / Auth Error)
- `thumbsup.png` (661 KB) — jempol kanan + mata tertutup senyum lega
  (berhasil)
- `chest.png` (653 KB) — tangan kanan di dada (perkenalan / berdiri netral)
- `stand` (di kode) memetakan ke `chest.png` — tidak ada gambar stand
  sendiri.

## Yang diambil dari Tinton (identitas, jangan diubah tanpa persetujuan Mas)
- Cowok muda, animasi 3D chibi gaya Pixar (soft shading, bentuk membulat).
- Rambut hitam mengkilap, tebal dan bervolume, atas TINGGI berantakan
  spiky, poni menyapu diagonal di dahi.
- Kemeja denim/chambray biru medium LENGAN PANJANG, kerah kecil runcing,
  kancing depan gelap, satu saku dada di dada kiri, lengan digulung
  sampai di bawah siku. Celana hitam lurus polos, sepatu hitam flat polos.
- Aksesori: jam tangan tali gelap di pergelangan KIRI.
- Pose khas: (a) tangan kanan di dada, (b) melambaikan tangan kanan
  "HAI", (c) lengan terentang menunjuk, (d) shrug bingung, (e) jempol lega.
- Background video: gelap (grid ungu/biru) — gambar transparan menyatu
  di atasnya; background abu-abu gambar asli SUDAH dihapus.

## Yang diubah supaya LEBIH GANTENG & JELAS COWOK (versi Mas)
PELAJARAN dari revisi sebelumnya: versi Hisvill dikomplain Mas
"kyk perempuan gitu" (wajah bulat, mata boneka besar, poni lurus,
alis tipis, bahu sempit, V-neck). Gambar 3D ini sudah disetujui Mas,
dan secara visual: wajah tegas, alis tebal lurus, mata coklat hangat
percaya diri, senyum lebar hangat, bahu proporsional, TIDAK ADA
kacamata, TIDAK ADA beanie, TIDAK ADA robot.

## Cara pakai di kode (`src/Character.tsx`, komponen `MasCharacter`)
- Satu komponen bersama, props: `pose` ("wave" | "point" | "shrug" |
  "thumbsup" | "chest" | "stand"), `size`, `enter`, `mood` (dipertahankan
  di API tapi ekspresi sudah ada di gambar), `reliefT` (Scene 4).
- Kotak karakter (size=1): 700 x 1400 (rasio gambar 640x1280 = 1:2).
- Animasi kode: bobbing 2 frekuensi, sway + tilt pelan, squash & stretch
  saat masuk (spring), goyangan kaget kecil saat mood="shock", bayangan
  elips di bawah kaki + drop-shadow.
- `MasHead`: crop lingkaran dari `wave.png` (kepala di ~30% atas gambar)
  untuk TopBar — container 300x330 (size=1), border putih, bayangan.
- BATASAN JUJUR: ekspresi & mulut sudah "terbakar" di tiap gambar —
  TIDAK ada lip-sync per kata, TIDAK ada kedipan. Yang bergerak adalah
  posisi/skala/rotasi gambar dan pergantian pose. Jangan klaim lip-sync.

## Pemakaian di Composition.tsx
- Scene 1 (hook): `MasCharacter` mood `shock`, pose `shrug`, size 0.42
- Scene 4 (Auth Error → sukses): `MasCharacter` mood `shock`,
  pose `shrug` (bingung) → `thumbsup` (lega, via `reliefT`), size 0.30
- Scene 6 (outro/CTA): `MasCharacter` mood `happy`, pose `point`, size 0.28
- TopBar semua scene: `MasHead` (crop lingkaran wave.png) size 0.28
- Scene 2, 3, 5: tidak ada karakter full-body (hanya TopBar) — sama
  seperti versi kode sebelumnya.

## Verifikasi visual (2026-12-08, frame render dari kode final)
- Background-removal: BERHASIL (rembg u2netp). Bukti: sudut alpha=0 di
  semua 5 PNG; komposit ke background gelap #0B1026 dicek visual —
  tidak ada kotak abu-abu, tidak ada halo; hanya fringe terang tipis
  di ujung spike rambut (terbaca sebagai rim light, wajar).
  Percobaan pertama dengan model u2net penuh GAGAL: proses di-OOM-kill
  (unduh model 1,02 GB + inferensi 1120x2240 melebihi memori VM).
  Solusi: downscale 2x (640x1280) + model ringan u2netp — berhasil
  13 detik untuk 5 gambar. Venv rembg ada di `~/workspace/.rembg-venv`
  (592 MB, bisa dihapus kalau tidak dipakai lagi).
- Frame render (smoke, `npx remotion render TutorialMuse`, 9 frame):
  frame 0/15/30 OK; frame 60 Scene 1 — karakter shrug 3D menyatu di
  scene gelap, bayangan kaki terlihat, headline + stamp WAITING LIST
  rapi; frame 300 Scene 2 — TopBar avatar lingkaran menampilkan wajah
  + tangan melambai, rapi; frame 700 Scene 4 fase error — kartu Auth
  Error + Go Back rapi (karakter baru muncul setelah morph frame 765,
  wajar); frame 790 Scene 4 relief — karakter thumbsup + "✓ Berhasil
  masuk!" rapi di kartu putih; frame 1000 Scene 5 OK; frame 1300
  Scene 6 — karakter point + confetti + kode L3LAXJ, layout rapi.
- `npx tsc --noEmit` bersih, exit 0.
- Tidak ada karakter kode lama yang tersisa: grep staging 0 kata
  "Robot"/"beanie" di Character.tsx baru; staging src identik dengan
  project (diff kosong).
- Reference sheet baru `reference-head.png` (komposisi `CharacterSheet`,
  frame 20, di-render 2026-12-08 23:37 WIB): karakter 3D asli — berdiri
  senyum (chest) + lambaian "HAI" (wave) + close-up wajah lingkaran,
  background terang dot grid. Dicek visual: wajah + rambut spiky +
  kemeja denim + jam kiri terlihat jelas, tidak ada kotak abu-abu.

## Staging GitHub (`~/workspace/video-muse-tutorial-v4/github-push/`)
- Kode yang berubah vs v3: `src/Character.tsx` (ditulis ulang total,
  berbasis gambar), `src/Composition.tsx` (pose shrug/thumbsup),
  `README.md` (karakter 3D + batasan lip-sync).
- `render.yml` v4 tetap (workflow "Render Tutorial Muse v4", output
  `tutorial-daftar-muse-ai-L3LAXJ-v4.mp4`, artifact `tutorial-muse-v4`,
  sudah ada langkah ffmpeg). Tidak berubah: `Root.tsx`, `index.ts`,
  `package.json`, `package-lock.json`, `remotion.config.ts`,
  `tsconfig.json`, `ReferenceSheet.tsx` (masih valid, API sama).
- Gambar pose di staging: `public/poses/*.png` (5 file, total 3,3 MB)
  — TIDAK boleh di-push via API (binary); parent upload lewat browser
  ke `public/poses/` di repo.
- Voiceover chunks TIDAK disertakan (sudah ada di repo dari v3).

## Riwayat karakter v4
- Robot (v4 awal) → DIBUANG atas perintah Mas 22:26 WIB ("iya ganti jgn robot lah")
- Kepala melayang beanie (Dede Muttakin) → DIBUANG atas perintah Mas 22:52 WIB
  (minta karakter seperti Hisvill, lebih ganteng, lebih disukai orang).
- Hisvill (kacamata persegi, kaos hitam) → DIBUANG atas perintah Mas
  23:12 WIB (minta karakter seperti Tinton Setiawan). Versi Hisvill sempat
  direvisi maskulin tapi Mas bilang "kyk perempuan gitu".
- Karakter kode Tinton (div/CSS) → DIGANTI 23:20 WIB: Mas minta "3D sama
  persis sprti di video itu". Dijawab jujur: kode tidak bisa jadi 3D.
  Mas setuju buat contoh 3D dulu (23:24 WIB) → gambar 3D disetujui,
  pose-pose disetujui, video generation AI ternyata diblokir wilayah
  (403) → jalur final: gambar 3D statis + animasi kode.

## Aturan
- Jangan render episode sebelum Mas menyetujui reference sheet karakter ini
  (sesuai skill persistent_character_video).
- Render full video HANYA di GitHub Actions (aturan Bos 22:22 WIB).
- Setelah Mas download artifact v4, hapus artifact-nya (repo public) —
  seperti yang dilakukan untuk v3 (dihapus Mas sendiri via takeover
  22:38 WIB karena dialog konfirmasi GitHub tidak terbuka untuk klik otomatis).
