import {
  FILE_SCHEMES,
  VirtualDriveConfig,
  VirtualFolder,
  type VirtualRoot,
} from "prozilla-os";
import {
  ABOUT_MARKDOWN,
  EDUCATION_MARKDOWN,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS_MARKDOWN,
} from "./profile";
import { APP_ICONS } from "../utils/icons";

export const virtualDriveConfig = new VirtualDriveConfig({
  // Keep portfolio content deterministic so updates to resume/docs reflect immediately on deploy
  saveData: false,
  defaultData: {
    includePicturesFolder: false,
    includeAudioFolder: false,
    includeVideoFolder: false,
    includeDocumentsFolder: false,
    includeDesktopFolder: false,
    includeSourceTree: false,
    includeAppsFolder: false,
    includeScriptsFolder: false,
    loadData: (virtualRoot: VirtualRoot) => {
      const home = virtualRoot.navigateToFolder("~");
      if (!home) return;

      const { skin } = virtualRoot.systemManager;

      let projectsFolderPath = "~/Projects";
      let picturesFolderPath = "~/Pictures";
      let experienceFolderPath = "~/Experience";
      let aboutDocPath = "~/Documents/About-Me.md";

      // 1. Projects folder with markdown documentation for each project
      home.createFolder("Projects", (folder) => {
        folder.setIconUrl(skin.folderIcons.text ?? skin.folderIcons.generic);
        PROJECTS.forEach((project) => {
          folder.createFile(project.fileName, "md", (file) => {
            file.setContent(project.markdown);
          });
        });
        projectsFolderPath = folder.path;
      });

      // 2. Images folder (mapped to ~/Pictures so File Explorer's sidebar "Pictures" link works seamlessly)
      home.createFolder("Pictures", (folder) => {
        folder.type = VirtualFolder.TYPE.media;
        folder.setIconUrl(skin.folderIcons.images ?? skin.folderIcons.generic);
        picturesFolderPath = folder.path;
      });

      // 3. Experience folder with markdown role summaries
      home.createFolder("Experience", (folder) => {
        folder.setIconUrl(skin.folderIcons.text ?? skin.folderIcons.generic);
        EXPERIENCE.forEach((item) => {
          folder.createFile(item.fileName, "md", (file) => {
            file.setContent(item.markdown);
          });
        });
        experienceFolderPath = folder.path;
      });

      // 4. Documents folder with profile, skills, education & resume PDF
      home.createFolder("Documents", (folder) => {
        folder.setIconUrl(skin.folderIcons.text ?? skin.folderIcons.generic);
        folder.createFile("About-Me", "md", (file) => {
          file.setContent(ABOUT_MARKDOWN);
          aboutDocPath = file.path;
        });
        folder.createFile("Skills-Toolkit", "md", (file) => {
          file.setContent(SKILLS_MARKDOWN);
        });
        folder.createFile("Education-And-Certifications", "md", (file) => {
          file.setContent(EDUCATION_MARKDOWN);
        });
        folder.createFile("Akshay-Kumar-Gupta-Resume", "pdf", (file) => {
          file.setSource(PROFILE.resumeUrl).setIconUrl(APP_ICONS.pdf);
        });
      });

      // 5. Desktop shortcuts and folders
      home.createFolder("Desktop", (desktop) => {
        desktop.createFile("About Akshay", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}about`).setIconUrl(APP_ICONS.about);
        });

        desktop.createFile("Akshay-Kumar-Gupta-Resume", "pdf", (file) => {
          file.setSource(PROFILE.resumeUrl).setIconUrl(APP_ICONS.pdf);
        });

        desktop.createFolderLink("Projects", (link) => {
          if (link.isLink()) {
            link
              .setLinkedPath(projectsFolderPath)
              .setIconUrl(skin.folderIcons.text ?? skin.folderIcons.generic);
          }
        });

        desktop.createFolderLink("Images", (link) => {
          if (link.isLink()) {
            link
              .setLinkedPath(picturesFolderPath)
              .setIconUrl(skin.folderIcons.images ?? skin.folderIcons.generic);
          }
        });

        desktop.createFolderLink("Experience", (link) => {
          if (link.isLink()) {
            link.setLinkedPath(experienceFolderPath);
          }
        });

        desktop.createFileLink("About-Me.md", (link) => {
          if (link.isLink()) {
            link.setLinkedPath(aboutDocPath);
          }
        });

        desktop.createFile("Contact", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}contact`).setIconUrl(APP_ICONS.contact);
        });

        desktop.createFile("LinkedIn", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}linkedin`).setIconUrl(APP_ICONS.linkedin);
        });

        desktop.createFile("GitHub", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}github`).setIconUrl(APP_ICONS.github);
        });

        desktop.createFile("GoodSenpai", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}goodsenpai`).setIconUrl(APP_ICONS.goodsenpai);
        });

        desktop.createFile("Lite Version", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}lite-browser`).setIconUrl(APP_ICONS.lite);
        });

        desktop.createFile("3D Intro", undefined, (file) => {
          file.setSource(`${FILE_SCHEMES.app}intro-browser`).setIconUrl(APP_ICONS.intro3d);
        });
      });
    },
  },
});
