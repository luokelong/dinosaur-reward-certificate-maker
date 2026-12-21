import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { CertificateCanvas, THEME_OPTIONS } from './components/CertificateCanvas';
import {
  DINOSAUR_OPTIONS,
  DINOSAUR_ORDER,
  DinosaurVector,
  type DinoVectorColors,
} from './components/DinosaurArtwork';
import type {
  CertificateAwardSlot,
  DinosaurId,
  HostContext,
  HostTier,
  LayoutMode,
  PaperSize,
  RecipientMode,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'dinosaur-reward-certificate-maker';
const TOOL_TITLE = 'Dinosaur Reward Certificate Maker';
const TOOL_SUBTITLE = 'Customize dino mascots, awards, student names & themes';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const MAX_BATCH_RECIPIENTS = 24;

interface CertificateFormState extends Record<string, unknown> {
  awardTitle: string;
  ribbonText: string;
  recipientMode: RecipientMode;
  recipientName: string;
  recipientList: string;
  message: string;
  presentedBy: string;
  awardDate: string;
  layoutMode: LayoutMode;
  dinosaurId: DinosaurId;
  cycleDinosaurs: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

interface AwardPreset {
  id: string;
  label: string;
  awardTitle: string;
  ribbonText: string;
  message: string;
}

const AWARD_PRESETS: AwardPreset[] = [
  {
    id: 'dino-mite',
    label: 'Dino-Mite Job',
    awardTitle: 'Certificate of Achievement',
    ribbonText: 'ROAR-SOME JOB!',
    message:
      'For showing outstanding curiosity, kindness, and dino-sized effort every single day.',
  },
  {
    id: 'super-reader',
    label: 'Super Reader',
    awardTitle: 'Dino-Mite Reader Award',
    ribbonText: 'READING EXPLORER',
    message:
      'For discovering new worlds through books and building strong, joyful reading habits.',
  },
  {
    id: 'kindness-champ',
    label: 'Kindness Champ',
    awardTitle: 'Prehistoric Kindness Award',
    ribbonText: 'BIG-HEARTED HELPER',
    message:
      'For lending a helping hand, sharing generously, and making our classroom brighter.',
  },
  {
    id: 'math-explorer',
    label: 'Math Explorer',
    awardTitle: 'Jurassic Math Star Award',
    ribbonText: 'PROBLEM SOLVER',
    message:
      'For tackling tough number puzzles with patience, sharp thinking, and steady confidence.',
  },
];

const SAMPLE_CLASS_LIST = 'Liam Parker\nMaya Chen\nNoah Brooks\nChloe Rivera';

const DEFAULT_FORM_STATE: CertificateFormState = {
  awardTitle: AWARD_PRESETS[0].awardTitle,
  ribbonText: AWARD_PRESETS[0].ribbonText,
  recipientMode: 'single',
  recipientName: 'Liam Parker',
  recipientList: SAMPLE_CLASS_LIST,
  message: AWARD_PRESETS[0].message,
  presentedBy: 'Ms. Carter · Room 104',
  awardDate: 'May 15, 2026',
  layoutMode: 'full-page',
  dinosaurId: 't-rex',
  cycleDinosaurs: false,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_DINO_IDS = new Set<DinosaurId>(DINOSAUR_ORDER);

const PREVIEW_ICON_COLORS: DinoVectorColors = {
  bodyFill: '#E2E8F0',
  bellyFill: '#F8FAFC',
  accentFill: '#94A3B8',
  strokeColor: '#0F172A',
  eyeFill: '#0F172A',
  eyeHighlight: '#FFFFFF',
  groundFill: null,
  strokeWidth: 2.6,
};

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CertificateFormState
): CertificateFormState {
  const awardTitle =
    typeof raw.awardTitle === 'string' ? raw.awardTitle.slice(0, 48) : defaults.awardTitle;
  const ribbonText =
    typeof raw.ribbonText === 'string' ? raw.ribbonText.slice(0, 40) : defaults.ribbonText;
  const recipientMode: RecipientMode =
    raw.recipientMode === 'single' || raw.recipientMode === 'batch'
      ? raw.recipientMode
      : defaults.recipientMode;
  const recipientName =
    typeof raw.recipientName === 'string'
      ? raw.recipientName.slice(0, 44)
      : defaults.recipientName;
  const recipientList =
    typeof raw.recipientList === 'string'
      ? raw.recipientList.slice(0, 1200)
      : defaults.recipientList;
  const message =
    typeof raw.message === 'string' ? raw.message.slice(0, 140) : defaults.message;
  const presentedBy =
    typeof raw.presentedBy === 'string'
      ? raw.presentedBy.slice(0, 48)
      : defaults.presentedBy;
  const awardDate =
    typeof raw.awardDate === 'string' ? raw.awardDate.slice(0, 32) : defaults.awardDate;
  const layoutMode: LayoutMode =
    raw.layoutMode === 'full-page' || raw.layoutMode === 'half-sheet'
      ? raw.layoutMode
      : defaults.layoutMode;
  const dinosaurId: DinosaurId =
    typeof raw.dinosaurId === 'string' && VALID_DINO_IDS.has(raw.dinosaurId as DinosaurId)
      ? (raw.dinosaurId as DinosaurId)
      : defaults.dinosaurId;
  const cycleDinosaurs =
    typeof raw.cycleDinosaurs === 'boolean' ? raw.cycleDinosaurs : defaults.cycleDinosaurs;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    awardTitle,
    ribbonText,
    recipientMode,
    recipientName,
    recipientList,
    message,
    presentedBy,
    awardDate,
    layoutMode,
    dinosaurId,
    cycleDinosaurs,
    paperSize,
    themeId,
  };
}

function parseBatchNames(rawList: string): string[] {
  return rawList
    .split(/\r?\n/)
    .map((line) => line.trim().slice(0, 44))
    .filter((line) => line.length > 0)
    .slice(0, MAX_BATCH_RECIPIENTS);
}

function buildCertificatePages(
  recipientMode: RecipientMode,
  recipientName: string,
  batchNames: string[],
  layoutMode: LayoutMode,
  dinosaurId: DinosaurId,
  cycleDinosaurs: boolean
): CertificateAwardSlot[][] {
  const startIndex = Math.max(0, DINOSAUR_ORDER.indexOf(dinosaurId));
  const resolveDino = (awardIndex: number): DinosaurId =>
    cycleDinosaurs
      ? DINOSAUR_ORDER[(startIndex + awardIndex) % DINOSAUR_ORDER.length]
      : dinosaurId;

  if (recipientMode === 'single') {
    const cleanName = recipientName.trim();
    if (layoutMode === 'full-page') {
      return [[{ recipientName: cleanName, dinosaurId: resolveDino(0), awardIndex: 0 }]];
    }
    return [
      [
        { recipientName: cleanName, dinosaurId: resolveDino(0), awardIndex: 0 },
        { recipientName: cleanName, dinosaurId: resolveDino(1), awardIndex: 1 },
      ],
    ];
  }

  const effectiveNames = batchNames.length > 0 ? batchNames : [''];
  if (layoutMode === 'full-page') {
    return effectiveNames.map((name, idx) => [
      { recipientName: name, dinosaurId: resolveDino(idx), awardIndex: idx },
    ]);
  }

  const pages: CertificateAwardSlot[][] = [];
  for (let i = 0; i < effectiveNames.length; i += 2) {
    const first: CertificateAwardSlot = {
      recipientName: effectiveNames[i],
      dinosaurId: resolveDino(i),
      awardIndex: i,
    };
    const second: CertificateAwardSlot = {
      recipientName: effectiveNames[i + 1] ?? '',
      dinosaurId: resolveDino(i + 1),
      awardIndex: i + 1,
    };
    pages.push([first, second]);
  }
  return pages;
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    awardTitle,
    ribbonText,
    recipientMode,
    recipientName,
    recipientList,
    message,
    presentedBy,
    awardDate,
    layoutMode,
    dinosaurId,
    cycleDinosaurs,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof CertificateFormState>(field: K, value: CertificateFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const batchNames = useMemo(() => parseBatchNames(recipientList), [recipientList]);
  const pages = useMemo(
    () =>
      buildCertificatePages(
        recipientMode,
        recipientName,
        batchNames,
        layoutMode,
        dinosaurId,
        cycleDinosaurs
      ),
    [recipientMode, recipientName, batchNames, layoutMode, dinosaurId, cycleDinosaurs]
  );
  const pageCount = pages.length;

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when pageCount changes (null-filtering also guards export)
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleApplyPreset = useCallback(
    (preset: AwardPreset) => {
      setFormState((prev) => ({
        ...prev,
        awardTitle: preset.awardTitle,
        ribbonText: preset.ribbonText,
        message: preset.message,
      }));
    },
    [setFormState]
  );

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default certificate details, T-Rex mascot, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(awardTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    // Wait two frames so the loading spinner and disabled button paint before synchronous
    // SVG serialization or window.print() runs.
    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        // Native bridges may synchronously invoke __PRINTREADY_EXPORT_COMPLETE__ during exportSvgStream.
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const sheetSummary = useMemo(() => {
    const pageWord = pageCount === 1 ? 'sheet' : 'sheets';
    if (recipientMode === 'batch') {
      const count = batchNames.length;
      if (count === 0) {
        return `Blank template · 1 sheet`;
      }
      const studentWord = count === 1 ? 'student' : 'students';
      return `${count} ${studentWord} · ${pageCount} ${pageWord}`;
    }
    return layoutMode === 'half-sheet' ? '2 half-sheet awards · 1 sheet' : '1 award · 1 sheet';
  }, [recipientMode, batchNames.length, pageCount, layoutMode]);

  const showCycleOption = recipientMode === 'batch' || layoutMode === 'half-sheet';

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Award Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            1. Award Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* One-Click Award Presets */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Quick Presets</span>
          <div className="grid grid-cols-2 gap-1.5">
            {AWARD_PRESETS.map((preset) => {
              const isMatch =
                awardTitle === preset.awardTitle && ribbonText === preset.ribbonText;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`px-2.5 py-2 rounded-lg border text-xs font-medium text-left truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isMatch
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-title" className="text-xs font-medium text-slate-700">
              Certificate Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {awardTitle.length}/48
            </span>
          </div>
          <input
            id="award-title"
            type="text"
            value={awardTitle}
            maxLength={48}
            onChange={(e) => updateFormField('awardTitle', e.target.value)}
            placeholder="Certificate of Achievement"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Award Ribbon */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-ribbon" className="text-xs font-medium text-slate-700">
              Award Ribbon
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {ribbonText.length}/40
            </span>
          </div>
          <input
            id="award-ribbon"
            type="text"
            value={ribbonText}
            maxLength={40}
            onChange={(e) => updateFormField('ribbonText', e.target.value)}
            placeholder="ROAR-SOME JOB!"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Recipients Mode (Single vs Class List) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Recipient Mode</span>
            <span className="text-[11px] text-slate-500 font-tabular">{sheetSummary}</span>
          </div>

          <div
            role="group"
            aria-label="Recipient mode"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'single', label: 'Single Recipient' },
                { id: 'batch', label: 'Class List (Multi-Page)' },
              ] as const
            ).map((mode) => {
              const active = recipientMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('recipientMode', mode.id)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {recipientMode === 'single' ? (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="recipient-name" className="text-xs font-medium text-slate-700">
                  Recipient Name
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {recipientName.length}/44
                </span>
              </div>
              <input
                id="recipient-name"
                type="text"
                value={recipientName}
                maxLength={44}
                onChange={(e) => updateFormField('recipientName', e.target.value)}
                placeholder="Leave blank for handwritten fill-in line"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>
          ) : (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="recipient-list" className="text-xs font-medium text-slate-700">
                  Student Names (one per line)
                </label>
                <div className="flex items-center gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => updateFormField('recipientList', SAMPLE_CLASS_LIST)}
                    className="text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
                  >
                    Sample
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => updateFormField('recipientList', '')}
                    className="text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
                  >
                    Clear
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-400 font-mono font-tabular">
                    {batchNames.length}/{MAX_BATCH_RECIPIENTS}
                  </span>
                </div>
              </div>
              <textarea
                id="recipient-list"
                rows={4}
                value={recipientList}
                maxLength={1200}
                onChange={(e) => updateFormField('recipientList', e.target.value)}
                placeholder={'Liam Parker\nMaya Chen\nNoah Brooks'}
                className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y leading-relaxed"
              />
            </div>
          )}
        </div>

        {/* Achievement Message */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="award-message" className="text-xs font-medium text-slate-700">
              Achievement Message
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {message.length}/140
            </span>
          </div>
          <textarea
            id="award-message"
            rows={3}
            value={message}
            maxLength={140}
            onChange={(e) => updateFormField('message', e.target.value)}
            placeholder="For showing outstanding curiosity, kindness, and effort..."
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-none leading-relaxed"
          />
        </div>

        {/* Presented By & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="presented-by" className="text-xs font-medium text-slate-700">
                Presented By
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {presentedBy.length}/48
              </span>
            </div>
            <input
              id="presented-by"
              type="text"
              value={presentedBy}
              maxLength={48}
              onChange={(e) => updateFormField('presentedBy', e.target.value)}
              placeholder="Ms. Carter · Room 104"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="award-date" className="text-xs font-medium text-slate-700">
                Date
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {awardDate.length}/32
              </span>
            </div>
            <input
              id="award-date"
              type="text"
              value={awardDate}
              maxLength={32}
              onChange={(e) => updateFormField('awardDate', e.target.value)}
              placeholder="May 15, 2026"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Layout & Dinosaur */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
          2. Layout &amp; Dinosaur
        </h2>

        {/* Sheet Layout Toggle */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sheet Layout</span>
          <div
            role="group"
            aria-label="Sheet layout"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'full-page', label: 'Full Page (1 per sheet)' },
                { id: 'half-sheet', label: 'Half-Sheet (2 per sheet)' },
              ] as const
            ).map((option) => {
              const active = layoutMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('layoutMode', option.id)}
                  className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Dinosaur Mascot Cards */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Dinosaur Mascot</span>
          <div
            role="radiogroup"
            aria-label="Dinosaur mascot"
            className="grid grid-cols-2 gap-2"
          >
            {DINOSAUR_OPTIONS.map((dino) => {
              const isSelected = dinosaurId === dino.id;
              return (
                <button
                  key={dino.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('dinosaurId', dino.id)}
                  className={`p-2.5 rounded-xl border-2 text-left transition-colors flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div
                    className="w-11 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0 p-1"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 160 110"
                      width={36}
                      height={25}
                      className="w-full h-full block"
                    >
                      <DinosaurVector dinosaurId={dino.id} colors={PREVIEW_ICON_COLORS} />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {dino.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate leading-tight mt-0.5">
                      {dino.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Cycle All 4 Dinosaurs across Multi-Award Output */}
        {showCycleOption ? (
          <label className="flex items-center gap-2.5 pt-0.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={cycleDinosaurs}
              onChange={(e) => updateFormField('cycleDinosaurs', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            <span className="text-xs text-slate-700">
              Cycle all 4 dinosaurs across awards
            </span>
          </label>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">Live preview</span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so certificate frames,
          36 pt safe margins, and dinosaur vector lines print with exact proportions.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Easy Half-Sheet Trimming
          </strong>
          When using Half-Sheet (2 per sheet), slice cleanly along the centered dashed{' '}
          <span className="font-mono text-[11px]">TRIM HERE</span> guide for two landscape awards
          per page.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Cardstock &amp; Ink Tips
          </strong>
          Print Pro color themes on matte white cardstock for framing, or pick Ink Saver on
          colored paper for crisp, low-ink classroom batches.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <CertificateCanvas
          awardTitle={awardTitle}
          ribbonText={ribbonText}
          message={message}
          presentedBy={presentedBy}
          awardDate={awardDate}
          layoutMode={layoutMode}
          pages={pages}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
