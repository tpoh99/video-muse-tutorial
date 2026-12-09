# Avatar Kucing — 4 Loop Animasi

Kepala kucing avatar Mas, dari **satu gambar yang sama** (tidak digambar ulang):
`avatar-cat/public/cat-head.jpg` — kepala kucing yang sudah diluruskan
(diputar 2,5° biar mata sejajar, menghadap depan).

## Komposisi (720×720, 30 fps, 3 detik = 90 frame, semua loop mulus)

| Komposisi | File | Gerak |
|---|---|---|
| `CatIdle` | `cat-idle.mp4` | Napas pelan + angguk kecil + satu kedipan pelan |
| `CatKerja` | `cat-kerja.mp4` | Angguk fokus kecil berirama, kepala tetap tegak |
| `CatNgetik` | `cat-ngetik.mp4` | 6 ketukan naik-turun kecil + goyang seperti mengetik |
| `CatMikir` | `cat-mikir.mp4` | Kepala miring pelan 8° ke kanan, tahan, kembali lurus |

Gerak hanya transform (scale / translate / rotate) di atas gambar yang sama,
pakai `useCurrentFrame` + `interpolate` + easing kurva mograph
(`bezier(0.42, 0, 0.498, 1)`). Kedipan = squash vertikal cepat di seluruh
kepala (bukan kelopak mata gambar ulang), supaya tidak ada warna yang
tidak cocok dengan bulu aslinya.

## Render — SELALU di GitHub Actions, jangan render full di VM

1. Branch: `avatar-cat-animations` (terpisah dari `main` / v10, tidak bentrok).
2. GitHub → tab Actions → workflow **Render Avatar Kucing** → Run workflow
   → pilih branch `avatar-cat-animations`.
3. Hasil: artifact `avatar-cat-animations` (retention 7 hari) berisi
   `cat-idle.mp4`, `cat-kerja.mp4`, `cat-ngetik.mp4`, `cat-mikir.mp4`.

## Catatan upload

- File teks (`.ts`, `.tsx`, `.json`, `.yml`, `.md`) bisa di-push lewat API.
- `avatar-cat/public/cat-head.jpg` (biner, 667 KB) **tidak bisa** di-push
  lewat API `push_files` (hanya menerima UTF-8) — harus di-upload lewat
  browser GitHub ke branch `avatar-cat-animations`, path
  `avatar-cat/public/cat-head.jpg`, sebelum workflow di-run.
  Tanpa file ini render akan gagal (gambar tidak ketemu).
- `avatar-cat/package-lock.json` juga belum ada di repo (187 KB, melebihi
  batas argumen API) — workflow memakai `npm install` sebagai gantinya
  (dependensi ter-pin exact, jadi tetap deterministik).
