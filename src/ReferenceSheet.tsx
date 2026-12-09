import { Composition } from "remotion";
import { MasCharacter, MasHead } from "./Character";

// Reference sheet karakter Wildan (v7 — samping/3-4) — dipakai untuk
// verifikasi visual sebelum render episode (sesuai skill
// persistent_character_video). Background terang polos ala Tinton.
// Komposisi ini HANYA alat bantu; workflow GitHub hanya me-render TutorialMuse.
export const CharacterSheet: React.FC = () => {
  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: "#EFEFEA",
        backgroundImage: "radial-gradient(rgba(0,0,0,0.10) 2.5px, transparent 2.5px)",
        backgroundSize: "44px 44px",
        fontFamily: "Arial, Helvetica, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "70px 60px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontSize: 64, fontWeight: 900, color: "#111111", letterSpacing: 1 }}>
        KARAKTER v7 — WILDAN SAMPING
      </div>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#E86A1C", marginTop: 14 }}>
        ala Wildan • hoodie biru • mata kiri lebar, kanan setengah terpejam
      </div>

      <div style={{ display: "flex", gap: 30, marginTop: 60 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <MasCharacter mood="happy" pose="stand" size={0.4} enter={0} />
          <div style={{ fontSize: 30, fontWeight: 900, color: "#111111", marginTop: 24 }}>
            BERDIRI — SENYUM
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <MasCharacter mood="happy" pose="wave" size={0.4} enter={0} />
          <div style={{ fontSize: 30, fontWeight: 900, color: "#111111", marginTop: 24 }}>
            LAMBAIAN — &quot;HAI&quot;
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <MasCharacter mood="shock" pose="crossed" size={0.4} enter={0} />
          <div style={{ fontSize: 30, fontWeight: 900, color: "#111111", marginTop: 24 }}>
            SKEPTIS — CROSS
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 70,
          background: "#FFFFFF",
          border: "4px solid #111111",
          borderRadius: 36,
          padding: "36px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <MasHead mood="happy" size={1.15} enter={0} />
        <div style={{ fontSize: 34, fontWeight: 900, color: "#111111", marginTop: 20 }}>
          CLOSE-UP WAJAH
        </div>
      </div>

      <div style={{ fontSize: 30, fontWeight: 700, color: "#555555", marginTop: 60, textAlign: "center", lineHeight: 1.5 }}>
        Rambut spiky hitam • kemeja denim biru • jam tangan kiri
        <br />
        Tanpa kacamata • tanpa beanie • tanpa robot
      </div>
    </div>
  );
};

export const CharacterSheetComposition = () => {
  return (
    <Composition
      id="CharacterSheet"
      component={CharacterSheet}
      durationInFrames={30}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
