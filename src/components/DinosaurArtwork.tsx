import type { DinosaurId, DinosaurOption } from '../types/print';

export const DINOSAUR_OPTIONS: DinosaurOption[] = [
  {
    id: 't-rex',
    name: 'T-Rex',
    tagline: 'Bold & mighty champion',
  },
  {
    id: 'triceratops',
    name: 'Triceratops',
    tagline: 'Brave & steady helper',
  },
  {
    id: 'brachiosaurus',
    name: 'Brachiosaurus',
    tagline: 'Reaching tall goals',
  },
  {
    id: 'stegosaurus',
    name: 'Stegosaurus',
    tagline: 'Curious & creative star',
  },
];

export const DINOSAUR_ORDER: DinosaurId[] = [
  't-rex',
  'triceratops',
  'brachiosaurus',
  'stegosaurus',
];

export interface DinoVectorColors {
  bodyFill: string;
  bellyFill: string;
  accentFill: string;
  strokeColor: string;
  eyeFill: string;
  eyeHighlight: string;
  groundFill: string | null;
  strokeWidth?: number;
}

interface DinosaurVectorProps {
  dinosaurId: DinosaurId;
  colors: DinoVectorColors;
}

/**
 * Pure flat-vector dinosaur illustrations authored on a 160 x 110 coordinate box
 * (ground baseline at y = 98). Uses only basic SVG primitives and inline attributes
 * for 100% svg2pdf.js fidelity across all print themes.
 */
export function DinosaurVector({ dinosaurId, colors }: DinosaurVectorProps) {
  const sw = colors.strokeWidth ?? 1.8;

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {colors.groundFill ? (
        <ellipse cx={80} cy={99} rx={58} ry={5} fill={colors.groundFill} stroke="none" />
      ) : null}

      {dinosaurId === 't-rex' ? (
        <g>
          {/* Back leg */}
          <path
            d="M 60 72 L 56 93 C 56 96 58 98 62 98 L 71 98 C 73 98 73 95 70 94 L 66 93 L 69 75 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Back tiny arm */}
          <path
            d="M 94 57 L 106 60 C 108 61 107 64 104 63 L 94 61 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          {/* Dorsal ridges along back and neck */}
          <polygon
            points="72,33 65,30 70,39"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          <polygon
            points="67,43 60,41 65,50"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          <polygon
            points="58,54 51,53 56,61"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          {/* Main tail, body, neck, and friendly head */}
          <path
            d="M 16 74 C 28 73 39 67 49 58 C 56 51 64 46 69 37 C 73 29 76 17 91 15 L 122 15 C 134 15 140 22 140 31 C 140 39 133 43 122 43 L 106 43 C 102 43 99 46 99 52 C 100 62 98 73 90 80 C 81 87 67 89 53 86 C 36 83 22 80 16 74 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Belly panel */}
          <path
            d="M 97 51 C 99 61 96 72 88 78 C 82 83 74 85 67 84 C 76 78 83 68 86 55 C 88 50 93 48 97 51 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.8}
          />
          {/* Decorative spots on flank */}
          <circle cx={58} cy={69} r={3.5} fill={colors.accentFill} stroke="none" />
          <circle cx={46} cy={74} r={2.6} fill={colors.accentFill} stroke="none" />
          <circle cx={66} cy={62} r={2.2} fill={colors.accentFill} stroke="none" />
          {/* Front leg */}
          <path
            d="M 74 71 C 83 71 87 77 84 85 L 82 94 L 91 94 C 94 94 94 98 90 98 L 76 98 C 73 98 72 95 73 92 L 75 82 C 70 79 69 72 74 71 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Front tiny arm */}
          <path
            d="M 92 59 L 104 63 C 106 64 105 68 102 67 L 91 64"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Friendly eye */}
          <circle cx={106} cy={25} r={4.2} fill={colors.eyeFill} stroke="none" />
          <circle cx={107.4} cy={23.6} r={1.4} fill={colors.eyeHighlight} stroke="none" />
          {/* Nostril */}
          <circle cx={131} cy={23} r={1.5} fill={colors.strokeColor} stroke="none" />
          {/* Gentle smile and two cute teeth */}
          <path
            d="M 111 36 C 118 39 128 38 136 35"
            fill="none"
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          <polygon
            points="120,38 123,38 121.5,42"
            fill={colors.eyeHighlight}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.65}
          />
          <polygon
            points="127,37.5 130,37 128.5,41"
            fill={colors.eyeHighlight}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.65}
          />
        </g>
      ) : dinosaurId === 'triceratops' ? (
        <g>
          {/* Rear background leg */}
          <path
            d="M 46 76 L 44 95 C 44 97 46 98 49 98 L 55 98 C 57 98 57 96 56 94 L 56 77 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Front background leg */}
          <path
            d="M 86 76 L 85 95 C 85 97 87 98 90 98 L 96 98 C 98 98 98 96 97 94 L 96 77 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Scalloped neck frill */}
          <path
            d="M 96 54 C 91 40 94 25 103 23 C 107 22 110 25 113 24 C 118 23 121 28 122 33 C 126 35 127 42 124 47 C 122 53 114 58 106 60 Z"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          <circle cx={103} cy={32} r={2.2} fill={colors.bellyFill} stroke="none" />
          <circle cx={112} cy={31} r={2.2} fill={colors.bellyFill} stroke="none" />
          <circle cx={117} cy={39} r={2.2} fill={colors.bellyFill} stroke="none" />
          {/* Main sturdy body and tapered tail */}
          <path
            d="M 15 74 C 24 71 33 65 40 57 C 48 48 63 44 79 46 C 92 47 101 52 106 60 C 108 69 102 79 90 81 C 76 84 54 84 39 81 C 28 79 20 78 15 74 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Belly curve */}
          <path
            d="M 48 79 C 60 82 78 82 91 79 C 87 74 79 72 68 72 C 57 72 51 75 48 79 Z"
            fill={colors.bellyFill}
            stroke="none"
          />
          {/* Back spots */}
          <circle cx={60} cy={57} r={3.4} fill={colors.accentFill} stroke="none" />
          <circle cx={72} cy={54} r={2.6} fill={colors.accentFill} stroke="none" />
          <circle cx={49} cy={63} r={2.4} fill={colors.accentFill} stroke="none" />
          {/* Foreground legs */}
          <path
            d="M 38 71 C 36 79 36 90 36 95 C 36 97 38 98 41 98 L 48 98 C 50 98 50 95 49 93 L 50 74"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          <path
            d="M 76 72 C 75 80 75 90 75 95 C 75 97 77 98 80 98 L 87 98 C 89 98 89 95 88 93 L 89 74"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Back brow horn */}
          <path
            d="M 119 42 L 136 33 L 124 47 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          {/* Head & friendly beak */}
          <path
            d="M 103 48 C 110 42 123 44 132 51 C 139 56 144 61 144 66 C 144 71 138 74 128 74 L 109 73 C 102 72 99 66 100 58 C 100 53 101 50 103 48 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Front brow horn */}
          <path
            d="M 114 45 L 135 38 L 120 51 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          {/* Nose horn */}
          <path
            d="M 134 55 L 144 49 L 139 59 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          {/* Eye & smile */}
          <circle cx={116} cy={57} r={3.8} fill={colors.eyeFill} stroke="none" />
          <circle cx={117.3} cy={55.8} r={1.3} fill={colors.eyeHighlight} stroke="none" />
          <path
            d="M 122 68 C 129 70 136 69 141 66"
            fill="none"
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
        </g>
      ) : dinosaurId === 'brachiosaurus' ? (
        <g>
          {/* Rear background leg */}
          <path
            d="M 55 77 L 54 95 C 54 97 56 98 59 98 L 64 98 C 66 98 66 96 65 94 L 66 78 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Front background leg */}
          <path
            d="M 88 73 L 88 95 C 88 97 90 98 93 98 L 98 98 C 100 98 100 96 99 94 L 98 73 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Graceful body, sweeping tail, tall neck, and crested head */}
          <path
            d="M 13 83 C 23 82 32 76 41 67 C 50 58 63 52 77 50 C 86 49 91 41 96 31 C 101 21 107 13 119 13 C 126 13 130 16 134 19 L 143 21 C 147 22 148 27 144 30 C 139 33 131 33 123 32 C 117 32 114 36 111 45 C 107 57 104 69 97 76 C 89 83 74 85 57 85 C 40 85 24 87 13 83 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Soft belly & neck underside */}
          <path
            d="M 114 34 C 110 46 105 63 97 73 C 89 80 73 83 56 82 C 66 77 80 73 88 64 C 96 54 103 42 108 32 Z"
            fill={colors.bellyFill}
            stroke="none"
          />
          {/* Decorative gentle spots */}
          <circle cx={62} cy={64} r={3.6} fill={colors.accentFill} stroke="none" />
          <circle cx={75} cy={60} r={3.0} fill={colors.accentFill} stroke="none" />
          <circle cx={51} cy={70} r={2.5} fill={colors.accentFill} stroke="none" />
          <circle cx={96} cy={47} r={2.3} fill={colors.accentFill} stroke="none" />
          {/* Foreground legs */}
          <path
            d="M 45 73 L 44 95 C 44 97 46 98 49 98 L 55 98 C 57 98 57 95 56 93 L 57 75"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          <path
            d="M 79 67 L 78 95 C 78 97 80 98 83 98 L 89 98 C 91 98 91 95 90 93 L 91 69"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Friendly eye & smile */}
          <circle cx={125} cy={22} r={3.4} fill={colors.eyeFill} stroke="none" />
          <circle cx={126.2} cy={21} r={1.2} fill={colors.eyeHighlight} stroke="none" />
          <path
            d="M 131 28 C 136 29 140 29 144 27"
            fill="none"
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
        </g>
      ) : (
        /* Stegosaurus */
        <g>
          {/* Tail spikes (thagomizer) */}
          <polygon
            points="22,68 15,57 27,64"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          <polygon
            points="29,64 25,53 35,61"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          {/* Dorsal diamond plates along arched back */}
          <polygon
            points="43,57 41,42 52,46 53,55"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          <polygon
            points="56,49 58,31 70,36 69,47"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          <polygon
            points="72,46 78,28 89,35 85,48"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          <polygon
            points="88,49 97,36 105,44 98,54"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.9}
          />
          <polygon
            points="101,57 111,48 115,57 107,63"
            fill={colors.accentFill}
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
          {/* Rear & front background legs */}
          <path
            d="M 56 76 L 55 95 C 55 97 57 98 60 98 L 66 98 C 68 98 68 96 67 94 L 67 77 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          <path
            d="M 94 78 L 93 95 C 93 97 95 98 98 98 L 104 98 C 106 98 106 96 105 94 L 105 78 Z"
            fill={colors.bellyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Arched main body, sweeping tail, and low friendly head */}
          <path
            d="M 14 75 C 24 72 34 65 44 55 C 56 44 74 42 91 49 C 102 54 111 61 119 63 L 135 63 C 142 63 146 68 145 73 C 144 78 138 80 129 80 L 114 79 C 105 81 95 83 80 83 C 62 84 44 82 29 80 C 21 79 16 78 14 75 Z"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Belly shading */}
          <path
            d="M 52 80 C 66 82 86 82 100 79 C 94 74 84 72 72 72 C 61 72 55 75 52 80 Z"
            fill={colors.bellyFill}
            stroke="none"
          />
          {/* Subtle flank spots */}
          <circle cx={68} cy={61} r={3.2} fill={colors.bellyFill} stroke="none" />
          <circle cx={81} cy={59} r={2.5} fill={colors.bellyFill} stroke="none" />
          <circle cx={56} cy={66} r={2.4} fill={colors.bellyFill} stroke="none" />
          {/* Foreground legs */}
          <path
            d="M 46 72 L 45 95 C 45 97 47 98 50 98 L 57 98 C 59 98 59 95 58 93 L 58 74"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          <path
            d="M 85 75 L 84 95 C 84 97 86 98 89 98 L 96 98 C 98 98 98 95 97 93 L 97 76"
            fill={colors.bodyFill}
            stroke={colors.strokeColor}
            strokeWidth={sw}
          />
          {/* Eye & smile */}
          <circle cx={130} cy={69} r={3.3} fill={colors.eyeFill} stroke="none" />
          <circle cx={131.2} cy={67.9} r={1.1} fill={colors.eyeHighlight} stroke="none" />
          <path
            d="M 131 76 C 136 77 140 76 144 74"
            fill="none"
            stroke={colors.strokeColor}
            strokeWidth={sw * 0.85}
          />
        </g>
      )}
    </g>
  );
}

/**
 * Small 3-toed dinosaur footprint emblem centered at (0, 0).
 */
export function DinoFootprint({
  fill,
  stroke,
  scale = 1,
}: {
  fill: string;
  stroke?: string;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse
        cx={0}
        cy={4.5}
        rx={6.5}
        ry={5}
        fill={fill}
        stroke={stroke ?? 'none'}
        strokeWidth={stroke ? 0.9 : 0}
      />
      <ellipse
        cx={-7}
        cy={-4}
        rx={2.4}
        ry={4.2}
        transform="rotate(-24 -7 -4)"
        fill={fill}
        stroke={stroke ?? 'none'}
        strokeWidth={stroke ? 0.8 : 0}
      />
      <ellipse
        cx={0}
        cy={-6.5}
        rx={2.5}
        ry={4.8}
        fill={fill}
        stroke={stroke ?? 'none'}
        strokeWidth={stroke ? 0.8 : 0}
      />
      <ellipse
        cx={7}
        cy={-4}
        rx={2.4}
        ry={4.2}
        transform="rotate(24 7 -4)"
        fill={fill}
        stroke={stroke ?? 'none'}
        strokeWidth={stroke ? 0.8 : 0}
      />
    </g>
  );
}

/**
 * Minimalist geometric prehistoric fern corner accent anchored at (0, 0) growing down-right.
 */
export function CornerFernAccent({
  stroke,
  leafFill,
  scale = 1,
  flipX = false,
  flipY = false,
}: {
  stroke: string;
  leafFill: string;
  scale?: number;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -scale : scale;
  const sy = flipY ? -scale : scale;
  return (
    <g transform={`scale(${sx}, ${sy})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M 0 0 Q 10 10 24 22" fill="none" stroke={stroke} strokeWidth={1.1} />
      <path d="M 6 6 Q 13 3 16 7 Q 11 10 6 6 Z" fill={leafFill} stroke={stroke} strokeWidth={0.75} />
      <path d="M 6 6 Q 3 13 7 16 Q 10 11 6 6 Z" fill={leafFill} stroke={stroke} strokeWidth={0.75} />
      <path d="M 13 13 Q 20 10 22 14 Q 17 16 13 13 Z" fill={leafFill} stroke={stroke} strokeWidth={0.75} />
      <path d="M 13 13 Q 10 20 14 22 Q 16 17 13 13 Z" fill={leafFill} stroke={stroke} strokeWidth={0.75} />
    </g>
  );
}

/**
 * Clean geometric award seal with centered 3-toed dino footprint and subtle ribbon tails.
 */
export function DinoAwardSeal({
  outerFill,
  innerFill,
  stroke,
  emblemFill,
  ribbonFill,
  radius = 22,
}: {
  outerFill: string;
  innerFill: string;
  stroke: string;
  emblemFill: string;
  ribbonFill: string;
  radius?: number;
}) {
  // 16-point gentle scalloped starburst polygon
  const points: string[] = [];
  const spikes = 16;
  const outerR = radius;
  const innerR = radius * 0.84;
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    const px = (Math.cos(angle) * r).toFixed(2);
    const py = (Math.sin(angle) * r).toFixed(2);
    points.push(`${px},${py}`);
  }

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Subtle ribbon tails */}
      <polygon
        points={`${-radius * 0.52},${radius * 0.55} ${-radius * 0.72},${radius * 1.48} ${-radius * 0.34},${radius * 1.24} ${-radius * 0.08},${radius * 1.48} ${-radius * 0.08},${radius * 0.65}`}
        fill={ribbonFill}
        stroke={stroke}
        strokeWidth={1}
      />
      <polygon
        points={`${radius * 0.52},${radius * 0.55} ${radius * 0.72},${radius * 1.48} ${radius * 0.34},${radius * 1.24} ${radius * 0.08},${radius * 1.48} ${radius * 0.08},${radius * 0.65}`}
        fill={ribbonFill}
        stroke={stroke}
        strokeWidth={1}
      />
      {/* Scalloped medallion */}
      <polygon points={points.join(' ')} fill={outerFill} stroke={stroke} strokeWidth={1.1} />
      <circle cx={0} cy={0} r={radius * 0.68} fill={innerFill} stroke={stroke} strokeWidth={0.9} />
      <DinoFootprint fill={emblemFill} scale={radius / 26} />
    </g>
  );
}
