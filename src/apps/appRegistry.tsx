import {
  App,
  AppsConfig,
  Vector2,
  fileExplorer,
  mediaViewer,
  settings,
  terminal,
  textEditor,
  type WindowProps,
} from "prozilla-os";
import { AboutApp } from "./AboutApp";
import { ContactApp } from "./ContactApp";
import { ProjectsApp } from "./ProjectsApp";
import { ResumeViewerApp } from "./ResumeViewerApp";
import { WebBrowserApp } from "./WebBrowserApp";
import { APP_ICONS } from "../utils/icons";

export const aboutApp = new App("About Akshay", "about", AboutApp, {
  size: new Vector2(820, 560),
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

export const webBrowserApp = new App("Browser", "web-browser", WebBrowserApp, {
  size: new Vector2(920, 620),
})
  .setIconUrl(APP_ICONS.browser)
  .setDescription("Browse Akshay's external profiles and portfolio modes.")
  .setPinnedByDefault(true)
  .setCategory("Social");

export const linkedInApp = new App(
  "LinkedIn",
  "linkedin",
  (props: WindowProps) => <WebBrowserApp {...props} initialKey="linkedin" />,
  { size: new Vector2(860, 580) }
)
  .setIconUrl(APP_ICONS.linkedin)
  .setDescription("Open Akshay's LinkedIn profile inside the OS browser.")
  .setPinnedByDefault(false)
  .setCategory("Social");

export const gitHubApp = new App(
  "GitHub",
  "github",
  (props: WindowProps) => <WebBrowserApp {...props} initialKey="github" />,
  { size: new Vector2(860, 580) }
)
  .setIconUrl(APP_ICONS.github)
  .setDescription("Open Akshay's GitHub profile inside the OS browser.")
  .setPinnedByDefault(false)
  .setCategory("Developer tools");

export const goodSenpaiApp = new App(
  "GoodSenpai",
  "goodsenpai",
  (props: WindowProps) => <WebBrowserApp {...props} initialKey="goodsenpai" />,
  { size: new Vector2(920, 620) }
)
  .setIconUrl(APP_ICONS.goodsenpai)
  .setDescription("Open Akshay's GoodSenpai profile inside the OS browser.")
  .setPinnedByDefault(false)
  .setCategory("Social");

export const liteBrowserApp = new App(
  "Lite Version",
  "lite-browser",
  (props: WindowProps) => <WebBrowserApp {...props} initialKey="lite" />,
  { size: new Vector2(940, 640) }
)
  .setIconUrl(APP_ICONS.lite)
  .setDescription("View the Lite portfolio inside the OS browser.")
  .setPinnedByDefault(false)
  .setCategory("Productivity");

export const introBrowserApp = new App(
  "3D Intro",
  "intro-browser",
  (props: WindowProps) => <WebBrowserApp {...props} initialKey="intro" />,
  { size: new Vector2(940, 640) }
)
  .setIconUrl(APP_ICONS.intro3d)
  .setDescription("View the 3D Intro showcase inside the OS browser.")
  .setPinnedByDefault(false)
  .setCategory("Entertainment");

export const appsConfig = new AppsConfig({
  apps: [
    aboutApp,
    fileExplorer.setName("Files").setPinnedByDefault(true),
    resumeViewerApp,
    projectsApp,
    contactApp,
    webBrowserApp,
    linkedInApp,
    gitHubApp,
    goodSenpaiApp,
    liteBrowserApp,
    introBrowserApp,
    terminal.setPinnedByDefault(true),
    textEditor.setName("Docs Reader").setPinnedByDefault(false),
    mediaViewer.setName("Images").setPinnedByDefault(false),
    settings.setPinnedByDefault(false),
  ],
});
