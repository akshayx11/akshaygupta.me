import { useWindowsManager, useVirtualRoot, useSystemManager, AppsConfig, type WindowProps } from "prozilla-os";
import { FileText, FolderOpen } from "lucide-react";
import { PROJECTS } from "../data/profile";

export function ProjectsApp(_props: WindowProps) {
  const windowsManager = useWindowsManager();
  const virtualRoot = useVirtualRoot();
  const { appsConfig } = useSystemManager();

  const openProjectDoc = (fileName: string) => {
    const file = virtualRoot?.navigateToFile(`~/Projects/${fileName}.md`);
    if (file && windowsManager) {
      windowsManager.openFile(file);
    }
  };

  const openProjectsFolder = () => {
    const explorer = appsConfig.getAppByRole(AppsConfig.APP_ROLES.fileExplorer);
    if (explorer) {
      windowsManager?.open(explorer.id, { path: "~/Projects" });
    }
  };

  return (
    <div className="os-app-scroll">
      <div className="os-toolbar-row">
        <div>
          <span className="os-eyebrow">~/Desktop/Projects</span>
          <h1>Selected Projects &amp; Architecture Docs</h1>
          <p className="os-muted">
            Click any project to open its full Markdown documentation in Text Editor, or browse the folder directly.
          </p>
        </div>
        <button type="button" className="os-action-btn primary" onClick={openProjectsFolder}>
          <FolderOpen size={16} />
          <span>Browse Folder</span>
        </button>
      </div>

      <div className="os-projects-grid">
        {PROJECTS.map((project) => (
          <article key={project.slug} className="os-card os-project-card">
            <div className="os-card-header">
              <span className="os-eyebrow">{project.kicker}</span>
              <span className="os-badge">{project.fileName}.md</span>
            </div>
            <h2>{project.title}</h2>
            <p className="os-muted">{project.summary}</p>
            <div className="os-impact-box">{project.impact}</div>
            <div className="os-tag-list">
              {project.tags.map((tag) => (
                <span key={tag} className="os-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="os-card-footer">
              <button
                type="button"
                className="os-action-btn"
                onClick={() => openProjectDoc(project.fileName)}
              >
                <FileText size={15} />
                <span>Read {project.fileName}.md</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
