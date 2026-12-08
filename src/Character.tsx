import { Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

const FPS = 30;

// ---------------------------------------------------------------------------
// Karakter narator v4 FINAL — GAMBAR 3D AI (bukan karakter kode lagi).
//
// User menyetujui 5 gambar karakter 3D Pixar-style (konsisten: rambut spiky
// hitam, kemeja denim biru, celana hitam, jam tangan kiri) — dibuat dengan
// media.generate_image dari satu gambar referensi (snapshot utama):
//   - wave.png     : melambai "HAI" (gambar utama)
//   - point.png    : menunjuk ke kanan (presentasi)
//   - shrug.png    : shrug bingung, mulut terbuka (kaget / Auth Error)
//   - thumbsup.png : jempol + senyum lega (berhasil)
//   - chest.png    : tangan di dada (perkenalan / berdiri netral)
//
// Background abu-abu gambar asli DIHAPUS dengan rembg (model u2net) menjadi
// PNG transparan (alpha channel terverifikasi dengan PIL) supaya menyatu
// dengan scene gelap. Modul kode lama (div/CSS) diarsipkan di
// src/Character.code-v4.tsx dan TIDAK di-import lagi.
//
// BATASAN JUJUR: ekspresi & mulut sudah "terbakar" di dalam tiap gambar —
// tidak ada lip-sync per kata atau kedipan seperti karakter kode. Yang
// dianimasikan dengan kode: bobbing, tilt/goyang, squash & stretch saat
// masuk, dan pergantian pose. Pembuatan video AI (generate_video) tidak
// tersedia untuk akun ini (403, batasan wilayah), jadi gambar statis +
// animasi kode adalah jalur 3D yang bisa dipakai.
// Bible lengkap: ~/workspace/video-muse-tutorial-v4/character-bible.md
// ---------------------------------------------------------------------------

const POSE_FILES = {
  wave: "poses/wave.png",
  point: "poses/point.png",
  shrug: "poses/shrug.png",
  thumbsup: "poses/thumbsup.png",
  chest: "poses/chest.png",
  // "stand" tidak punya gambar sendiri: pakai chest (berdiri netral,
  // tangan di dada, senyum tenang) supaya tidak ada pose yang hilang.
  stand: "poses/chest.png",
} as const;

export type CharacterPose = keyof typeof POSE_FILES;
export type CharacterMood = "happy" | "shock" | "relief";

// Kotak karakter (size=1): 700 x 1400 — rasio gambar 1120x2240 (1:2).
// Ukuran tampil di video jauh lebih kecil (size 0.28-0.42), jadi gambar
// 1120px lebar lebih dari cukup tajam.
const BOX_W = 700;
const BOX_H = 1400;

// Karakter berbadan penuh dari gambar 3D.
// `mood` dipertahankan di API supaya pemanggil lama tidak rusak, tapi
// ekspresi sudah ada di dalam gambar pose-nya (mis. shrug = kaget).
// `reliefT` dipakai Scene 4 untuk memilih pose (lihat Composition).
export function MasCharacter({
  mood = "happy",
  pose = "stand",
  size = 1,
  enter = 0,
  reliefT = 0,
}: {
  mood?: CharacterMood;
  pose?: CharacterPose;
  size?: number;
  enter?: number;
  reliefT?: number;
}) {
  const frame = useCurrentFrame();

  // Idle bobbing dua frekuensi + goyang pelan + miring sedikit.
  const bob = Math.sin(frame / 13) * 5 + Math.sin(frame / 29) * 2.5;
  const swayX = Math.sin(frame / 47) * 7;
  const tilt = Math.sin(frame / 41) * 1.5;

  // Kaget (mood shock): goyangan cepat kecil di awal kemunculan.
  const shockWobble =
    mood === "shock" ? Math.sin((frame - enter) * 1.4) * interpolate(frame - enter, [0, 20], [3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;

  // Squash & stretch saat masuk (pengganti back.out).
  const sq = spring({ frame: frame - enter, fps: FPS, config: { damping: 10, stiffness: 160 } });
  const scaleY = interpolate(sq, [0, 0.55, 1], [0.55, 1.14, 1]);
  const scaleX = interpolate(sq, [0, 0.55, 1], [1.35, 0.9, 1]);

  // Bayangan lembut di bawah kaki (ikut bobbing, berlawanan arah).
  const shadowScale = 1 - (bob / 5) * 0.04;

  return (
    <div
      style={{
        width: BOX_W * size,
        height: BOX_H * size,
        position: "relative",
        transform: `translate(${swayX * size}px, ${bob * size}px) rotate(${tilt + shockWobble}deg) scaleX(${scaleX}) scaleY(${scaleY})`,
      }}
    >
      {/* bayangan di bawah kaki */}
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
          transform: `scaleX(${shadowScale})`,
        }}
      />
      <Img
        src={staticFile(POSE_FILES[pose])}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          // Drop shadow halus supaya karakter "nempel" di scene gelap.
          filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))",
        }}
      />
    </div>
  );
}

// Mini kepala untuk TopBar: crop lingkaran dari gambar wave (kepala ada di
// ~30% bagian atas gambar). Container 300x330 (size=1) menampilkan kepala +
// bahu; objectPosition "center 0%" memastikan bagian atas gambar yang tampil.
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
  const sq = spring({ frame: frame - enter, fps: FPS, config: { damping: 12, stiffness: 200 } });
  const pop = interpolate(sq, [0, 1], [0.5, 1]);
  const bob = Math.sin(frame / 13) * 3;

  return (
    <div
      style={{
        width: 300 * size,
        height: 330 * size,
        borderRadius: "50%",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        transform: `translateY(${bob * size}px) scale(${pop})`,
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
