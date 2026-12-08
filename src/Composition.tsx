import React from "react";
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

function pop(frame: number, start: number, delay = 0) {
  return spring({
    frame: frame - start - delay,
    fps: FPS,
    config: { damping: 13, stiffness: 170 },
  });
}

// Slide-in from the right on entry, slide-out to the left on exit.
function sceneTransform(frame: number, start: number, end: number) {
  const enter = interpolate(frame, [start, start + 18], [120, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.9, 0.3, 1),
  });
  const exit = interpolate(frame, [end - 18, end], [0, -120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.8, 0.4),
  });
  const scale = interpolate(frame, [start, start + 18], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { transform: `translateX(${enter + exit}px) scale(${scale})`, opacity };
}

function AnimatedBackground() {
  const frame = useCurrentFrame();
  // Slowly breathing gradient: two layers cross-fading.
  const breathe = (Math.sin(frame / 55) + 1) / 2;
  const orbs = [
    { x: 120, y: 260, r: 260, c: "#FF5CA8", s: 1 },
    { x: 820, y: 700, r: 300, c: "#4DD8FF", s: 1.4 },
    { x: 200, y: 1400, r: 280, c: "#7C5CFF", s: 0.8 },
    { x: 850, y: 1650, r: 240, c: "#FFD166", s: 1.1 },
  ];
  const dots = Array.from({ length: 26 }, (_, i) => ({
    x: (i * 173 + 60) % 1020,
    size: 6 + ((i * 7) % 14),
    speed: 1.2 + (i % 4) * 0.7,
    phase: i * 137,
  }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B1026 0%, #16205C 55%, #241A5E 100%)" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(200deg, rgba(124,92,255,0.55) 0%, rgba(255,92,168,0.25) 45%, rgba(77,216,255,0.3) 100%)",
          opacity: 0.35 + breathe * 0.45,
        }}
      />
      {orbs.map((o, i) => {
        const dy = Math.sin(frame / 45 + o.s * 2) * 55;
        const dx = Math.cos(frame / 60 + i) * 35;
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
              opacity: 0.22,
              filter: "blur(70px)",
            }}
          />
        );
      })}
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
    </AbsoluteFill>
  );
}

function TopBar({ step, label }: { step: string; label: string }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1]);
  const pulse = 1 + 0.06 * Math.sin(frame / 12);
  const shine = interpolate(frame % 60, [0, 60], [-120, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ padding: "48px 52px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            background: "#FF5CA8",
            color: "#fff",
            fontWeight: 900,
            fontSize: 36,
            padding: "14px 30px",
            borderRadius: 999,
            letterSpacing: 1,
            transform: `scale(${pulse})`,
            boxShadow: "0 10px 30px rgba(255,92,168,0.55)",
          }}
        >
          {step}
        </div>
        <div style={{ color: "#8FB4FF", fontWeight: 800, fontSize: 36 }}>muse.ai</div>
      </div>
      <div style={{ height: 12, background: "rgba(255,255,255,0.18)", borderRadius: 99, marginTop: 26, overflow: "hidden", position: "relative" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", background: "linear-gradient(90deg,#4DD8FF,#FF5CA8,#FFD166)", borderRadius: 99 }} />
        <div style={{ position: "absolute", left: shine, top: 0, width: 120, height: "100%", background: "rgba(255,255,255,0.65)", filter: "blur(6px)" }} />
      </div>
      <div style={{ color: "#fff", fontSize: 32, fontWeight: 700, marginTop: 20, opacity: 0.9 }}>{label}</div>
    </div>
  );
}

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
          const wOp = interpolate(frame, [s.start + i * perWord, s.start + i * perWord + 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const wY = interpolate(frame, [s.start + i * perWord, s.start + i * perWord + 6], [14, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                opacity: wOp,
                transform: `translateY(${wY}px)`,
                color: i === current ? "#FFD166" : "#fff",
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

// Big card that fills the screen: 960px wide, ~1180px tall, flex column.
function Phone({ children }: { children: React.ReactNode }) {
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
      }}
    >
      {children}
    </div>
  );
}

// Staggered pop-in wrapper for elements inside a card.
function PopIn({ frame, start, delay, children }: { frame: number; start: number; delay: number; children: React.ReactNode }) {
  const p = interpolate(pop(frame, start, delay), [0, 1], [0.6, 1]);
  const y = interpolate(pop(frame, start, delay), [0, 1], [36, 0]);
  const op = interpolate(pop(frame, start, delay), [0, 1], [0, 1]);
  return <div style={{ transform: `scale(${p}) translateY(${y}px)`, opacity: op }}>{children}</div>;
}

function SceneShell({ start, end, children }: { start: number; end: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const t = sceneTransform(frame, start, end);
  return (
    <AbsoluteFill style={{ opacity: t.opacity }}>
      <AnimatedBackground />
      <div style={{ position: "absolute", inset: 0, transform: t.transform, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// Maskot robot Muse — digambar dari kode. Kepala bulat, mata besar, senyum,
// antena. TANPA telinga kucing, TANPA kumis, TANPA ekor.
// mood: "happy" (senyum, mata normal) | "shock" (mata membesar, mulut O)
//       | "relief" (mata tertutup senang, senyum lebar)
// wave: tangan kiri melambai. point: tangan kanan menunjuk ke kanan.
// ---------------------------------------------------------------------------
function Robot({
  mood = "happy",
  size = 1,
  wave = false,
  point = false,
}: {
  mood?: "happy" | "shock" | "relief";
  size?: number;
  wave?: boolean;
  point?: boolean;
}) {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 14) * 6 * size;
  const waveRot = wave ? -30 + Math.sin(frame / 5) * 22 : -12;
  const pointRot = point ? -78 : 12;
  const pupil = mood === "shock" ? 46 : 34;
  const eyeH = mood === "relief" ? 26 : 96;
  return (
    <div style={{ width: 460 * size, height: 600 * size, position: "relative", transform: `translateY(${bob}px)` }}>
      {/* antena */}
      <div style={{ position: "absolute", left: "50%", top: 6 * size, marginLeft: -7 * size, width: 14 * size, height: 74 * size, background: "#4DD8FF", borderRadius: 8 * size }} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -8 * size,
          marginLeft: -26 * size,
          width: 52 * size,
          height: 52 * size,
          borderRadius: "50%",
          background: "#FFD166",
          boxShadow: "0 0 34px rgba(255,209,102,0.95)",
        }}
      />
      {/* tangan kiri (melambai) */}
      <div
        style={{
          position: "absolute",
          left: -6 * size,
          top: 330 * size,
          width: 52 * size,
          height: 170 * size,
          background: "linear-gradient(180deg,#7FE3FF,#4DD8FF)",
          borderRadius: 26 * size,
          transformOrigin: "50% 90%",
          transform: `rotate(${waveRot}deg)`,
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        }}
      />
      {/* tangan kanan (menunjuk / santai) */}
      <div
        style={{
          position: "absolute",
          right: -6 * size,
          top: 330 * size,
          width: 52 * size,
          height: 170 * size,
          background: "linear-gradient(180deg,#7FE3FF,#4DD8FF)",
          borderRadius: 26 * size,
          transformOrigin: "50% 90%",
          transform: `rotate(${pointRot}deg)`,
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        }}
      />
      {/* kepala bulat */}
      <div
        style={{
          position: "absolute",
          left: 30 * size,
          top: 66 * size,
          width: 400 * size,
          height: 360 * size,
          borderRadius: "50%",
          background: "linear-gradient(160deg,#8FE7FF 0%,#4DD8FF 45%,#7C5CFF 100%)",
          boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
        }}
      >
        {/* mata */}
        <div
          style={{
            position: "absolute",
            left: 66 * size,
            top: 118 * size,
            width: 104 * size,
            height: eyeH * size,
            borderRadius: "50%",
            background: mood === "relief" ? "#16205C" : "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {mood !== "relief" && (
            <div style={{ width: pupil * size, height: pupil * size, borderRadius: "50%", background: "#16205C" }} />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            right: 66 * size,
            top: 118 * size,
            width: 104 * size,
            height: eyeH * size,
            borderRadius: "50%",
            background: mood === "relief" ? "#16205C" : "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {mood !== "relief" && (
            <div style={{ width: pupil * size, height: pupil * size, borderRadius: "50%", background: "#16205C" }} />
          )}
        </div>
        {/* pipi */}
        <div style={{ position: "absolute", left: 44 * size, top: 232 * size, width: 56 * size, height: 34 * size, borderRadius: "50%", background: "rgba(255,92,168,0.55)" }} />
        <div style={{ position: "absolute", right: 44 * size, top: 232 * size, width: 56 * size, height: 34 * size, borderRadius: "50%", background: "rgba(255,92,168,0.55)" }} />
        {/* mulut */}
        {mood === "shock" ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 252 * size,
              marginLeft: -34 * size,
              width: 68 * size,
              height: 68 * size,
              borderRadius: "50%",
              background: "#16205C",
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 236 * size,
              marginLeft: -84 * size,
              width: 168 * size,
              height: 92 * size,
              border: `${12 * size}px solid transparent`,
              borderBottomColor: "#16205C",
              borderRadius: "50%",
            }}
          />
        )}
      </div>
      {/* badan */}
      <div
        style={{
          position: "absolute",
          left: 80 * size,
          top: 430 * size,
          width: 300 * size,
          height: 168 * size,
          borderRadius: 60 * size,
          background: "linear-gradient(180deg,#4DD8FF,#2B6CB0)",
          boxShadow: "0 24px 50px rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 84 * size,
            height: 84 * size,
            borderRadius: "50%",
            background: "#FFD166",
            boxShadow: "0 0 30px rgba(255,209,102,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#231400",
            fontSize: 44 * size,
            fontWeight: 900,
          }}
        >
          M
        </div>
      </div>
    </div>
  );
}

// Scene 1 — Hook: susah daftar / waiting list, robot kaget, lalu solusi.
function Scene1() {
  const frame = useCurrentFrame();
  const glow = 0.5 + 0.4 * ((Math.sin(frame / 20) + 1) / 2);
  const stamp = interpolate(pop(frame, 0, 55), [0, 1], [1.6, 1]);
  const stampOp = interpolate(pop(frame, 0, 55), [0, 1], [0, 1]);
  return (
    <SceneShell start={0} end={210}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px" }}>
        <PopIn frame={frame} start={0} delay={5}>
          <Robot mood="shock" size={0.72} wave />
        </PopIn>
        <PopIn frame={frame} start={0} delay={30}>
          <div style={{ color: "#fff", fontSize: 96, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>
            SUSAH DAFTAR
            <br />
            <span style={{ color: "#4DD8FF" }}>MUSE AI?</span>
          </div>
        </PopIn>
        <div
          style={{
            marginTop: 34,
            background: "#FF3B5C",
            color: "#fff",
            fontSize: 52,
            fontWeight: 900,
            padding: "18px 44px",
            borderRadius: 18,
            transform: `scale(${stamp}) rotate(-4deg)`,
            opacity: stampOp,
            boxShadow: "0 14px 40px rgba(255,59,92,0.5)",
          }}
        >
          ⛔ WAITING LIST?
        </div>
        <PopIn frame={frame} start={0} delay={85}>
          <div style={{ display: "inline-block", marginTop: 44, background: "#FFD166", color: "#231400", fontSize: 56, fontWeight: 900, padding: "26px 46px", borderRadius: 999, boxShadow: `0 16px 50px rgba(255,209,102,${0.35 + glow * 0.3})` }}>
            Tenang, ada triknya!
          </div>
        </PopIn>
        <PopIn frame={frame} start={0} delay={110}>
          <div style={{ color: "#fff", fontSize: 48, fontWeight: 700, marginTop: 36, opacity: 0.95 }}>
            Simpel, tanpa VPN ✨
          </div>
        </PopIn>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 2 — Langkah 1: Shifter.io, muse.ai, Singapore, Browse.
function Scene2() {
  const frame = useCurrentFrame();
  const s = interpolate(pop(frame, 210), [0, 1], [0.85, 1]);
  const browsePulse = 1 + 0.06 * Math.sin(frame / 6);
  const browseGlow = 0.4 + 0.35 * ((Math.sin(frame / 10) + 1) / 2);
  const chips = ["Shifter.io", "Singapore 🇸🇬", "Browse →"];
  const chipColors = ["#16205C", "#FFD166", "#FF5CA8"];
  const chipText = ["#fff", "#231400", "#fff"];
  return (
    <SceneShell start={210} end={450}>
      <TopBar step="LANGKAH 1" label="Buka Shifter.io → pilih Singapore" />
      <div style={{ flex: 1, display: "flex", alignItems: "center", transform: `scale(${s})`, width: "100%", padding: "30px 0" }}>
        <Phone>
          <PopIn frame={frame} start={210} delay={8}>
            <div style={{ color: "#16205C", fontSize: 62, fontWeight: 900 }}>🌐 shifter.io/web-proxy</div>
          </PopIn>
          <PopIn frame={frame} start={210} delay={22}>
            <div style={{ border: "3px solid #16205C", borderRadius: 24, padding: "32px", fontSize: 48, color: "#16205C", fontWeight: 800, marginTop: 28 }}>
              muse.ai
            </div>
          </PopIn>
          <PopIn frame={frame} start={210} delay={36}>
            <div style={{ background: "#FFF3D6", border: "4px solid #FFD166", borderRadius: 28, padding: 36, marginTop: 30 }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#7A4A00" }}>🌏 Negara: Singapore 🇸🇬</div>
              <div style={{ fontSize: 42, color: "#333", lineHeight: 1.5, marginTop: 12 }}>
                Penting! Pilih <b>Singapore</b> biar lepas waiting list.
              </div>
            </div>
          </PopIn>
          <PopIn frame={frame} start={210} delay={52}>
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
          </PopIn>
          <div style={{ display: "flex", gap: 18, marginTop: 36, flexWrap: "wrap" }}>
            {chips.map((c, i) => {
              const bounceY = interpolate(pop(frame, 210, 68 + i * 12), [0, 1], [40, 0]);
              const sc = interpolate(pop(frame, 210, 68 + i * 12), [0, 1], [0.6, 1]);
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
  const s = interpolate(pop(frame, 450), [0, 1], [0.85, 1]);
  const btnPulse = 1 + 0.045 * Math.sin(frame / 6);
  const glow = 0.4 + 0.35 * ((Math.sin(frame / 10) + 1) / 2);
  return (
    <SceneShell start={450} end={660}>
      <TopBar step="LANGKAH 2" label="Email, nama & tanggal lahir" />
      <div style={{ flex: 1, display: "flex", alignItems: "center", transform: `scale(${s})`, width: "100%", padding: "30px 0" }}>
        <Phone>
          <PopIn frame={frame} start={450} delay={8}>
            <div style={{ color: "#16205C", fontSize: 62, fontWeight: 900 }}>✉️ Daftar pakai email</div>
          </PopIn>
          <PopIn frame={frame} start={450} delay={22}>
            <div style={{ border: "3px solid #16205C", borderRadius: 24, padding: "30px 32px", fontSize: 46, color: "#888", marginTop: 28 }}>email kamu</div>
          </PopIn>
          <PopIn frame={frame} start={450} delay={36}>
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
          </PopIn>
          <PopIn frame={frame} start={450} delay={52}>
            <div style={{ display: "flex", gap: 20, marginTop: 28 }}>
              <div style={{ flex: 1, border: "3px solid #16205C", borderRadius: 24, padding: "28px 26px", fontSize: 42, color: "#888" }}>Nama</div>
              <div style={{ flex: 1, border: "3px solid #16205C", borderRadius: 24, padding: "28px 26px", fontSize: 42, color: "#888" }}>Tanggal lahir</div>
            </div>
          </PopIn>
          <PopIn frame={frame} start={450} delay={66}>
            <div style={{ background: "#FF5CA8", color: "#fff", textAlign: "center", fontSize: 50, fontWeight: 900, padding: 30, borderRadius: 24, marginTop: 24 }}>
              Continue lagi →
            </div>
          </PopIn>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 4 — Langkah 3: Auth Error merah → klik Go Back → layar hijau, robot lega.
function Scene4() {
  const frame = useCurrentFrame();
  const s = interpolate(pop(frame, 660), [0, 1], [0.85, 1]);
  const local = frame - 660;
  // Error merah di awal scene, lalu setelah "klik Go Back" berubah hijau.
  const goBackAt = 105;
  const errOp = interpolate(local, [goBackAt, goBackAt + 14], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const okPop = interpolate(pop(frame, 660, goBackAt + 8), [0, 1], [0.6, 1]);
  const btnPulse = 1 + 0.05 * Math.sin(frame / 6);
  return (
    <SceneShell start={660} end={870}>
      <TopBar step="LANGKAH 3" label="Auth Error? Jangan panik!" />
      <div style={{ flex: 1, display: "flex", alignItems: "center", transform: `scale(${s})`, width: "100%", padding: "30px 0" }}>
        <Phone>
          <div style={{ position: "relative", minHeight: 640, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {/* Layar error merah */}
            <div style={{ opacity: errOp }}>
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
            {/* Layar hijau setelah Go Back */}
            {local > goBackAt && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${okPop})`,
                }}
              >
                <Robot mood="relief" size={0.62} />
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

function Confetti({ start }: { start: number }) {
  const frame = useCurrentFrame();
  const local = frame - start;
  const pieces = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 97 + 40) % 1040,
    color: ["#FFD166", "#FF5CA8", "#4DD8FF", "#7C5CFF", "#FFFFFF"][i % 5],
    size: 14 + ((i * 11) % 22),
    speed: 3 + (i % 4),
    rot: i * 47,
    delay: (i % 6) * 12,
  }));
  return (
    <>
      {pieces.map((p, i) => {
        const fall = interpolate(local - p.delay, [0, 270], [-80, 2050], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const rot = p.rot + local * 3;
        const sway = Math.sin(local / 14 + i) * 40;
        const op = interpolate(local - p.delay, [0, 10, 240, 270], [0, 1, 1, 0], {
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

// Scene 5 — Login ulang di luar Shifter + Redeem L3LAXJ huruf per huruf + confetti.
function Scene5() {
  const frame = useCurrentFrame();
  const s = interpolate(pop(frame, 870), [0, 1], [0.85, 1]);
  const code = "L3LAXJ".split("");
  return (
    <SceneShell start={870} end={1200}>
      <Confetti start={870} />
      <TopBar step="SELESAI!" label="Login ulang & klaim bonus" />
      <div style={{ flex: 1, display: "flex", alignItems: "center", transform: `scale(${s})`, width: "100%", padding: "30px 0" }}>
        <Phone>
          <PopIn frame={frame} start={870} delay={8}>
            <div style={{ color: "#16205C", fontSize: 56, fontWeight: 900 }}>📱 Login ulang di aplikasi Muse</div>
          </PopIn>
          <PopIn frame={frame} start={870} delay={22}>
            <div style={{ fontSize: 44, color: "#333", lineHeight: 1.5, marginTop: 10 }}>
              Buka aplikasi / web Muse <b style={{ color: "#FF5CA8" }}>di luar Shifter.io</b> — login seperti biasa.
            </div>
          </PopIn>
          <PopIn frame={frame} start={870} delay={38}>
            <div style={{ fontSize: 48, color: "#333", lineHeight: 1.6, marginTop: 20 }}>
              ⚙️ Settings → <b>General</b> → <b style={{ color: "#FF5CA8" }}>Redeem Code</b>
            </div>
          </PopIn>
          <PopIn frame={frame} start={870} delay={52}>
            <div style={{ background: "#16205C", borderRadius: 32, padding: 40, marginTop: 30, textAlign: "center" }}>
              <div style={{ color: "#8FB4FF", fontSize: 38, fontWeight: 800 }}>MASUKKAN KODE</div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
                {code.map((ch, i) => {
                  const sc = interpolate(pop(frame, 870, 70 + i * 9), [0, 1], [0.3, 1]);
                  const y = interpolate(pop(frame, 870, 70 + i * 9), [0, 1], [40, 0]);
                  const flash = i % 2 === 0 ? "#FFD166" : "#4DD8FF";
                  return (
                    <span key={i} style={{ color: flash, fontSize: 118, fontWeight: 900, letterSpacing: 4, transform: `scale(${sc}) translateY(${y}px)`, display: "inline-block" }}>
                      {ch}
                    </span>
                  );
                })}
              </div>
              <div style={{ background: "#FF5CA8", color: "#fff", fontSize: 48, fontWeight: 900, padding: "24px", borderRadius: 20, marginTop: 26, transform: `scale(${1 + 0.03 * Math.sin(frame / 8)})` }}>Klaim Bonus ✓</div>
            </div>
          </PopIn>
        </Phone>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

// Scene 6 — Outro: fallback UC Browser + CTA + kode besar + robot melambai.
function Scene6() {
  const frame = useCurrentFrame();
  const scale = interpolate(pop(frame, 1200), [0, 1], [0.75, 1]);
  const wobble = Math.sin(frame / 10) * 1.5;
  const glow = 0.5 + 0.4 * ((Math.sin(frame / 16) + 1) / 2);
  const code = "L3LAXJ".split("");
  return (
    <SceneShell start={1200} end={1560}>
      <Confetti start={1200} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px" }}>
        <PopIn frame={frame} start={1200} delay={5}>
          <Robot mood="happy" size={0.55} wave />
        </PopIn>
        <PopIn frame={frame} start={1200} delay={25}>
          <div style={{ background: "rgba(255,255,255,0.14)", border: "3px solid rgba(255,255,255,0.35)", borderRadius: 28, padding: "22px 36px", marginTop: 16 }}>
            <div style={{ color: "#fff", fontSize: 46, fontWeight: 800, lineHeight: 1.4 }}>
              Gagal? Coba <span style={{ color: "#FFD166" }}>UC Browser</span>
              <br />
              langsung buka muse.ai 📱
            </div>
          </div>
        </PopIn>
        <PopIn frame={frame} start={1200} delay={45}>
          <div style={{ color: "#fff", fontSize: 64, fontWeight: 900, marginTop: 30 }}>PAKAI KODE REFERRALKU</div>
        </PopIn>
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
            transform: `scale(${scale}) rotate(${wobble}deg)`,
            boxShadow: `0 24px 80px rgba(255,209,102,${0.35 + glow * 0.35})`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {code.map((ch, i) => {
            const sc = interpolate(pop(frame, 1200, 65 + i * 8), [0, 1], [0.2, 1]);
            const y = interpolate(pop(frame, 1200, 65 + i * 8), [0, 1], [50, 0]);
            return (
              <span key={i} style={{ display: "inline-block", transform: `scale(${sc}) translateY(${y}px)` }}>
                {ch}
              </span>
            );
          })}
        </div>
        <PopIn frame={frame} start={1200} delay={110}>
          <div style={{ color: "#4DD8FF", fontSize: 62, fontWeight: 900, marginTop: 36 }}>Yuk, daftar sekarang!</div>
        </PopIn>
        <PopIn frame={frame} start={1200} delay={130}>
          <div style={{ color: "#fff", fontSize: 42, fontWeight: 700, marginTop: 20, opacity: 0.9 }}>muse.ai • Muse from Meta</div>
        </PopIn>
      </div>
      <CaptionBar />
    </SceneShell>
  );
}

export const TutorialMuse: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0B1026", fontFamily: "Arial, Helvetica, sans-serif" }}>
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
