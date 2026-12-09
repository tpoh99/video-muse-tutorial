import React from "react";
import { HostBox, MasCharacter } from "./Character";
import { backOut17, elasticOut, EZ, overlapStart, Row } from "./mograph_kit";
import {
  AbsoluteFill,
  Audio,
  Composition,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const FPS = 30;
const DUR = 1560;

// Headline condensed: Anton (di-bundle di public/fonts, fallback sans tebal).
const HEADLINE_FONT = "'Anton', 'Arial Narrow', Arial, sans-serif";

// ---------------------------------------------------------------------------
// v10 — MASTER = KEPALA HOST v8 (perintah Mas 14:15 WIB "ambil tokohnya
// dr yg tampilan cm kotak", screenshot FIG.07 UC BROWSER): badan utuh
// crossed DIBANGUN DARI kepala master HOST — lihat M18 di bawah dan
// Character.tsx. KOREKSI MATA 14:15 WIB: kedua mata terbuka normal,
// sama besar (jangan merem sebelah). Yang lain TETAP v8/v9.
// v8 — CLAUDE-LEVEL + DUA FORMAT + MULUT SINKRON NARASI.
// Perintah Mas 2026-12-09 08:35 (v6/v7) + 12:40 WIB (v8: mulut harus
// sinkron narasi — jangan bicara saat narasi diam) + 12:44 WIB (v8:
// video Wildan punya DUA format karakter — kepala-saja-HOST DAN badan
// utuh — jangan buang salah satu; peta per beat di bawah, INFERENSI).
// v7 — CLAUDE-LEVEL (bukan animasi biasa). Perintah Mas 2026-12-09 08:35:
// v5 "animasi biasa aja ga seperti claude" / "acak adut". v6 memakai
// skill kinetic-mograph-master (Claude Thought playbook + keyframe
// overlapping physics), GSAP easings, dan motion-graphic-by-dmvtkn
// BENAR-BENAR — bukan sekadar disebut.
//
// ATURAN GERAK v6 (12 aturan berkode, lihat motion-rules.md):
//   M1  Overlap 70%: elemen berikut mulai saat elemen sebelumnya 70%
//       jalan (overlapStart, dur 12f -> step 8f; kata headline step 5f).
//   M2  3 fase per elemen + EXIT whip: 12 frame terakhir tiap beat,
//       blur 0->8px + naik 14px + fade (EZ.whip). Tidak ada hard cut
//       tanpa keluar.
//   M3  Headline HIDUP: underline emas digambar + titik glow bolak-
//       balik di sepanjang underline selama beat (ping-pong 60f).
//   M4  Diagram HIDUP: titik tracer emas mengorbit keliling diagram
//       (siklus 60f) + breathe opacity.
//   M5  Kartu HIDUP: sheen sweep diagonal melintasi kartu tiap ~120f.
//   M6  Karakter LEBIH BESAR (784px, dulu 620px) supaya swap mulut
//       terlihat (v5: sub-pixel di 160px). Karakter = karakter WILDAN
//       baru (hoodie biru, 2D datar) — ganti total dari 3D v5.
//   M7  Easing GSAP: power2.out (Pop/enter), back.out(1.7) (stamp,
//       pill, huruf kode — overshoot), elastic.out (momen lega),
//       power3.inOut (morph error->sukses). Tanpa linear/default.
//   M8  Speech bubble HIDUP: breathe scale ±1.5% + enter back.out.
//   M9  Latar HIDUP (tetap statis grid): sapuan cahaya diagonal
//       sangat samar (opacity 0.04) melintasi navy tiap 360f. Grid
//       TIDAK bergerak — frame tetap fully static ala Wildan.
//   M10 FIG.05 baris 2 diperbaiki (dulu wrap 2 baris tidak sengaja).
//   M11 Transisi antar beat: exit whip (M2) + blur-in masuk beat baru.
//   M12 Mulut: siklus 36f (14 buka / 22 tutup), hard swap tanpa
//       sinkron kata — bikin mulut bicara saat narasi diam (kritik
//       Mas 12:40 WIB). M12 hanya sejarah, jangan dipakai.
//   M13 Mulut SINKRON NARASI (v8, koreksi Mas 13:10 WIB — mulut
//       memang bergerak seperti ngobrol, disesuaikan narasi; temuan
//       browser "tidak pernah bergerak" SALAH karena nonton mute):
//       mulut hanya buka saat voiceover bersuara — SPEECH_MAP 17
//       segmen bicara (diukur silencedetect dari voiceover Helio);
//       di 16 jeda + ekor f1372-1560 mulut TERTUTUP. Di dalam segmen:
//       siklus 22f (12 buka / 10 tutup), fase dari awal segmen.
//   M14 DUA FORMAT karakter — PETA BARU TERVERIFIKASI (rewatch penuh
//       12:57-13:06 WIB, menggantikan peta inferensi v8 pertama):
//       BADAN UTUH crossed di FIG.01/02/03/04/05/07B; kotak HOST
//       kepala-saja HANYA di FIG.06 + FIG.07A (2 kartu padat terakhir,
//       setara segmen 8-9 Wildan); FIG.01 tanpa karakter 0-90f
//       (~0-3 detik, grid kosong seperti pembuka Wildan).
//   M15 Garis putih badan DIHAPUS (v8): crossed.png baru 5 px
//       nyaris-putih di region badan (sisa anti-alias, bukan garis).
//   M16 SpeechBubble kembali ke kiri (dekat karakter badan) di semua
//       beat badan utuh; tidak ada bubble di beat HOST (FIG.06/07A).
//       Prop `right` tetap ada tapi TIDAK dipakai di v8 ini.
//   M17 SATU IDENTITAS KARAKTER (v9, perintah Mas 13:58 WIB "karakter
//       ga konsisten"): kepala HOST = crop dari crossed.png (bukan
//       generate baru) — rambut/alis/mata/kulit/hoodie/"muse" IDENTIK
//       dengan badan utuh. Bukti: qa/qa-v9-consistency-side-by-side.jpg
//       + character/reference-sheet-wildan-v9.png. M17 DIGANTI M18 di v10
//       (arah v9 salah — lihat bawah).
//   M18 MASTER = KEPALA HOST (v10, perintah Mas 14:15 WIB "ambil
//       tokohnya dr yg tampilan cm kotak"): kepala HOST v8 = master
//       (rambut hitam BESAR bervolume + highlight abu-abu, wajah depan,
//       alis SANGAT tebal, mata besar berkilau); badan utuh crossed
//       DIBANGUN DARI kepala master itu — kepala crossed diganti ke
//       kepala master, disejajarkan lewat pupil (scale 1.0077,
//       offset (-1,24); lihat character/build_v10.py). Kedua mata
//       TERBUKA NORMAL, sama besar (koreksi Mas 14:15 WIB — jangan
//       merem sebelah). Patch mulut HANYA elips di sekitar oval (tidak
//       ada flicker kulit). Bukti: qa/qa-v10-consistency-side-by-side.jpg
//       + character/reference-sheet-wildan-v10.png.
//
// YANG TETAP (dari v5, sesuai referensi Wildan — TIDAK DILANGGAR):
//   - FRAME STATIS TOTAL: tidak ada kamera pan/zoom/tilt, tidak ada
//     evalCamChain untuk frame. Grid navy statis. Yang bergerak hanya
//     ELEMEN di dalam frame.
//   - Background navy blueprint #0A1E3A + grid samar 48px/240px.
//   - Struktur beat FIG. 01-07, headline Anton raksasa, label cream,
//     banner gold "JANGAN CLOSE!", diagram garis tipis, kartu checklist.
//   - Naskah SAMA seperti v5/v6 (kode L3LAXJ); voiceover BARU v7: cowok (Helio).
//   - Karakter: mulut sinkron narasi (M13, koreksi Mas 13:10 WIB),
//     mata tidak berkedip, kepala/badan diam, slide masuk/keluar
//     antar beat saja. Pose badan utuh SELALU crossed.
// ---------------------------------------------------------------------------

// 7 beat FIG — dipetakan ke timing narasi/voiceover yang sudah ada
// (1560 frame, 52 detik). Split S5 (login vs redeem) dan S6 (UC Browser
// vs CTA) mengikuti urutan kata di narasi:
//   FIG.01 hook 0–210, FIG.02 Shifter 210–450, FIG.03 email 450–660,
//   FIG.04 Auth Error 660–870, FIG.05 login 870–1020,
//   FIG.06 redeem 1020–1200, FIG.07 UC Browser 1200–1560.

// ---------------------------------------------------------------------------
// Background PERSISTEN — STATIS TOTAL (gaya Wildan) + sapuan cahaya (M9).
// Deep navy blueprint #0A1E3A + grid samar 48px + grid kasar 240px +
// vignette statis. Grid TIDAK bergerak/drift. Satu-satunya gerakan latar:
// sapuan cahaya diagonal SANGAT samar (opacity 0.04) yang melintasi
// frame tiap 360 frame — seperti cahaya menyapu blueprint. Ini menjaga
// latar tetap hidup TANPA kamera; metrik center-crop TIDAK bergantung
// padanya (gerak tengah datang dari M3/M4/M5, bukan dari latar).
// ---------------------------------------------------------------------------
function GridBackground() {
  const frame = useCurrentFrame();
  const sweep = ((frame % 360) / 360) * 2 - 1; // -1 -> 1, loop 12 detik
  return (
    <AbsoluteFill style={{ background: "#0A1E3A" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(147,197,253,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.10) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(147,197,253,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.07) 1px, transparent 1px)",
          backgroundSize: "240px 240px",
        }}
      />
      {/* sapuan cahaya diagonal, sangat samar (M9) */}
      <div
        style={{
          position: "absolute",
          inset: -400,
          background:
            "linear-gradient(105deg, transparent 42%, rgba(147,197,253,0.05) 50%, transparent 58%)",
          transform: `translateX(${sweep * 1100}px)`,
        }}
      />
      {/* vignette statis */}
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

// Label langkah ala figure teknis: cream, kapital, letter-spacing lebar.
function FigLabel({ text }: { text: string }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 64,
        color: "#EFE3B0",
        fontSize: 26,
        fontWeight: 800,
        letterSpacing: 5,
      }}
    >
      {text}
    </div>
  );
}

// Elemen masuk: pop kecil (skala 0.94→1, naik 16px, opacity) 12 frame,
// kurva power2.out (GSAP) — M7. Dipakai kartu, baris checklist, stamp,
// dan pill. Delay antar elemen mengikuti M1 (overlapStart: elemen
// berikut mulai saat sebelumnya 70% jalan -> step 8 frame untuk dur 12).
function Pop({
  start,
  delay,
  children,
}: {
  start: number;
  delay: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start + delay, start + delay + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.power2Out,
  });
  const scale = interpolate(p, [0, 1], [0.94, 1]);
  const y = interpolate(p, [0, 1], [16, 0]);
  return (
    <div style={{ opacity: p, transform: `translateY(${y}px) scale(${scale})` }}>
      {children}
    </div>
  );
}

// BeatExit (M2 — fase KELUAR tiap beat): 12 frame terakhir sebelum
// hard cut, seluruh isi beat blur-out 0→8px + naik 14px + fade
// (EZ.whip). Dipakai TutorialMuse sebagai pembungkus tiap beat.
// Tanpa ini elemen hanya muncul lalu diam sampai dipotong — itu yang
// membuat v5 terasa "slide".
function BeatExit({ end, children }: { end: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [end - 12, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.whip,
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 1 - p,
        filter: p > 0.02 ? `blur(${(p * 8).toFixed(1)}px)` : undefined,
        transform: `translateY(${(-14 * p).toFixed(1)}px)`,
      }}
    >
      {children}
    </div>
  );
}

// Headline 1–2 baris via Row (blur-in per kata + re-center otomatis).
// Kata muncul staggered 5 frame (≈167ms) dengan EZ.amOut — sesuai
// referensi (kata demi kata, pop kecil). Glow halus di belakang headline
// berdenyut pelan supaya area tengah tidak pernah mati total.
// M3 (v6 — fase HIDUP headline): underline emas digambar di bawah
// headline (30f, power2.out, mulai saat kata terakhir ~70% masuk),
// lalu titik glow emas bolak-balik (ping-pong 60f) di sepanjang
// underline selama sisa beat — gerakan kontinu di area tengah.
function Headline({
  lines,
  start,
  fontSize = 96,
  color = "#FFFFFF",
}: {
  lines: string[][];
  start: number;
  fontSize?: number;
  color?: string;
}) {
  const frame = useCurrentFrame();
  const glow = 0.08 + 0.05 * ((Math.sin(frame / 24) + 1) / 2);
  const lineH = fontSize + 16;
  const lastWords = lines[lines.length - 1].length;
  const drawStart = start + 8 + (lines.length - 1) * 10 + (lastWords - 1) * 5 + 8;
  const drawP = interpolate(frame, [drawStart, drawStart + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.power2Out,
  });
  // titik glow ping-pong di sepanjang underline (periode 60f)
  const pingPhase = (((frame - drawStart - 30) % 60) + 60) % 60 / 60;
  const pingX = pingPhase < 0.5 ? pingPhase * 2 : 2 - pingPhase * 2;
  const dotX = pingX * (952 - 16);
  return (
    <div style={{ position: "relative", width: 952, height: lines.length * lineH + 18 }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 900,
          height: lines.length * lineH + 60,
          marginLeft: -450,
          marginTop: -(lines.length * lineH + 60) / 2,
          background: "radial-gradient(ellipse, rgba(77,216,255,0.22) 0%, rgba(77,216,255,0) 70%)",
          opacity: glow / 0.13,
        }}
      />
      {lines.map((words, li) => (
        <Row
          key={li}
          words={words}
          f={frame}
          startFrame={start + 8 + li * 10}
          stagger={5}
          dur={16}
          y={li * lineH}
          canvasWidth={952}
          fontSize={fontSize}
          fontWeight={400}
          fontFamily={HEADLINE_FONT}
          color={color}
          gap={18}
        />
      ))}
      {/* underline emas (M3) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: lines.length * lineH + 6,
          width: 952 * drawP,
          height: 5,
          borderRadius: 3,
          background: "#FFD166",
          boxShadow: "0 0 14px rgba(255,209,102,0.7)",
          opacity: drawP,
        }}
      />
      {drawP >= 1 && (
        <div
          style={{
            position: "absolute",
            left: dotX,
            top: lines.length * lineH + 2,
            width: 13,
            height: 13,
            borderRadius: "50%",
            background: "#FFD166",
            boxShadow: "0 0 16px rgba(255,209,102,1)",
          }}
        />
      )}
    </div>
  );
}

type DiagramKind = "browser" | "envelope" | "triangle" | "checklist" | "check";

// Diagram garis tipis putih (stroke 3) ala figure teknis. Draw-in:
// garis "digambar" progresif selama 20 frame (strokeDashoffset 1→0,
// EZ.power2Out), lalu opacity berdenyut pelan (breathe 0.55–0.75).
// M4 (v6 — fase HIDUP diagram): titik tracer emas mengorbit keliling
// diagram (perimeter persegi viewBox, siklus 60f) setelah draw-in
// selesai — diagram tidak pernah diam total.
function LineDiagram({
  kind,
  size = 150,
  start,
  dark = false,
}: {
  kind: DiagramKind;
  size?: number;
  start: number;
  dark?: boolean;
}) {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [start + 8, start + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.power2Out,
  });
  const breathe = 0.6 + 0.2 * ((Math.sin(frame / 12) + 1) / 2);
  const stroke = dark ? "#231400" : "#FFFFFF";
  const g = {
    fill: "none",
    stroke,
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    pathLength: 1,
    strokeDasharray: draw < 1 ? 1 : undefined,
    strokeDashoffset: 1 - draw,
  };
  // tracer: orbit persegi (8,8)-(112,112), perimeter 416, siklus 60f
  const tPhase = (((frame - start - 28) % 60) + 60) % 60 / 60;
  const dist = tPhase * 416;
  let tx = 8;
  let ty = 8;
  if (dist < 104) {
    tx = 8 + dist;
    ty = 8;
  } else if (dist < 208) {
    tx = 112;
    ty = 8 + (dist - 104);
  } else if (dist < 312) {
    tx = 112 - (dist - 208);
    ty = 112;
  } else {
    tx = 8;
    ty = 112 - (dist - 312);
  }
  const tracerOp = interpolate(frame, [start + 28, start + 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 120 120" style={{ flexShrink: 0, opacity: breathe }}>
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
      {/* titik tracer emas mengorbit diagram (M4) */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        style={{ position: "absolute", inset: 0, opacity: tracerOp }}
      >
        <circle cx={tx} cy={ty} r={7} fill="rgba(255,209,102,0.35)" />
        <circle cx={tx} cy={ty} r={4} fill="#FFD166" />
      </svg>
    </div>
  );
}

// Garis progres ala figure teknis: garis cream tipis yang "digambar"
// dari kiri ke kanan sepanjang beat (dari start+30 sampai end-10),
// dengan titik emas menyala di ujungnya. Ini elemen HIDUP utama di
// area tengah: satu-satunya gerakan kontinu yang terlihat di setiap
// frame tanpa menggerakkan kamera atau latar — sesuai gaya blueprint
// (garis teknis yang sedang digambar), dan menjaga metrik near_static
// tetap rendah di tengah beat yang panjang (narasi 52 detik memaksa
// beat 7–12 detik, jauh lebih panjang dari beat 2–3 detik referensi).
function BeatRule({ start, end }: { start: number; end: number }) {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [start + 30, end - 10], [0, 952], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [start + 30, start + 42, end - 22, end - 10], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "relative", width: 952, height: 14, marginTop: 18, opacity: op }}>
      <div style={{ position: "absolute", left: 0, top: 5, width: 952, height: 3, background: "rgba(239,227,176,0.25)", borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 0, top: 5, width: w, height: 3, background: "#EFE3B0", borderRadius: 2 }} />
      <div
        style={{
          position: "absolute",
          left: Math.max(0, w - 6),
          top: 0,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "#FFD166",
          boxShadow: "0 0 12px rgba(255,209,102,0.9)",
        }}
      />
    </div>
  );
}

// Anotasi kecil cream di bawah diagram, ala figure teknis.
function DiagramNote({ text, start }: { text: string; start: number }) {
  return (
    <Pop start={start} delay={24}>
      <div style={{ textAlign: "center", color: "#EFE3B0", fontSize: 24, fontWeight: 800, letterSpacing: 4, marginTop: 10 }}>
        {text}
      </div>
    </Pop>
  );
}

// Kartu checklist putih ala figure teknis referensi (bukan kartu HP besar).
// M5 (v6 — fase HIDUP kartu): sheen sweep diagonal (gradien putih/emas
// sangat samar) melintasi kartu tiap ~120 frame — kartu tidak pernah
// diam total di tengah beat yang panjang.
function StepCard({ children, start }: { children: React.ReactNode; start: number }) {
  const frame = useCurrentFrame();
  const sheenPhase = (((frame - start - 40) % 120) + 120) % 120 / 120;
  const sheenX = -300 + sheenPhase * (952 + 600);
  return (
    <Pop start={start} delay={30}>
      <div
        style={{
          width: 952,
          background: "#FFFFFF",
          borderRadius: 28,
          padding: "30px 36px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            bottom: -40,
            left: sheenX,
            width: 160,
            background: "linear-gradient(105deg, transparent, rgba(255,209,102,0.14), transparent)",
            transform: "skewX(-12deg)",
            pointerEvents: "none",
          }}
        />
        {children}
      </div>
    </Pop>
  );
}

function CardRow({ children, delay, start }: { children: React.ReactNode; delay: number; start: number }) {
  return (
    <Pop start={start} delay={delay}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 0" }}>{children}</div>
    </Pop>
  );
}

function CheckTick() {
  return (
    <span
      style={{
        flexShrink: 0,
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: "#1A9E54",
        color: "#fff",
        fontSize: 28,
        fontWeight: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      ✓
    </span>
  );
}

// Speech bubble putih (teks hitam kecil) di dekat kepala karakter.
// Posisi absolute langsung di frame (left 400, top 1330 — di kanan kepala
// karakter yang berlabuh di kiri bawah). Fade-in pakai opacity SAJA:
// JANGAN dibungkus Pop — transform di Pop membuat Pop jadi containing
// block sehingga bubble absolute jatuh di luar layar.
// M8 (v6 — fase HIDUP bubble): masuk dengan back.out(1.7), lalu breathe
// scale ±1.5% (sin/40) supaya bubble tidak diam total.
function SpeechBubble({ text, start, delay = 0, right = false }: { text: string; start: number; delay?: number; right?: boolean }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start + delay, start + delay + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: backOut17,
  });
  const breathe = 1 + 0.015 * Math.sin(frame / 40);
  return (
    <div
      style={{
        position: "absolute",
        left: right ? undefined : 400,
        right: right ? 400 : undefined,
        top: 1330,
        maxWidth: 380,
        background: "#FFFFFF",
        border: "3px solid #16205C",
        borderRadius: 24,
        padding: "18px 26px",
        boxShadow: "0 14px 40px rgba(0,0,0,0.45)",
        opacity: p,
        transform: `scale(${(p * breathe).toFixed(4)})`,
        transformOrigin: right ? "right bottom" : "left bottom",
      }}
    >
      <div style={{ color: "#111114", fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>{text}</div>
      <div
        style={{
          position: "absolute",
          left: right ? undefined : 36,
          right: right ? 36 : undefined,
          bottom: -12,
          width: 22,
          height: 22,
          background: "#FFFFFF",
          borderRight: "3px solid #16205C",
          borderBottom: "3px solid #16205C",
          transform: "rotate(45deg)",
        }}
      />
    </div>
  );
}

// Karakter berlabuh di sepertiga bawah, kiri. Tinggi tampil 784px
// (M6, v6 — dulu 620px) supaya swap mulut terlihat jelas (v5: mulut
// sub-pixel di skala kecil). Karakter Wildan 2D tetap di lower third.
function Narrator({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: "absolute", left: 64, bottom: 0, height: 784, display: "flex", alignItems: "flex-end" }}>
      {children}
    </div>
  );
}

const CHAR_SIZE = 784 / 1400; // 0.56

// Huruf kode referral: pop satu-satu (EZ.amOut, stagger 9 frame) + glow
// berdenyut halus. Tanpa spring — sesuai tempo referensi yang tegas.
function CodeLetters({
  code,
  start,
  delayBase,
  fontSize,
  colorA,
  colorB,
}: {
  code: string;
  start: number;
  delayBase: number;
  fontSize: number;
  colorA: string;
  colorB: string;
}) {
  const frame = useCurrentFrame();
  const glow = 0.6 + 0.4 * ((Math.sin(frame / 12) + 1) / 2);
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {code.split("").map((ch, i) => {
        const p = interpolate(frame, [start + delayBase + i * 9, start + delayBase + i * 9 + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: backOut17,
        });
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
              opacity: p,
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

// ---------------------------------------------------------------------------
// FIG.01 — Hook (0–210): badan utuh CROSSED saja (lengan disilangkan).
// Rewatch penuh: pembuka Wildan ~0-3 detik TANPA karakter (grid kosong),
// jadi crossed masuk di frame 90. Headline "SUSAH DAFTAR / MUSE AI?"
// + stamp WAITING LIST + pill solusi.
// ---------------------------------------------------------------------------
function Beat1() {
  const frame = useCurrentFrame();
  const start = 0;
  const stampP = interpolate(frame, [60, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: backOut17,
  });
  const stampScale = interpolate(stampP, [0, 0.6, 1], [2.2, 0.92, 1]);
  const ringScale = interpolate(frame, [60, 90], [1, 1.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.amOut,
  });
  const ringOp = interpolate(frame, [60, 90], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 01 — SUSAH DAFTAR?" />
      <Headline lines={[["SUSAH", "DAFTAR"], ["MUSE", "AI?"]]} start={start} fontSize={96} />
      <div style={{ marginTop: 16 }}>
        <LineDiagram kind="browser" size={130} start={start} />
      </div>
      <BeatRule start={start} end={210} />
      <div style={{ position: "relative", marginTop: 26 }}>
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
            opacity: stampP,
            boxShadow: "0 14px 40px rgba(255,59,92,0.5)",
          }}
        >
          ⛔ WAITING LIST?
        </div>
      </div>
      <Pop start={start} delay={110}>
        <div
          style={{
            marginTop: 36,
            background: "#FFD166",
            color: "#231400",
            fontSize: 56,
            fontWeight: 900,
            padding: "26px 46px",
            borderRadius: 999,
            boxShadow: "0 16px 50px rgba(255,209,102,0.5)",
          }}
        >
          Tenang, ada triknya!
        </div>
      </Pop>
      <Pop start={start} delay={130}>
        <div style={{ color: "#fff", fontSize: 48, fontWeight: 700, marginTop: 30, opacity: 0.95 }}>Simpel, tanpa VPN ✨</div>
      </Pop>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={90} exitAt={210} />
      </Narrator>
      <SpeechBubble text="Tenang, ada triknya!" start={start} delay={110} />
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.02 — Buka Shifter + Singapore (210–450). v8 perbaikan: badan utuh
// CROSSED (rewatch penuh: HOST hanya di 2 kartu terakhir, bukan di sini).
// ---------------------------------------------------------------------------
function Beat2() {
  const start = 210;
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 02 — BUKA SHIFTER" />
      <Headline lines={[["BUKA", "SHIFTER.IO"], ["PILIH", "SINGAPORE"]]} start={start} fontSize={88} />
      <div style={{ marginTop: 16 }}>
        <LineDiagram kind="browser" size={150} start={start} />
      </div>
      <DiagramNote text="SHIFTER.IO / WEB-PROXY" start={start} />
      <BeatRule start={start} end={450} />
      <div style={{ marginTop: 24 }}>
        <StepCard start={start}>
          <CardRow start={start} delay={40}>
            <CheckTick />
            <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>buka shifter.io/web-proxy</span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 1, 12)}>
            <CheckTick />
            <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>ketik muse.ai</span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 2, 12)}>
            <CheckTick />
            <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>
              pilih <b>Singapore</b> 🇸🇬 — biar lepas waiting list
            </span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 3, 12)}>
            <div
              style={{
                flex: 1,
                background: "#1D4ED8",
                color: "#fff",
                textAlign: "center",
                fontSize: 50,
                fontWeight: 900,
                padding: "24px",
                borderRadius: 20,
              }}
            >
              Browse →
            </div>
          </CardRow>
        </StepCard>
      </div>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={start} exitAt={450} />
      </Narrator>
      <SpeechBubble text="Pilih Singapore!" start={start} delay={90} />
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.03 — Email / nama / tanggal lahir (450–660). v8 perbaikan: badan
// utuh CROSSED (rewatch penuh: HOST hanya di 2 kartu terakhir).
// ---------------------------------------------------------------------------
function Beat3() {
  const start = 450;
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 03 — ISI EMAIL" />
      <Headline lines={[["MASUKKAN", "EMAIL"], ["KLIK", "CONTINUE"]]} start={start} fontSize={88} />
      <div style={{ marginTop: 16 }}>
        <LineDiagram kind="envelope" size={150} start={start} />
      </div>
      <DiagramNote text="DAFTAR PAKAI EMAIL" start={start} />
      <BeatRule start={start} end={660} />
      <div style={{ marginTop: 24 }}>
        <StepCard start={start}>
          <CardRow start={start} delay={40}>
            <span style={{ flex: 1, border: "3px solid #16205C", borderRadius: 20, padding: "24px 28px", fontSize: 44, color: "#888" }}>
              ✉️ email kamu
            </span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 1, 12)}>
            <div style={{ flex: 1, background: "#1D4ED8", color: "#fff", textAlign: "center", fontSize: 48, fontWeight: 900, padding: "24px", borderRadius: 20 }}>
              Continue →
            </div>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 2, 12)}>
            <span style={{ flex: 1, border: "3px solid #16205C", borderRadius: 20, padding: "24px 28px", fontSize: 44, color: "#888" }}>Nama</span>
            <span style={{ flex: 1, border: "3px solid #16205C", borderRadius: 20, padding: "24px 28px", fontSize: 44, color: "#888" }}>Tanggal lahir</span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 3, 12)}>
            <div style={{ flex: 1, background: "#1D4ED8", color: "#fff", textAlign: "center", fontSize: 48, fontWeight: 900, padding: "24px", borderRadius: 20 }}>
              Continue lagi →
            </div>
          </CardRow>
        </StepCard>
      </div>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={start} exitAt={660} />
      </Narrator>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.04 — Auth Error (660–870). Pose: CROSSED saja (rewatch penuh:
// TIDAK ADA shrug/thumbsup di Wildan — karakter tetap lengan
// disilangkan, yang berubah hanya kartu error -> sukses).
// Banner gold "JANGAN CLOSE!" ala
// banner "MASALAH BARU" referensi. Kartu error bergetar pelan + flash
// merah, lalu morph ke hijau sukses (crossfade + scale, EZ.amSym).
// ---------------------------------------------------------------------------
function Beat4() {
  const frame = useCurrentFrame();
  const start = 660;
  const local = frame - start;
  const goBackAt = 105;
  const reliefT = interpolate(local, [goBackAt, goBackAt + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EZ.power3InOut,
  });
  const shakeAmp = interpolate(local, [15, 40, goBackAt], [0, 5, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = local < goBackAt ? Math.sin(local * 1.9) * shakeAmp : 0;
  const flashOp =
    local < goBackAt
      ? 0.1 + 0.08 * Math.sin(local / 4)
      : interpolate(local, [goBackAt, goBackAt + 14], [0.12, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const errOp = interpolate(reliefT, [0, 1], [1, 0]);
  const errScale = interpolate(reliefT, [0, 1], [1, 0.94]);
  const okOp = interpolate(reliefT, [0, 1], [0, 1]);
  // M7: pill sukses masuk dengan elastic.out (osilasi meluruh) — momen lega.
  const okScale = 0.8 + 0.2 * elasticOut(reliefT);
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 04 — AUTH ERROR" />
      {/* Banner gold seperti "MASALAH BARU" di referensi */}
      <Pop start={start} delay={8}>
        <div
          style={{
            background: "#D2AC6B",
            borderRadius: 20,
            padding: "16px 36px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <LineDiagram kind="triangle" size={84} start={start} dark />
          <span style={{ fontFamily: HEADLINE_FONT, fontSize: 84, color: "#231400", letterSpacing: 2 }}>JANGAN CLOSE!</span>
        </div>
      </Pop>
      <BeatRule start={start} end={870} />
      <div style={{ marginTop: 20, width: 952 }}>
        <div style={{ position: "relative", minHeight: 560 }}>
          <div style={{ position: "absolute", inset: -16, background: "#FF3B5C", borderRadius: 36, opacity: flashOp, pointerEvents: "none" }} />
          {/* Kartu error */}
          <div style={{ opacity: errOp, transform: `translateX(${shakeX}px) scale(${errScale})` }}>
            <div style={{ background: "#FFE3E8", border: "4px solid #FF3B5C", borderRadius: 28, padding: 40, textAlign: "center" }}>
              <div style={{ fontSize: 96 }}>😲</div>
              <div style={{ color: "#C81E3A", fontSize: 60, fontWeight: 900, marginTop: 6 }}>Auth Error</div>
              <div style={{ color: "#7A1020", fontSize: 40, marginTop: 12, lineHeight: 1.4 }}>Jangan panik, jangan close!</div>
            </div>
            <div
              style={{
                background: "#1D4ED8",
                color: "#fff",
                textAlign: "center",
                fontSize: 50,
                fontWeight: 900,
                padding: "26px",
                borderRadius: 20,
                marginTop: 26,
              }}
            >
              ← Go Back
            </div>
          </div>
          {/* Kartu sukses (morph masuk) */}
          {local > goBackAt && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: okOp,
                transform: `scale(${okScale})`,
              }}
            >
              {/* M5b (v6): pill sukses TIDAK boleh diam — sheen sweep tiap
                  60f + glow pulse, karena di fase lega (f779-858) tidak
                  ada headline/diagram/kartu lain yang bergerak di tengah.
                  QA probe 2 menemukan 18 frame statis di sini (f783-798)
                  sebelum perbaikan ini. */}
              <div
                style={{
                  background: "#1A9E54",
                  color: "#fff",
                  fontSize: 56,
                  fontWeight: 900,
                  padding: "26px 48px",
                  borderRadius: 999,
                  boxShadow: `0 16px 40px rgba(26,158,84,${0.35 + 0.15 * ((Math.sin(local / 12) + 1) / 2)})`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -20,
                    bottom: -20,
                    left: -200 + ((((local - goBackAt) % 60) + 60) % 60) / 60 * 900,
                    width: 120,
                    background: "linear-gradient(105deg, transparent, rgba(255,255,255,0.35), transparent)",
                    transform: "skewX(-12deg)",
                    pointerEvents: "none",
                  }}
                />
                ✓ Berhasil masuk!
              </div>
            </div>
          )}
        </div>
      </div>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={start} exitAt={870} />
      </Narrator>
      {local > goBackAt && <SpeechBubble text="Jangan panik!" start={start + goBackAt} delay={4} />}
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.05 — Login lagi (870–1020). v8 perbaikan: badan utuh CROSSED
// (rewatch penuh: HOST hanya di 2 kartu terakhir).
// ---------------------------------------------------------------------------
function Beat5() {
  const start = 870;
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 05 — LOGIN LAGI" />
      <Headline lines={[["LOGIN", "LAGI"], ["DI", "LUAR", "SHIFTER"]]} start={start} fontSize={88} />
      <div style={{ marginTop: 16 }}>
        <LineDiagram kind="check" size={150} start={start} />
      </div>
      <DiagramNote text="SELESAI — AKUN JADI" start={start} />
      <BeatRule start={start} end={1020} />
      <div style={{ marginTop: 24 }}>
        <StepCard start={start}>
          <CardRow start={start} delay={40}>
            <CheckTick />
            <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>Login ulang di aplikasi Muse</span>
          </CardRow>
          <CardRow start={start} delay={overlapStart(40, 1, 12)}>
            <CheckTick />
            {/* M10 (v6): dulu baris ini wrap 2 baris tidak sengaja
                (fontSize 42, teks kepanjangan). Sekarang 2 baris
                SENGAJA, rapi: baris 1 netral, baris 2 penekanan pink. */}
            <span style={{ color: "#16205C", fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>
              buka aplikasi / web Muse
              <br />
              <b style={{ color: "#FF5CA8" }}>di luar Shifter.io</b>
            </span>
          </CardRow>
        </StepCard>
      </div>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={start} exitAt={1020} />
      </Narrator>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.06 — Redeem L3LAXJ (1020–1200). v8 perbaikan: format HOST
// kepala-saja — ini kartu padat pertama dari 2 kartu terakhir
// (setara segmen 8 Wildan, kartu SLS/ALKOHOL). Kartu kode jadi bintang.
// ---------------------------------------------------------------------------
function Beat6() {
  const start = 1020;
  const code = "L3LAXJ";
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 06 — REDEEM L3LAXJ" />
      <Headline lines={[["KLAIM", "BONUSMU"]]} start={start} fontSize={104} />
      <div style={{ marginTop: 16 }}>
        <LineDiagram kind="checklist" size={150} start={start} />
      </div>
      <DiagramNote text="REDEEM CODE" start={start} />
      <BeatRule start={start} end={1200} />
      <div style={{ marginTop: 24 }}>
        <Pop start={start} delay={30}>
          <div style={{ width: 952, background: "#16205C", borderRadius: 28, padding: "32px 36px", boxShadow: "0 24px 60px rgba(0,0,0,0.45)", boxSizing: "border-box", textAlign: "center" }}>
            <Pop start={start} delay={40}>
              <div style={{ color: "#fff", fontSize: 44, fontWeight: 800, lineHeight: 1.5 }}>
                ⚙️ Settings → <b>General</b> → <b style={{ color: "#FF5CA8" }}>Redeem Code</b>
              </div>
            </Pop>
            <div style={{ marginTop: 18 }}>
              <CodeLetters code={code} start={start} delayBase={56} fontSize={110} colorA="#FFD166" colorB="#4DD8FF" />
            </div>
            <Pop start={start} delay={110}>
              <div style={{ background: "#FF5CA8", color: "#fff", fontSize: 46, fontWeight: 900, padding: "22px", borderRadius: 20, marginTop: 24 }}>Klaim Bonus ✓</div>
            </Pop>
          </div>
        </Pop>
      </div>
      <HostBox enter={start} exitAt={1200} />
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------------
// FIG.07 — UC Browser + CTA (1200–1560). Sub-beat A kartu cadangan ->
// HOST (kartu padat kedua dari 2 kartu terakhir, setara segmen 9
// Wildan, kartu kesimpulan); sub-beat B penutup -> badan utuh CROSSED.
// Sub-beat A (1200–1380): fallback UC Browser. Sub-beat B (1380–1560):
// hard cut ke CTA + kode besar. Narasi: "Kalau cara ini gagal, coba UC
// Browser... Yuk, daftar sekarang!"
// ---------------------------------------------------------------------------
function Beat7() {
  const frame = useCurrentFrame();
  const start = 1200;
  const local = frame - start;
  const code = "L3LAXJ";
  if (local < 180) {
    return (
      <BeatExit end={1380}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
          <FigLabel text="FIG. 07 — UC BROWSER" />
        <Headline lines={[["GAGAL?", "COBA"], ["UC", "BROWSER"]]} start={start} fontSize={96} />
        <div style={{ marginTop: 16 }}>
          <LineDiagram kind="browser" size={150} start={start} />
        </div>
        <DiagramNote text="CARA CADANGAN" start={start} />
        <BeatRule start={start} end={1380} />
        <div style={{ marginTop: 24 }}>
          <StepCard start={start}>
            <CardRow start={start} delay={40}>
              <CheckTick />
              <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>buka UC Browser</span>
            </CardRow>
            <CardRow start={start} delay={overlapStart(40, 1, 12)}>
              <CheckTick />
              <span style={{ color: "#16205C", fontSize: 46, fontWeight: 800 }}>
                langsung buka <b>muse.ai</b> 📱
              </span>
            </CardRow>
            <CardRow start={start} delay={overlapStart(40, 2, 12)}>
              <CheckTick />
              <span style={{ color: "#16205C", fontSize: 42, fontWeight: 700, lineHeight: 1.4 }}>daftar seperti biasa, tanpa trik</span>
            </CardRow>
          </StepCard>
        </div>
        {/* v8 M14 (perbaikan): sub-beat A kartu cadangan -> format HOST. */}
        <HostBox enter={start} exitAt={1380} />
        </AbsoluteFill>
      </BeatExit>
    );
  }
  const subStart = start + 180;
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "150px 64px 0" }}>
      <FigLabel text="FIG. 07 — UC BROWSER" />
      <Headline lines={[["YUK,", "DAFTAR"], ["SEKARANG!"]]} start={subStart} fontSize={96} />
      <BeatRule start={subStart} end={1560} />
      <Pop start={subStart} delay={30}>
        <div
          style={{
            background: "#FFD166",
            borderRadius: 40,
            padding: "36px 28px",
            marginTop: 30,
            boxShadow: "0 24px 80px rgba(255,209,102,0.5)",
            display: "flex",
            justifyContent: "center",
            width: 952,
            boxSizing: "border-box",
          }}
        >
          <CodeLetters code={code} start={subStart} delayBase={34} fontSize={140} colorA="#231400" colorB="#231400" />
        </div>
      </Pop>
      <Pop start={subStart} delay={90}>
        <div style={{ color: "#4DD8FF", fontSize: 58, fontWeight: 900, marginTop: 36 }}>Yuk, daftar sekarang!</div>
      </Pop>
      <Pop start={subStart} delay={110}>
        <div style={{ color: "#fff", fontSize: 42, fontWeight: 700, marginTop: 20, opacity: 0.9 }}>muse.ai • Muse from Meta</div>
      </Pop>
      <Narrator>
        <MasCharacter size={CHAR_SIZE} enter={subStart} exitAt={1560} />
      </Narrator>
      <SpeechBubble text="Yuk, daftar sekarang!" start={subStart} delay={40} />
    </AbsoluteFill>
  );
}

export const TutorialMuse: React.FC = () => {
  const frame = useCurrentFrame();
  // Tunggu font Anton termuat SEBELUM render pertama: Row mengukur lebar
  // kata via canvas — kalau Anton belum termuat, pengukurannya memakai
  // fallback Arial (lebih lebar) sehingga headline bergeser ke kiri.
  // Polanya dua tahap: (1) muat font, (2) set state supaya React render
  // ULANG dan Row ukur ulang dengan Anton, baru (3) continueRender.
  // Timeout 3 detik supaya render tidak gantung bila font gagal dimuat.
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

  // TIDAK ADA wrapper kamera di v5 — frame STATIS total (referensi).
  // Beat dipilih dengan hard cut berdasarkan frame (bukan Trans/whip).
  return (
    <AbsoluteFill style={{ background: "#0A1E3A", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <style>{`@font-face{font-family:'Anton';src:url(${staticFile("fonts/Anton-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal;font-display:swap;}`}</style>
      <GridBackground />
      <Audio src={staticFile("voiceover.mp3")} />
      {/* M2: tiap beat dibungkus BeatExit — 12 frame terakhir blur-out
          + naik + fade (whip), bukan hard cut mentah seperti v5. */}
      {frame < 210 && (
        <BeatExit end={210}>
          <Beat1 />
        </BeatExit>
      )}
      {frame >= 210 && frame < 450 && (
        <BeatExit end={450}>
          <Beat2 />
        </BeatExit>
      )}
      {frame >= 450 && frame < 660 && (
        <BeatExit end={660}>
          <Beat3 />
        </BeatExit>
      )}
      {frame >= 660 && frame < 870 && (
        <BeatExit end={870}>
          <Beat4 />
        </BeatExit>
      )}
      {frame >= 870 && frame < 1020 && (
        <BeatExit end={1020}>
          <Beat5 />
        </BeatExit>
      )}
      {frame >= 1020 && frame < 1200 && (
        <BeatExit end={1200}>
          <Beat6 />
        </BeatExit>
      )}
      {frame >= 1200 && (
        <BeatExit end={1560}>
          <Beat7 />
        </BeatExit>
      )}
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition id="TutorialMuse" component={TutorialMuse} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  );
};
