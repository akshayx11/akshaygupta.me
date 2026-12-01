import { useEffect, useRef, useState } from "react";
import { type VirtualFile, type WindowProps } from "prozilla-os";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Download, ExternalLink, FileText, ZoomIn, ZoomOut } from "lucide-react";
import { PROFILE } from "../data/profile";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ResumeViewerProps extends WindowProps {
  file?: VirtualFile;
}

function isTouchOrIOSDevice(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  return isIOS || isCoarsePointer || window.innerWidth <= 900;
}

export function ResumeViewerApp({ file, setTitle }: ResumeViewerProps) {
  const pdfUrl = file?.source || PROFILE.resumeUrl;
  const displayName = file?.id || PROFILE.resumeFileName;

  const [useCanvasReader] = useState<boolean>(isTouchOrIOSDevice);
  const [numPages, setNumPages] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pagesHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTitle?.(displayName);
  }, [displayName, setTitle]);

  useEffect(() => {
    if (!useCanvasReader) return;

    let cancelled = false;
    let renderTaskCancelers: Array<() => void> = [];

    async function renderPdfPages() {
      const host = pagesHostRef.current;
      const scrollBox = scrollContainerRef.current;
      if (!host || !scrollBox) return;

      setLoading(true);
      setErrorMsg(null);
      host.innerHTML = "";

      try {
        const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdf.numPages);

        const availableWidth = Math.max(scrollBox.clientWidth - 24, 280);
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) return;

          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = (availableWidth / baseViewport.width) * zoom;
          const displayViewport = page.getViewport({ scale: fitScale });
          const renderViewport = page.getViewport({ scale: fitScale * dpr });

          const pageWrap = document.createElement("div");
          pageWrap.className = "os-pdf-page";

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(displayViewport.width)}px`;
          canvas.style.height = `${Math.floor(displayViewport.height)}px`;

          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          pageWrap.appendChild(canvas);
          host.appendChild(pageWrap);

          const task = page.render({
            canvasContext: ctx,
            viewport: renderViewport,
            canvas,
          });
          renderTaskCancelers.push(() => task.cancel());
          await task.promise;
        }
      } catch (err) {
        if (!cancelled) {
          console.error("PDF render error:", err);
          setErrorMsg("Unable to render preview inline. Use Open in New Tab or Download PDF.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void renderPdfPages();

    return () => {
      cancelled = true;
      renderTaskCancelers.forEach((cancel) => cancel());
    };
  }, [pdfUrl, useCanvasReader, zoom]);

  return (
    <div className="os-pdf-shell">
      <div className="os-pdf-toolbar">
        <div className="os-pdf-title">
          <FileText size={16} />
          <span>{displayName}</span>
          {useCanvasReader && numPages > 0 && (
            <span className="os-badge">{numPages} pages</span>
          )}
        </div>
        <div className="os-pdf-actions">
          {useCanvasReader && (
            <>
              <button
                type="button"
                className="os-action-btn"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                title="Zoom out"
                aria-label="Zoom out"
              >
                <ZoomOut size={14} />
              </button>
              <button
                type="button"
                className="os-action-btn"
                onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))}
                title="Zoom in"
                aria-label="Zoom in"
              >
                <ZoomIn size={14} />
              </button>
            </>
          )}
          <a className="os-action-btn primary" href={pdfUrl} download={PROFILE.resumeFileName}>
            <Download size={14} />
            <span>Download</span>
          </a>
          <a className="os-action-btn" href={pdfUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={14} />
            <span>Open</span>
          </a>
        </div>
      </div>

      {useCanvasReader ? (
        <div ref={scrollContainerRef} className="os-pdf-canvas-scroll">
          {loading && <p className="os-pdf-status">Loading resume pages…</p>}
          {errorMsg && <p className="os-pdf-status">{errorMsg}</p>}
          <div ref={pagesHostRef} className="os-pdf-pages-stack" />
        </div>
      ) : (
        <div className="os-pdf-frame-wrap">
          <object data={pdfUrl} type="application/pdf" className="os-pdf-frame" aria-label={displayName}>
            <iframe src={pdfUrl} title={displayName} className="os-pdf-frame" />
            <div className="os-pdf-fallback">
              <p>Inline PDF preview is not available in this browser.</p>
              <a className="os-action-btn primary" href={pdfUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} />
                <span>Open Resume PDF</span>
              </a>
            </div>
          </object>
        </div>
      )}
    </div>
  );
}
