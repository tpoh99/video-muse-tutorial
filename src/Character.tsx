import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EZ } from "./mograph_kit";

// ---------------------------------------------------------------------------
// Karakter narator v10 — MASTER = KEPALA HOST v8 (perintah Mas 14:15 WIB
// "ambil tokohnya dr yg tampilan cm kotak", screenshot FIG.07 UC BROWSER):
// kepala chibi dengan rambut hitam BESAR bervolume + highlight abu-abu,
// wajah depan, alis SANGAT tebal, mata besar berkilau. v9 SALAH ARAH:
// kepala HOST di-crop dari crossed (rambut pendek rata) — padahal
// seharusnya sebaliknya: BADAN UTUH yang mengikuti kepala HOST.
// v10: badan utuh crossed DIBANGUN DARI kepala master itu (kepala
// crossed diganti ke kepala master, disejajarkan lewat pupil mata;
// lihat character/build_v10.py). Satu identitas, dijamin piksel.
// KOREKSI MATA 14:15 WIB (Mas: "betulkan matanya ga usah merem sebelah
// gtu"): KEDUA MATA TERBUKA NORMAL, sama besar — mata kanan setengah
// terpejam di master v8 sudah diperbaiki via media.generate_image.
// Ciri mata merem sebelah yang selama ini dianggap ciri Wildan itu
// SALAH. Alis tetap sangat tebal miring tajam, rambut besar bervolume
// + highlight abu-abu tetap. Sisanya TETAP v8/v9 (rewatch penuh +
// mulut sinkron narasi + peta format).
// Karakter narator v8 — DIPERBAIKI setelah REWATCH PENUH video Wildan
// (browser, 2026-12-09 12:57-13:06 WIB, reel 3647924238698984 ditonton
// berulang kali, pause tiap 1-4 detik). Temuan terverifikasi ini
// MENGGANTIKAN semua catatan rewatch lama (05:38-05:42 WIB) dan
// membatalkan peta format v8 pertama (yang masih inferensi):
//
//   (1) BADAN UTUH = SELALU lengan disilangkan, di SEMUA beat badan
//       utuh. TIDAK ADA wave, point, shrug, atau thumbsup di video
//       Wildan. Karakter berdiri kiri bawah / tengah-kiri, menghadap
//       kamera (sedikit 3/4), rambut hitam poni menyamping, alis SANGAT
//       tebal miring ke bawah, mata sipit, ekspresi tegas/cemberut,
//       mulut garis kecil tertutup, tanda kecil "muse" di pipi kiri,
//       earpiece biru di telinga kanan, hoodie biru terang, celana
//       abu-abu.
//   (2) KOTAK HOST kepala-saja HANYA di 2 kartu terakhir (~38-58 detik,
//       "LEMBAR 03 - KANDUNGAN", kartu SLS/ALKOHOL + kartu kesimpulan).
//       Kotak ~1/5 lebar video, ~1/8 tinggi, border biru gelap, label
//       "HOST" kuning kapital di kiri atas kotak. BUKAN di banyak beat.
//   (3) AWAL video ~0-3 detik: TIDAK ADA karakter sama sekali
//       (grid kosong).
//   (4) MULUT BERGERAK SEPERTI NGOBROL, SINKRON NARASI — koreksi Mas
//       13:10 WIB: "yakin mulut ga bergerak, bergerak seperti ngobrol
//       lho, tp kan disesuaikan sm narasinya, pas narasinya ga ngmg
//       ya diam". Mas menonton langsung DENGAN SUARA, jadi dia yang
//       benar. Temuan browser rewatch ("mulut tidak pernah bergerak")
//       SALAH — browser nonton dalam keadaan MUTE dan pause kasar
//       tiap 1-4 detik, jadi gerakan mulut yang cepat/halus kelewat.
//       Karena itu animasi mulut SINKRON NARASI DIPERTAHANKAN di v8
//       (SPEECH_MAP dari v8 pertama, diukur dari voiceover Helio):
//       mulut hanya buka saat voiceover bersuara, TERTUTUP TOTAL di
//       16 jeda diam + ekor audio. Ini JUGA jawaban kritik Mas
//       12:40 WIB ("masak narasi stop bicara gambar mu animasinya
//       tetap bicara") — siklus 36f tetap yang lama sudah dibuang;
//       yang dipakai sekarang peta bicara/diam terukur.
//
// PETA FORMAT BARU (Composition.tsx) mengikuti logika referensi:
// badan utuh crossed di sebagian besar beat; HOST kepala-saja HANYA
// di 2 beat kartu padat terakhir (FIG.06 kode + FIG.07A kartu UC
// Browser — dua kartu terakhir sebelum penutup, setara segmen 8-9
// Wildan); beat pembuka tanpa karakter ~3 detik pertama; penutup
// FIG.07B kembali badan utuh crossed.
//
// POSE BADAN: HANYA crossed (lengan disilangkan). File pose lain
// (wave/point/shrug/thumbsup/chest) DIHAPUS dari staging — tapi patch
// mulut terbuka crossed DIPERTAHANKAN (diukur ulang untuk crossed
// v10, centroid (408,557), patch (334,502)). Yang membedakan antar
// beat hanya posisi/ukuran, bukan pose.
//   crossed.png (v10, dibangun dari kepala master HOST): rambut hitam
//   BESAR bervolume + highlight abu-abu, wajah depan/3-4 ringan, kedua
//   mata terbuka normal, celana abu-abu, tanda "muse" di pipi kiri,
//   earpiece biru di telinga kanan, lengan disilangkan, mulut garis
//   tertutup. Background
//   dihapus flood-fill (thresh 60 — latar render gradien abu-abu
//   217-235, bukan seragam): transparan 71,3%, bbox x142-475 y78-1215.
//   Garis putih di badan: 5 px nyaris-putih di region y>640 (sisa
//   anti-alias tepi, bukan garis) — praktis 0.
// KEPALA HOST (v10 — MASTER, perintah Mas 14:15 WIB):
// heads/normal.png = kepala HOST v8 yang matanya diperbaiki (kedua mata
// terbuka normal, sama besar — lihat character/build_v10.py):
// rambut hitam BESAR bervolume + highlight abu-abu, wajah depan, alis
// SANGAT tebal miring tajam, mata besar berkilau, hoodie biru, earpiece
// biru, tulisan "muse" di pipi kiri. 640x640 transparan.
// Badan utuh crossed memakai KEPALA YANG SAMA (paste kepala master,
// disejajarkan lewat pupil: scale 1.0077, offset (-1,24)) — jadi rambut,
// alis, mata, warna kulit, hoodie, earpiece, dan "muse" IDENTIK dengan
// badan utuh. Bukti visual: qa/qa-v10-consistency-side-by-side.jpg
// (zoom mata/alis crossed vs HOST sama persis).
// Patch mulut HOST: centroid oval (406,529), patch (301,451), 212x156,
// swap_outside_px = 0, dicek visual qa/qa-v10-head-mouth-zoom.jpg
// (oval "o" bersih, tanpa seam). Patch HANYA elips di sekitar oval —
// hidung/"muse"/kulit tidak ikut tertukar (tidak ada flicker).
// HOST selalu ekspresi normal/tegas (kepala shock/relief tetap dihapus).
// Gerakan TETAP setia referensi: kepala/badan DIAM TOTAL dalam satu
// pose, slide masuk/keluar antar beat (48px + fade). TIDAK ADA bob,
// tilt, kedip, goyang. Satu-satunya gerakan wajah: mulut sinkron
// narasi (SPEECH_MAP di bawah).
// ---------------------------------------------------------------------------

// Segmen BICARA voiceover Helio (frame @30fps), diukur langsung dari
// remotion/public/voiceover.mp3 (45.72 dtk, ffmpeg silencedetect
// noise=-35dB d=0.25) — v8 pertama. Mulut hanya buka di dalam segmen
// ini; di luar segmen (16 jeda + ekor f1372-1560) TERTUTUP TOTAL.
// Jeda diam: f94-107, f176-192, f306-319, f381-397, f481-492, f576-595,
// f659-671, f721-733, f767-781, f792-808, f905-921, f964-977,
// f1056-1066, f1130-1150, f1224-1237, f1325-1339; diam akhir f1372-1560.
// Di DALAM segmen bicara, mulut buka-tutup siklus pendek 22f
// (12 buka / 10 tutup), fase dihitung dari awal segmen — tiap ucapan
// mulai dengan mulut terbuka.
export const SPEECH_MAP: Array<[number, number]> = [
  [0, 94],
  [107, 176],
  [192, 306],
  [319, 381],
  [397, 481],
  [492, 576],
  [595, 659],
  [671, 721],
  [733, 767],
  [781, 792],
  [808, 905],
  [921, 964],
  [977, 1056],
  [1066, 1130],
  [1150, 1224],
  [1237, 1325],
  [1339, 1372],
];

// Kembalikan [startSegmen, sedangBicara?]. Di luar segmen -> [0, false].
export function speechState(frame: number): [number, boolean] {
  for (const [s, e] of SPEECH_MAP) {
    if (frame >= s && frame < e) return [s, true];
  }
  return [0, false];
}

// Siklus mulut DI DALAM segmen bicara: 22f (12 buka / 10 tutup).
const SPEECH_MOUTH_CYCLE = 22;
const SPEECH_MOUTH_OPEN = 12;

export function mouthOpenAt(frame: number): boolean {
  const [segStart, speaking] = speechState(frame);
  if (!speaking) return false;
  return (frame - segStart) % SPEECH_MOUTH_CYCLE < SPEECH_MOUTH_OPEN;
}

// Pose badan: HANYA crossed. Satu file, satu pose, semua beat.
const POSE_FILE = "poses/crossed.png";
// crossed.png v10: badan di-generate dari kepala master HOST, kepala
// diganti ke kepala master (scale 1.0077, offset (-1,24)); kedua mata
// terbuka normal; celana abu-abu; "muse" di pipi kiri; earpiece biru.
// Patch mulut terbuka crossed (diukur ulang untuk crossed v10 —
// centroid (408,557), patch (334,502), 150x110; swap_outside_px = 0,
// dicek visual qa/qa-v10-crossed-mouth-zoom.jpg: oval "o" bersih,
// tanpa seam; patch hanya elips di sekitar oval).
const MOUTH_PATCH = { src: "poses/crossed-mouth.png", x0: 334, y0: 502 };
const PATCH_W = 150;
const PATCH_H = 110;
const POSE_W = 640;
const POSE_H = 1280;

// Kepala chibi HOST (v10 — MASTER, PNG transparan 640x640) — ekspresi normal/tegas.
const HEAD_FILE = "heads/normal.png";
// Patch mulut terbuka kepala (v10 — dari varian mulut-terbuka kepala
// master): centroid oval (406,529), 212x156.
const HEAD_MOUTH_PATCH = { src: "heads/normal-mouth.png", x0: 301, y0: 451 };
const HEAD_PATCH_W = 212;
const HEAD_PATCH_H = 156;
const HEAD_SIZE = 640;

// Kotak karakter badan (size=1): 700 x 1400 — rasio gambar 640x1280.
const BOX_W = 700;
const BOX_H = 1400;

export function MasCharacter({
  size = 1,
  enter = 0,
  exitAt = Infinity,
}: {
  size?: number;
  enter?: number;
  exitAt?: number;
}) {
  const frame = useCurrentFrame();

  const enterP = interpolate(frame, [enter, enter + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amOut,
  });
  const slideInY = interpolate(enterP, [0, 1], [48, 0]);

  const hasExit = Number.isFinite(exitAt);
  const exitP = hasExit
    ? interpolate(frame, [exitAt - 10, exitAt], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const slideOutY = hasExit
    ? interpolate(frame, [exitAt - 10, exitAt], [0, 48], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        width: BOX_W * size,
        height: BOX_H * size,
        position: "relative",
        opacity: enterP * exitP,
        transform: `translateY(${(slideInY + slideOutY) * size}px)`,
      }}
    >
      {/* bayangan statis di bawah kaki */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -6 * size,
          width: 340 * size,
          height: 44 * size,
          marginLeft: -170 * size,
          borderRadius: "50%",
          background: "rgba(0,0,0,0.35)",
          filter: "blur(10px)",
        }}
      />
      <Img
        src={staticFile(POSE_FILE)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))",
        }}
      />
      {/* MULUT SINKRON NARASI (koreksi Mas 13:10 WIB): patch oval "o"
          hanya tampil saat voiceover bersuara (mouthOpenAt). */}
      <Img
        src={staticFile(MOUTH_PATCH.src)}
        style={{
          position: "absolute",
          left: `${(MOUTH_PATCH.x0 / POSE_W) * 100}%`,
          top: `${(MOUTH_PATCH.y0 / POSE_H) * 100}%`,
          width: `${(PATCH_W / POSE_W) * 100}%`,
          height: `${(PATCH_H / POSE_H) * 100}%`,
          display: "block",
          opacity: mouthOpenAt(frame) ? 1 : 0,
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Format (B): kotak HOST kanan bawah — kepala chibi saja.
// Dipakai HANYA di 2 beat kartu padat terakhir (FIG.06 + FIG.07A).
// Ukuran box 300px (26% lebar frame 1080 ≈ 281px di screenshot asli,
// dibulatkan 300 agar kepala terbaca). Posisi: kanan 64, bawah 120 —
// di bawah kartu (kartu berakhir ~1350), tidak menabrak CTA.
// Box: navy #0A1E3A senada background, border tipis terang, radius 36,
// label HOST krem kecil di kiri atas DALAM box. Kepala DIAM TOTAL;
// gerakan: slide box masuk/keluar + mulut sinkron narasi.
// ---------------------------------------------------------------------------
const HOST_BOX = 300;

export function HostBox({
  enter = 0,
  exitAt = Infinity,
}: {
  enter?: number;
  exitAt?: number;
}) {
  const frame = useCurrentFrame();

  const enterP = interpolate(frame, [enter, enter + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amOut,
  });
  const slideInY = interpolate(enterP, [0, 1], [48, 0]);
  const hasExit = Number.isFinite(exitAt);
  const exitP = hasExit
    ? interpolate(frame, [exitAt - 10, exitAt], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const slideOutY = hasExit
    ? interpolate(frame, [exitAt - 10, exitAt], [0, 48], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        right: 64,
        bottom: 120,
        width: HOST_BOX,
        height: HOST_BOX,
        borderRadius: 36,
        border: "3px solid rgba(255,255,255,0.55)",
        background: "#0A1E3A",
        overflow: "hidden",
        opacity: enterP * exitP,
        transform: `translateY(${slideInY + slideOutY}px)`,
        boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 16,
          top: 12,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 4,
          color: "#E8D9A8",
          zIndex: 2,
        }}
      >
        HOST
      </div>
      <div style={{ position: "absolute", inset: 0 }}>
        <Img
          src={staticFile(HEAD_FILE)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* MULUT SINKRON NARASI (koreksi Mas 13:10 WIB): patch oval "o"
            hanya tampil saat voiceover bersuara (mouthOpenAt). */}
        <Img
          src={staticFile(HEAD_MOUTH_PATCH.src)}
          style={{
            position: "absolute",
            left: `${(HEAD_MOUTH_PATCH.x0 / HEAD_SIZE) * 100}%`,
            top: `${(HEAD_MOUTH_PATCH.y0 / HEAD_SIZE) * 100}%`,
            width: `${(HEAD_PATCH_W / HEAD_SIZE) * 100}%`,
            height: `${(HEAD_PATCH_H / HEAD_SIZE) * 100}%`,
            display: "block",
            opacity: mouthOpenAt(frame) ? 1 : 0,
          }}
        />
      </div>
    </div>
  );
}

// Mini kepala untuk reference sheet: kepala v10 (MASTER = kepala HOST —
// identitas sama dengan badan utuh, bukan gambar terpisah).
export function MasHead({
  size = 1,
  enter = 0,
}: {
  size?: number;
  enter?: number;
}) {
  const frame = useCurrentFrame();
  const enterP = interpolate(frame, [enter, enter + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 300 * size,
        height: 330 * size,
        borderRadius: "50%",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        opacity: enterP,
        border: `${6 * size}px solid rgba(255,255,255,0.85)`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        background: "#E8E8E8",
      }}
    >
      <Img
        src={staticFile(HEAD_FILE)}
        style={{
          width: "100%",
          height: "auto",
          objectFit: "cover",
          objectPosition: "center 0%",
          display: "block",
        }}
      />
    </div>
  );
}
