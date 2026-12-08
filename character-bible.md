# Character Bible — Narator v5 "VERSI MAS" (GAMBAR 3D AI)

Karakter narator video tutorial v5. BUKAN robot, BUKAN karakter kode,
BUKAN kucing. Gambar 3D AI Pixar-style, konsisten di semua pose.

## Identitas visual (tetap di semua pose)

- Cowok muda ganteng, jelas cowok: rahang tegas, alis tebal lurus,
  mata hangat, senyum lebar ramah. TANPA kacamata, TANPA beanie.
- Rambut hitam SPIKY TINGGI, tebal, berlapis, ujung runcing ke segala
  arah (ciri khas dari referensi Tinton Setiawan).
- Kemeja denim biru lengan panjang, lengan digulung sampai bawah siku,
  kerah kecil, kancing depan, saku dada kiri.
- Celana hitam lurus, sepatu hitam polos.
- Jam tangan tali gelap di pergelangan KIRI.
- Kulit sawo matang terang, pipi hangat (tanpa blush berlebihan).

## Pose (PNG transparan 640×1280, `public/poses/`)

Background abu-abu gambar asli DIHAPUS dengan rembg (model u2netp,
downscale ke 640×1280) — alpha terverifikasi dengan PIL (sudut alpha=0,
~59% piksel transparan, bbox menutupi karakter penuh). Komposit ke
navy #0A1E3A dicek visual: tidak ada kotak abu-abu, tidak ada halo
(ujung spike rambut hanya fringe terang tipis = rim light).

| File | Pose | Dipakai di v5 |
|---|---|---|
| `wave.png` | Melambai tangan kanan, senyum lebar | FIG.01 salam (0–45), FIG.07 salam penutup |
| `chest.png` | Tangan kanan di dada, senyum tenang | FIG.02, FIG.03 (presentasi, berdiri netral) |
| `crossed.png` | Lengan disilangkan, alis turun, mulut datar (skeptis) | FIG.01 hook (45–210) — pose BARU v5, meniru karakter referensi Wildan saat menyatakan mitos |
| `shrug.png` | Shrug dua tangan, mulut terbuka (bingung/kaget) | FIG.04 Auth Error (660–765) |
| `thumbsup.png` | Jempol kanan, mata tertutup senyum lega | FIG.04 sukses (765–870), FIG.05 login lagi |
| `point.png` | Menunjuk ke kanan dengan telunjuk | FIG.06 menunjuk kode L3LAXJ |

`stand` = alias `chest.png` (tidak ada file sendiri).

## Mulut bergerak — varian "mulut terbuka" (koreksi 2026-12-09)

Cek ulang referensi Wildan frame-demi-frame: mulut karakter referensi
TERNYATA buka-tutup — tapi hanya 2 bentuk (garis datar tertutup, oval
kecil terbuka "o"), swap generik, bukan lip-sync. Maka v5 juga punya
mulut buka-tutup — untuk keenam pose:

| File patch | Pose | Centroid mulut (PNG 640×1280) | Patch rect |
|---|---|---|---|
| `crossed-mouth.png` | crossed | (331, 567) | x256 y512, 150×110 |
| `wave-mouth.png` | wave | (297, 572) | x222 y517, 150×110 |
| `shrug-mouth.png` | shrug | (317, 572) | x242 y517, 150×110 |
| `point-mouth.png` | point | (318, 556) | x243 y501, 150×110 |
| `thumbsup-mouth.png` | thumbsup | (332, 538) | x257 y483, 150×110 |
| `chest-mouth.png` | chest | (327, 549) | x252 y494, 150×110 |

Cara pembuatan (BUKAN generate ulang utuh): varian "mulut terbuka"
hasil generate_image dari snapshot tiap pose ternyata re-render penuh
(bukan edit pixel-identik — 11,5% piksel subjek berbeda >30 walau
sudah di-align shift terbaik). Maka dipakai PATCH MULUT: dari varian
terbuka diambil hanya patch 150×110 px di sekitar mulut (feather
smoothstep 14px), ditempel ke gambar pose tertutup aslinya → file
`<pose>-open.png` (bahan antara, tidak dipakai video). Dari situ
di-crop lagi patch `<pose>-mouth.png` (alpha dipaksa 255 di mana wajah
opaque / 0 di luar) yang ditumpuk tepat di atas area mulut saat
mulut terbuka. Swap mulut terverifikasi: diff hanya di zona mulut
(213 px di still 540×960), 0 px di luar mulut — tanpa lompatan/goyang.
Catatan: rembg memberi alpha interior 254 (bukan 255) — itu sebabnya
threshold opaque dipakai >200, bukan ==255.

**Update 2026-12-09:** chest/stand dan thumbsup yang semula fallback
diam kini SUDAH punya patch mulut (thumbsup-mouth.png, chest-mouth.png
— dibuat dari varian terbuka baru dengan metode patch yang sama
persis). Keenam pose kini mulutnya bergerak; tidak ada lagi pose
tanpa mulut bergerak.

## Gerakan di v5 (SETIA pada referensi Wildan — koreksi 2026-12-09)

- **TIDAK ADA bob, TIDAK ADA tilt, TIDAK ADA goyang kepala/badan.**
  Draf v5 pertama masih memakai bob pelan ±6px + tilt ±1° — DIHAPUS
  setelah cek ulang membuktikan karakter referensi pixel-identik
  dalam satu pose.
- **Mulut buka-tutup 2 bentuk:** siklus 36 frame (terbuka 14f,
  tertutup 22f), hard swap tanpa fade, tidak sinkron dengan kata
  narasi. Untuk keenam pose.
- **Slide masuk/keluar antar beat:** masuk geser naik 48px + fade-in
  12 frame (EZ.amOut); keluar geser turun 48px + fade-out 10 frame
  terakhir sebelum hard cut.
- Ganti pose: crossfade 6 frame.
- TIDAK ADA squash & stretch, tilt besar, goyangan kaget, atau spring
  (semua itu ada di v4 dan dihapus di v5 karena referensi tidak punya).

## Batasan jujur

- Mulut bergerak (2 bentuk, swap generik) di keenam pose, TAPI
  **tanpa lip-sync per kata dan tanpa kedipan** — sama seperti
  referensi.
- Pembuatan video AI (generate_video) tidak tersedia untuk akun ini
  (403, batasan wilayah — lasting, jangan retry). Gambar statis +
  animasi kode adalah jalur 3D yang bisa dipakai.
- Di `point.png`, jam terlihat di dua pergelangan (kelebihan AI) —
  tidak terlihat di ukuran tampil video, dibiarkan.

## Riwayat singkat

- v3: robot gambar-kode. v4: 5 pose 3D + gerakan akrobatik + kamera
  estafet — Bos bilang "ga nyambung" dengan referensi Wildan.
- v5: 6 pose 3D (tambah crossed) + gerakan tenang setia referensi
  (frame statis, mulut buka-tutup 2 bentuk, slide masuk/keluar, ganti
  pose) + gaya visual Wildan (navy blueprint, FIG. 0X, headline
  Anton, diagram garis, bubble). Koreksi 2026-12-09: bob/tilt draf
  v5 pertama dihapus setelah cek ulang referensi; mulut 2 bentuk
  ditambahkan via patch mulut (6 pose — thumbsup & chest dilengkapi
  2026-12-09).
