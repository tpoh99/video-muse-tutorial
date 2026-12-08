import { interpolate, spring, useCurrentFrame } from "remotion";

const FPS = 30;

// ---------------------------------------------------------------------------
// Karakter narator v4 — KEPALA MELAYANG cowok jagoan coding.
// Digambar dari kode, SATU modul bersama yang di-import semua scene
// (sesuai skill persistent_character_video: jangan gambar ulang kepala
// di tiap scene). Referensi: reel Dede Muttakin 1453100386914372 —
// di video itu karakternya HANYA kepala melayang, tanpa badan/baju/tangan.
// Bible lengkap: ~/workspace/video-muse-tutorial-v4/character-bible.md
//
// Ciri wajib (jangan diubah tanpa persetujuan Mas):
// - Kulit peachy-beige hangat terang, wajah bulat agak oval, pipi penuh,
//   dagu kecil membulat, rahang lembut, telinga kecil di kedua sisi
// - Rambut hitam pendek: hanya di dahi/pelipis + jambang pendek depan telinga
// - Beanie rajut hijau zaitun, slouchy, pinggir lipat bergerigi, lipatan
//   kecil di puncak tengah, patch persegi kecil kuning pucat di depan
//   pinggir beanie (sisi kiri penonton)
// - Alis hitam tebal agak lurus sedikit miring, tepat di atas kacamata
// - Kacamata bulat tebal hitam + jembatan hidung; mata gelap, putih terlihat
// - Hidung kecil garis gelap pendek; mulut kecil buka-tutup seperti bicara
//   (oval coklat kemerahan gelap saat terbuka, gigi atas putih kecil);
//   tanpa kumis/jenggot
// - Bayangan oval abu-abu lembut di bawah dagu; ukuran ~1/5-1/4 lebar video
// - Gerakan: bobbing + miring sedikit, menoleh, mulut bergerak saat bicara,
//   bergoyang pelan kiri-kanan
// ---------------------------------------------------------------------------

export const HEAD_COLORS = {
  skin: "#F6C89B",
  skinDeep: "#EFB47F",
  skinLight: "#F9D6AC",
  hair: "#141414",
  beanie: "#7A8A44",
  beanieDark: "#5F6E33",
  beanieLight: "#8A9A52",
  patch: "#F2E3A0",
  patchBorder: "#D9C878",
  glasses: "#111111",
  pupil: "#1A1A1A",
  mouthOpen: "#7A2E22",
  mouthLine: "#5A1F16",
  blush: "rgba(255,110,110,0.35)",
  shadow: "rgba(0,0,0,0.28)",
};

// Proporsi kepala (size = 1): kotak 460 x 560, kepala 400 x 420 (oval),
// dagu di y=508, bayangan di y=516. Beanie menutupi rambut atas, pinggir
// bawah beanie di y=274 — di ATAS alis (y=312) supaya alis & mata tidak
// pernah tertutup. Mulut di y=456-502, di DALAM wajah.
export function FloatingHead({
  mood = "happy",
  size = 1,
  enter = 0,
  reliefT = 0,
}: {
  mood?: "happy" | "shock" | "relief";
  size?: number;
  enter?: number;
  reliefT?: number;
}) {
  const frame = useCurrentFrame();
  const relief = mood === "relief" ? 1 : reliefT;

  // Idle bobbing dua frekuensi + goyang pelan + miring sedikit.
  const bob = Math.sin(frame / 13) * 7 * size + Math.sin(frame / 29) * 3 * size;
  const swayX = Math.sin(frame / 47) * 10 * size;
  const tilt = Math.sin(frame / 41) * 2.5;
  // Menoleh: pupil bergerak, kepala ikut miring tipis.
  const gazeX = Math.sin(frame / 38) * 8;
  const gazeY = Math.cos(frame / 53) * 3;

  // Squash & stretch saat masuk (pengganti back.out).
  const sq = spring({ frame: frame - enter, fps: FPS, config: { damping: 10, stiffness: 160 } });
  const scaleY = interpolate(sq, [0, 0.55, 1], [0.55, 1.14, 1]);
  const scaleX = interpolate(sq, [0, 0.55, 1], [1.35, 0.9, 1]);

  // Mata berkedip berkala (tiap ~96 frame, tutup 4 frame).
  const blinkCycle = frame % 96;
  const blink = interpolate(blinkCycle, [0, 2, 4, 8], [1, 0.12, 0.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mata: shock = membesar, relief = memejam senang (arc).
  const eyeHBase = mood === "shock" ? 78 : 70;
  const eyeH = eyeHBase * blink;
  const pupil = mood === "shock" ? 36 : 30;

  // Mulut bicara: buka-tutup tidak beraturan (dua sinus).
  const speak =
    0.5 +
    0.3 * Math.sin(frame / 3.2) +
    0.2 * Math.sin(frame / 7.7 + 1.3);
  const mouthH = 8 + Math.max(0, Math.min(1, speak)) * 30;

  return (
    <div
      style={{
        width: 460 * size,
        height: 560 * size,
        position: "relative",
        transform: `translate(${swayX}px, ${bob}px) rotate(${tilt}deg) scaleX(${scaleX}) scaleY(${scaleY})`,
      }}
    >
      {/* bayangan lembut di bawah dagu — efek kepala melayang */}
      <div
        style={{
          position: "absolute",
          left: 80 * size,
          top: 516 * size,
          width: 300 * size,
          height: 30 * size,
          borderRadius: "50%",
          background: HEAD_COLORS.shadow,
          filter: "blur(6px)",
        }}
      />
      {/* telinga kecil, kedua sisi */}
      <div
        style={{
          position: "absolute",
          left: 6 * size,
          top: 268 * size,
          width: 42 * size,
          height: 76 * size,
          borderRadius: "50%",
          background: `linear-gradient(90deg, ${HEAD_COLORS.skinDeep}, ${HEAD_COLORS.skin})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 6 * size,
          top: 268 * size,
          width: 42 * size,
          height: 76 * size,
          borderRadius: "50%",
          background: `linear-gradient(270deg, ${HEAD_COLORS.skinDeep}, ${HEAD_COLORS.skin})`,
        }}
      />
      {/* wajah bulat agak oval */}
      <div
        style={{
          position: "absolute",
          left: 30 * size,
          top: 88 * size,
          width: 400 * size,
          height: 420 * size,
          borderRadius: "50%",
          background: `linear-gradient(165deg, ${HEAD_COLORS.skinLight} 0%, ${HEAD_COLORS.skin} 55%, ${HEAD_COLORS.skinDeep} 100%)`,
          boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
        }}
      />
      {/* rambut hitam pendek: jambang depan telinga */}
      <div
        style={{
          position: "absolute",
          left: 40 * size,
          top: 296 * size,
          width: 16 * size,
          height: 62 * size,
          borderRadius: 8 * size,
          background: HEAD_COLORS.hair,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 40 * size,
          top: 296 * size,
          width: 16 * size,
          height: 62 * size,
          borderRadius: 8 * size,
          background: HEAD_COLORS.hair,
        }}
      />
      {/* rambut: garis tipis di bawah pinggir beanie (dahi) */}
      <div
        style={{
          position: "absolute",
          left: 80 * size,
          top: 252 * size,
          width: 300 * size,
          height: 40 * size,
          borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
          background: HEAD_COLORS.hair,
        }}
      />
      {/* beanie: kubah slouchy hijau zaitun */}
      <div
        style={{
          position: "absolute",
          left: 14 * size,
          top: 30 * size,
          width: 432 * size,
          height: 236 * size,
          borderRadius: "50% 50% 48% 48% / 95% 95% 10% 10%",
          background: `linear-gradient(180deg, ${HEAD_COLORS.beanieLight} 0%, ${HEAD_COLORS.beanie} 55%, ${HEAD_COLORS.beanieDark} 100%)`,
        }}
      />
      {/* tekstur rajut kubah */}
      <div
        style={{
          position: "absolute",
          left: 14 * size,
          top: 30 * size,
          width: 432 * size,
          height: 236 * size,
          borderRadius: "50% 50% 48% 48% / 95% 95% 10% 10%",
          background:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0 6px, transparent 6px 16px)",
        }}
      />
      {/* lipatan kecil di puncak tengah beanie */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 16 * size,
          marginLeft: -26 * size,
          width: 52 * size,
          height: 42 * size,
          borderRadius: "50%",
          background: HEAD_COLORS.beanieDark,
          transform: "rotate(-8deg)",
        }}
      />
      {/* pinggir beanie: lipat bergerigi — bawahnya di y=274, di ATAS alis */}
      <div
        style={{
          position: "absolute",
          left: 20 * size,
          top: 196 * size,
          width: 420 * size,
          height: 78 * size,
          borderRadius: 18 * size,
          background: `repeating-linear-gradient(90deg, ${HEAD_COLORS.beanie} 0 14px, ${HEAD_COLORS.beanieDark} 14px 20px)`,
          boxShadow: "inset 0 -6px 0 rgba(0,0,0,0.15), 0 6px 14px rgba(0,0,0,0.25)",
        }}
      />
      {/* patch kuning pucat di depan pinggir beanie, sisi kiri penonton */}
      <div
        style={{
          position: "absolute",
          left: 72 * size,
          top: 214 * size,
          width: 58 * size,
          height: 38 * size,
          background: HEAD_COLORS.patch,
          border: `2px solid ${HEAD_COLORS.patchBorder}`,
          borderRadius: 6 * size,
          transform: "rotate(-4deg)",
        }}
      />
      {/* alis hitam tebal, sedikit miring, tepat di atas kacamata */}
      <div
        style={{
          position: "absolute",
          left: 76 * size,
          top: 312 * size,
          width: 92 * size,
          height: 17 * size,
          borderRadius: 9 * size,
          background: HEAD_COLORS.hair,
          transform: "rotate(-7deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 292 * size,
          top: 312 * size,
          width: 92 * size,
          height: 17 * size,
          borderRadius: 9 * size,
          background: HEAD_COLORS.hair,
          transform: "rotate(7deg)",
        }}
      />
      {/* kacamata bulat tebal hitam */}
      <div
        style={{
          position: "absolute",
          left: 58 * size,
          top: 336 * size,
          width: 118 * size,
          height: 118 * size,
          borderRadius: "50%",
          border: `${11 * size}px solid ${HEAD_COLORS.glasses}`,
          background: "rgba(255,255,255,0.22)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 284 * size,
          top: 336 * size,
          width: 118 * size,
          height: 118 * size,
          borderRadius: "50%",
          border: `${11 * size}px solid ${HEAD_COLORS.glasses}`,
          background: "rgba(255,255,255,0.22)",
        }}
      />
      {/* jembatan kacamata + gagang ke telinga */}
      <div
        style={{
          position: "absolute",
          left: 176 * size,
          top: 372 * size,
          width: 108 * size,
          height: 12 * size,
          borderRadius: 6 * size,
          background: HEAD_COLORS.glasses,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 26 * size,
          top: 386 * size,
          width: 36 * size,
          height: 9 * size,
          borderRadius: 5 * size,
          background: HEAD_COLORS.glasses,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 26 * size,
          top: 386 * size,
          width: 36 * size,
          height: 9 * size,
          borderRadius: 5 * size,
          background: HEAD_COLORS.glasses,
        }}
      />
      {/* mata normal (memudar saat morph ke relief) */}
      <div
        style={{
          position: "absolute",
          left: 82 * size,
          top: (395 - eyeH / 2) * size,
          width: 70 * size,
          height: eyeH * size,
          borderRadius: "50%",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - relief,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: pupil * size,
            height: pupil * size,
            borderRadius: "50%",
            background: HEAD_COLORS.pupil,
            transform: `translate(${gazeX * size}px, ${gazeY * size}px)`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 308 * size,
          top: (395 - eyeH / 2) * size,
          width: 70 * size,
          height: eyeH * size,
          borderRadius: "50%",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - relief,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: pupil * size,
            height: pupil * size,
            borderRadius: "50%",
            background: HEAD_COLORS.pupil,
            transform: `translate(${gazeX * size}px, ${gazeY * size}px)`,
          }}
        />
      </div>
      {/* mata memejam senang (muncul saat relief) */}
      <div
        style={{
          position: "absolute",
          left: 82 * size,
          top: 366 * size,
          width: 70 * size,
          height: 40 * size,
          border: `${9 * size}px solid transparent`,
          borderTopColor: HEAD_COLORS.hair,
          borderRadius: "50%",
          opacity: relief,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 308 * size,
          top: 366 * size,
          width: 70 * size,
          height: 40 * size,
          border: `${9 * size}px solid transparent`,
          borderTopColor: HEAD_COLORS.hair,
          borderRadius: "50%",
          opacity: relief,
        }}
      />
      {/* pipi merona */}
      <div
        style={{
          position: "absolute",
          left: 58 * size,
          top: 442 * size,
          width: 56 * size,
          height: 30 * size,
          borderRadius: "50%",
          background: HEAD_COLORS.blush,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 58 * size,
          top: 442 * size,
          width: 56 * size,
          height: 30 * size,
          borderRadius: "50%",
          background: HEAD_COLORS.blush,
        }}
      />
      {/* hidung kecil, garis gelap pendek */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 436 * size,
          marginLeft: -5 * size,
          width: 10 * size,
          height: 26 * size,
          borderRadius: 5 * size,
          background: "rgba(122,74,32,0.55)",
          transform: "rotate(3deg)",
        }}
      />
      {/* mulut bicara (oval buka-tutup) — shock = O, happy = bicara */}
      {mood !== "relief" && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: (mood === "shock" ? 456 : 464) * size,
            marginLeft: (mood === "shock" ? -25 : -30) * size,
            width: (mood === "shock" ? 50 : 60) * size,
            height: (mood === "shock" ? 48 : mouthH) * size,
            borderRadius: "50%",
            background: HEAD_COLORS.mouthOpen,
            overflow: "hidden",
            opacity: 1 - relief,
          }}
        >
          {mood !== "shock" && mouthH > 20 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                marginLeft: -12 * size,
                width: 24 * size,
                height: 12 * size,
                background: "#fff",
                borderRadius: `0 0 ${8 * size}px ${8 * size}px`,
              }}
            />
          )}
        </div>
      )}
      {/* senyum lebar lega (muncul saat relief) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 440 * size,
          marginLeft: -56 * size,
          width: 112 * size,
          height: 56 * size,
          border: `${11 * size}px solid transparent`,
          borderBottomColor: HEAD_COLORS.mouthLine,
          borderRadius: "50%",
          opacity: relief,
        }}
      />
    </div>
  );
}
