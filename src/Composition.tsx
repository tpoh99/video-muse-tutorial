import React from "react";
import { MasCharacter, MasHead } from "./Character";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 30;
const DUR = 1560; // 52s (voiceover 49.36s + tail)

const SCENES = [
  { start: 0, end: 210 },
  { start: 210, end: 450 },
  { start: 450, end: 660 },
  { start: 660, end: 870 },
  { start: 870, end: 1200 },
  { start: 1200, end: 1560 },
];

const CAPTIONS = [
  "Mau daftar Muse AI tapi susah di Indonesia? Tenang, ada trik simpel tanpa VPN!",
  "Pertama, buka Shifter dot io, ketik muse dot ai, pilih Singapore, lalu klik Browse.",
  "Kedua, masukkan email kamu, klik Continue, isi nama dan tanggal lahir, lalu Continue lagi.",
  "Ketiga, kalau muncul Auth Error, jangan panik dan jangan close, klik Go Back saja.",
  "Selesai! Sekarang login ulang di aplikasi Muse di luar Shifter. Terakhir, klaim bonusnya, buka Settings, General, Redeem Code, masukkan L tiga L A X J.",
  "Kalau cara ini gagal, coba UC Browser, langsung buka muse dot ai dan daftar seperti biasa. Yuk, daftar sekarang!",
];

// Kata kunci yang di-highlight di caption tiap scene.
const KEYWORDS: Record<number, string[]> = {
  0: ["VPN!"],
  1: ["Singapore", "Browse."],
  2: ["Continue,", "Continue"],
  3: ["Go", "Back"],
  4: ["L3LAXJ."],
  5: ["Browser,", "muse.ai"],
};

// --- Easing ala GSAP (ditiru dengan kurva bezier / spring Remotion) ---
const easePower3Out = Easing.bezier(0.16, 1, 0.3, 1); // power3.out
const easePower3In = Easing.bezier(0.7, 0, 0.84, 0); // power3.in
const easePower3InOut = Easing.bezier(0.65, 0, 0.35, 1); // power3.inOut

// Spring dengan overshoot (pengganti back.out / elastic).
function backSpring(frame: number, delay = 0) {
  return spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping: 12, stiffness: 200 },
  });
}
function elasticSpring(frame: number, delay = 0) {
  return spring({
    frame: frame - delay,
    fps: FPS,
    config: { damping: 7, stiffness: 220 },
  });
}

// Whip transition + slow camera push-in per scene.
// Masuk: melesat dari kanan dengan power3.out + sedikit rotasi.
// Keluar: melesat ke kiri dengan momentum (power3.in).
// Sepanjang scene: kamera slow push-in 1.00 -> 1.06.
function sceneTransform(frame: number, start: number, end: number) {
  const enterX = interpolate(frame, [start, start + 14], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3Out,
  });
  const enterRot = interpolate(frame, [start, start + 14], [2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3Out,
  });
  const exitX = interpolate(frame, [end - 14, end], [0, -260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3In,
  });
  const exitRot = interpolate(frame, [end - 14, end], [0, -2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3In,
  });
  const push = interpolate(frame, [start, end], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3InOut,
  });
  const opacity = interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    transform: `translateX(${enterX + exitX}px) rotate(${enterRot + exitRot}deg) scale(${push})`,
    opacity,
  };
}

// ---------------------------------------------------------------------------
// Background grid ala Claude Code + Remotion: grid blueprint yang bergerak
// pelan (drift), gradient hidup, orbs melayang, partikel naik, vignette.
// Dirender SEKALI di root supaya grid-nya kontinu antar scene (tidak ikut
// terpotong whip transition).
// ---------------------------------------------------------------------------
function GridBackground() {
  const frame = useCurrentFrame();
  const driftX = (frame * 0.45) % 76;
  const driftY = (frame * 0.28) % 76;
  const breathe = (Math.sin(frame / 55) + 1) / 2;
  const glowX = 540 + Math.sin(frame / 90) * 220;
  const glowY = 700 + Math.cos(frame / 110) * 320;
  const orbs = [
    { x: 120, y: 260, r: 300, c: "#FF5CA8", s: 1 },
    { x: 820, y: 700, r: 340, c: "#4DD8FF", s: 1.4 },
    { x: 200, y: 1400, r: 320, c: "#7C5CFF", s: 0.8 },
    { x: 850, y: 1650, r: 280, c: "#FFD166", s: 1.1 },
  ];
  const dots = Array.from({ length: 30 }, (_, i) => ({
    x: (i * 173 + 60) % 1020,
    size: 6 + ((i * 7) % 14),
    speed: 1.0 + (i % 4) * 0.6,
    phase: i * 137,
  }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B1026 0%, #16205C 55%, #241A5E 100%)" }}>
      {/* gradient hidup */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(200deg, rgba(124,92,255,0.55) 0%, rgba(255,92,168,0.25) 45%, rgba(77,216,255,0.3) 100%)",
          opacity: 0.35 + breathe * 0.45,
        }}
      />
      {/* glow yang bergerak pelan mengikuti Lissajous */}
      <div
        style={{
          position: "absolute",
          left: glowX - 260,
          top: glowY - 260,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(77,216,255,0.22) 0%, rgba(77,216,255,0) 70%)",
        }}
      />
      {/* grid halus bergerak (drift) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "76px 76px",
          backgroundPosition: `${driftX}px ${driftY}px`,
        }}
      />
      {/* grid kasar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px)",
          backgroundSize: "380px 380px",
          backgroundPosition: `${driftX * 0.5}px ${driftY * 0.5}px`,
        }}
      />
      {/* orbs */}
      {orbs.map((o, i) => {
        const dy = Math.sin(frame / 45 + o.s * 2) * 60;
        const dx = Math.cos(frame / 60 + i) * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: o.x + dx,
              top: o.y + dy,
              width: o.r,
              height: o.r,
              borderRadius: "50%",
              background: o.c,
              opacity: 0.2,
              filter: "blur(80px)",
            }}
          />
        );
      })}
      {/* partikel naik + berkedip */}
      {dots.map((d, i) => {
        const y = 1980 - ((frame * d.speed + d.phase) % 2050);
        const twinkle = 0.25 + 0.55 * ((Math.sin(frame / 18 + i * 1.7) + 1) / 2);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: y,
              width: d.size,
              height: d.size,
              borderRadius: "50%",
              background: i % 3 === 0 ? "#FFD166" : "#FFFFFF",
              opacity: twinkle,
            }}
          />
        );
      })}
      {/* vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(5,8,25,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}

function TopBar({ step, label, start }: { step: string; label: string; start: number }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1]);
  const pillPop = backSpring(frame, start);
  const pillScale = interpolate(pillPop, [0, 1], [0.5, 1]);
  const shine = interpolate(frame % 60, [0, 60], [-120, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelIn = interpolate(frame, [start + 8, start + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3Out,
  });
  const labelY = interpolate(frame, [start + 8, start + 22], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3Out,
  });
  return (
    <div style={{ padding: "48px 52px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <MasHead mood="happy" size={0.28} enter={start} />
          <div
            style={{
              background: "#FF5CA8",
              color: "#fff",
              fontWeight: 900,
              fontSize: 36,
              padding: "14px 30px",
              borderRadius: 999,
              letterSpacing: 1,
              transform: `scale(${pillScale})`,
              boxShadow: "0 10px 30px rgba(255,92,168,0.55)",
            }}
          >
            {step}
          </div>
        </div>
        <div style={{ color: "#8FB4FF", fontWeight: 800, fontSize: 36 }}>muse.ai</div>
      </div>
      <div style={{ height: 12, background: "rgba(255,255,255,0.18)", borderRadius: 99, marginTop: 26, overflow: "hidden", position: "relative" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", background: "linear-gradient(90deg,#4DD8FF,#FF5CA8,#FFD166)", borderRadius: 99 }} />
        <div style={{ position: "absolute", left: shine, top: 0, width: 120, height: "100%", background: "rgba(255,255,255,0.65)", filter: "blur(6px)" }} />
      </div>
      <div style={{ color: "#fff", fontSize: 32, fontWeight: 700, marginTop: 20, opacity: 0.9 * labelIn, transform: `translateY(${labelY}px)` }}>{label}</div>
    </div>
  );
}

// Kinetic typography: kata muncul staggered dengan back.out/elastic,
// kata kunci di-highlight + pop, kata yang sedang diucapkan membesar.
function CaptionBar() {
  const frame = useCurrentFrame();
  let idx = 0;
  SCENES.forEach((s, i) => {
    if (frame >= s.start && frame < s.end) idx = i;
  });
  const s = SCENES[idx];
  const words = CAPTIONS[idx].split(" ");
  const perWord = (s.end - s.start) / words.length;
  const op = interpolate(frame, [s.start, s.start + 10, s.end - 10, s.end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const current = Math.min(words.length - 1, Math.max(0, Math.floor((frame - s.start) / perWord)));
  const keywords = KEYWORDS[idx] ?? [];
  return (
    <div
      style={{
        margin: "0 48px 60px",
        background: "rgba(0,0,0,0.55)",
        borderRadius: 28,
        padding: "26px 32px",
        opacity: op,
      }}
    >
      <div style={{ color: "#FFD166", fontWeight: 900, fontSize: 28, marginBottom: 10 }}>NARASI</div>
      <div style={{ color: "#fff", fontWeight: 700, fontSize: 38, lineHeight: 1.4 }}>
        {words.map((w, i) => {
          const p = elasticSpring(frame, s.start + i * perWord);
          const wScale = interpolate(p, [0, 0.7, 1], [0.3, 1.14, 1]);
          const wY = interpolate(p, [0, 1], [26, 0]);
          const wOp = interpolate(p, [0, 0.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const isKey = keywords.includes(w);
          const isCurrent = i === current;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                opacity: wOp,
                transform: `translateY(${wY}px) scale(${wScale * (isCurrent ? 1.08 : 1)}) rotate(${isKey ? -2 : 0}deg)`,
                color: isKey ? "#FFD166" : isCurrent ? "#FFD166" : "#fff",
                fontWeight: isKey ? 900 : 700,
                textShadow: isKey ? "0 0 22px rgba(255,209,102,0.8)" : isCurrent ? "0 0 16px rgba(255,209,102,0.5)" : "none",
                marginRight: 10,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Kartu HP putih dengan tilt halus saat masuk.
function Phone({ children, start }: { children: React.ReactNode; start: number }) {
  const frame = useCurrentFrame();
  const p = backSpring(frame, start + 4);
  const tilt = interpolate(p, [0, 1], [3, 0]);
  const scale = interpolate(p, [0, 1], [0.92, 1]);
  return (
    <div
      style={{
        width: 960,
        minHeight: 1180,
        margin: "0 auto",
        background: "#fff",
        borderRadius: 56,
        padding: "52px 48px",
        boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-evenly",
        transform: `rotate(${tilt}deg) scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
}

// Elemen masuk: anticipation (tekan ke 0.94 dulu) lalu pop back.out overshoot.
function Rise({ frame, start, delay, children }: { frame: number; start: number; delay: number; children: React.ReactNode }) {
  const local = frame - start - delay;
  const ant = interpolate(local, [0, 5], [1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3In,
  });
  const p = spring({
    frame: Math.max(0, local - 5),
    fps: FPS,
    config: { damping: 12, stiffness: 200 },
  });
  const scale = local < 5 ? ant : interpolate(p, [0, 1], [0.94, 1]);
  const y = local < 5 ? 0 : interpolate(p, [0, 1], [34, 0]);
  const op = interpolate(local, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <div style={{ transform: `scale(${scale}) translateY(${y}px)`, opacity: op }}>{children}</div>;
}

function SceneShell({ start, end, children }: { start: number; end: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const t = sceneTransform(frame, start, end);
  return (
    <AbsoluteFill style={{ opacity: t.opacity }}>
      <div style={{ position: "absolute", inset: 0, transform: t.transform, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// Scene 1 — Hook: karakter kaget, headline kinetic per kata, stamp WAITING LIST
// menghantam dengan overshoot + ring mengembang, lalu solusi.
function Scene1() {
  const frame = useCurrentFrame();
  const glow = 0.5 + 0.4 * ((Math.sin(frame / 20) + 1) / 2);
  const stampP = backSpring(frame, 55);
  const stampScale = interpolate(stampP, [0, 0.6, 1], [2.2, 0.92, 1]);
  const stampOp = interpolate(stampP, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(frame, [55, 85], [1, 1.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3Out,
  });
  const ringOp = interpolate(frame, [55, 85], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headline = ["SUSAH", "DAFTAR"];
  const headline2 = ["MUSE", "AI?"];
  return (
    <SceneShell start={0} end={210}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px" }}>
        <Rise frame={frame} start={0} delay={5}>
          {/* Gambar 3D: shrug (muka kaget, mulut terbuka) untuk hook "SUSAH DAFTAR?" */}
          <MasCharacter mood="shock" pose="shrug" size={0.42} enter={5} />
        </Rise>
        <div style={{ color: "#fff", fontSize: 96, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>
          <div>
            {headline.map((w, i) => {
              const p = backSpring(frame, 30 + i * 8);
              return (
                <span
                  key={w}
                  style={{
                    display: "inline-block",
                    transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px) scale(${interpolate(p, [0, 1], [0.5, 1])}) rotate(${(i % 2 === 0 ? -2 : 2) * (1 - p)}deg)`,
                    opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                    marginRight: 22,
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
          <div>
            {headline2.map((w, i) => {
              const p = backSpring(frame, 46 + i * 8);
              return (
                <span
                  key={w}
                  style={{
                    display: "inline-block",
                    color: "#4DD8FF",
                    transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
                    opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                    marginRight: 22,
                    textShadow: "0 0 34px rgba(77,216,255,0.6)",
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
        </div>
        <div style={{ position: "relative", marginTop: 34 }}>
          <div
            style={{
              position: "absolute",
              inset: -14,
              border: "6px solid #FF3B5C",
              borderRadius: 26,
              transform: `scale(${ringScale})`,
              opacity: ringOp,
            }}
          />
          <div
            style={{
              background: "#FF3B5C",
              color: "#fff",
              fontSize: 52,
              fontWeight: 900,
              padding: "18px 44px",
              borderRadius: 18,
              transform: `scale(${stampScale}) rotate(-4deg)`,
              opacity: stampOp,
              boxShadow: "0 14px 40px rgba(255,59,92,0.5)",
            }}
          >
            ⛔ WAITING LIST?
          </div>
        </div>
        <Rise frame={frame} start={0} delay={85}>
          <div style={{ display: "inline-block", marginTop: 44, background: "#FFD166", color: "#231400", fontSize: 56, fontWeight: 900, padding: "26px 46px", borderRadius: 999, boxShadow: `0 16px 50px rgba(255,209,102,${0.35 + glow * 0.3})` }}>
            Tenang, ada triknya!
          </div>
        </Rise>
        <Rise frame={frame} start={0} delay={110}>
          <div style={{ color: "#fff", fontSize: 48, fontWeight: 700, marginTop: 36, opacity: 0.95 }}>Simpel, tanpa VPN ✨</div>
        </Rise>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 2 — Langkah 1: Shifter.io, muse.ai, Singapore, Browse.
function Scene2() {
  const frame = useCurrentFrame();
  const browsePulse = 1 + 0.06 * Math.sin(frame / 6);
  const browseGlow = 0.4 + 0.35 * ((Math.sin(frame / 10) + 1) / 2);
  const chips = ["Shifter.io", "Singapore 🇸🇬", "Browse →"];
  const chipColors = ["#16205C", "#FFD166", "#FF5CA8"];
  const chipText = ["#fff", "#231400", "#fff"];
  return (
    <SceneShell start={210} end={450}>
      <TopBar step="LANGKAH 1" label="Buka Shifter.io → pilih Singapore" start={210} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", width: "100%", padding: "30px 0" }}>
        <Phone start={210}>
          <Rise frame={frame} start={210} delay={8}>
            <div style={{ color: "#16205C", fontSize: 62, fontWeight: 900 }}>🌐 shifter.io/web-proxy</div>
          </Rise>
          <Rise frame={frame} start={210} delay={22}>
            <div style={{ border: "3px solid #16205C", borderRadius: 24, padding: "32px", fontSize: 48, color: "#16205C", fontWeight: 800, marginTop: 28 }}>
              muse.ai
            </div>
          </Rise>
          <Rise frame={frame} start={210} delay={36}>
            <div style={{ background: "#FFF3D6", border: "4px solid #FFD166", borderRadius: 28, padding: 36, marginTop: 30 }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#7A4A00" }}>🌏 Negara: Singapore 🇸🇬</div>
              <div style={{ fontSize: 42, color: "#333", lineHeight: 1.5, marginTop: 12 }}>
                Penting! Pilih <b>Singapore</b> biar lepas waiting list.
              </div>
            </div>
          </Rise>
          <Rise frame={frame} start={210} delay={52}>
            <div
              style={{
                background: "#16205C",
                color: "#fff",
                textAlign: "center",
                fontSize: 54,
                fontWeight: 900,
                padding: 32,
                borderRadius: 24,
                marginTop: 30,
                transform: `scale(${browsePulse})`,
                boxShadow: `0 14px 40px rgba(22,32,92,${browseGlow})`,
              }}
            >
              Browse →
            </div>
          </Rise>
          <div style={{ display: "flex", gap: 18, marginTop: 36, flexWrap: "wrap" }}>
            {chips.map((c, i) => {
              const p = elasticSpring(frame, 210 + 68 + i * 12);
              const bounceY = interpolate(p, [0, 1], [40, 0]);
              const sc = interpolate(p, [0, 0.7, 1], [0.6, 1.08, 1]);
              return (
                <span
                  key={c}
                  style={{
                    background: chipColors[i],
                    color: chipText[i],
                    fontSize: 42,
                    fontWeight: 800,
                    padding: "18px 28px",
                    borderRadius: 999,
                    transform: `translateY(${bounceY}px) scale(${sc})`,
                    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
                  }}
                >
                  {c}
                </span>
              );
            })}
          </div>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 3 — Langkah 2: email + Continue, nama & tanggal lahir + Continue.
function Scene3() {
  const frame = useCurrentFrame();
  const btnPulse = 1 + 0.045 * Math.sin(frame / 6);
  const glow = 0.4 + 0.35 * ((Math.sin(frame / 10) + 1) / 2);
  return (
    <SceneShell start={450} end={660}>
      <TopBar step="LANGKAH 2" label="Email, nama & tanggal lahir" start={450} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", width: "100%", padding: "30px 0" }}>
        <Phone start={450}>
          <Rise frame={frame} start={450} delay={8}>
            <div style={{ color: "#16205C", fontSize: 62, fontWeight: 900 }}>✉️ Daftar pakai email</div>
          </Rise>
          <Rise frame={frame} start={450} delay={22}>
            <div style={{ border: "3px solid #16205C", borderRadius: 24, padding: "30px 32px", fontSize: 46, color: "#888", marginTop: 28 }}>email kamu</div>
          </Rise>
          <Rise frame={frame} start={450} delay={36}>
            <div
              style={{
                background: "#16205C",
                color: "#fff",
                textAlign: "center",
                fontSize: 50,
                fontWeight: 900,
                padding: 30,
                borderRadius: 24,
                marginTop: 24,
                transform: `scale(${btnPulse})`,
                boxShadow: `0 14px 40px rgba(22,32,92,${glow})`,
              }}
            >
              Continue →
            </div>
          </Rise>
          <Rise frame={frame} start={450} delay={52}>
            <div style={{ display: "flex", gap: 20, marginTop: 28 }}>
              <div style={{ flex: 1, border: "3px solid #16205C", borderRadius: 24, padding: "28px 26px", fontSize: 42, color: "#888" }}>Nama</div>
              <div style={{ flex: 1, border: "3px solid #16205C", borderRadius: 24, padding: "28px 26px", fontSize: 42, color: "#888" }}>Tanggal lahir</div>
            </div>
          </Rise>
          <Rise frame={frame} start={450} delay={66}>
            <div style={{ background: "#FF5CA8", color: "#fff", textAlign: "center", fontSize: 50, fontWeight: 900, padding: 30, borderRadius: 24, marginTop: 24 }}>
              Continue lagi →
            </div>
          </Rise>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 4 — Auth Error: kartu bergetar + flash merah, lalu morph halus ke
// layar hijau sukses (crossfade + scale elastic), kepala morph kaget -> lega.
function Scene4() {
  const frame = useCurrentFrame();
  const local = frame - 660;
  const goBackAt = 105;
  const reliefT = interpolate(local, [goBackAt, goBackAt + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easePower3InOut,
  });
  // Shake kartu error selama fase error.
  const shakeAmp = interpolate(local, [15, 40, goBackAt], [0, 9, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = local < goBackAt ? Math.sin(local * 1.9) * shakeAmp : 0;
  const shakeRot = local < goBackAt ? Math.sin(local * 1.9) * 0.7 : 0;
  // Flash merah berdenyut selama error, padam saat morph.
  const flashOp = local < goBackAt ? 0.1 + 0.08 * Math.sin(local / 4) : interpolate(local, [goBackAt, goBackAt + 14], [0.12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const errOp = interpolate(reliefT, [0, 1], [1, 0]);
  const errScale = interpolate(reliefT, [0, 1], [1, 0.92]);
  const okP = elasticSpring(frame, 660 + goBackAt + 4);
  const okScale = interpolate(okP, [0, 0.7, 1], [0.6, 1.08, 1]);
  const btnPulse = 1 + 0.05 * Math.sin(frame / 6);
  return (
    <SceneShell start={660} end={870}>
      <TopBar step="LANGKAH 3" label="Auth Error? Jangan panik!" start={660} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", width: "100%", padding: "30px 0" }}>
        <Phone start={660}>
          <div style={{ position: "relative", minHeight: 640, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {/* flash merah */}
            <div style={{ position: "absolute", inset: -20, background: "#FF3B5C", borderRadius: 40, opacity: flashOp, pointerEvents: "none" }} />
            {/* Layar error merah (bergetar, lalu mengecil + memudar) */}
            <div style={{ opacity: errOp, transform: `translateX(${shakeX}px) rotate(${shakeRot}deg) scale(${errScale})` }}>
              <div style={{ background: "#FFE3E8", border: "4px solid #FF3B5C", borderRadius: 32, padding: 44, textAlign: "center" }}>
                <div style={{ fontSize: 110 }}>😲</div>
                <div style={{ color: "#C81E3A", fontSize: 64, fontWeight: 900, marginTop: 8 }}>Auth Error</div>
                <div style={{ color: "#7A1020", fontSize: 42, marginTop: 14, lineHeight: 1.4 }}>Jangan panik, jangan close!</div>
              </div>
              <div
                style={{
                  background: "#16205C",
                  color: "#fff",
                  textAlign: "center",
                  fontSize: 52,
                  fontWeight: 900,
                  padding: 30,
                  borderRadius: 24,
                  marginTop: 30,
                  transform: `scale(${btnPulse})`,
                  boxShadow: "0 14px 40px rgba(22,32,92,0.5)",
                }}
              >
                ← Go Back
              </div>
            </div>
            {/* Layar hijau sukses (morph masuk dengan elastic) */}
            {local > goBackAt && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${okScale})`,
                  opacity: interpolate(okP, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}
              >
                {/* Gambar 3D: shrug (bingung) saat error -> thumbsup (lega) saat sukses */}
                <MasCharacter
                  mood="shock"
                  pose={reliefT < 0.5 ? "shrug" : "thumbsup"}
                  size={0.3}
                  reliefT={reliefT}
                  enter={660 + goBackAt}
                />
                <div style={{ background: "#1A9E54", color: "#fff", fontSize: 58, fontWeight: 900, padding: "26px 48px", borderRadius: 999, marginTop: 10, boxShadow: "0 16px 40px rgba(26,158,84,0.5)" }}>
                  ✓ Berhasil masuk!
                </div>
              </div>
            )}
          </div>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

function Confetti({ start, count = 56 }: { start: number; count?: number }) {
  const frame = useCurrentFrame();
  const local = frame - start;
  const pieces = Array.from({ length: count }, (_, i) => ({
    x: (i * 97 + 40) % 1040,
    color: ["#FFD166", "#FF5CA8", "#4DD8FF", "#7C5CFF", "#FFFFFF"][i % 5],
    size: 14 + ((i * 11) % 22),
    speed: 2.6 + (i % 5) * 0.7,
    rot: i * 47,
    delay: (i % 7) * 10,
    swayAmp: 30 + (i % 4) * 18,
  }));
  return (
    <>
      {pieces.map((p, i) => {
        const fall = interpolate(local - p.delay, [0, 300], [-80, 2050], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const rot = p.rot + local * (2 + (i % 3));
        const sway = Math.sin(local / 12 + i * 1.3) * p.swayAmp;
        const op = interpolate(local - p.delay, [0, 10, 260, 300], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x + sway,
              top: fall,
              width: p.size,
              height: p.size * 0.6,
              background: p.color,
              borderRadius: 4,
              transform: `rotate(${rot}deg)`,
              opacity: op,
            }}
          />
        );
      })}
    </>
  );
}

// Huruf kode referral: bounce elastic satu-satu + glow berdenyut.
function CodeLetters({ code, start, delayBase, fontSize, colorA, colorB }: { code: string; start: number; delayBase: number; fontSize: number; colorA: string; colorB: string }) {
  const frame = useCurrentFrame();
  const glow = 0.6 + 0.4 * ((Math.sin(frame / 12) + 1) / 2);
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {code.split("").map((ch, i) => {
        const p = elasticSpring(frame, start + delayBase + i * 9);
        const sc = interpolate(p, [0, 0.7, 1], [0.2, 1.14, 1]);
        const y = interpolate(p, [0, 1], [50, 0]);
        const rot = interpolate(p, [0, 1], [12, 0]);
        return (
          <span
            key={i}
            style={{
              color: i % 2 === 0 ? colorA : colorB,
              fontSize,
              fontWeight: 900,
              letterSpacing: 4,
              transform: `scale(${sc}) translateY(${y}px) rotate(${rot}deg)`,
              display: "inline-block",
              textShadow: `0 0 ${18 + glow * 22}px rgba(255,209,102,${0.4 + glow * 0.4})`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
}

// Scene 5 — Login ulang di luar Shifter + Redeem L3LAXJ + confetti.
function Scene5() {
  const frame = useCurrentFrame();
  const code = "L3LAXJ";
  return (
    <SceneShell start={870} end={1200}>
      <Confetti start={870} />
      <TopBar step="SELESAI!" label="Login ulang & klaim bonus" start={870} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", width: "100%", padding: "30px 0" }}>
        <Phone start={870}>
          <Rise frame={frame} start={870} delay={8}>
            <div style={{ color: "#16205C", fontSize: 56, fontWeight: 900 }}>📱 Login ulang di aplikasi Muse</div>
          </Rise>
          <Rise frame={frame} start={870} delay={22}>
            <div style={{ fontSize: 44, color: "#333", lineHeight: 1.5, marginTop: 10 }}>
              Buka aplikasi / web Muse <b style={{ color: "#FF5CA8" }}>di luar Shifter.io</b> — login seperti biasa.
            </div>
          </Rise>
          <Rise frame={frame} start={870} delay={38}>
            <div style={{ fontSize: 48, color: "#333", lineHeight: 1.6, marginTop: 20 }}>
              ⚙️ Settings → <b>General</b> → <b style={{ color: "#FF5CA8" }}>Redeem Code</b>
            </div>
          </Rise>
          <Rise frame={frame} start={870} delay={52}>
            <div style={{ background: "#16205C", borderRadius: 32, padding: 40, marginTop: 30, textAlign: "center" }}>
              <div style={{ color: "#8FB4FF", fontSize: 38, fontWeight: 800 }}>MASUKKAN KODE</div>
              <div style={{ marginTop: 14 }}>
                <CodeLetters code={code} start={870} delayBase={70} fontSize={118} colorA="#FFD166" colorB="#4DD8FF" />
              </div>
              <div style={{ background: "#FF5CA8", color: "#fff", fontSize: 48, fontWeight: 900, padding: "24px", borderRadius: 20, marginTop: 26, transform: `scale(${1 + 0.03 * Math.sin(frame / 8)})` }}>Klaim Bonus ✓</div>
            </div>
          </Rise>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 6 — Outro: fallback UC Browser + CTA + kode besar + karakter menunjuk.
function Scene6() {
  const frame = useCurrentFrame();
  const code = "L3LAXJ";
  const containerP = backSpring(frame, 1200 + 45);
  const containerScale = interpolate(containerP, [0, 0.6, 1], [0.7, 1.06, 1]);
  const wobble = Math.sin(frame / 10) * 1.5;
  const glow = 0.5 + 0.4 * ((Math.sin(frame / 16) + 1) / 2);
  return (
    <SceneShell start={1200} end={1560}>
      <Confetti start={1200} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px" }}>
        <Rise frame={frame} start={1200} delay={5}>
          <MasCharacter mood="happy" pose="point" size={0.28} enter={1205} />
        </Rise>
        <Rise frame={frame} start={1200} delay={25}>
          <div style={{ background: "rgba(255,255,255,0.14)", border: "3px solid rgba(255,255,255,0.35)", borderRadius: 28, padding: "22px 36px", marginTop: 16 }}>
            <div style={{ color: "#fff", fontSize: 46, fontWeight: 800, lineHeight: 1.4 }}>
              Gagal? Coba <span style={{ color: "#FFD166" }}>UC Browser</span>
              <br />
              langsung buka muse.ai 📱
            </div>
          </div>
        </Rise>
        <Rise frame={frame} start={1200} delay={45}>
          <div style={{ color: "#fff", fontSize: 64, fontWeight: 900, marginTop: 30 }}>PAKAI KODE REFERRALKU</div>
        </Rise>
        <div
          style={{
            background: "#FFD166",
            color: "#231400",
            fontSize: 150,
            fontWeight: 900,
            letterSpacing: 4,
            padding: "36px 28px",
            borderRadius: 40,
            marginTop: 30,
            transform: `scale(${containerScale}) rotate(${wobble}deg)`,
            boxShadow: `0 24px 80px rgba(255,209,102,${0.35 + glow * 0.35})`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <CodeLetters code={code} start={1200} delayBase={65} fontSize={150} colorA="#231400" colorB="#231400" />
        </div>
        <Rise frame={frame} start={1200} delay={110}>
          <div style={{ color: "#4DD8FF", fontSize: 62, fontWeight: 900, marginTop: 36 }}>Yuk, daftar sekarang!</div>
        </Rise>
        <Rise frame={frame} start={1200} delay={130}>
          <div style={{ color: "#fff", fontSize: 42, fontWeight: 700, marginTop: 20, opacity: 0.9 }}>muse.ai • Muse from Meta</div>
        </Rise>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

export const TutorialMuse: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0B1026", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <GridBackground />
      <Audio src={staticFile("voiceover.mp3")} />
      <Scene1 />
      <Scene2 />
      <Scene3 />
      <Scene4 />
      <Scene5 />
      <Scene6 />
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition id="TutorialMuse" component={TutorialMuse} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  );
};
