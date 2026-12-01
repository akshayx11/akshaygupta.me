import { useEffect, useRef, useState, type MouseEvent } from "react";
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

const DOUBLE_CLICK_MS = 500;

export function PortfolioDesktop() {
  const virtualRoot = useVirtualRoot();
  const windowsManager = useWindowsManager();
  const settingsManager = useSettingsManager();
  const { appsConfig, skin } = useSystemManager();

  const [wallpaper, setWallpaper] = useState<string>(skin.defaultWallpaper);
  const [wallpaperFailed, setWallpaperFailed] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const lastTapRef = useRef<{ id: string; time: number } | null>(null);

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

  const openFolder = (folder: VirtualFolder) => {
    if (!fileExplorerApp || !windowsManager) return;
    const targetPath = folder.isLink()
      ? (folder.linkedPath ?? folder.path)
      : folder.path;
    windowsManager.open(fileExplorerApp.id, { path: targetPath });
  };

  const openFile = (file: VirtualFile) => {
    if (!windowsManager) return;
    if (file.source?.startsWith(FILE_SCHEMES.external)) {
      const targetUrl = file.source.slice(FILE_SCHEMES.external.length);
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const extraOptions = file.extension === "md" ? { mode: "view" } : {};
    windowsManager.openFile(file, extraOptions);
  };

  const handleItemClick = (
    event: MouseEvent<HTMLButtonElement>,
    itemId: string,
    onOpen: () => void
  ) => {
    event.stopPropagation();
    setSelectedId(itemId);

    const now = Date.now();
    const prev = lastTapRef.current;
    const isFastSecondClick =
      prev !== null && prev.id === itemId && now - prev.time <= DOUBLE_CLICK_MS;

    if (event.detail >= 2 || isFastSecondClick) {
      lastTapRef.current = null;
      onOpen();
      return;
    }

    lastTapRef.current = { id: itemId, time: now };
  };

  return (
    <div
      className="os-desktop"
      aria-label="Desktop"
      onClick={() => {
        setSelectedId(null);
        lastTapRef.current = null;
      }}
    >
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
          const itemId = `folder:${folder.id}`;

          return (
            <button
              key={itemId}
              type="button"
              className={`os-desktop-item ${selectedId === itemId ? "selected" : ""}`}
              onClick={(e) => handleItemClick(e, itemId, () => openFolder(folder))}
              title={`Double-click to open ${folder.name}`}
            >
              <img src={iconUrl} alt="" className="os-desktop-icon" draggable={false} />
              <span className="os-desktop-label">{folder.name}</span>
            </button>
          );
        })}

        {files.map((file) => {
          const isExternal = file.source?.startsWith(FILE_SCHEMES.external) ?? false;
          const itemId = `file:${file.id}`;

          return (
            <button
              key={itemId}
              type="button"
              className={`os-desktop-item ${selectedId === itemId ? "selected" : ""}`}
              onClick={(e) => handleItemClick(e, itemId, () => openFile(file))}
              title={
                isExternal
                  ? `Double-click to open ${file.id} in new tab`
                  : `Double-click to open ${file.id}`
              }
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
