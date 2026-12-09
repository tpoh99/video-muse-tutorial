import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EZ } from "./mograph_kit";

// ---------------------------------------------------------------------------
// Karakter narator v7 — KARAKTER WILDAN SAMPING / 3-4 PROFILE.
// Perintah Mas 2026-12-09 12:03 WIB: "jangan menghadap depan" —
// pose v6 (front-facing) DIBUANG, diganti pose samping/3-4 menghadap
// kanan, semirip mungkin 1:1 dengan referensi Wildan.
//
// Karakter baru (lihat character/character-bible-wildan.md):
// kartun 2D datar, hoodie biru, alis tebal miring ke bawah/dalam, mata
// kiri lebar / mata kanan setengah terpejam, rambut hitam pendek rapi.
// Gerakan TETAP setia referensi (cek frame-demi-frame):
//   (a) mulut buka-tutup: 2 bentuk, swap generik pelan (siklus 36 frame:
//       terbuka 14 frame, tertutup 22 frame), hard swap tanpa fade;
//   (b) slide masuk/keluar antar beat (48px + fade);
//   (c) ganti pose antar beat: crossfade 6 frame.
//   TIDAK ADA bob, tilt, kedip, atau goyang — kepala/badan diam total.
//
// MULUT TERBUKA — PATCH (metode v5, diulang untuk karakter baru):
// Varian terbuka hasil generate_image BUKAN pixel-identik (re-render
// penuh: mata/rambut bergeser tipis). Patch 150x110 px dari varian
// terbuka ditempel ke pose tertutup asli. Centroid mulut diukur dengan
// detektor blob gelap (bukan mean diff seluruh wajah — mean diff
// mendarat di dagu/leher/hoodie, patch pertama SALAH, sudah diperbaiki
// dan dicek visual: swap menampilkan oval "o" bersih, 0 px berubah di
// luar patch — terverifikasi per pose, script:
// character/make_mouth_patches.py).
// v7 (SIDE / 3-4 PROFILE — bukan menghadap depan):
//   - crossed:  centroid (376,373) patch (301,318) swap_in 931 px
//   - wave:     centroid (366,367) patch (291,312) swap_in 856 px
//   - chest:    centroid (418,365) patch (343,310) swap_in 933 px
//   - shrug:    centroid (381,371) patch (306,316) swap_in 722 px
//   - thumbsup: centroid (369,364) patch (294,309) swap_in 811 px
//   - point:    centroid (365,368) patch (290,313) swap_in 967 px
//   swap_outside_px = 0 untuk semua pose.
// Pose (PNG transparan 640x1280, background dihapus flood-fill karena
// latar render abu-abu seragam #E8E8E8 — rembg OOM di VM 6GB):
//   wave, chest, crossed, shrug, thumbsup, point + stand=alias chest.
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
// varian terbuka) — BUKAN gambar utuh. Menumpuk dua gambar utuh yang
// sama membuat piksel tepi semi-transparan ter-blend ganda dan
// berkedip halus saat swap (v5: 55 px di luar mulut berubah >25;
// setelah patch: 0 px). Patch hanya menutupi area mulut (wajah
// interior, alpha ~254 → dipaksa 255 di dalam patch, 0 di luar),
// jadi swap tidak menyentuh satu piksel pun di luar mulut.
// x0/y0 = sudut kiri-atas patch dalam koordinat PNG 640x1280.
// Keenam pose punya patch dan dapat mulut bergerak (stand = alias chest).
const MOUTH_PATCHES: Partial<
  Record<keyof typeof POSE_FILES, { src: string; x0: number; y0: number }>
> = {
  crossed: { src: "poses/crossed-mouth.png", x0: 301, y0: 318 },
  wave: { src: "poses/wave-mouth.png", x0: 291, y0: 312 },
  shrug: { src: "poses/shrug-mouth.png", x0: 306, y0: 316 },
  point: { src: "poses/point-mouth.png", x0: 290, y0: 313 },
  thumbsup: { src: "poses/thumbsup-mouth.png", x0: 294, y0: 309 },
  chest: { src: "poses/chest-mouth.png", x0: 343, y0: 310 },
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
