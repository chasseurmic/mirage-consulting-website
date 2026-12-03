// Logo proposals for Mirage Consulting. Pure SVG, no client JS.
// Each mark is drawn on a 64×64 grid and inherits `currentColor` unless a palette is given.

import type { SVGProps } from "react";

export type LogoVariant = "reflection" | "horizon" | "portal" | "voxel" | "shimmer";

type MarkProps = SVGProps<SVGSVGElement> & { title?: string };

/* A — Riflesso: an M drawn as two dunes, reflected into a heat-haze mirage. */
export function ReflectionMark({ title = "Mirage Consulting", ...props }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" role="img" aria-label={title} {...props}>
      <path d="M4 36 18.6 13.4c.7-1.1 2.1-1.1 2.8 0L32 29.2l10.6-15.8c.7-1.1 2.1-1.1 2.8 0L60 36Z" fill="currentColor" />
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M8.2 40.6h50.6" strokeWidth="3" />
        <path d="M9 45.4h19.4M32.6 45.4H52" strokeWidth="2.5" />
        <path d="M15.4 50h11.4M39.8 50h11.4" strokeWidth="2" opacity=".85" />
        <path d="M17.2 54h4.7M41.1 54h4.7" strokeWidth="1.5" opacity=".7" />
      </g>
    </svg>
  );
}

/* B — Orizzonte: a sun on the horizon and its shimmering reflection. */
export function HorizonMark({ title = "Mirage Consulting", ...props }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" role="img" aria-label={title} {...props}>
      <path d="M13 31a19 19 0 0 1 38 0Z" fill="currentColor" />
      <rect x="15.6" y="34.4" width="37" height="3.8" rx="1.9" fill="currentColor" />
      <rect x="14.2" y="41.2" width="31.6" height="3" rx="1.5" fill="currentColor" opacity=".85" />
      <rect x="25.6" y="47.3" width="16.6" height="2.2" rx="1.1" fill="currentColor" opacity=".7" />
      <rect x="29.4" y="52.4" width="6.4" height="1.5" rx=".75" fill="currentColor" opacity=".55" />
    </svg>
  );
}

/* C — Portale: an oasis arch framing a setting sun; a gateway to new worlds. */
export function PortalMark({ title = "Mirage Consulting", ...props }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" role="img" aria-label={title} {...props}>
      <path d="M14.5 58V29.5a17.5 17.5 0 0 1 35 0V58" stroke="currentColor" strokeWidth="3.6" />
      <path d="M23.5 40.5a8.5 8.5 0 0 1 17 0Z" fill="currentColor" />
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M22.6 45.2h17.2" strokeWidth="2.5" />
        <path d="M25.6 49.6h11.6" strokeWidth="2" opacity=".85" />
        <path d="M28.6 53.8h6" strokeWidth="1.6" opacity=".7" />
      </g>
      <path d="M7 58h50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/* D — Voxel: a pixel M extruded into cubes — 3D worlds and game mechanics. */
// 5×5 pixel M, [column, row from the bottom].
const VOXELS: [number, number][] = [
  [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 3],
  [2, 2],
  [3, 3],
  [4, 0], [4, 1], [4, 2], [4, 3], [4, 4],
];

function voxelFaces() {
  const s = 10; // cube edge
  const d = 4.4; // extrusion offset (up and to the right)
  const has = new Set(VOXELS.map(([x, z]) => `${x},${z}`));
  const pts = (...p: number[][]) => p.map((q) => `${q[0].toFixed(2)},${q[1].toFixed(2)}`).join(" ");
  const sides: { kind: "top" | "right"; points: string }[] = [];
  const fronts: string[] = [];
  for (const [x, z] of VOXELS) {
    const l = x * s;
    const t = (4 - z) * s;
    // Only faces not hidden by a neighbour; front faces are drawn last so they sit on top.
    if (!has.has(`${x},${z + 1}`)) sides.push({ kind: "top", points: pts([l, t], [l + s, t], [l + s + d, t - d], [l + d, t - d]) });
    if (!has.has(`${x + 1},${z}`)) sides.push({ kind: "right", points: pts([l + s, t], [l + s + d, t - d], [l + s + d, t + s - d], [l + s, t + s]) });
    fronts.push(pts([l, t], [l + s, t], [l + s, t + s], [l, t + s]));
  }
  const w = 5 * s + d;
  const h = 5 * s + d;
  const size = Math.max(w, h) + 8;
  const vb = `${(-(size - w) / 2).toFixed(2)} ${(-d - (size - h) / 2).toFixed(2)} ${size.toFixed(2)} ${size.toFixed(2)}`;
  return { sides, fronts, vb };
}
const VOX = voxelFaces();

export function VoxelMark({
  title = "Mirage Consulting",
  palette,
  ...props
}: MarkProps & { palette?: { top: string; left: string; right: string } }) {
  return (
    <svg viewBox={VOX.vb} role="img" aria-label={title} {...props}>
      <g strokeLinejoin="round">
        {VOX.sides.map((f, i) => (
          <polygon
            key={i}
            points={f.points}
            fill={(f.kind === "top" ? palette?.top : palette?.right) ?? "currentColor"}
            opacity={palette ? 1 : f.kind === "top" ? 0.75 : 0.5}
          />
        ))}
      </g>
      <g>
        {VOX.fronts.map((p, i) => (
          <polygon key={i} points={p} fill={palette?.left ?? "currentColor"} stroke={palette?.left ?? "currentColor"} strokeWidth=".3" />
        ))}
      </g>
    </svg>
  );
}

/* E — Shimmer: a pure wordmark whose letters dissolve into heat haze at the base. */
export function ShimmerWordmark({ title = "Mirage Consulting", ...props }: MarkProps) {
  const id = "shimmer-wm";
  const text = (
    <text
      x="0"
      y="56"
      fontSize="64"
      textLength="316"
      lengthAdjust="spacingAndGlyphs"
      style={{ fontFamily: "var(--font-archivo)", fontStretch: "125%", fontVariationSettings: '"wdth" 125', fontWeight: 800 }}
      fill="currentColor"
    >
      MIRAGE
    </text>
  );
  const bands: [number, number, number][] = [
    [39.4, 44.6, 3],
    [45.4, 50.2, -3.2],
    [51, 56.2, 1.6],
  ];
  return (
    <svg viewBox="-4 0 328 62" role="img" aria-label={title} {...props}>
      <defs>
        <clipPath id={`${id}-top`}><rect x="-10" y="0" width="340" height="38.6" /></clipPath>
        {bands.map(([y0, y1], i) => (
          <clipPath key={i} id={`${id}-b${i}`}><rect x="-10" y={y0} width="340" height={y1 - y0} /></clipPath>
        ))}
      </defs>
      <g clipPath={`url(#${id}-top)`}>{text}</g>
      {bands.map(([, , dx], i) => (
        <g key={i} clipPath={`url(#${id}-b${i})`} transform={`translate(${dx} 0)`} opacity={1 - i * 0.12}>
          {text}
        </g>
      ))}
    </svg>
  );
}

export const logoConcepts: {
  id: LogoVariant;
  letter: string;
  name: string;
  idea: string;
  why: string[];
  watch: string;
}[] = [
  {
    id: "reflection",
    letter: "A",
    name: "Riflesso",
    idea: "Una M disegnata come due dune, che si riflette sotto l'orizzonte in linee tremolanti: il miraggio letterale. La parte solida è ciò che costruiamo, il riflesso è la visione da cui partiamo.",
    why: ["Monogramma forte e leggibile anche a 16 px", "Racconta il nome senza bisogno di spiegazioni", "Lega deserto/UAE e tecnologia senza cliché"],
    watch: "Le linee del riflesso vanno semplificate sotto i 20 px (versione favicon dedicata).",
  },
  {
    id: "horizon",
    letter: "B",
    name: "Orizzonte",
    idea: "Il sole che tramonta sull'orizzonte e il suo riflesso che si spezza nel calore. Iconico, caldo, immediato: la luce che diventa visione.",
    why: ["Silhouette semplicissima, funziona ovunque", "Si anima bene (le barre possono 'tremare')", "Colore ember molto riconoscibile"],
    watch: "Il motivo 'sole a strisce' è diffuso: serve coerenza tipografica per distinguersi.",
  },
  {
    id: "portal",
    letter: "C",
    name: "Portale",
    idea: "Un arco d'oasi (architettura del Golfo) che inquadra un sole e il suo miraggio: una porta verso nuovi mondi digitali, 3D e virtuali.",
    why: ["Elegante e 'premium', parla al mercato del Golfo", "Il concetto di portale è perfetto per 3D/XR", "Ottimo come icona di app"],
    watch: "Più illustrativo: richiede spazio, meno incisivo in dimensioni minime.",
  },
  {
    id: "voxel",
    letter: "D",
    name: "Voxel",
    idea: "Una M in pixel estrusa in cubi 3D: mattoncini, mondi 3D, videogiochi. Dichiara subito la specializzazione in 3D e gamification.",
    why: ["Il più distintivo nel panorama della consulenza IT", "Si presta a animazioni (cubi che si assemblano)", "Giocoso ma tecnico"],
    watch: "Meno 'corporate': per clienti molto istituzionali può sembrare troppo ludico.",
  },
  {
    id: "shimmer",
    letter: "E",
    name: "Shimmer",
    idea: "Solo logotipo: MIRAGE in un grottesco espanso, con la base delle lettere che si scompone in strisce come l'aria calda sull'asfalto.",
    why: ["Massima pulizia, nessun simbolo da spiegare", "Molto efficace in grande (header, insegne, slide)", "Facile da animare in hover"],
    watch: "Serve comunque un monogramma per favicon e social (si può usare la M del concept A).",
  },
];
