import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

// ---------------------------------------------------------------------------
// Avatar kucing Mas — 4 loop pendek dari SATU gambar yang sama:
//   public/cat-head.jpg = kepala kucing yang sudah diluruskan
//   (diputar 2,5° biar mata sejajar, menghadap depan).
// JANGAN gambar ulang kucingnya. Semua gerak hanya transform
// (scale / translate / rotate) di atas gambar yang sama.
// ---------------------------------------------------------------------------
// Aturan loop: semua nilai kembali ke nilai awal di frame terakhir,
// supaya MP4 bisa diputar berulang tanpa lompatan.
// Easing mengikuti skill kinetic-mograph (kurva Alight Motion):
//   amSmooth = bezier(0.42, 0, 0.498, 1) — transisi/settle halus
//   amSym    = bezier(0.42, 0, 0.58, 1)  — S-curve seimbang
//   amTail   = bezier(0.42, 0, 0.356, 1) — masuk mantap, ekor panjang
// Gerak pakai useCurrentFrame + interpolate (bukan animasi CSS),
// dan properti CSS scale / translate / rotate (bukan `transform`).
// ---------------------------------------------------------------------------

const FPS = 30;
const DUR = 90; // 3 detik per loop
const SIZE = 720;

const AM_SMOOTH = Easing.bezier(0.42, 0, 0.498, 1);
const AM_SYM = Easing.bezier(0.42, 0, 0.58, 1);

// Gelombang napas 0 -> 1 -> 0 dalam satu loop (mulai & selesai di 0).
const breathe = (frame: number) => (1 - Math.cos((2 * Math.PI * frame) / DUR)) / 2;

// Kedipan: tonjolan sinus 0 -> depth -> 0 di sekitar `center`.
const blinkBump = (frame: number, center: number, width: number, depth: number) => {
  const t = (frame - (center - width / 2)) / width;
  if (t < 0 || t > 1) return 0;
  return depth * Math.sin(Math.PI * t);
};

type HeadProps = {
  rotate: number;
  translateX: number;
  translateY: number;
  scale: number;
  scaleY: number;
};

// Satu-satunya gambar: kepala kucing yang sudah lurus.
const CatHead: React.FC<HeadProps> = ({ rotate, translateX, translateY, scale, scaleY }) => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: "#38B243", justifyContent: "center", alignItems: "center" }}
    >      <div
        style={{
          width: SIZE,
          height: SIZE,
          scale: `${scale} ${scale * scaleY}`,
          translate: `${translateX}px ${translateY}px`,
          rotate: `${rotate}deg`,
        }}
      >
        <Img
          src={staticFile("cat-head.jpg")}
          style={{ width: SIZE, height: SIZE, objectFit: "cover", display: "block" }}
        />
      </div>
    </AbsoluteFill>
  );
};

// 1. IDLE — napas pelan + angguk kecil + satu kedipan pelan di tengah loop.
const CatIdle: React.FC = () => {
  const frame = useCurrentFrame();
  const b = breathe(frame);
  const blink = blinkBump(frame, 45, 12, 0.05);
  return (
    <CatHead
      rotate={0.5 * Math.sin((2 * Math.PI * frame) / DUR)}
      translateX={0}
      translateY={-2.5 * b + 1.5 * blink}
      scale={1 + 0.008 * b}
      scaleY={1 - blink}
    />
  );
};

// 2. KERJA — angguk fokus kecil berirama (2 siklus), kepala tetap tegak.
const CatKerja: React.FC = () => {
  const frame = useCurrentFrame();
  const b = breathe(frame);
  const blink = blinkBump(frame, 25, 10, 0.03) + blinkBump(frame, 70, 10, 0.03);
  return (
    <CatHead
      rotate={0.9 * Math.sin((2 * Math.PI * frame) / DUR + 0.6)}
      translateX={2 * Math.sin((2 * Math.PI * frame) / DUR)}
      translateY={3.5 * Math.sin((2 * Math.PI * frame) / 45) + 1.5 * blink}
      scale={1 + 0.004 * b}
      scaleY={1 - blink}
    />
  );
};

// 3. NGETIK — ketukan kecil naik-turun berirama (6 ketukan per loop),
//    kepala sedikit goyang kiri-kanan seperti lagi mengetik.
const CatNgetik: React.FC = () => {
  const frame = useCurrentFrame();
  const tap = (1 - Math.cos((2 * Math.PI * frame) / 15)) / 2; // 6 ketukan, 0..1..0
  const blink = blinkBump(frame, 60, 10, 0.03);
  return (
    <CatHead
      rotate={0.7 * Math.sin((2 * Math.PI * frame) / 15)}
      translateX={1.5 * Math.sin((2 * Math.PI * frame) / 30)}
      translateY={5 * tap + 1.5 * blink}
      scale={1 + 0.003 * breathe(frame)}
      scaleY={1 - blink}
    />
  );
};

// 4. MIKIR — kepala miring pelan ke kanan, tahan sebentar, kembali lurus.
//    Miringnya 8 derajat, hadap tetap ke depan (bukan menoleh).
const CatMikir: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(
    frame,
    [0, 9, 36, 54, 81, 90],
    [0, 0, 8, 8, 0, 0],
    { easing: AM_SMOOTH, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const leanX = interpolate(frame, [0, 9, 36, 54, 81, 90], [0, 0, 7, 7, 0, 0], {
    easing: AM_SMOOTH,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leanY = interpolate(frame, [0, 9, 36, 54, 81, 90], [0, 0, -4, -4, 0, 0], {
    easing: AM_SMOOTH,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <CatHead rotate={tilt} translateX={leanX} translateY={leanY} scale={1.004} scaleY={1} />;
};

export const CatAvatarCompositions: React.FC = () => {
  return (
    <>
      <Composition
        id="CatIdle"
        component={CatIdle}
        durationInFrames={DUR}
        fps={FPS}
        width={SIZE}
        height={SIZE}
        defaultProps={{}}
      />
      <Composition
        id="CatKerja"
        component={CatKerja}
        durationInFrames={DUR}
        fps={FPS}
        width={SIZE}
        height={SIZE}
        defaultProps={{}}
      />
      <Composition
        id="CatNgetik"
        component={CatNgetik}
        durationInFrames={DUR}
        fps={FPS}
        width={SIZE}
        height={SIZE}
        defaultProps={{}}
      />
      <Composition
        id="CatMikir"
        component={CatMikir}
        durationInFrames={DUR}
        fps={FPS}
        width={SIZE}
        height={SIZE}
        defaultProps={{}}
      />
    </>
  );
};

// Re-ekspor easing kurva mograph untuk dipakai ulang.
export const CatEasings = { AM_SMOOTH, AM_SYM };
