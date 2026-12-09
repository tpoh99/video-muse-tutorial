import { Composition } from "remotion";
import { MasCharacter, MasHead } from "./Character";

// Reference sheet karakter Wildan (v10 — MASTER = KEPALA HOST,
// perintah Mas 14:15 WIB "ambil tokohnya dr yg tampilan cm kotak"):
// badan utuh SELALU crossed (lengan disilangkan), kepala-saja HOST
// hanya di 2 kartu terakhir, mulut SINKRON NARASI, kedua mata terbuka
// normal (koreksi Mas 14:15 WIB — jangan merem sebelah). Kepala badan
// utuh = kepala master HOST (MasHead memakai heads/normal.png yang
// sama dengan HostBox), jadi sheet ini menampilkan SATU karakter,
// bukan dua. Komposisi ini HANYA alat bantu; workflow GitHub hanya
// me-render TutorialMuse.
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
        KARAKTER v10 — WILDAN
      </div>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#E86A1C", marginTop: 14 }}>
        crossed saja • HOST 2 kartu terakhir • satu identitas • mulut sinkron narasi
      </div>

      <div style={{ display: "flex", gap: 30, marginTop: 60 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <MasCharacter size={0.4} enter={0} />
          <div style={{ fontSize: 30, fontWeight: 900, color: "#111111", marginTop: 24 }}>
            BADAN UTUH — CROSSED
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <MasCharacter size={0.4} enter={0} />
          <div style={{ fontSize: 30, fontWeight: 900, color: "#111111", marginTop: 24 }}>
            SELALU CROSS — SEMUA BEAT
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
        <MasHead size={1.15} enter={0} />
        <div style={{ fontSize: 34, fontWeight: 900, color: "#111111", marginTop: 20 }}>
          KEPALA HOST — FIG.06 + FIG.07A
        </div>
      </div>

      <div style={{ fontSize: 30, fontWeight: 700, color: "#555555", marginTop: 60, textAlign: "center", lineHeight: 1.5 }}>
        Rambut hitam besar bervolume + highlight abu-abu • alis sangat tebal miring • tanda &quot;muse&quot; di pipi kiri
        <br />
        Earpiece biru • hoodie biru terang • celana abu-abu • kedua mata terbuka normal • mulut sinkron narasi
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
