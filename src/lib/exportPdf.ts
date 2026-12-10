import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { setPdfExporting } from "./pdfExportState";

const SECTION_SELECTOR = "[data-pdf-section]";
const PAGE_BG = "#ffffff";
const IMAGE_LOAD_TIMEOUT_MS = 6000;

const imageDataUrlCache = new Map<string, Promise<string | null>>();

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function waitForImage(img: HTMLImageElement) {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve();

  const decoded = img.decode?.().catch(() => undefined) ?? Promise.resolve();
  const loaded = new Promise<void>((resolve) => {
    const done = () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      resolve();
    };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });

  return Promise.race([
    decoded.then(() => undefined),
    loaded,
    new Promise<void>((resolve) => setTimeout(resolve, IMAGE_LOAD_TIMEOUT_MS)),
  ]);
}

function imageUrlToDataUrl(src: string) {
  if (!src || src.startsWith("data:")) return Promise.resolve(src || null);

  let url: string;
  try {
    url = new URL(src, document.baseURI).href;
  } catch {
    return Promise.resolve(null);
  }

  const cached = imageDataUrlCache.get(url);
  if (cached) return cached;

  const request = fetch(url, { cache: "force-cache" })
    .then(async (res) => {
      if (!res.ok) return null;
      const blob = await res.blob();
      const isSvg =
        blob.type.includes("svg") || new URL(url).pathname.endsWith(".svg");

      if (isSvg) {
        const svg = await blob.text();
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      }

      return blobToDataUrl(blob);
    })
    .catch(() => null);

  imageDataUrlCache.set(url, request);
  return request;
}

async function embedImagesForExport(root: HTMLElement) {
  const restorers: Array<() => void> = [];
  const images = Array.from(root.querySelectorAll<HTMLImageElement>("img"));

  await Promise.all(
    images.map(async (img) => {
      const originalSrc = img.getAttribute("src");
      const originalSrcset = img.getAttribute("srcset");
      const originalLoading = img.getAttribute("loading");
      const source = img.currentSrc || img.src || originalSrc;

      if (!source) return;

      restorers.push(() => {
        if (originalSrc === null) img.removeAttribute("src");
        else img.setAttribute("src", originalSrc);

        if (originalSrcset === null) img.removeAttribute("srcset");
        else img.setAttribute("srcset", originalSrcset);

        if (originalLoading === null) img.removeAttribute("loading");
        else img.setAttribute("loading", originalLoading);
      });

      img.setAttribute("loading", "eager");
      img.removeAttribute("srcset");

      const dataUrl = await imageUrlToDataUrl(source);
      if (dataUrl) img.setAttribute("src", dataUrl);
      await waitForImage(img);
    }),
  );

  return () => restorers.forEach((restore) => restore());
}

function parseCssColor(
  input: string,
): { r: number; g: number; b: number; a?: number } | null {
  if (!input) return null;
  const s = input.trim();
  const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }
  const m = s.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const parts = m[1].split(",").map((p) => parseFloat(p.trim()));
    if (parts.length >= 3) {
      return {
        r: Math.round(parts[0]),
        g: Math.round(parts[1]),
        b: Math.round(parts[2]),
        a: parts[3] ?? 1,
      };
    }
  }
  return null;
}

/**
 * Walk up from the given element and return the first non-transparent
 * background-color found. Sections often rely on an ancestor (e.g. <main>)
 * for their background, so snapshotting the section alone would lose it.
 */
function resolveEffectiveBackground(el: HTMLElement): string | null {
  let cur: HTMLElement | null = el;
  while (cur) {
    const bg = getComputedStyle(cur).backgroundColor;
    const parsed = parseCssColor(bg);
    if (parsed && (parsed.a === undefined || parsed.a > 0)) {
      return `rgb(${parsed.r}, ${parsed.g}, ${parsed.b})`;
    }
    cur = cur.parentElement;
  }
  return null;
}

export async function exportElementToPdf(
  root: HTMLElement,
  filename = "curriculum.pdf",
  onProgress?: (current: number, total: number) => void,
) {
  document.body.classList.add("pdf-exporting");
  setPdfExporting(true);

  // Font-reset CSS — injected into the *cloned* document inside html2canvas
  // (via onclone), NOT into the live page, so the user doesn't see fonts swap
  // while the snapshot runs.
  const pdfFontResetCss = [
    "html, body, body * {",
    "  font-family: Arial, Tahoma, 'Segoe UI', sans-serif !important;",
    "  letter-spacing: normal !important;",
    "  word-spacing: normal !important;",
    "  font-feature-settings: normal !important;",
    "}",
    "[dir='rtl'], [dir='rtl'] * { text-align: right !important; }",
  ].join("\n");

  // Allow React to re-render with exporting state (expand modules, swap GIFs,
  // mount static placeholders) and CSS reset to apply before snapshotting.
  await new Promise((r) => requestAnimationFrame(() => r(null)));
  await new Promise((r) => setTimeout(r, 1500));

  const srcDir = document.documentElement.getAttribute("dir") ?? "ltr";
  const srcLang = document.documentElement.getAttribute("lang") ?? "en";

  try {
    const sections = Array.from(
      root.querySelectorAll<HTMLElement>(SECTION_SELECTOR),
    );

    if (sections.length === 0) {
      console.warn("No [data-pdf-section] elements found");
      return;
    }

    // We size each PDF page to fit its section exactly (no forced letter
    // aspect ratio) so short sections like the hero don't sit inside huge
    // empty pages. The first page is initialized lazily once we know the
    // first section's aspect ratio.
    let pdf: jsPDF | null = null;
    const PAGE_WIDTH_PX = 1200;
    const margin = 32;
    const innerW = PAGE_WIDTH_PX - margin * 2;

    // CSS applied only inside the html2canvas clone. html2canvas-pro renders
    // box-shadow on rounded cards as four disconnected corner blobs, so we
    // strip shadows entirely for the snapshot — the cards keep their borders
    // and background but lose the broken "shadow frames".
    const pdfCardResetCss = [
      "*, *::before, *::after {",
      "  box-shadow: none !important;",
      "  filter: none !important;",
      "  backdrop-filter: none !important;",
      "  -webkit-backdrop-filter: none !important;",
      "}",
    ].join("\n");

    const yieldToBrowser = (ms = 0) =>
      new Promise<void>((r) =>
        requestAnimationFrame(() => setTimeout(r, ms)),
      );

    // Cap canvas resolution so html2canvas doesn't allocate huge buffers
    // that lock the main thread for seconds at a time.
    const MAX_CANVAS_WIDTH = 1400;

    const canvasToJpegDataUrl = (canvas: HTMLCanvasElement, quality = 0.9) =>
      new Promise<string>((resolve, reject) => {
        let settled = false;
        const fallback = () => {
          if (settled) return;
          settled = true;
          try {
            resolve(canvas.toDataURL("image/jpeg", quality));
          } catch (err) {
            reject(err);
          }
        };
        try {
          canvas.toBlob(
            (blob) => {
              if (settled) return;
              if (!blob) {
                fallback();
                return;
              }
              settled = true;
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = () => {
                try {
                  resolve(canvas.toDataURL("image/jpeg", quality));
                } catch (err) {
                  reject(err);
                }
              };
              reader.readAsDataURL(blob);
            },
            "image/jpeg",
            quality,
          );
        } catch {
          fallback();
        }
      });

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];

      onProgress?.(i, sections.length);
      await yieldToBrowser(60);

      const sectionWidth = section.scrollWidth || section.offsetWidth || 1200;
      const renderScale = Math.min(1, MAX_CANVAS_WIDTH / sectionWidth);
      const effectiveBg = resolveEffectiveBackground(section) ?? PAGE_BG;
      const restoreImages = await embedImagesForExport(section);

      let canvas: HTMLCanvasElement;
      try {
        canvas = await html2canvas(section, {
          scale: renderScale,
          useCORS: true,
          allowTaint: false,
          backgroundColor: effectiveBg,
          windowWidth: section.scrollWidth,
          windowHeight: section.scrollHeight,
          logging: false,
          imageTimeout: IMAGE_LOAD_TIMEOUT_MS,
          removeContainer: true,
          onclone: (clonedDoc, clonedEl) => {
            const styleEl = clonedDoc.createElement("style");
            styleEl.textContent = pdfFontResetCss + "\n" + pdfCardResetCss;
            clonedDoc.head.appendChild(styleEl);
            clonedDoc.documentElement.setAttribute("dir", srcDir);
            clonedDoc.documentElement.setAttribute("lang", srcLang);
            if (clonedDoc.body) {
              clonedDoc.body.setAttribute("dir", srcDir);
              clonedDoc.body.setAttribute("lang", srcLang);
              clonedDoc.body.classList.add("pdf-exporting");
            }
            (clonedEl as HTMLElement).setAttribute("dir", srcDir);
            (clonedEl as HTMLElement).setAttribute("lang", srcLang);
            (clonedEl as HTMLElement).style.backgroundColor = effectiveBg;
            clonedDoc
              .querySelectorAll<HTMLElement>("[data-pdf-section]")
              .forEach((el) => {
                el.setAttribute("dir", srcDir);
                el.setAttribute("lang", srcLang);
              });
          },
        });
      } finally {
        restoreImages();
      }

      await yieldToBrowser();

      // Compute exact page height for this section so the page fits it.
      const drawW = innerW;
      const drawH = (canvas.height * innerW) / canvas.width;
      const pageWidth = PAGE_WIDTH_PX;
      const pageHeight = drawH + margin * 2;

      // Match orientation to actual aspect so jsPDF doesn't silently swap
      // width/height (which happens when orientation contradicts the given
      // format dimensions).
      const orient = pageHeight >= pageWidth ? "portrait" : "landscape";

      if (!pdf) {
        pdf = new jsPDF({
          unit: "px",
          format: [pageWidth, pageHeight],
          orientation: orient,
          compress: true,
          hotfixes: ["px_scaling"],
        });
      } else {
        pdf.addPage([pageWidth, pageHeight], orient);
      }

      const pageFill = parseCssColor(effectiveBg) ?? { r: 255, g: 255, b: 255 };
      pdf.setFillColor(pageFill.r, pageFill.g, pageFill.b);
      pdf.rect(0, 0, pageWidth, pageHeight, "F");

      const x = margin;
      const y = margin;

      const imgData = await canvasToJpegDataUrl(canvas, 0.82);

      await yieldToBrowser();

      pdf.addImage(imgData, "JPEG", x, y, drawW, drawH);

      canvas.width = 0;
      canvas.height = 0;

      await yieldToBrowser(40);
    }

    if (!pdf) return;


    onProgress?.(sections.length, sections.length);

    await yieldToBrowser();
    // pdf.save() serializes the whole document synchronously; build the blob
    // and trigger the download via an object URL so we can yield around it.
    const blob = pdf.output("blob");
    await yieldToBrowser();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } finally {
    document.body.classList.remove("pdf-exporting");
    setPdfExporting(false);
  }
}
