import { useState } from "react";
import {
  BOOK_REGISTRY_250,
  formatBookPackageMarkdown,
  generateAutonomousBookPackage,
  validateAutonomousBookPackage,
  type AutonomousBookPackage,
  type AutonomousBookPage,
} from "@bennie/canon";
import {
  CheckCircle2,
  Download,
  FileText,
  Printer,
  Send,
  Sparkles,
  Wand2,
  XCircle,
} from "lucide-react";

interface AutonomousBookFactoryProps {
  ownerAccessToken?: string;
  savedDrafts: Record<number, AutonomousBookPackage>;
  onSaveDraft: (pkg: AutonomousBookPackage) => void;
  onClearDraft: (bookNumber: number) => void;
  onSubmitBookForProduction: (
    bookNumber: number,
    bookCode: string,
    title: string,
    qaSummary: string
  ) => void;
}

type PrintSizeId = "8.625x8.75" | "8.625x11.25" | "8.75x11.75";

const PRINT_SIZE_PRESETS: Record<
  PrintSizeId,
  {
    id: PrintSizeId;
    widthIn: number;
    heightIn: number;
    label: string;
    shortLabel: string;
    kdpTrimSpec: string;
  }
> = {
  "8.625x8.75": {
    id: "8.625x8.75",
    widthIn: 8.625,
    heightIn: 8.75,
    label: "8.625 × 8.75 in (KDP 8.5×8.5 Square Bleed)",
    shortLabel: "8.625×8.75 in",
    kdpTrimSpec:
      "8.5 × 8.5 in Trim (Premium Color, With Bleed — 8.625 × 8.75 in interior PDF, 0.68 in safe margins)",
  },
  "8.625x11.25": {
    id: "8.625x11.25",
    widthIn: 8.625,
    heightIn: 11.25,
    label: "8.625 × 11.25 in (KDP 8.5×11 Portrait Bleed)",
    shortLabel: "8.625×11.25 in",
    kdpTrimSpec:
      "8.5 × 11 in Trim (Premium Color, With Bleed — 8.625 × 11.25 in interior PDF, 0.68 in safe margins)",
  },
  "8.75x11.75": {
    id: "8.75x11.75",
    widthIn: 8.75,
    heightIn: 11.75,
    label: "8.75 × 11.75 in (Custom Tall Portrait Bleed)",
    shortLabel: "8.75×11.75 in",
    kdpTrimSpec:
      "Custom Tall Portrait Print (Full-Bleed 8.75 × 11.75 in interior PDF — for custom/offset printers; use 8.625 × 11.25 in for Amazon KDP)",
  },
};

function getPageImageSrc(page: AutonomousBookPage, origin?: string): string {
  if (page.mapSvg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(page.mapSvg)}`;
  }
  return origin ? `${origin}${page.artAsset}` : page.artAsset;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function AutonomousBookFactory({
  ownerAccessToken,
  savedDrafts,
  onSaveDraft,
  onClearDraft,
  onSubmitBookForProduction,
}: AutonomousBookFactoryProps) {
  const [selectedBookNum, setSelectedBookNum] = useState<number>(1);
  const [templatePkg, setTemplatePkg] = useState<AutonomousBookPackage>(() =>
    generateAutonomousBookPackage(1)
  );
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [isEnhancingLlm, setIsEnhancingLlm] = useState<boolean>(false);
  const [activePreviewPage, setActivePreviewPage] = useState<number>(1);
  const [printSizeId, setPrintSizeId] = useState<PrintSizeId>("8.625x8.75");

  const activePrintSize = PRINT_SIZE_PRESETS[printSizeId];
  const pkg = savedDrafts[selectedBookNum] ?? templatePkg;

  const handleSelectBook = (bookNum: number) => {
    setSelectedBookNum(bookNum);
    setTemplatePkg(generateAutonomousBookPackage(bookNum));
    setActivePreviewPage(1);
    setSubmittedNotice(null);
  };

  const handleRunPipeline = (bookNum: number) => {
    if (savedDrafts[bookNum]) {
      const confirmed = window.confirm(
        `BOOK-${String(bookNum).padStart(3, "0")} has AI-enhanced prose in this session. Regenerating from the canon template will replace that draft. Continue?`
      );
      if (!confirmed) return;
      onClearDraft(bookNum);
    }
    setSelectedBookNum(bookNum);
    setTemplatePkg(generateAutonomousBookPackage(bookNum));
    setActivePreviewPage(1);
    setSubmittedNotice(null);
  };

  const handleEnhanceWithLlm = async () => {
    setIsEnhancingLlm(true);
    setSubmittedNotice(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (ownerAccessToken) {
        headers.Authorization = `Bearer ${ownerAccessToken}`;
      }
      const resp = await fetch("/.netlify/functions/generate-book-prose", {
        method: "POST",
        headers,
        body: JSON.stringify({ bookNumber: pkg.bookNumber, package: pkg }),
      });
      const data = (await resp.json().catch(() => null)) as {
        ok?: boolean;
        provider?: string;
        model?: string;
        pages?: AutonomousBookPage[];
        message?: string;
      } | null;
      if (!resp.ok || !data?.ok || !Array.isArray(data.pages)) {
        setSubmittedNotice(
          data?.message ??
            "LLM prose worker is not active locally — deploy on Netlify with GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY to enable bespoke AI prose."
        );
        return;
      }
      const updatedDraft = { ...pkg, pages: data.pages };
      const qaReport = validateAutonomousBookPackage(updatedDraft);
      const nextPkg = { ...updatedDraft, qaReport };
      onSaveDraft(nextPkg);
      setSubmittedNotice(
        `Enhanced ${pkg.bookCode} prose via ${data.provider ?? "LLM"} (${data.model ?? "model"}) — Canon QA: ${qaReport.passedCount}/${qaReport.totalCount} passed.`
      );
    } catch {
      setSubmittedNotice(
        "Could not reach /.netlify/functions/generate-book-prose. Add GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY in Netlify Environment Variables."
      );
    } finally {
      setIsEnhancingLlm(false);
    }
  };

  const handleDownloadMarkdown = () => {
    const updatedDraft = {
      ...pkg,
      kdpMetadata: {
        ...pkg.kdpMetadata,
        trimSize: activePrintSize.kdpTrimSpec,
      },
    };
    const pkgWithSelectedPrintSpec: AutonomousBookPackage = {
      ...updatedDraft,
      qaReport: validateAutonomousBookPackage(updatedDraft),
    };
    const md = formatBookPackageMarkdown(pkgWithSelectedPrintSpec);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${pkg.bookCode.toLowerCase()}-${activePrintSize.id}-kdp-upload-kit.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${pkg.bookCode.toLowerCase()}-autonomous-package.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintKdpPdf = () => {
    const origin = window.location.origin;
    const win = window.open("", "_blank");
    if (!win) {
      setSubmittedNotice("Please allow pop-ups to open the 24-page KDP print preview window.");
      return;
    }
    win.opener = null;

    const pagesHtml = pkg.pages
      .map((page) => {
        const imgUrl = getPageImageSrc(page, origin);
        const topBanner =
          page.pageNumber === 1
            ? `<div class="kdp-cover-top"><h1>${escapeHtml(pkg.title)}</h1><div class="byline">By Josie M. Morris · Whiskerly Woods</div></div>`
            : "";
        const pageNumPill =
          page.pageNumber > 1 ? `<span class="kdp-page-num">${page.pageNumber}</span>` : "";
        return `
          <section class="kdp-page">
            <img class="kdp-art-bg ${page.mapSvg ? "is-map" : ""}" src="${escapeHtml(imgUrl)}" alt="${escapeHtml(page.heading)}" />
            ${topBanner}
            <div class="kdp-text-overlay">
              <h2>${escapeHtml(page.heading)}</h2>
              <p>${escapeHtml(page.bodyText)}</p>
              ${pageNumPill}
            </div>
          </section>
        `;
      })
      .join("\n");

    const { widthIn, heightIn, shortLabel } = activePrintSize;

    win.document.open();
    win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(pkg.title)} (24-Page Full-Bleed Text-Over-Art Interior — ${shortLabel})</title>
  <style>
    @page { size: ${widthIn}in ${heightIn}in; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Georgia, "Times New Roman", serif; background: #f3eadb; color: #2d1e12; }
    .toolbar { position: sticky; top: 0; z-index: 10; background: #2d1e12; color: #fff8e8; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; font-family: system-ui, sans-serif; }
    .toolbar button { background: #f26a2e; color: white; border: none; border-radius: 999px; padding: 8px 18px; font-weight: 700; cursor: pointer; }
    .kdp-page { position: relative; width: ${widthIn}in; height: ${heightIn}in; margin: 16px auto; overflow: hidden; background: #fffcf4; page-break-after: always; break-after: page; }
    .kdp-art-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .kdp-art-bg.is-map { object-fit: contain; object-position: top center; background: #fff8e0; padding-top: 0.35in; }
    .kdp-cover-top { position: absolute; top: 0; left: 0; right: 0; padding: 0.58in 0.72in 0.85in; text-align: center; background: linear-gradient(to bottom, rgba(255,252,244,0.92) 0%, rgba(255,252,244,0.78) 65%, rgba(255,252,244,0) 100%); }
    .kdp-cover-top h1 { margin: 0; font-size: 28pt; line-height: 1.15; color: #2d1e12; }
    .kdp-cover-top .byline { margin-top: 6px; font-family: system-ui, sans-serif; font-size: 11.5pt; font-weight: 700; color: #1e78c8; }
    .kdp-text-overlay { position: absolute; left: 0; right: 0; bottom: 0; padding: 0.95in 0.72in 0.68in; background: linear-gradient(to top, rgba(255,252,244,0.93) 0%, rgba(255,252,244,0.84) 68%, rgba(255,252,244,0) 100%); }
    .kdp-text-overlay h2 { margin: 0 0 8px; font-size: 19pt; color: #2d1e12; }
    .kdp-text-overlay p { margin: 0; font-size: 13pt; line-height: 1.48; color: #402a18; }
    .kdp-page-num { position: absolute; right: 0.68in; bottom: 0.36in; font-family: system-ui, sans-serif; font-size: 10pt; font-weight: 700; color: #5c4330; background: rgba(255,254,250,0.9); border: 1px solid #e8d0a4; border-radius: 999px; padding: 2px 10px; }
    @media print {
      body { background: white; }
      .toolbar { display: none; }
      .kdp-page { margin: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span><strong>${escapeHtml(pkg.bookCode)}: ${escapeHtml(pkg.title)}</strong> — 24-Page ${shortLabel} Full-Bleed Interior (Pages 1–24)</span>
    <button onclick="window.print()">Save / Print 24-Page PDF (${shortLabel})</button>
  </div>
  ${pagesHtml}
</body>
</html>`);
    win.document.close();
  };

  const handleQueueForApproval = () => {
    onSubmitBookForProduction(
      pkg.bookNumber,
      pkg.bookCode,
      pkg.title,
      `${pkg.qaReport.passedCount}/${pkg.qaReport.totalCount} Canon QA passed`
    );
    setSubmittedNotice(
      `${pkg.bookCode} ("${pkg.title}") marked In-Production and added to your RED-tier Approval Center queue.`
    );
  };

  const previewPage = pkg.pages[activePreviewPage - 1] ?? pkg.pages[0];

  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="rounded-3xl border border-[#e3cba0] bg-gradient-to-br from-[#fff5d6] via-[#fffaf0] to-[#eaf6fd] p-6 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-800">
              <Wand2 className="h-3.5 w-3.5" />
              BENNIE-AOS-001 · AUTONOMOUS AI BOOK FACTORY
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
              1-Click 24-Page Canon-Checked KDP Book Generator
            </h2>
            <p className="mt-1 text-sm text-[#5c3d24]">
              Pick any of your <strong>250 books</strong> below. The AI worker locks in your fixed
              Whiskerly Woods locations, official 4 siblings &amp; 18 friends, Magical Blue Bow
              emotional arc, 6-point Canon QA check, and print-ready 24-page KDP interior layout.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedBookNum}
              onChange={(e) => handleSelectBook(Number(e.target.value))}
              className="max-w-[290px] rounded-xl border border-[#d9c096] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#3d2817] focus:border-indigo-500 focus:outline-none"
            >
              {BOOK_REGISTRY_250.map((b) => (
                <option key={b.bookNumber} value={b.bookNumber}>
                  BOOK-{String(b.bookNumber).padStart(3, "0")}: {b.title}
                </option>
              ))}
            </select>
            <button
              onClick={() => handleRunPipeline(selectedBookNum)}
              className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Run 14-Step AI Pipeline
            </button>
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#e8d2a8] pt-4">
          <button
            onClick={() => void handleEnhanceWithLlm()}
            disabled={isEnhancingLlm}
            className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-purple-700 disabled:opacity-60"
          >
            <Wand2 className="h-3.5 w-3.5" />
            {isEnhancingLlm ? "Writing Bespoke AI Prose..." : "Enhance Prose with AI (LLM)"}
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d9c096] bg-white px-2 py-1">
            <select
              aria-label="Print PDF Page Size"
              value={printSizeId}
              onChange={(e) => setPrintSizeId(e.target.value as PrintSizeId)}
              className="rounded-full bg-transparent px-2 py-1 text-xs font-extrabold text-[#3d2817] focus:outline-none"
            >
              {Object.values(PRINT_SIZE_PRESETS).map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
            <button
              onClick={handlePrintKdpPdf}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#d86838] px-4 py-1.5 text-xs font-extrabold text-white shadow-xs hover:bg-[#c05427]"
            >
              <Printer className="h-3.5 w-3.5" />
              Save / Print 24-Page PDF ({activePrintSize.shortLabel})
            </button>
          </div>
          <button
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3f9cd8] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#2e85be]"
          >
            <FileText className="h-3.5 w-3.5" />
            Download KDP Upload Kit (.md)
          </button>
          <button
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d9c096] bg-white px-4 py-2 text-xs font-extrabold text-[#5c3d24] hover:bg-[#fff5e2]"
          >
            <Download className="h-3.5 w-3.5" />
            Export Package JSON
          </button>
          <button
            onClick={handleQueueForApproval}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700"
          >
            <Send className="h-3.5 w-3.5" />
            Mark In-Production &amp; Queue for Approval
          </button>
        </div>

        {submittedNotice && (
          <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-900">
            {submittedNotice}
          </div>
        )}
      </div>

      {/* QA Report + KDP Metadata Summary */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-5 shadow-2xs lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#3d2817]">
              Automated Canon &amp; Child-Safety QA
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                pkg.qaReport.readyForOwnerApproval
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-rose-100 text-rose-800"
              }`}
            >
              {pkg.qaReport.passedCount}/{pkg.qaReport.totalCount} Passed
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {pkg.qaReport.checks.map((chk) => (
              <div
                key={chk.id}
                className="flex items-start gap-2.5 rounded-2xl border border-[#efe2c9] bg-[#fffaf0] p-3"
              >
                {chk.passed ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                <div>
                  <div className="text-xs font-extrabold text-[#3d2817]">{chk.label}</div>
                  <div className="text-[11px] text-[#6c4f37]">{chk.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-5 shadow-2xs lg:col-span-6">
          <h3 className="font-display text-lg font-bold text-[#3d2817]">
            Amazon KDP Metadata &amp; Canon Cast
          </h3>
          <div className="mt-3 space-y-2.5 text-xs text-[#5c3d24]">
            <div className="rounded-2xl bg-[#fff8e8] p-3">
              <div className="font-extrabold text-[#3d2817]">{pkg.kdpMetadata.title}</div>
              <div className="text-[#6c4f37]">{pkg.kdpMetadata.subtitle}</div>
              <div className="mt-1.5 text-[11px] leading-relaxed">
                {pkg.kdpMetadata.backCoverBlurb}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[#efe2c9] p-2.5">
                <div className="text-[10px] font-extrabold uppercase text-[#8c6a4a]">
                  Emotion &amp; Blue Bow
                </div>
                <div className="mt-0.5 font-bold text-[#3d2817]">
                  {pkg.emotion.emotion} · {pkg.emotion.blueBowExpression}
                </div>
              </div>
              <div className="rounded-xl border border-[#efe2c9] p-2.5">
                <div className="text-[10px] font-extrabold uppercase text-[#8c6a4a]">
                  KDP Print Spec
                </div>
                <div className="mt-0.5 font-bold text-[#3d2817]">
                  {pkg.kdpMetadata.pageCount}p · ${pkg.kdpMetadata.paperbackPriceUsd.toFixed(2)} PB
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-[#efe2c9] p-2.5">
              <div className="text-[10px] font-extrabold uppercase text-[#8c6a4a]">
                7 KDP Keywords
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {pkg.kdpMetadata.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full bg-[#eaf6fd] px-2.5 py-0.5 text-[11px] font-bold text-[#236a99]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 24-Page Interior Previewer */}
      <div className="rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#3d2817]">
            24-Page Watercolor Interior Preview ({pkg.bookCode})
          </h3>
          <div className="flex flex-wrap gap-1">
            {pkg.pages.map((p) => (
              <button
                key={p.pageNumber}
                onClick={() => setActivePreviewPage(p.pageNumber)}
                className={`h-7 w-7 rounded-full text-[11px] font-extrabold transition ${
                  activePreviewPage === p.pageNumber
                    ? "bg-[#3f9cd8] text-white"
                    : "bg-[#f6ead3] text-[#5c3d24] hover:bg-[#ebd7b0]"
                }`}
              >
                {p.pageNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid items-center gap-5 md:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#e3cba0] bg-[#fff9ec] md:col-span-5">
            <img
              src={getPageImageSrc(previewPage)}
              alt={previewPage.heading}
              className={
                previewPage.mapSvg
                  ? "aspect-[3/2] w-full bg-[#fcf3d6] object-contain"
                  : "aspect-square w-full object-cover"
              }
            />
          </div>
          <div className="space-y-3 md:col-span-7">
            <div className="flex flex-wrap gap-2 text-[11px] font-extrabold">
              <span className="rounded-full bg-[#eaf6fd] px-3 py-1 text-[#236a99]">
                Page {previewPage.pageNumber} of 24
              </span>
              <span className="rounded-full bg-[#fdebe0] px-3 py-1 text-[#9b441d]">
                {previewPage.section}
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">
                {previewPage.locationId}
              </span>
            </div>
            <h4 className="font-display text-2xl font-bold text-[#3d2817]">
              {previewPage.heading}
            </h4>
            <p className="text-sm leading-relaxed text-[#4e341f]">{previewPage.bodyText}</p>
            <div className="rounded-2xl border border-[#efe2c9] bg-[#fffaf0] p-3 text-xs text-[#6c4f37]">
              <strong className="text-[#3d2817]">AI Illustration Prompt:</strong>{" "}
              {previewPage.illustrationPrompt}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
