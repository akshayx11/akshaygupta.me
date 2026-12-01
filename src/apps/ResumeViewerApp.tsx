import { useEffect } from "react";
import { type VirtualFile, type WindowProps } from "prozilla-os";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PROFILE } from "../data/profile";

export interface ResumeViewerProps extends WindowProps {
  file?: VirtualFile;
}

export function ResumeViewerApp({ file, setTitle }: ResumeViewerProps) {
  const pdfUrl = file?.source || PROFILE.resumeUrl;
  const displayName = file?.id || PROFILE.resumeFileName;

  useEffect(() => {
    setTitle?.(displayName);
  }, [displayName, setTitle]);

  return (
    <div className="os-pdf-shell">
      <div className="os-pdf-toolbar">
        <div className="os-pdf-title">
          <FileText size={16} />
          <span>{displayName}</span>
        </div>
        <div className="os-pdf-actions">
          <a className="os-action-btn primary" href={pdfUrl} download={PROFILE.resumeFileName}>
            <Download size={14} />
            <span>Download PDF</span>
          </a>
          <a className="os-action-btn" href={pdfUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={14} />
            <span>Open in New Tab</span>
          </a>
        </div>
      </div>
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
    </div>
  );
}
