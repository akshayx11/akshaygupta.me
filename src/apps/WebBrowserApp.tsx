import { useEffect, useState } from "react";
import { type WindowProps } from "prozilla-os";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Globe,
  RotateCw,
  ShieldAlert,
} from "lucide-react";
import { PROFILE } from "../data/profile";
import { APP_ICONS } from "../utils/icons";

export interface BrowserBookmark {
  key: string;
  title: string;
  url: string;
  displayUrl: string;
  icon: string;
  embeddable: boolean;
  subtitle: string;
  highlights: string[];
}

export const BOOKMARKS: BrowserBookmark[] = [
  {
    key: "linkedin",
    title: "LinkedIn",
    url: PROFILE.links.linkedin,
    displayUrl: "https://www.linkedin.com/in/akshayx11/",
    icon: APP_ICONS.linkedin,
    embeddable: false,
    subtitle: "Software Engineer III at JPMorgan Chase & Co. · Ex-McKinsey, Lumen, Snapwiz",
    highlights: [
      "8+ years designing enterprise backend & full-stack systems",
      "Open Banking (FDX), Distributed Systems, Java, Spring Boot, Kafka, AWS",
      "AI Engineering Platforms (DevKit, LLMs, AI Agents, MCP, RAG)",
    ],
  },
  {
    key: "github",
    title: "GitHub",
    url: PROFILE.links.github,
    displayUrl: "https://github.com/akshayx11",
    icon: APP_ICONS.github,
    embeddable: false,
    subtitle: "@akshayx11 · Open-source projects, experiments & portfolio",
    highlights: [
      "Repositories across Java, Spring Boot, Python, Node.js, React & TypeScript",
      "akshaygupta.me interactive OS portfolio & 3D WebGL showcase",
    ],
  },
  {
    key: "goodsenpai",
    title: "GoodSenpai",
    url: PROFILE.links.goodsenpai,
    displayUrl: "https://goodsenpai.com/akshayguptame",
    icon: APP_ICONS.goodsenpai,
    embeddable: true,
    subtitle: "Akshay Kumar Gupta on GoodSenpai",
    highlights: [
      "Mentor / community profile at goodsenpai.com/akshayguptame",
    ],
  },
  {
    key: "lite",
    title: "Lite Version",
    url: PROFILE.links.lite,
    displayUrl: "https://akshaygupta.me/lite.html",
    icon: APP_ICONS.lite,
    embeddable: true,
    subtitle: "Fast single-page classic portfolio view",
    highlights: [
      "Clean single-page overview of experience, projects, skills, and contact form",
    ],
  },
  {
    key: "intro",
    title: "3D Intro",
    url: PROFILE.links.intro,
    displayUrl: "https://akshaygupta.me/intro.html",
    icon: APP_ICONS.intro3d,
    embeddable: true,
    subtitle: "Interactive Three.js 3D portfolio experience",
    highlights: [
      "Scroll-driven 3D space showcasing Open Banking, DevKit, Cloud Manager & Edulastic",
    ],
  },
];

export interface WebBrowserProps extends WindowProps {
  initialKey?: string;
}

export function WebBrowserApp({ initialKey = "linkedin", setTitle }: WebBrowserProps) {
  const initialIndex = Math.max(
    0,
    BOOKMARKS.findIndex((b) => b.key === initialKey)
  );
  const [history, setHistory] = useState<string[]>([BOOKMARKS[initialIndex].key]);
  const [historyPos, setHistoryPos] = useState<number>(0);
  const [reloadTick, setReloadTick] = useState<number>(0);
  const [forceEmbed, setForceEmbed] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const activeKey = history[historyPos] ?? "linkedin";
  const activeSite = BOOKMARKS.find((b) => b.key === activeKey) ?? BOOKMARKS[0];
  const [addressInput, setAddressInput] = useState<string>(activeSite.displayUrl);

  useEffect(() => {
    setAddressInput(activeSite.displayUrl);
    setForceEmbed(false);
    setTitle?.(`${activeSite.title} — Browser`);
  }, [activeSite, setTitle]);

  const navigateTo = (key: string) => {
    if (key === activeKey) {
      setReloadTick((n) => n + 1);
      return;
    }
    const nextHistory = history.slice(0, historyPos + 1);
    nextHistory.push(key);
    setHistory(nextHistory);
    setHistoryPos(nextHistory.length - 1);
  };

  const canGoBack = historyPos > 0;
  const canGoForward = historyPos < history.length - 1;

  const openInNewWindow = () => {
    window.open(activeSite.url, "_blank", "noopener,noreferrer");
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(activeSite.displayUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const shouldShowIframe = activeSite.embeddable || forceEmbed;

  return (
    <div className="os-browser-shell">
      <div className="os-browser-toolbar">
        <div className="os-browser-nav-btns">
          <button
            type="button"
            className="os-browser-icon-btn"
            disabled={!canGoBack}
            onClick={() => setHistoryPos((p) => Math.max(0, p - 1))}
            title="Back"
            aria-label="Back"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            className="os-browser-icon-btn"
            disabled={!canGoForward}
            onClick={() => setHistoryPos((p) => Math.min(history.length - 1, p + 1))}
            title="Forward"
            aria-label="Forward"
          >
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="os-browser-icon-btn"
            onClick={() => setReloadTick((n) => n + 1)}
            title="Reload"
            aria-label="Reload"
          >
            <RotateCw size={14} />
          </button>
        </div>

        <div className="os-browser-address">
          <Globe size={14} className="os-browser-address-icon" />
          <input
            type="text"
            value={addressInput}
            readOnly
            aria-label="Current URL"
          />
          <button
            type="button"
            className="os-browser-copy-btn"
            onClick={copyUrl}
            title="Copy URL"
            aria-label="Copy URL"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>

        <button
          type="button"
          className="os-action-btn primary os-browser-external-btn"
          onClick={openInNewWindow}
        >
          <ExternalLink size={14} />
          <span>Open in New Window</span>
        </button>
      </div>

      <div className="os-browser-bookmarks" role="navigation" aria-label="Bookmarks">
        {BOOKMARKS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`os-bookmark-chip ${item.key === activeSite.key ? "active" : ""}`}
            onClick={() => navigateTo(item.key)}
          >
            <img src={item.icon} alt="" width={14} height={14} className="os-inline-icon" />
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div className="os-browser-viewport">
        {shouldShowIframe ? (
          <iframe
            key={`${activeSite.key}-${reloadTick}`}
            src={activeSite.url}
            title={activeSite.title}
            className="os-browser-iframe"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
        ) : (
          <div className="os-browser-preview-wrap">
            <div className="os-card os-browser-preview-card">
              <div className="os-browser-preview-head">
                <img
                  src={activeSite.icon}
                  alt={activeSite.title}
                  width={52}
                  height={52}
                  className="os-browser-preview-logo"
                />
                <div>
                  <h2>{activeSite.title} — Akshay Kumar Gupta</h2>
                  <p className="os-accent-text">{activeSite.displayUrl}</p>
                </div>
              </div>

              <p className="os-muted">{activeSite.subtitle}</p>

              <ul className="os-list">
                {activeSite.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>

              <div className="os-browser-notice">
                <ShieldAlert size={15} />
                <span>
                  {activeSite.title} restricts direct embedded previews via browser security headers (X-Frame-Options). Open it in a new browser window or try inline preview below.
                </span>
              </div>

              <div className="os-quick-grid">
                <button
                  type="button"
                  className="os-action-btn primary"
                  onClick={openInNewWindow}
                >
                  <ExternalLink size={15} />
                  <span>Open {activeSite.title} in New Window</span>
                </button>
                <button
                  type="button"
                  className="os-action-btn"
                  onClick={copyUrl}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? "Copied Link" : "Copy Link"}</span>
                </button>
                <button
                  type="button"
                  className="os-action-btn"
                  onClick={() => setForceEmbed(true)}
                >
                  <Globe size={15} />
                  <span>Try Inline Embed</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
