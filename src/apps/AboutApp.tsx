import { useWindowsManager, useVirtualRoot, useSystemManager, AppsConfig, type WindowProps } from "prozilla-os";
import { FileText, FolderKanban, Image, Mail, Terminal as TerminalIcon, ExternalLink, Sparkles, Zap } from "lucide-react";
import { PROFILE, EXPERIENCE, SKILLS, EDUCATION } from "../data/profile";

export function AboutApp(_props: WindowProps) {
  const windowsManager = useWindowsManager();
  const virtualRoot = useVirtualRoot();
  const { appsConfig } = useSystemManager();

  const openApp = (id: string, options?: Record<string, unknown>) => {
    windowsManager?.open(id, options);
  };

  const openFolder = (path: string) => {
    const explorer = appsConfig.getAppByRole(AppsConfig.APP_ROLES.fileExplorer);
    if (explorer) {
      windowsManager?.open(explorer.id, { path });
    }
  };

  const openResume = () => {
    const resumeFile = virtualRoot?.navigateToFile("~/Desktop/Akshay-Kumar-Gupta-Resume.pdf");
    if (resumeFile && windowsManager) {
      windowsManager.openFile(resumeFile);
    } else {
      openApp("resume-viewer");
    }
  };

  return (
    <div className="os-app-scroll">
      <div className="os-about-hero">
        <img
          src={PROFILE.avatarUrl}
          alt={PROFILE.name}
          className="os-about-avatar"
        />
        <div className="os-about-intro">
          <div className="os-pill">
            <span className="os-status-dot" />
            {PROFILE.role} · {PROFILE.company} · {PROFILE.experienceYears} years
          </div>
          <h1>{PROFILE.headline}</h1>
          <p className="os-muted">{PROFILE.summary}</p>
        </div>
      </div>

      <div className="os-metrics-grid">
        {PROFILE.metrics.map((metric) => (
          <div key={metric.label} className="os-card os-metric-card">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="os-section">
        <h2>Explore Akshay OS</h2>
        <div className="os-quick-grid">
          <button type="button" className="os-action-btn primary" onClick={openResume}>
            <FileText size={16} />
            <span>Resume (PDF)</span>
          </button>
          <button type="button" className="os-action-btn" onClick={() => openApp("projects-hub")}>
            <FolderKanban size={16} />
            <span>Projects Docs</span>
          </button>
          <button type="button" className="os-action-btn" onClick={() => openFolder("~/Pictures")}>
            <Image size={16} />
            <span>Images Folder</span>
          </button>
          <button type="button" className="os-action-btn" onClick={() => openApp("contact")}>
            <Mail size={16} />
            <span>Contact Me</span>
          </button>
          <button type="button" className="os-action-btn" onClick={() => openApp("terminal")}>
            <TerminalIcon size={16} />
            <span>Terminal</span>
          </button>
          <a className="os-action-btn" href={PROFILE.links.lite}>
            <Zap size={16} />
            <span>Lite Version</span>
          </a>
          <a className="os-action-btn" href={PROFILE.links.intro}>
            <Sparkles size={16} />
            <span>3D Intro</span>
          </a>
        </div>
      </div>

      <div className="os-section">
        <h2>Connect</h2>
        <div className="os-links-row">
          <a className="os-chip-link" href={`mailto:${PROFILE.email}`}>
            <Mail size={14} />
            <span>{PROFILE.email}</span>
          </a>
          <a className="os-chip-link" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <ExternalLink size={13} />
          </a>
          <a className="os-chip-link" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <ExternalLink size={13} />
          </a>
          <a className="os-chip-link" href={PROFILE.links.goodsenpai} target="_blank" rel="noopener noreferrer">
            <img src="/assets/goodsenpai.png" alt="" width={14} height={14} className="os-inline-icon" />
            <span>GoodSenpai</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div className="os-section">
        <h2>Experience</h2>
        <div className="os-stack">
          {EXPERIENCE.map((item) => (
            <div key={item.slug} className="os-card">
              <div className="os-card-header">
                <div>
                  <h3>{item.role}</h3>
                  <p className="os-accent-text">{item.company}</p>
                </div>
                <span className="os-badge">{item.period}</span>
              </div>
              <ul className="os-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="os-section">
        <h2>Technical Toolkit</h2>
        <div className="os-two-col">
          {SKILLS.map((skill) => (
            <div key={skill.group} className="os-card">
              <h3>{skill.group}</h3>
              <p className="os-muted">{skill.items}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="os-section">
        <h2>Education &amp; Recognition</h2>
        <div className="os-two-col">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="os-card">
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
              <span className="os-muted">{edu.details}</span>
            </div>
          ))}
          <div className="os-card">
            <h3>Certifications &amp; Awards</h3>
            <p className="os-muted">
              <a
                href={PROFILE.links.pythonCert}
                target="_blank"
                rel="noopener noreferrer"
                className="os-inline-link"
              >
                Python Certification (Udemy)
              </a>
              , GenAI &amp; Java (J2SE/J2EE) courses, and company Spot Award for delivering quality software on time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
