import { useEffect, useState } from "react";
import {
  AppsConfig,
  FILE_SCHEMES,
  Settings,
  VirtualFolder,
  useSettingsManager,
  useSystemManager,
  useVirtualRoot,
  useWindowsManager,
  type SettingsListener,
  type VirtualFile,
} from "prozilla-os";
import { FOLDER_ICONS } from "../utils/icons";

export function PortfolioDesktop() {
  const virtualRoot = useVirtualRoot();
  const windowsManager = useWindowsManager();
  const settingsManager = useSettingsManager();
  const { appsConfig, skin } = useSystemManager();

  const [wallpaper, setWallpaper] = useState<string>(skin.defaultWallpaper);
  const [wallpaperFailed, setWallpaperFailed] = useState<boolean>(false);

  useEffect(() => {
    const desktopSettings = settingsManager?.getSettings(Settings.DESKTOP);
    let listener: SettingsListener | undefined;

    void desktopSettings
      ?.get("wallpaper", (value) => {
        if (value) {
          setWallpaper(value);
          setWallpaperFailed(false);
        }
      })
      .then((res) => {
        listener = res.listener;
      });

    return () => {
      if (listener) {
        desktopSettings?.removeListener(listener);
      }
    };
  }, [settingsManager]);

  const desktopDir = virtualRoot?.navigateToFolder("~/Desktop");
  const fileExplorerApp = appsConfig.getAppByRole(AppsConfig.APP_ROLES.fileExplorer);

  const folders = desktopDir?.getSubFolders() ?? [];
  const files = desktopDir?.getFiles() ?? [];

  const handleOpenFolder = (folder: VirtualFolder) => {
    if (!fileExplorerApp || !windowsManager) return;
    const targetPath = folder.isLink()
      ? (folder.linkedPath ?? folder.path)
      : folder.path;
    windowsManager.open(fileExplorerApp.id, { path: targetPath });
  };

  const handleOpenFile = (file: VirtualFile) => {
    if (!windowsManager) return;
    if (file.source?.startsWith(FILE_SCHEMES.external)) {
      const targetUrl = file.source.slice(FILE_SCHEMES.external.length);
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const extraOptions = file.extension === "md" ? { mode: "view" } : {};
    windowsManager.openFile(file, extraOptions);
  };

  return (
    <div className="os-desktop" aria-label="Desktop">
      {wallpaper && !wallpaperFailed && (
        <img
          src={wallpaper}
          alt="Desktop wallpaper"
          className="os-desktop-wallpaper"
          onError={() => setWallpaperFailed(true)}
          draggable={false}
        />
      )}

      <div className="os-desktop-grid">
        {folders.map((folder) => {
          const iconUrl =
            folder.iconUrl ??
            (folder.name === "Images" ? FOLDER_ICONS.images : FOLDER_ICONS.text);

          return (
            <button
              key={folder.id}
              type="button"
              className="os-desktop-item"
              onClick={() => handleOpenFolder(folder)}
              title={`Open ${folder.name}`}
            >
              <img src={iconUrl} alt="" className="os-desktop-icon" draggable={false} />
              <span className="os-desktop-label">{folder.name}</span>
            </button>
          );
        })}

        {files.map((file) => {
          const isExternal = file.source?.startsWith(FILE_SCHEMES.external) ?? false;
          const externalUrl =
            isExternal && file.source
              ? file.source.slice(FILE_SCHEMES.external.length)
              : "";

          if (isExternal) {
            return (
              <a
                key={file.id}
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="os-desktop-item"
                title={`Open ${file.id} in new tab`}
              >
                <img
                  src={file.getIconUrl()}
                  alt=""
                  className="os-desktop-icon"
                  draggable={false}
                />
                <span className="os-desktop-label">{file.id}</span>
              </a>
            );
          }

          return (
            <button
              key={file.id}
              type="button"
              className="os-desktop-item"
              onClick={() => handleOpenFile(file)}
              title={`Open ${file.id}`}
            >
              <img
                src={file.getIconUrl()}
                alt=""
                className="os-desktop-icon"
                draggable={false}
              />
              <span className="os-desktop-label">{file.id}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
