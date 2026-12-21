import type {
  CertificateAwardSlot,
  HostTier,
  LayoutMode,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  CornerFernAccent,
  DinoAwardSeal,
  DinoFootprint,
  DinosaurVector,
  type DinoVectorColors,
} from './DinosaurArtwork';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line-art dino & minimal border',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#737373]'],
  },
  {
    id: 'jurassic-jungle',
    name: 'Jurassic Jungle',
    description: 'Botanical forest greens & warm ochre badge accents',
    isPro: true,
    swatchClasses: ['bg-[#F6FAF4]', 'bg-[#1F4E3D]', 'bg-[#C98A2B]'],
  },
  {
    id: 'fossil-parchment',
    name: 'Fossil Parchment',
    description: 'Warm museum parchment, terracotta & classic serif',
    isPro: true,
    swatchClasses: ['bg-[#FAF6EE]', 'bg-[#B56A45]', 'bg-[#3E3228]'],
  },
  {
    id: 'amber-gold',
    name: 'Amber Gold Honor',
    description: 'Slate-navy double border with prehistoric amber gold',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1C2A3A]', 'bg-[#C48823]'],
  },
];

interface CertificatePalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
  frameRadius: number;
  innerFrameStroke: string | null;
  ribbonFill: string | null;
  ribbonStroke: string;
  ribbonText: string;
  headingFill: string;
  nameFill: string;
  bodyFill: string;
  mutedFill: string;
  ruleStroke: string;
  accentFill: string;
  cornerLeafFill: string;
  cornerStroke: string;
  sealOuterFill: string;
  sealInnerFill: string;
  sealEmblemFill: string;
  sealRibbonFill: string;
  titleFont: string;
  nameFont: string;
  bodyFont: string;
  metaFont: string;
  dino: DinoVectorColors;
}

const CERTIFICATE_PALETTES: Record<ThemeId, CertificatePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#111111',
    frameWidth: 1.25,
    frameRadius: 0,
    innerFrameStroke: null,
    ribbonFill: null,
    ribbonStroke: '#111111',
    ribbonText: '#111111',
    headingFill: '#111111',
    nameFill: '#111111',
    bodyFill: '#333333',
    mutedFill: '#5C5C5C',
    ruleStroke: '#333333',
    accentFill: '#111111',
    cornerLeafFill: '#FFFFFF',
    cornerStroke: '#333333',
    sealOuterFill: '#FFFFFF',
    sealInnerFill: '#FFFFFF',
    sealEmblemFill: '#111111',
    sealRibbonFill: '#F2F2F2',
    titleFont: '"Helvetica", Arial, sans-serif',
    nameFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    dino: {
      bodyFill: '#FFFFFF',
      bellyFill: '#F4F4F4',
      accentFill: '#E2E2E2',
      strokeColor: '#111111',
      eyeFill: '#111111',
      eyeHighlight: '#FFFFFF',
      groundFill: null,
      strokeWidth: 1.8,
    },
  },
  'jurassic-jungle': {
    pageFill: '#F6FAF4',
    frameStroke: '#1F4E3D',
    frameWidth: 1.6,
    frameRadius: 6,
    innerFrameStroke: null,
    ribbonFill: '#1F4E3D',
    ribbonStroke: '#1F4E3D',
    ribbonText: '#F6FAF4',
    headingFill: '#1F4E3D',
    nameFill: '#15362A',
    bodyFill: '#345244',
    mutedFill: '#567364',
    ruleStroke: '#4A7C59',
    accentFill: '#C98A2B',
    cornerLeafFill: '#CFE3C8',
    cornerStroke: '#2E664F',
    sealOuterFill: '#C98A2B',
    sealInnerFill: '#FBF3E0',
    sealEmblemFill: '#1F4E3D',
    sealRibbonFill: '#4A7C59',
    titleFont: '"Helvetica", Arial, sans-serif',
    nameFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    dino: {
      bodyFill: '#4A7C59',
      bellyFill: '#CFE3C8',
      accentFill: '#C98A2B',
      strokeColor: '#1F4E3D',
      eyeFill: '#143327',
      eyeHighlight: '#FFFFFF',
      groundFill: '#DCEAD7',
      strokeWidth: 1.8,
    },
  },
  'fossil-parchment': {
    pageFill: '#FAF6EE',
    frameStroke: '#3E3228',
    frameWidth: 1.5,
    frameRadius: 0,
    innerFrameStroke: '#B56A45',
    ribbonFill: '#EFE3CE',
    ribbonStroke: '#B56A45',
    ribbonText: '#7E4427',
    headingFill: '#3E3228',
    nameFill: '#2E231B',
    bodyFill: '#574639',
    mutedFill: '#7A6756',
    ruleStroke: '#8E7553',
    accentFill: '#B56A45',
    cornerLeafFill: '#E9DAC0',
    cornerStroke: '#7A634A',
    sealOuterFill: '#B56A45',
    sealInnerFill: '#FAF6EE',
    sealEmblemFill: '#3E3228',
    sealRibbonFill: '#D4BE9B',
    titleFont: '"Times", Georgia, serif',
    nameFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    dino: {
      bodyFill: '#B56A45',
      bellyFill: '#EFE3CE',
      accentFill: '#7E563B',
      strokeColor: '#3E3228',
      eyeFill: '#292019',
      eyeHighlight: '#FAF6EE',
      groundFill: '#EDE2CF',
      strokeWidth: 1.75,
    },
  },
  'amber-gold': {
    pageFill: '#FFFFFF',
    frameStroke: '#1C2A3A',
    frameWidth: 1.75,
    frameRadius: 0,
    innerFrameStroke: '#C48823',
    ribbonFill: '#FBF4E4',
    ribbonStroke: '#C48823',
    ribbonText: '#8C5E12',
    headingFill: '#1C2A3A',
    nameFill: '#1C2A3A',
    bodyFill: '#3D4D5E',
    mutedFill: '#647485',
    ruleStroke: '#C48823',
    accentFill: '#C48823',
    cornerLeafFill: '#F7E7C0',
    cornerStroke: '#B0791D',
    sealOuterFill: '#C48823',
    sealInnerFill: '#FFFFFF',
    sealEmblemFill: '#1C2A3A',
    sealRibbonFill: '#1C2A3A',
    titleFont: '"Times", Georgia, serif',
    nameFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    dino: {
      bodyFill: '#2C4257',
      bellyFill: '#F2DFB4',
      accentFill: '#C48823',
      strokeColor: '#1C2A3A',
      eyeFill: '#101A24',
      eyeHighlight: '#FFFFFF',
      groundFill: '#F7ECD3',
      strokeWidth: 1.8,
    },
  },
};

function wrapLines(rawText: string, maxCharsPerLine: number, maxLines: number): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return [];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else if (!current) {
      lines.push(word.slice(0, maxCharsPerLine));
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines) {
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // If truncated, add clean ellipsis on the last line
  const joined = lines.join(' ');
  if (joined.length < cleaned.length && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length >= maxCharsPerLine - 1
        ? `${last.slice(0, maxCharsPerLine - 1).trimEnd()}…`
        : `${last}…`;
  }

  return lines;
}

function fitFontSize(text: string, maxChars: number, baseSize: number, minSize: number): number {
  const len = text.trim().length;
  if (len <= maxChars) {
    return baseSize;
  }
  const ratio = maxChars / len;
  return Math.max(minSize, Math.round(baseSize * ratio * 10) / 10);
}

export interface CertificateCanvasProps {
  awardTitle: string;
  ribbonText: string;
  message: string;
  presentedBy: string;
  awardDate: string;
  layoutMode: LayoutMode;
  pages: CertificateAwardSlot[][];
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

interface FullPageCertificateProps {
  slot: CertificateAwardSlot;
  awardTitle: string;
  ribbonText: string;
  message: string;
  presentedBy: string;
  awardDate: string;
  innerX: number;
  innerY: number;
  innerW: number;
  innerH: number;
  palette: CertificatePalette;
  showWatermark: boolean;
}

function FullPageCertificate({
  slot,
  awardTitle,
  ribbonText,
  message,
  presentedBy,
  awardDate,
  innerX,
  innerY,
  innerW,
  innerH,
  palette,
  showWatermark,
}: FullPageCertificateProps) {
  const centerX = innerX + innerW / 2;
  const safeTitle = awardTitle.trim() || 'Certificate of Achievement';
  const safeRibbon = ribbonText.trim().toUpperCase();
  const safeName = slot.recipientName.trim();
  const safeMessage = message.trim();
  const safePresenter = presentedBy.trim();
  const safeDate = awardDate.trim();

  const titleLines = wrapLines(safeTitle, 28, 2);
  const titleFontSize =
    titleLines.length > 1
      ? fitFontSize(
          titleLines[0].length >= titleLines[1].length ? titleLines[0] : titleLines[1],
          24,
          26,
          20
        )
      : fitFontSize(safeTitle, 24, 30, 21);

  const nameFontSize = fitFontSize(safeName || 'Recipient Name', 20, 32, 20);
  const messageLines = wrapLines(safeMessage, 54, 3);

  // Vertical rhythm scaled cleanly for both US Letter (720pt inner) and A4 (769.9pt inner)
  const extraH = Math.max(0, innerH - 720);
  const vStep = extraH / 5;

  const ribbonY = innerY + 52 + vStep * 0.4;
  const titleBaseY = safeRibbon ? ribbonY + 50 + vStep * 0.4 : innerY + 78 + vStep * 0.5;
  const titleLineGap = titleFontSize + 6;
  const dividerY =
    titleLines.length > 1
      ? titleBaseY + titleLineGap + 22
      : titleBaseY + 26;

  const dinoScale = 1.48;
  const dinoW = 160 * dinoScale;
  const dinoH = 110 * dinoScale;
  const dinoX = centerX - dinoW / 2;
  const dinoY = dividerY + 18 + vStep * 0.7;

  const presentedLabelY = dinoY + dinoH + 30 + vStep * 0.7;
  const nameBaselineY = presentedLabelY + 46 + vStep * 0.4;
  const nameRuleY = nameBaselineY + 13;
  const nameRuleHalfW = Math.min(200, innerW / 2 - 54);

  const messageStartY = nameRuleY + 34 + vStep * 0.5;

  const sigLineY = innerY + innerH - 78;
  const sigColHalfW = 78;
  const leftSigCenterX = innerX + 118;
  const rightSigCenterX = innerX + innerW - 118;
  const sealCenterY = sigLineY - 12;

  const ribbonBoxW = Math.min(innerW - 130, Math.max(176, safeRibbon.length * 8.4 + 42));

  return (
    <g>
      {/* Outer Safe-Margin Border */}
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        rx={palette.frameRadius}
        ry={palette.frameRadius}
        fill="none"
        stroke={palette.frameStroke}
        strokeWidth={palette.frameWidth}
      />

      {/* Optional Classic Double Inset Hairline */}
      {palette.innerFrameStroke ? (
        <rect
          x={innerX + 6}
          y={innerY + 6}
          width={innerW - 12}
          height={innerH - 12}
          fill="none"
          stroke={palette.innerFrameStroke}
          strokeWidth={0.75}
        />
      ) : null}

      {/* Minimalist Corner Fern Accents */}
      <g transform={`translate(${innerX + 14}, ${innerY + 14})`}>
        <CornerFernAccent stroke={palette.cornerStroke} leafFill={palette.cornerLeafFill} scale={0.95} />
      </g>
      <g transform={`translate(${innerX + innerW - 14}, ${innerY + 14})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.95}
          flipX
        />
      </g>
      <g transform={`translate(${innerX + 14}, ${innerY + innerH - 14})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.95}
          flipY
        />
      </g>
      <g transform={`translate(${innerX + innerW - 14}, ${innerY + innerH - 14})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.95}
          flipX
          flipY
        />
      </g>

      {/* Top Ribbon / Kicker */}
      {safeRibbon ? (
        palette.ribbonFill ? (
          <g>
            <rect
              x={centerX - ribbonBoxW / 2}
              y={ribbonY - 14}
              width={ribbonBoxW}
              height={24}
              rx={12}
              ry={12}
              fill={palette.ribbonFill}
              stroke={palette.ribbonStroke}
              strokeWidth={0.9}
            />
            <text
              x={centerX}
              y={ribbonY + 1.5}
              fill={palette.ribbonText}
              fontFamily={palette.metaFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeRibbon}
            </text>
          </g>
        ) : (
          <g>
            <line
              x1={centerX - ribbonBoxW / 2 - 22}
              y1={ribbonY - 3}
              x2={centerX - ribbonBoxW / 2 + 12}
              y2={ribbonY - 3}
              stroke={palette.ruleStroke}
              strokeWidth={0.8}
            />
            <text
              x={centerX}
              y={ribbonY + 0.5}
              fill={palette.ribbonText}
              fontFamily={palette.metaFont}
              fontSize={9.5}
              fontWeight={700}
              letterSpacing={2.2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeRibbon}
            </text>
            <line
              x1={centerX + ribbonBoxW / 2 - 12}
              y1={ribbonY - 3}
              x2={centerX + ribbonBoxW / 2 + 22}
              y2={ribbonY - 3}
              stroke={palette.ruleStroke}
              strokeWidth={0.8}
            />
          </g>
        )
      ) : null}

      {/* Main Certificate Title */}
      {titleLines.map((line, index) => (
        <text
          key={`title-${index}`}
          x={centerX}
          y={titleBaseY + index * titleLineGap}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={titleFontSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {line}
        </text>
      ))}

      {/* Minimalist Footprint Divider */}
      <g>
        <line
          x1={centerX - 112}
          y1={dividerY}
          x2={centerX - 18}
          y2={dividerY}
          stroke={palette.ruleStroke}
          strokeWidth={0.8}
        />
        <g transform={`translate(${centerX}, ${dividerY})`}>
          <DinoFootprint fill={palette.accentFill} scale={0.78} />
        </g>
        <line
          x1={centerX + 18}
          y1={dividerY}
          x2={centerX + 112}
          y2={dividerY}
          stroke={palette.ruleStroke}
          strokeWidth={0.8}
        />
      </g>

      {/* Hero Dinosaur Vector Illustration */}
      <g transform={`translate(${dinoX}, ${dinoY}) scale(${dinoScale})`}>
        <DinosaurVector dinosaurId={slot.dinosaurId} colors={palette.dino} />
      </g>

      {/* Lead-in Label */}
      <text
        x={centerX}
        y={presentedLabelY}
        fill={palette.mutedFill}
        fontFamily={palette.metaFont}
        fontSize={9.5}
        fontWeight={700}
        letterSpacing={2}
        textAnchor="middle"
        dominantBaseline="alphabetic"
      >
        PROUDLY PRESENTED TO
      </text>

      {/* Recipient Name + Crisp Baseline Rule */}
      {safeName ? (
        <text
          x={centerX}
          y={nameBaselineY}
          fill={palette.nameFill}
          fontFamily={palette.nameFont}
          fontSize={nameFontSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {safeName}
        </text>
      ) : null}
      <line
        x1={centerX - nameRuleHalfW}
        y1={nameRuleY}
        x2={centerX + nameRuleHalfW}
        y2={nameRuleY}
        stroke={palette.ruleStroke}
        strokeWidth={1}
      />

      {/* Wrapped Achievement Citation */}
      {messageLines.map((line, index) => (
        <text
          key={`msg-${index}`}
          x={centerX}
          y={messageStartY + index * 20}
          fill={palette.bodyFill}
          fontFamily={palette.bodyFont}
          fontSize={12.5}
          fontWeight={400}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {line}
        </text>
      ))}

      {/* Bottom Signatures + Center Dino Seal */}
      <g>
        {/* Left: Presented By */}
        {safePresenter ? (
          <text
            x={leftSigCenterX}
            y={sigLineY - 9}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={fitFontSize(safePresenter, 24, 11.5, 9)}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {safePresenter}
          </text>
        ) : null}
        <line
          x1={leftSigCenterX - sigColHalfW}
          y1={sigLineY}
          x2={leftSigCenterX + sigColHalfW}
          y2={sigLineY}
          stroke={palette.ruleStroke}
          strokeWidth={0.9}
        />
        <text
          x={leftSigCenterX}
          y={sigLineY + 15}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={700}
          letterSpacing={1.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PRESENTED BY
        </text>

        {/* Center Seal */}
        <g transform={`translate(${centerX}, ${sealCenterY})`}>
          <DinoAwardSeal
            outerFill={palette.sealOuterFill}
            innerFill={palette.sealInnerFill}
            stroke={palette.frameStroke}
            emblemFill={palette.sealEmblemFill}
            ribbonFill={palette.sealRibbonFill}
            radius={24}
          />
        </g>

        {/* Right: Date */}
        {safeDate ? (
          <text
            x={rightSigCenterX}
            y={sigLineY - 9}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={fitFontSize(safeDate, 20, 11.5, 9)}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {safeDate}
          </text>
        ) : null}
        <line
          x1={rightSigCenterX - sigColHalfW}
          y1={sigLineY}
          x2={rightSigCenterX + sigColHalfW}
          y2={sigLineY}
          stroke={palette.ruleStroke}
          strokeWidth={0.9}
        />
        <text
          x={rightSigCenterX}
          y={sigLineY + 15}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={700}
          letterSpacing={1.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          DATE
        </text>
      </g>

      {/* Conditional Free-Tier Centered Footer Watermark */}
      {showWatermark ? (
        <text
          x={centerX}
          y={innerY + innerH - 12}
          fill="#8E8E8E"
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}
    </g>
  );
}

interface HalfSheetCertificateProps {
  slot: CertificateAwardSlot;
  awardTitle: string;
  ribbonText: string;
  message: string;
  presentedBy: string;
  awardDate: string;
  cardX: number;
  cardY: number;
  cardW: number;
  cardH: number;
  palette: CertificatePalette;
}

function HalfSheetCertificate({
  slot,
  awardTitle,
  ribbonText,
  message,
  presentedBy,
  awardDate,
  cardX,
  cardY,
  cardW,
  cardH,
  palette,
}: HalfSheetCertificateProps) {
  const safeTitle = awardTitle.trim() || 'Certificate of Achievement';
  const safeRibbon = ribbonText.trim().toUpperCase();
  const safeName = slot.recipientName.trim();
  const safeMessage = message.trim();
  const safePresenter = presentedBy.trim();
  const safeDate = awardDate.trim();

  // Left artwork column + Right landscape typography column
  const leftColW = 166;
  const leftCenterX = cardX + 16 + leftColW / 2;
  const rightAreaX = cardX + 16 + leftColW + 10;
  const rightAreaW = cardW - leftColW - 44;
  const rightCenterX = rightAreaX + rightAreaW / 2;

  const extraH = Math.max(0, cardH - 346);
  const vPad = extraH / 4;

  const dinoScale = 0.92;
  const dinoW = 160 * dinoScale;
  const dinoH = 110 * dinoScale;
  const dinoX = leftCenterX - dinoW / 2;
  const dinoY = cardY + 62 + vPad * 0.9;
  const sealY = dinoY + dinoH + 54 + vPad * 0.7;

  const titleLines = wrapLines(safeTitle, 24, 2);
  const titleFontSize =
    titleLines.length > 1
      ? fitFontSize(
          titleLines[0].length >= titleLines[1].length ? titleLines[0] : titleLines[1],
          22,
          19,
          15
        )
      : fitFontSize(safeTitle, 21, 22, 16);

  const nameFontSize = fitFontSize(safeName || 'Recipient Name', 18, 24, 15);
  const messageLines = wrapLines(safeMessage, 44, 3);

  const ribbonY = cardY + 38 + vPad * 0.4;
  const titleBaseY = safeRibbon ? ribbonY + 32 + vPad * 0.3 : cardY + 56 + vPad * 0.4;
  const titleLineGap = titleFontSize + 4;
  const afterTitleY = titleLines.length > 1 ? titleBaseY + titleLineGap : titleBaseY;

  const presentedLabelY = afterTitleY + 26 + vPad * 0.5;
  const nameBaselineY = presentedLabelY + 32 + vPad * 0.4;
  const nameRuleY = nameBaselineY + 10;
  const nameRuleHalfW = Math.min(144, rightAreaW / 2 - 12);

  const messageStartY = nameRuleY + 24 + vPad * 0.4;

  const sigLineY = cardY + cardH - 44;
  const sigHalfW = Math.min(68, rightAreaW / 4 - 10);
  const leftSigX = rightAreaX + rightAreaW * 0.26;
  const rightSigX = rightAreaX + rightAreaW * 0.74;

  const ribbonBoxW = Math.min(rightAreaW - 24, Math.max(132, safeRibbon.length * 7.2 + 30));

  return (
    <g>
      {/* Card Border */}
      <rect
        x={cardX}
        y={cardY}
        width={cardW}
        height={cardH}
        rx={palette.frameRadius}
        ry={palette.frameRadius}
        fill="none"
        stroke={palette.frameStroke}
        strokeWidth={palette.frameWidth}
      />

      {palette.innerFrameStroke ? (
        <rect
          x={cardX + 5}
          y={cardY + 5}
          width={cardW - 10}
          height={cardH - 10}
          fill="none"
          stroke={palette.innerFrameStroke}
          strokeWidth={0.7}
        />
      ) : null}

      {/* Subtle Corner Ferns */}
      <g transform={`translate(${cardX + 12}, ${cardY + 12})`}>
        <CornerFernAccent stroke={palette.cornerStroke} leafFill={palette.cornerLeafFill} scale={0.72} />
      </g>
      <g transform={`translate(${cardX + cardW - 12}, ${cardY + 12})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.72}
          flipX
        />
      </g>
      <g transform={`translate(${cardX + 12}, ${cardY + cardH - 12})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.72}
          flipY
        />
      </g>
      <g transform={`translate(${cardX + cardW - 12}, ${cardY + cardH - 12})`}>
        <CornerFernAccent
          stroke={palette.cornerStroke}
          leafFill={palette.cornerLeafFill}
          scale={0.72}
          flipX
          flipY
        />
      </g>

      {/* Subtle vertical hairline separating dino column and award typography */}
      <line
        x1={cardX + 16 + leftColW + 2}
        y1={cardY + 34}
        x2={cardX + 16 + leftColW + 2}
        y2={cardY + cardH - 34}
        stroke={palette.ruleStroke}
        strokeWidth={0.6}
        strokeDasharray="2 3"
      />

      {/* Left Column: Dino Mascot + Award Seal */}
      <g transform={`translate(${dinoX}, ${dinoY}) scale(${dinoScale})`}>
        <DinosaurVector dinosaurId={slot.dinosaurId} colors={palette.dino} />
      </g>

      <g transform={`translate(${leftCenterX}, ${sealY})`}>
        <DinoAwardSeal
          outerFill={palette.sealOuterFill}
          innerFill={palette.sealInnerFill}
          stroke={palette.frameStroke}
          emblemFill={palette.sealEmblemFill}
          ribbonFill={palette.sealRibbonFill}
          radius={19}
        />
      </g>

      {/* Right Column: Ribbon, Title, Name, Message, Signatures */}
      {safeRibbon ? (
        palette.ribbonFill ? (
          <g>
            <rect
              x={rightCenterX - ribbonBoxW / 2}
              y={ribbonY - 11.5}
              width={ribbonBoxW}
              height={19}
              rx={9.5}
              ry={9.5}
              fill={palette.ribbonFill}
              stroke={palette.ribbonStroke}
              strokeWidth={0.8}
            />
            <text
              x={rightCenterX}
              y={ribbonY + 1}
              fill={palette.ribbonText}
              fontFamily={palette.metaFont}
              fontSize={8}
              fontWeight={700}
              letterSpacing={1.6}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeRibbon}
            </text>
          </g>
        ) : (
          <text
            x={rightCenterX}
            y={ribbonY}
            fill={palette.ribbonText}
            fontFamily={palette.metaFont}
            fontSize={8}
            fontWeight={700}
            letterSpacing={1.8}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {safeRibbon}
          </text>
        )
      ) : null}

      {titleLines.map((line, index) => (
        <text
          key={`half-title-${index}`}
          x={rightCenterX}
          y={titleBaseY + index * titleLineGap}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={titleFontSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {line}
        </text>
      ))}

      <text
        x={rightCenterX}
        y={presentedLabelY}
        fill={palette.mutedFill}
        fontFamily={palette.metaFont}
        fontSize={8}
        fontWeight={700}
        letterSpacing={1.6}
        textAnchor="middle"
        dominantBaseline="alphabetic"
      >
        PROUDLY PRESENTED TO
      </text>

      {safeName ? (
        <text
          x={rightCenterX}
          y={nameBaselineY}
          fill={palette.nameFill}
          fontFamily={palette.nameFont}
          fontSize={nameFontSize}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {safeName}
        </text>
      ) : null}
      <line
        x1={rightCenterX - nameRuleHalfW}
        y1={nameRuleY}
        x2={rightCenterX + nameRuleHalfW}
        y2={nameRuleY}
        stroke={palette.ruleStroke}
        strokeWidth={0.9}
      />

      {messageLines.map((line, index) => (
        <text
          key={`half-msg-${index}`}
          x={rightCenterX}
          y={messageStartY + index * 14.5}
          fill={palette.bodyFill}
          fontFamily={palette.bodyFont}
          fontSize={10}
          fontWeight={400}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {line}
        </text>
      ))}

      {/* Signatures */}
      <g>
        {safePresenter ? (
          <text
            x={leftSigX}
            y={sigLineY - 7}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={fitFontSize(safePresenter, 20, 9.5, 7.5)}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {safePresenter}
          </text>
        ) : null}
        <line
          x1={leftSigX - sigHalfW}
          y1={sigLineY}
          x2={leftSigX + sigHalfW}
          y2={sigLineY}
          stroke={palette.ruleStroke}
          strokeWidth={0.8}
        />
        <text
          x={leftSigX}
          y={sigLineY + 12}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7}
          fontWeight={700}
          letterSpacing={1.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PRESENTED BY
        </text>

        {safeDate ? (
          <text
            x={rightSigX}
            y={sigLineY - 7}
            fill={palette.headingFill}
            fontFamily={palette.bodyFont}
            fontSize={fitFontSize(safeDate, 16, 9.5, 7.5)}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {safeDate}
          </text>
        ) : null}
        <line
          x1={rightSigX - sigHalfW}
          y1={sigLineY}
          x2={rightSigX + sigHalfW}
          y2={sigLineY}
          stroke={palette.ruleStroke}
          strokeWidth={0.8}
        />
        <text
          x={rightSigX}
          y={sigLineY + 12}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7}
          fontWeight={700}
          letterSpacing={1.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          DATE
        </text>
      </g>
    </g>
  );
}

export function CertificateCanvas({
  awardTitle,
  ribbonText,
  message,
  presentedBy,
  awardDate,
  layoutMode,
  pages,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CertificateCanvasProps) {
  const palette = CERTIFICATE_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const midY = heightPt / 2;
  const halfGap = 14;
  const halfCardH = midY - marginPt - halfGap;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((pageSlots, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const pageLabel = `${awardTitle.trim() || 'Dinosaur Reward Certificate'} - Page ${pageNumber} of ${pages.length}`;

        return (
          <div
            key={`${paper.id}-${layoutMode}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={pageLabel}
            >
              {/* Full-bleed flat sheet background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {layoutMode === 'full-page' ? (
                <FullPageCertificate
                  slot={pageSlots[0]}
                  awardTitle={awardTitle}
                  ribbonText={ribbonText}
                  message={message}
                  presentedBy={presentedBy}
                  awardDate={awardDate}
                  innerX={innerX}
                  innerY={innerY}
                  innerW={innerW}
                  innerH={innerH}
                  palette={palette}
                  showWatermark={showFreeWatermark}
                />
              ) : (
                <g>
                  {/* Top Half-Sheet Landscape Certificate */}
                  <HalfSheetCertificate
                    slot={pageSlots[0]}
                    awardTitle={awardTitle}
                    ribbonText={ribbonText}
                    message={message}
                    presentedBy={presentedBy}
                    awardDate={awardDate}
                    cardX={innerX}
                    cardY={marginPt}
                    cardW={innerW}
                    cardH={halfCardH}
                    palette={palette}
                  />

                  {/* Centered Dashed Trim Line */}
                  <line
                    x1={innerX - 8}
                    y1={midY}
                    x2={innerX + innerW + 8}
                    y2={midY}
                    stroke={palette.mutedFill}
                    strokeWidth={0.7}
                    strokeDasharray="4 4"
                  />
                  <rect
                    x={centerX - 38}
                    y={midY - 5.5}
                    width={76}
                    height={11}
                    fill={palette.pageFill}
                  />
                  <text
                    x={centerX}
                    y={midY + 2.3}
                    fill={palette.mutedFill}
                    fontFamily={palette.metaFont}
                    fontSize={6.5}
                    fontWeight={700}
                    letterSpacing={1.1}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    TRIM HERE
                  </text>

                  {/* Bottom Half-Sheet Landscape Certificate */}
                  <HalfSheetCertificate
                    slot={pageSlots[1] ?? pageSlots[0]}
                    awardTitle={awardTitle}
                    ribbonText={ribbonText}
                    message={message}
                    presentedBy={presentedBy}
                    awardDate={awardDate}
                    cardX={innerX}
                    cardY={midY + halfGap}
                    cardW={innerW}
                    cardH={halfCardH}
                    palette={palette}
                  />

                  {/* Conditional Free-Tier Centered Footer Watermark */}
                  {showFreeWatermark ? (
                    <text
                      x={centerX}
                      y={heightPt - 16}
                      fill="#8E8E8E"
                      fontFamily={palette.metaFont}
                      fontSize={8}
                      fontWeight={400}
                      letterSpacing={0.4}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      PrintReadyTool.com
                    </text>
                  ) : null}
                </g>
              )}
            </svg>
          </div>
        );
      })}
    </>
  );
}
