import {
  App,
  AppsConfig,
  Vector2,
  browser,
  fileExplorer,
  mediaViewer,
  settings,
  terminal,
  textEditor,
} from "prozilla-os";
import { AboutApp } from "./AboutApp";
import { ContactApp } from "./ContactApp";
import { ProjectsApp } from "./ProjectsApp";
import { ResumeViewerApp } from "./ResumeViewerApp";
import { APP_ICONS } from "../utils/icons";

const startupPosition =
  typeof window !== "undefined" && window.innerWidth > 1060
    ? new Vector2(220, 36)
    : undefined;

export const aboutApp = new App("About Akshay", "about", AboutApp, {
  size: new Vector2(800, 560),
  position: startupPosition,
})
  .setIconUrl(APP_ICONS.about)
  .setDescription("Overview, experience, technical toolkit, and quick links.")
  .setPinnedByDefault(true)
  .setLaunchAtStartup(true)
  .setCategory("Utilities & tools");

export const resumeViewerApp = new App("Resume (PDF)", "resume-viewer", ResumeViewerApp, {
  size: new Vector2(820, 620),
})
  .setIconUrl(APP_ICONS.pdf)
  .setDescription("View and download Akshay Kumar Gupta's resume PDF.")
  .setAssociatedExtensions(["pdf"])
  .setPinnedByDefault(true)
  .setCategory("Productivity");

export const projectsApp = new App("Projects", "projects-hub", ProjectsApp, {
  size: new Vector2(800, 560),
})
  .setIconUrl(APP_ICONS.projects)
  .setDescription("Browse project documentation and architecture notes.")
  .setPinnedByDefault(true)
  .setCategory("Productivity");

export const contactApp = new App("Contact", "contact", ContactApp, {
  size: new Vector2(640, 560),
})
  .setIconUrl(APP_ICONS.contact)
  .setDescription("Send a message or connect via Email, LinkedIn, GitHub, and GoodSenpai.")
  .setPinnedByDefault(true)
  .setCategory("Social");

export const appsConfig = new AppsConfig({
  apps: [
    aboutApp,
    fileExplorer.setName("Files").setPinnedByDefault(true),
    resumeViewerApp,
    projectsApp,
    contactApp,
    terminal.setPinnedByDefault(false),
    browser.setPinnedByDefault(false),
    textEditor.setName("Docs Reader").setPinnedByDefault(false),
    mediaViewer.setName("Images").setPinnedByDefault(false),
    settings.setPinnedByDefault(false),
  ],
});
