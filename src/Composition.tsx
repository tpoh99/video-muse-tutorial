import React from "react";
import { MasCharacter, MasHead } from "./Character";
import { EZ, evalCamChain, Row, Trans, type CamMove } from "./mograph_kit";
import {
  AbsoluteFill,
  Audio,
  Composition,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 30;
const DUR = 1560;

// Headline condensed: Anton (di-bundle di public/fonts, fallback sans tebal).
const HEADLINE_FONT = "'Anton', 'Arial Narrow', Arial, sans-serif"; // 52s (voiceover 49.36s + tail)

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

// ---------------------------------------------------------------------------
// SISTEM GERAK — Kinetic Mograph Master (Additive Keyframe Overlapping).
//
// Kamera estafet (evalCamChain): 21 gerakan kamera beruntun di seluruh
// 1560 frame. Setiap gerakan berikutnya mulai di 67%–73% progres gerakan
// sebelumnya (overlap 24–33 frame), jadi kecepatan total V = sum(V_i)
// TIDAK PERNAH jatuh ke nol — tidak ada jeda mati seperti Project 21.
// Belokan arah membentuk inertia arc, bukan sudut patah 90°.
// Kurva standar EZ (amTail / amMid / amSym / amSmooth) — tanpa easing
// generik lagi. Gerakan saling meniadakan sebagian (dx/dy/ds/dr bolak-balik)
// sehingga kamera tidak pernah lari jauh dari pusat (maks ±46px, skala
// akhir 1.07, rotasi akhir +1.9°).
// ---------------------------------------------------------------------------
const CAM_MOVES: CamMove[] = [
  { s: 0, e: 100, dx: -46, dy: 22, ds: 0.03, dr: -0.9, ez: EZ.amTail },
  { s: 67, e: 167, dx: 38, dy: -26, ds: 0.022, dr: 1.3, ez: EZ.amMid },
  { s: 134, e: 234, dx: -30, dy: 18, ds: -0.02, dr: -0.7, ez: EZ.amSym },
  { s: 201, e: 301, dx: 42, dy: -20, ds: 0.028, dr: 1.0, ez: EZ.amMid },
  { s: 268, e: 368, dx: -34, dy: 24, ds: -0.024, dr: -1.1, ez: EZ.amSym },
  { s: 335, e: 435, dx: 28, dy: -16, ds: 0.02, dr: 0.8, ez: EZ.amSmooth },
  { s: 402, e: 502, dx: -40, dy: 20, ds: -0.018, dr: -0.9, ez: EZ.amMid },
  { s: 469, e: 569, dx: 36, dy: -22, ds: 0.024, dr: 1.2, ez: EZ.amSym },
  { s: 536, e: 636, dx: -26, dy: 14, ds: -0.02, dr: -0.6, ez: EZ.amSmooth },
  { s: 603, e: 703, dx: 44, dy: -18, ds: 0.028, dr: 1.0, ez: EZ.amMid },
  { s: 670, e: 770, dx: -32, dy: 20, ds: -0.022, dr: -1.0, ez: EZ.amSym },
  { s: 737, e: 837, dx: 30, dy: -16, ds: 0.02, dr: 0.7, ez: EZ.amSmooth },
  { s: 804, e: 904, dx: -42, dy: 22, ds: -0.016, dr: -0.9, ez: EZ.amMid },
  { s: 871, e: 971, dx: 38, dy: -24, ds: 0.022, dr: 1.1, ez: EZ.amSym },
  { s: 938, e: 1058, dx: -30, dy: 18, ds: -0.018, dr: -0.7, ez: EZ.amSmooth },
  { s: 1025, e: 1145, dx: 34, dy: -20, ds: 0.02, dr: 0.9, ez: EZ.amMid },
  { s: 1112, e: 1212, dx: -36, dy: 16, ds: -0.016, dr: -1.0, ez: EZ.amSym },
  { s: 1185, e: 1305, dx: 40, dy: -22, ds: 0.022, dr: 1.2, ez: EZ.amMid },
  { s: 1268, e: 1388, dx: -32, dy: 20, ds: -0.018, dr: -0.8, ez: EZ.amSym },
  { s: 1355, e: 1475, dx: 28, dy: -18, ds: 0.02, dr: 0.9, ez: EZ.amSmooth },
  { s: 1442, e: 1560, dx: -24, dy: 14, ds: -0.014, dr: -0.6, ez: EZ.amMid },
];

// Spring dengan overshoot (pop organik — playbook mengizinkan spring untuk
// pop/overshoot; yang diganti ke kurva EZ adalah semua easing bezier).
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

// ---------------------------------------------------------------------------
// Transisi antar scene — komponen Trans dari mograph_kit (overlap 8 frame).
// Scene lama TETAP opaque (opacity = inP, bukan inP*(1-outP)) + blur & scale
// saat keluar, scene baru fade-in dari blur di atasnya: ANTI black flash.
// Whip masuk/keluar pakai kurva EZ.whip (14 frame). Push-in per scene
// dihapus — digantikan kamera estafet global (tidak ada V = 0).
// ---------------------------------------------------------------------------
const TRANS_OVERLAP = 8;

function SceneShell({ start, end, children }: { start: number; end: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  // Scene baru mulai 8 frame SEBELUM scene lama selesai (tumpang tindih).
  // Scene pertama tidak punya pre-roll (mulai di frame 0).
  const preroll = start === 0 ? 0 : TRANS_OVERLAP;
  const f = frame - (start - preroll);
  const dur = end - start;
  const enterX = interpolate(frame, [start, start + 14], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.whip,
  });
  const enterRot = interpolate(frame, [start, start + 14], [2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.whip,
  });
  const exitX = interpolate(frame, [end - 14, end], [0, -260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.whip,
  });
  const exitRot = interpolate(frame, [end - 14, end], [0, -2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.whip,
  });
  return (
    <Trans f={f} dur={dur} overlap={TRANS_OVERLAP}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${enterX + exitX}px) rotate(${enterRot + exitRot}deg)`, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </Trans>
  );
}

// ---------------------------------------------------------------------------
// Background PERSISTEN satu saja (gaya Wildan): deep navy blueprint #0A1E3A
// dengan grid samar biru muda (~48px). Grid drift pelan + glow navy lembut +
// partikel — dirender SEKALI di root, DI LUAR wrapper kamera, jadi jembatan
// (bridge) yang kontinu antar scene dan tidak pernah berhenti bergerak.
// ---------------------------------------------------------------------------
function GridBackground() {
  const frame = useCurrentFrame();
  const driftX = (frame * 0.45) % 48;
  const driftY = (frame * 0.28) % 48;
  const breathe = (Math.sin(frame / 55) + 1) / 2;
  const glowX = 540 + Math.sin(frame / 90) * 220;
  const glowY = 700 + Math.cos(frame / 110) * 320;
  const dots = Array.from({ length: 30 }, (_, i) => ({
    x: (i * 173 + 60) % 1020,
    size: 6 + ((i * 7) % 14),
    speed: 1.0 + (i % 4) * 0.6,
    phase: i * 137,
  }));
  return (
    <AbsoluteFill style={{ background: "#0A1E3A" }}>
      {/* glow navy lembut yang bergerak pelan */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(37,86,196,0.30) 0%, rgba(10,30,58,0) 55%), radial-gradient(ellipse at 75% 80%, rgba(29,78,216,0.22) 0%, rgba(10,30,58,0) 50%)",
          opacity: 0.6 + breathe * 0.4,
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
          background: "radial-gradient(circle, rgba(59,110,220,0.26) 0%, rgba(59,110,220,0) 70%)",
        }}
      />
      {/* grid blueprint 48px bergerak (drift) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(147,197,253,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.10) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          backgroundPosition: `${driftX}px ${driftY}px`,
        }}
      />
      {/* grid kasar 240px */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(147,197,253,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.07) 1px, transparent 1px)",
          backgroundSize: "240px 240px",
          backgroundPosition: `${driftX * 0.5}px ${driftY * 0.5}px`,
        }}
      />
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
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(4,10,24,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}

function TopBar({ step, label, start, fig }: { step: string; label: string; start: number; fig?: string }) {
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
    easing: EZ.amOut,
  });
  const labelY = interpolate(frame, [start + 8, start + 22], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amOut,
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
      {fig ? <div style={{ color: "#EFE3B0", fontSize: 26, fontWeight: 800, letterSpacing: 5, marginTop: 14, opacity: labelIn }}>{fig}</div> : null}
    </div>
  );
}

// Kinetic typography: kata muncul staggered dengan kurva EZ.amOut
// (blur 14→0, naik 18px, skala 0.94→1, ±14 frame), kata kunci
// di-highlight + pop, kata yang sedang diucapkan membesar.
// Fade-out dihapus — keluarnya ditangani Trans scene (anti black flash).
function CaptionBar() {
  const frame = useCurrentFrame();
  let idx = 0;
  SCENES.forEach((s, i) => {
    if (frame >= s.start && frame < s.end) idx = i;
  });
  const s = SCENES[idx];
  const words = CAPTIONS[idx].split(" ");
  const perWord = (s.end - s.start) / words.length;
  const op = interpolate(frame, [s.start, s.start + 10], [0, 1], {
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
          const wStart = s.start + i * perWord;
          const p = interpolate(frame, [wStart, wStart + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EZ.amOut,
          });
          const wScale = interpolate(p, [0, 0.7, 1], [0.3, 1.14, 1]);
          const wY = interpolate(p, [0, 1], [18, 0]);
          const blur = (1 - p) * 14;
          const isKey = keywords.includes(w);
          const isCurrent = i === current;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                opacity: p,
                filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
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

// Elemen masuk: anticipation (tekan ke 0.94 dulu, kurva EZ.amTail) lalu
// pop spring overshoot.
function Rise({ frame, start, delay, children }: { frame: number; start: number; delay: number; children: React.ReactNode }) {
  const local = frame - start - delay;
  const ant = interpolate(local, [0, 5], [1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amTail,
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

// --- Gaya visual referensi Wildan (navy blueprint) ---
// Palet: navy #0A1E3A, grid biru muda, headline putih (Anton), label cream
// #EFE3B0, banner gold #D2AC6B, segitiga kuning #FFD166, aksi biru royal
// #1D4ED8. Diagram garis tipis putih ala figure teknis + anotasi cream.

// Label langkah ala figure teknis, cream, kapital, letter-spacing lebar.
// Dipakai absolute di Scene 1 & 6 (tanpa TopBar); di Scene 2–5 lewat prop
// `fig` TopBar.
function FigLabel({ text, style }: { text: string; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "absolute", color: "#EFE3B0", fontSize: 26, fontWeight: 800, letterSpacing: 5, ...style }}>
      {text}
    </div>
  );
}

type DiagramKind = "browser" | "envelope" | "triangle" | "checklist" | "check";

// Diagram garis tipis putih (stroke 3, opacity 0.6) ala figure teknis.
// Dekoratif, diletakkan di strip headline — tidak menutupi teks/karakter.
function LineDiagram({ kind, size = 110, dark = false }: { kind: DiagramKind; size?: number; dark?: boolean }) {
  const stroke = dark ? "#231400" : "#FFFFFF";
  const g = { fill: "none", stroke, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, opacity: 0.6 };
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ flexShrink: 0 }}>
      {kind === "browser" && (
        <g {...g}>
          <rect x="8" y="14" width="104" height="88" rx="10" />
          <line x1="8" y1="36" x2="112" y2="36" />
          <circle cx="22" cy="25" r="3.5" fill={stroke} stroke="none" />
          <circle cx="36" cy="25" r="3.5" fill={stroke} stroke="none" />
          <circle cx="50" cy="25" r="3.5" fill={stroke} stroke="none" />
          <line x1="24" y1="62" x2="96" y2="62" />
          <line x1="24" y1="78" x2="80" y2="78" />
        </g>
      )}
      {kind === "envelope" && (
        <g {...g}>
          <rect x="10" y="30" width="100" height="64" rx="8" />
          <polyline points="12,36 60,74 108,36" />
        </g>
      )}
      {kind === "triangle" && (
        <g {...g}>
          <path d="M60 16 L108 100 L12 100 Z" fill={dark ? "#FFD166" : "none"} />
          <line x1="60" y1="46" x2="60" y2="76" />
          <circle cx="60" cy="88" r="3.5" fill={stroke} stroke="none" />
        </g>
      )}
      {kind === "checklist" && (
        <g {...g}>
          <path d="M14 30 l8 8 l12 -16" />
          <line x1="44" y1="30" x2="104" y2="30" />
          <path d="M14 60 l8 8 l12 -16" />
          <line x1="44" y1="60" x2="104" y2="60" />
          <path d="M14 90 l8 8 l12 -16" />
          <line x1="44" y1="90" x2="104" y2="90" />
        </g>
      )}
      {kind === "check" && (
        <g {...g}>
          <circle cx="60" cy="60" r="44" />
          <path d="M38 62 l16 16 l28 -32" />
        </g>
      )}
    </svg>
  );
}

// Strip headline per scene: diagram garis | headline Anton per kata (Row,
// stagger 5 frame ≈ 167ms) | anotasi cream. Varian gold = banner peringatan
// (Scene 4: "JANGAN CLOSE!").
function HeadlineStrip({ words, start, diagram, annotation, gold = false }: { words: string[]; start: number; diagram: DiagramKind; annotation: string; gold?: boolean }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        width: 900,
        alignSelf: "center",
        boxSizing: "border-box",
        marginTop: 20,
        padding: gold ? "16px 24px" : "20px 0 0",
        background: gold ? "#D2AC6B" : "transparent",
        borderRadius: gold ? 20 : 0,
        boxShadow: gold ? "0 10px 30px rgba(0,0,0,0.35)" : "none",
      }}
    >
      <LineDiagram kind={diagram} size={110} dark={gold} />
      <div style={{ position: "relative", flex: 1, height: 84 }}>
        <Row
          words={words}
          f={frame}
          startFrame={start + 10}
          stagger={5}
          dur={16}
          y={0}
          canvasWidth={600}
          fontSize={60}
          fontWeight={400}
          fontFamily={HEADLINE_FONT}
          color={gold ? "#231400" : "#FFFFFF"}
          gap={18}
        />
      </div>
      <div style={{ width: 140, textAlign: "center", color: gold ? "#231400" : "#EFE3B0", fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>{annotation}</div>
    </div>
  );
}

// Speech bubble putih (teks hitam kecil) di dekat karakter 3D.
// Bubble-nya sendiri relative; pemanggil membungkusnya dengan div absolute.
function SpeechBubble({ text }: { text: string }) {
  return (
    <div style={{ position: "relative", maxWidth: 340, background: "#FFFFFF", border: "3px solid #16205C", borderRadius: 24, padding: "18px 26px", boxShadow: "0 14px 40px rgba(0,0,0,0.45)" }}>
      <div style={{ color: "#111114", fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>{text}</div>
      <div style={{ position: "absolute", left: 36, bottom: -12, width: 22, height: 22, background: "#FFFFFF", borderRight: "3px solid #16205C", borderBottom: "3px solid #16205C", transform: "rotate(45deg)" }} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Scene 1 — Hook: karakter kaget, headline kinetic per kata (Row dari kit:
// blur-in + re-center otomatis), stamp WAITING LIST menghantam dengan
// overshoot + ring mengembang, lalu solusi.
// ---------------------------------------------------------------------------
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
    easing: EZ.amOut,
  });
  const ringOp = interpolate(frame, [55, 85], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Speech bubble "Tenang, ada triknya!" muncul bersamaan dengan pill solusi.
  const bubbleP = backSpring(frame, 85);
  const bubbleOp = interpolate(bubbleP, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bubbleScale = interpolate(bubbleP, [0, 1], [0.6, 1]);
  return (
    <SceneShell start={0} end={210}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px", position: "relative" }}>
        <FigLabel text="FIG. 01 — SUSAH DAFTAR?" style={{ top: 120, left: 90 }} />
        {/* Speech bubble di samping karakter (kata-kata dari naskah). */}
        <div style={{ position: "absolute", right: 48, top: 300, opacity: bubbleOp, transform: `scale(${bubbleScale})` }}>
          <SpeechBubble text="Tenang, ada triknya!" />
        </div>
        <Rise frame={frame} start={0} delay={5}>
          {/* Gambar 3D: shrug (muka kaget, mulut terbuka) untuk hook "SUSAH DAFTAR?" */}
          <MasCharacter mood="shock" pose="shrug" size={0.42} enter={5} />
        </Rise>
        {/* Headline dua baris via Row (blur-in per kata + re-center otomatis),
            diapit diagram garis browser + anotasi cream ala figure teknis. */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, width: 900, alignSelf: "center", marginTop: 10 }}>
          <LineDiagram kind="browser" size={110} />
          <div style={{ position: "relative", flex: 1, height: 200 }}>
            <Row
              words={["SUSAH", "DAFTAR"]}
              f={frame}
              startFrame={30}
              stagger={5}
              dur={16}
              y={0}
              canvasWidth={600}
              fontSize={84}
              fontWeight={400}
              fontFamily={HEADLINE_FONT}
              color="#FFFFFF"
              gap={22}
            />
            <Row
              words={["MUSE", "AI?"]}
              f={frame}
              startFrame={46}
              stagger={5}
              dur={16}
              y={100}
              canvasWidth={600}
              fontSize={84}
              fontWeight={400}
              fontFamily={HEADLINE_FONT}
              color="#4DD8FF"
              gap={22}
            />
          </div>
          <div style={{ width: 140, textAlign: "center", color: "#EFE3B0", fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>MUSE.AI</div>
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
      <TopBar step="LANGKAH 1" label="Buka Shifter.io → pilih Singapore" start={210} fig="FIG. 02 — BUKA SHIFTER" />
      <HeadlineStrip words={["PILIH", "SINGAPORE"]} start={210} diagram="browser" annotation="SHIFTER" />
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
                background: "#1D4ED8",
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
      <TopBar step="LANGKAH 2" label="Email, nama & tanggal lahir" start={450} fig="FIG. 03 — ISI EMAIL" />
      <HeadlineStrip words={["DAFTAR", "PAKAI", "EMAIL"]} start={450} diagram="envelope" annotation="EMAIL" />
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
                background: "#1D4ED8",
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
            <div style={{ background: "#1D4ED8", color: "#fff", textAlign: "center", fontSize: 50, fontWeight: 900, padding: 30, borderRadius: 24, marginTop: 24 }}>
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
    easing: EZ.amSym,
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
      <TopBar step="LANGKAH 3" label="Auth Error? Jangan panik!" start={660} fig="FIG. 04 — AUTH ERROR" />
      <HeadlineStrip words={["JANGAN", "CLOSE!"]} start={660} diagram="triangle" annotation="ERROR" gold />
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
                  background: "#1D4ED8",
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
                {/* Speech bubble di atas karakter (kata-kata dari naskah). */}
                <div style={{ background: "#FFFFFF", border: "3px solid #16205C", borderRadius: 24, padding: "14px 26px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)", marginBottom: 18, position: "relative" }}>
                  <div style={{ color: "#111114", fontSize: 32, fontWeight: 800 }}>Jangan panik!</div>
                  <div style={{ position: "absolute", left: "50%", bottom: -11, width: 20, height: 20, marginLeft: -10, background: "#FFFFFF", borderRight: "3px solid #16205C", borderBottom: "3px solid #16205C", transform: "rotate(45deg)" }} />
                </div>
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
      <TopBar step="SELESAI!" label="Login ulang & klaim bonus" start={870} fig="FIG. 05 — LOGIN LAGI" />
      <HeadlineStrip words={["KLAIM", "BONUSMU"]} start={870} diagram="checklist" annotation="REDEEM" />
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

  // Speech bubble "Yuk, daftar sekarang!" di samping karakter.
  const bubbleP6 = backSpring(frame, 1215);
  const bubbleOp6 = interpolate(bubbleP6, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bubbleScale6 = interpolate(bubbleP6, [0, 1], [0.6, 1]);
  return (
    <SceneShell start={1200} end={1560}>
      <Confetti start={1200} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 48px", position: "relative" }}>
        <FigLabel text="FIG. 06 — REDEEM L3LAXJ" style={{ top: 120, left: 90 }} />
        <div style={{ position: "absolute", right: 48, top: 150, opacity: bubbleOp6, transform: `scale(${bubbleScale6})` }}>
          <SpeechBubble text="Yuk, daftar sekarang!" />
        </div>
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
          <HeadlineStrip words={["PAKAI", "KODE", "REFERRALKU"]} start={1200} diagram="check" annotation="SELESAI" />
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
  const frame = useCurrentFrame();
  // Tunggu font Anton termuat SEBELUM render pertama: Row mengukur lebar
  // kata via canvas — kalau Anton belum termuat, pengukurannya memakai
  // fallback Arial (lebih lebar) sehingga headline bergeser ke kiri dan
  // bisa menabrak diagram. Polanya dua tahap: (1) muat font, (2) set state
  // supaya React render ULANG dan Row ukur ulang dengan Anton, baru (3)
  // continueRender — capture baru boleh jalan setelah render ulang commit.
  // Timeout 3 detik supaya render tidak gantung bila font gagal dimuat
  // (fallback sans tebal tetap jalan).
  const [fontHandle] = React.useState(() => delayRender("Anton font"));
  const [fontsReady, setFontsReady] = React.useState(false);
  React.useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setFontsReady(true);
      }
    };
    const timeout = setTimeout(finish, 3000);
    document.fonts
      .load("400 84px Anton")
      .then(() => document.fonts.ready.then(finish))
      .catch(finish);
    return () => clearTimeout(timeout);
  }, []);
  React.useEffect(() => {
    if (fontsReady) {
      continueRender(fontHandle);
    }
  }, [fontsReady, fontHandle]);
  // Kamera estafet global: membungkus SEMUA scene (bukan background).
  // GridBackground di luar wrapper — jembatan kontinu antar scene.
  const cam = evalCamChain(frame, CAM_MOVES);
  return (
    <AbsoluteFill style={{ background: "#0A1E3A", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <style>{`@font-face{font-family:'Anton';src:url(${staticFile("fonts/Anton-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal;font-display:swap;}`}</style>
      <GridBackground />
      <Audio src={staticFile("voiceover.mp3")} />
      <AbsoluteFill
        style={{
          transform: `translate(${-cam.x}px, ${-cam.y}px) scale(${cam.s}) rotate(${cam.r}deg)`,
          transformOrigin: "540px 960px",
        }}
      >
        <Scene1 />
        <Scene2 />
        <Scene3 />
        <Scene4 />
        <Scene5 />
        <Scene6 />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition id="TutorialMuse" component={TutorialMuse} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  );
};
