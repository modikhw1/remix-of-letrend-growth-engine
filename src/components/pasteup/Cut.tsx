import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import tape1 from "@/assets/pasteup/tape-1.png";
import tape2 from "@/assets/pasteup/tape-2.png";
import tape3 from "@/assets/pasteup/tape-3.png";

/** Klippbokens byggstenar: bokstäver på egna papperslappar, tejp, etiketter och knappar. */

export const PU = {
  paper: "#f6f5f1",
  ink: "#16130f",
  yellow: "#ffd21e",
  pink: "#ff9ab5",
  red: "#e23a26",
} as const;

const FACES: CSSProperties[] = [
  { fontFamily: "'Abril Fatface'", fontWeight: 400 },
  { fontFamily: "'Anton'", fontWeight: 400 },
  { fontFamily: "'Playfair Display'", fontWeight: 900, fontStyle: "italic" },
  { fontFamily: "'Courier Prime'", fontWeight: 700 },
  { fontFamily: "'Archivo Black'", fontWeight: 400 },
  { fontFamily: "'Alfa Slab One'", fontWeight: 400 },
];

const onDark = (bg: string) => (bg === PU.ink || bg === PU.red ? "#fff" : PU.ink);

/** Samma tal varje gång för samma plats, så att server och webbläsare ritar likadant. */
const rnd = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};

const NARROW = "IJ-.,!:1";
const WIDE = "MW";

interface LettersProps {
  text: string;
  /** Bokstavshöjd i px. */
  size: number;
  palette?: string[];
  salt?: number;
  /** Texten som läses upp. Utelämnad läses `text`. */
  spoken?: string;
}

/** Varje bokstav på en egen lapp. Texten läses upp från den dolda kopian. */
export const CutLetters = ({ text, size, palette = [PU.paper, PU.pink, PU.yellow], salt = 1, spoken }: LettersProps) => {
  let n = 0;
  return (
    <>
      <span className="sr-only">{spoken ?? text}</span>
      {text.split(" ").map((word, w) => (
        <span key={w} className="pu-word" aria-hidden="true">
          {[...word].map((ch) => {
            const i = n++;
            const bg = palette[(i + Math.floor(rnd(i, salt) * 2)) % palette.length];
            const k = NARROW.includes(ch) ? 0.62 : WIDE.includes(ch) ? 1.22 : 0.92 + rnd(i, salt + 3) * 0.1;
            return (
              <span
                key={i}
                className={`pu-cut pu-e${i % 4}`}
                style={
                  {
                    "--i": i,
                    width: Math.round(size * k),
                    height: Math.round(size * (1.2 + rnd(i, salt + 5) * 0.06)),
                    rotate: `${(rnd(i, salt + 7) * 9 - 4.5).toFixed(1)}deg`,
                    translate: `0 ${Math.round(rnd(i, salt + 9) * 6 - 3)}px`,
                  } as CSSProperties
                }
              >
                <i
                  style={{
                    ...FACES[(i * 5 + Math.floor(rnd(i, salt + 11) * 3)) % FACES.length],
                    backgroundColor: bg,
                    color: onDark(bg),
                    fontSize: Math.round(size * (0.84 + rnd(i, salt + 13) * 0.08)),
                  }}
                >
                  {ch}
                </i>
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
};

const WORD_BG = [PU.red, PU.paper, PU.yellow, PU.ink];
const WORD_FACE = [1, 0, 5, 2];
const WORD_TILT = [-3, 2, -2, 3];

/** Varje ord på en egen lapp. Används i mellanrubrikerna. */
export const CutWords = ({ text, start = 0 }: { text: string; start?: number }) => (
  <>
    {text.split(" ").map((word, w) => {
      const i = w + start;
      const bg = WORD_BG[i % 4];
      return (
        <span key={w} className={`pu-cut pu-e${i % 4}`} style={{ rotate: `${WORD_TILT[i % 4]}deg` }}>
          <i style={{ ...FACES[WORD_FACE[i % 4]], backgroundColor: bg, color: onDark(bg), textTransform: "uppercase" }}>{word}</i>
        </span>
      );
    })}
  </>
);

interface TagProps {
  children: ReactNode;
  bg?: string;
  color?: string;
  size?: number;
  tilt?: number;
  edge?: 0 | 1 | 2 | 3;
  face?: number;
  pad?: string;
}

/** En lös lapp med ett ord eller en siffra. */
export const CutTag = ({ children, bg = PU.ink, color, size = 13, tilt = -3, edge = 0, face = 4, pad = "9px 12px 8px 13px" }: TagProps) => (
  <span className={`pu-cut pu-e${edge}`} style={{ rotate: `${tilt}deg` }}>
    <i style={{ ...FACES[face], padding: pad, backgroundColor: bg, color: color ?? onDark(bg), fontSize: size, letterSpacing: size < 20 ? ".06em" : undefined }}>
      {children}
    </i>
  </span>
);

const TAPES = [tape1, tape2, tape3];

export const Tape = ({ n = 0, style, stick }: { n?: number; style?: CSSProperties; stick?: boolean }) => (
  <img className={`pu-tape${stick ? " pu-stick" : ""}`} src={TAPES[n % 3]} alt="" style={style} />
);

/** Svart flik plus riven pappersremsa, som en bildtext. */
export const Label = ({ chip, text, tilt = -2 }: { chip: string; text: string; tilt?: number }) => (
  <span className="pu-nsh" style={{ rotate: `${tilt}deg` }}>
    <b className="pu-chip">{chip}</b>
    <span className="pu-strip pu-s1">{text}</span>
  </span>
);

const BTN_PAD = { sm: "12px 15px 11px 16px", md: "13px 18px 12px 19px", lg: "19px 24px 17px 26px" };

export const CutButton = ({
  to,
  children,
  size = "md",
  arrow,
  tilt = -2,
}: {
  to: string;
  children: ReactNode;
  size?: keyof typeof BTN_PAD;
  arrow?: boolean;
  tilt?: number;
}) => (
  <Link className="pu-btn" to={to} style={{ rotate: `${tilt}deg` }}>
    <span className="pu-cut pu-e0">
      <i style={{ padding: BTN_PAD[size], backgroundColor: PU.yellow, color: PU.ink, fontSize: size === "lg" ? 16 : 13 }}>
        {children}
        {arrow && (
          <svg aria-hidden="true" viewBox="0 0 24 24" style={{ width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round", marginLeft: 10 }}>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        )}
      </i>
    </span>
  </Link>
);

export const Scissors = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
  </svg>
);

export const Divider = () => (
  <div className="pu-divider" aria-hidden="true">
    <Scissors />
    <span />
  </div>
);
