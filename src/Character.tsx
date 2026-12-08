import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EZ } from "./mograph_kit";

// ---------------------------------------------------------------------------
// Karakter narator v5 — GAMBAR 3D AI, gerakan SETIA pada referensi Wildan.
//
// KOREKSI GERAKAN (cek ulang frame-demi-frame, 2 loop penuh, 2026-12-09):
// Mulut karakter referensi TERNYATA BERGERAK — tapi hanya 2 bentuk yang
// ditukar-tukar: (1) garis datar tertutup, (2) oval kecil terbuka "o".
// Bukan lip-sync kata-per-kata, bukan flutter cepat — swap generik yang
// jalan terus, kadang di dalam satu beat yang sama.
// Mata TIDAK berkedip, alis TIDAK bergerak dalam satu pose. Kepala/badan
// TIDAK goyang, TIDAK mengangguk, TIDAK bob — posisi pixel-identik dalam
// satu pose. Satu-satunya gerakan karakter: mulut buka-tutup + seluruh
// karakter slide masuk/keluar antar beat + ganti pose/ekspresi antar beat.
//
// Maka di v5: BOB PELAN dan HEAD TILT DIHAPUS TOTAL (koreksi atas draf
// v5 pertama yang masih memakai bob ±6px + tilt ±1°). Karakter diam
// total kecuali:
//   (a) mulut buka-tutup: 2 bentuk, swap generik pelan (siklus 36 frame:
//       terbuka 14 frame, tertutup 22 frame — ganti tiap ~15–20 frame,
//       tidak sinkron dengan kata narasi, hard swap tanpa fade);
//   (b) slide masuk/keluar antar beat: masuk geser naik 48px + fade
//       12 frame (EZ.amOut); keluar geser turun 48px + fade 10 frame
//       terakhir sebelum hard cut;
//   (c) ganti pose/ekspresi antar beat: crossfade 6 frame.
//
// MULUT TERBUKA — CARA PEMBUATAN (bukan generate ulang utuh):
// Varian "mulut terbuka" hasil generate_image dari snapshot tiap pose
// TERNYATA BUKAN pixel-identik: re-render penuh dengan geometri sedikit
// berbeda (11,5% piksel subjek berbeda >30 walau sudah di-align dengan
// shift terbaik dx=+2, dy=+4; rambut/wajah bergeser tipis). Swap utuh
// akan membuat seluruh karakter berkedip/goyang — DITOLAK.
// Solusi: PATCH MULUT SAJA. Dari varian terbuka diambil hanya patch
// 150x110 px di sekitar mulut (feather smoothstep 14px), ditempel ke
// gambar pose tertutup aslinya. Hasil: <pose>-open.png = gambar pose
// asli yang HANYA mulutnya berubah (diff >30 = 0 px di luar patch,
// terverifikasi per pose; crop wajah dicek visual, tanpa jahitan).
//   - crossed-open: centroid mulut (331,567), diff 4114 px
//   - wave-open:    centroid mulut (297,572), diff 4084 px
//   - shrug-open:   centroid mulut (317,572), diff 3565 px
//   - point-open:   centroid mulut (318,556), diff 5249 px
//   - thumbsup-open: centroid mulut (332,538), diff 4337 px
//   - chest-open:   centroid mulut (327,549), diff 2823 px
//   Gambar `<pose>-open.png` hanya bahan antara. Yang dipakai video
//   adalah PATCH `<pose>-mouth.png` (crop 150x110 dari -open, alpha
//   dipaksa 255 di mana wajah opaque / 0 di luar) yang ditumpuk di atas
//   gambar pose asli — karena menumpuk dua gambar utuh membuat piksel
//   tepi semi-transparan (ujung spike rambut) ter-blend ganda dan
//   berkedip halus saat swap (terukur 55 px di luar mulut berubah >25;
//   setelah patch: 0 px).
// SEMUA 6 pose kini punya patch mulut (thumbsup & chest dilengkapi
// 2026-12-09 dari varian terbuka baru, metode patch yang sama persis);
// tidak ada lagi pose tanpa mulut bergerak. `stand` adalah alias chest,
// jadi ikut dapat mulut bergerak.
//
// Pose (PNG transparan 640x1280, background dihapus rembg u2netp):
//   - wave     : melambai "HAI" (salam buka & penutup)
//   - chest    : tangan di dada / berdiri netral (presentasi)
//   - crossed  : lengan disilangkan, muka skeptis (hook "SUSAH DAFTAR?")
//   - shrug    : shrug bingung (Auth Error)
//   - thumbsup : jempol + senyum lega (berhasil)
//   - point    : menunjuk ke kanan (menunjuk kode L3LAXJ)
//   - stand    : alias chest (berdiri netral)
//
// BATASAN JUJUR: tidak ada lip-sync per kata, tidak ada kedipan, tidak
// ada gerakan alis dalam satu pose — sama seperti referensi. generate_video
// AI tidak tersedia untuk akun ini (403, batasan wilayah), jadi gambar
// statis + animasi kode adalah jalur 3D yang bisa dipakai.
// ---------------------------------------------------------------------------

const POSE_FILES = {
  wave: "poses/wave.png",
  point: "poses/point.png",
  shrug: "poses/shrug.png",
  thumbsup: "poses/thumbsup.png",
  chest: "poses/chest.png",
  crossed: "poses/crossed.png",
  stand: "poses/chest.png",
} as const;

// Varian mulut-terbuka sebagai PATCH KECIL (150x110 px, crop dari
// <pose>-open.png) — BUKAN gambar utuh. Alasan: menumpuk dua gambar
// utuh yang sama membuat piksel tepi semi-transparan (ujung spike
// rambut, telinga — alpha parsial dari mask rembg) ter-blend ganda
// dan berkedip halus saat swap (terukur: 55 px di luar mulut berubah
// >25 saat swap f58→f59). Patch hanya menutupi area mulut (wajah
// interior, alpha ~254 → dipaksa 255 di dalam patch, 0 di luar),
// jadi swap tidak menyentuh satu piksel pun di luar mulut.
// x0/y0 = sudut kiri-atas patch dalam koordinat PNG 640x1280.
// Keenam pose punya patch dan dapat mulut bergerak (stand = alias chest).
const MOUTH_PATCHES: Partial<
  Record<keyof typeof POSE_FILES, { src: string; x0: number; y0: number }>
> = {
  crossed: { src: "poses/crossed-mouth.png", x0: 256, y0: 512 },
  wave: { src: "poses/wave-mouth.png", x0: 222, y0: 517 },
  shrug: { src: "poses/shrug-mouth.png", x0: 242, y0: 517 },
  point: { src: "poses/point-mouth.png", x0: 243, y0: 501 },
  thumbsup: { src: "poses/thumbsup-mouth.png", x0: 257, y0: 483 },
  chest: { src: "poses/chest-mouth.png", x0: 252, y0: 494 },
};
const PATCH_W = 150;
const PATCH_H = 110;
const POSE_W = 640;
const POSE_H = 1280;

export type CharacterPose = keyof typeof POSE_FILES;
export type CharacterMood = "happy" | "shock" | "relief";

// Siklus mulut (frame): terbuka 14 frame, tertutup 22 frame.
// Swap generik ala referensi — tidak sinkron dengan kata narasi.
const MOUTH_CYCLE = 36;
const MOUTH_OPEN_FRAMES = 14;

// Kotak karakter (size=1): 700 x 1400 — rasio gambar 640x1280 (1:2).
const BOX_W = 700;
const BOX_H = 1400;

export function MasCharacter({
  mood = "happy",
  pose = "stand",
  size = 1,
  enter = 0,
  exitAt = Infinity,
  reliefT = 0,
}: {
  mood?: CharacterMood;
  pose?: CharacterPose;
  size?: number;
  enter?: number;
  exitAt?: number;
  reliefT?: number;
}) {
  const frame = useCurrentFrame();

  // MULUT: hard swap 2 bentuk (tanpa fade — seperti referensi yang
  // menukar bentuk garis datar <-> oval "o"). Fase dihitung dari `enter`
  // supaya tiap kemunculan pose memulai siklusnya sendiri.
  const mouthPatch = MOUTH_PATCHES[pose];
  const mouthPhase = (((frame - enter) % MOUTH_CYCLE) + MOUTH_CYCLE) % MOUTH_CYCLE;
  const mouthOpen = Boolean(mouthPatch) && mouthPhase < MOUTH_OPEN_FRAMES;

  // SLIDE MASUK: geser naik 48px + fade-in, 12 frame, EZ.amOut.
  // (Bukan fade + naik 8px seperti draf v5 pertama — referensi menggeser
  // seluruh karakter masuk/keluar antar beat.)
  const enterP = interpolate(frame, [enter, enter + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amOut,
  });
  const slideInY = interpolate(enterP, [0, 1], [48, 0]);

  // SLIDE KELUAR: geser turun 48px + fade-out, 10 frame terakhir
  // sebelum hard cut (exitAt = akhir beat). Tanpa exitAt = tidak keluar.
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

  // TIDAK ADA bob, TIDAK ADA tilt — posisi pixel-identik dalam satu pose
  // (kecuali slide masuk/keluar). Satu-satunya perubahan di dalam beat
  // adalah swap mulut.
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
      {/* Gambar mulut-tertutup (dasar). Saat mulut terbuka, PATCH
          mulut-terbuka ditumpuk persis di atas area mulut — patch
          berasal dari gambar pose yang SAMA (hanya mulutnya yang
          diganti), jadi swap tidak menggeser satu piksel pun di luar
          mulut. */}
      <Img
        src={staticFile(POSE_FILES[pose])}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))",
        }}
      />
      {mouthPatch && (
        <Img
          src={staticFile(mouthPatch.src)}
          style={{
            position: "absolute",
            left: `${(mouthPatch.x0 / POSE_W) * 100}%`,
            top: `${(mouthPatch.y0 / POSE_H) * 100}%`,
            width: `${(PATCH_W / POSE_W) * 100}%`,
            height: `${(PATCH_H / POSE_H) * 100}%`,
            display: "block",
            opacity: mouthOpen ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}

// Ganti pose dengan crossfade 6 frame (pose lama memudar, pose baru masuk).
// Dipakai saat pose berubah DI DALAM satu beat (mis. FIG.01 wave -> crossed,
// FIG.04 shrug -> thumbsup). Di luar jendela crossfade, hanya satu pose
// yang dirender. Slide keluar (exitAt) diteruskan ke kedua pose.
export function MasCharacterSwap({
  poseA,
  poseB,
  swapAt,
  size = 1,
  enter = 0,
  exitAt = Infinity,
}: {
  poseA: CharacterPose;
  poseB: CharacterPose;
  swapAt: number;
  size?: number;
  enter?: number;
  exitAt?: number;
}) {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [swapAt, swapAt + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "relative", width: BOX_W * size, height: BOX_H * size }}>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - t }}>
        <MasCharacter pose={poseA} size={size} enter={enter} exitAt={exitAt} />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: t }}>
        <MasCharacter pose={poseB} size={size} enter={swapAt} exitAt={exitAt} />
      </div>
    </div>
  );
}

// Mini kepala untuk reference sheet: crop lingkaran dari gambar wave.
// Statis (tanpa bob) — reference sheet adalah lembar still.
export function MasHead({
  mood = "happy",
  size = 1,
  enter = 0,
  reliefT = 0,
}: {
  mood?: CharacterMood;
  size?: number;
  enter?: number;
  reliefT?: number;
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
        src={staticFile(POSE_FILES.wave)}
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
