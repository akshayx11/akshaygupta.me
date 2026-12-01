import { useMemo, type FC } from "react";
import {
  ModalsView,
  ProzillaOS,
  Taskbar,
  Vector2,
  WindowsView,
  type InferSlots,
  type TaskbarIndicatorsProps,
} from "prozilla-os";
import { Skin } from "@prozilla-os/skins";
import { appsConfig } from "./apps/appRegistry";
import { PortfolioDesktop } from "./components/PortfolioDesktop";
import {
  ModeLinksIndicator,
  ThemeToggleIndicator,
  getSavedThemePreference,
  getSystemPrefersDark,
  resolveProzillaTheme,
} from "./components/TaskbarControls";
import { PROFILE } from "./data/profile";
import { virtualDriveConfig } from "./data/virtualDrive";
import { FILE_ICONS, FOLDER_ICONS } from "./utils/icons";

const TaskbarIndicators = Taskbar.Indicators as FC<TaskbarIndicatorsProps> &
  InferSlots<TaskbarIndicatorsProps>;

export function App() {
  const skin = useMemo(() => {
    const initialTheme = resolveProzillaTheme(
      getSavedThemePreference(),
      getSystemPrefersDark()
    );

    return new Skin({
      systemIcon: PROFILE.avatarUrl,
      defaultTheme: initialTheme,
      fileIcons: FILE_ICONS,
      folderIcons: FOLDER_ICONS,
    });
  }, []);

  return (
    <ProzillaOS
      systemName={PROFILE.name}
      tagLine="Senior Software Engineer"
      skin={skin}
      config={{
        apps: appsConfig,
        virtualDrive: virtualDriveConfig,
        misc: {
          doubleClickDelay: 500,
        },
        windows: {
          minScreenSize: new Vector2(768, 640),
        },
      }}
    >
      <Taskbar
        renderIndicators={() => (
          <TaskbarIndicators>
            <ModeLinksIndicator />
            <ThemeToggleIndicator />
            <TaskbarIndicators.Network />
            <TaskbarIndicators.Volume />
            <TaskbarIndicators.Calendar />
            <TaskbarIndicators.DesktopButton />
          </TaskbarIndicators>
        )}
      />
      <WindowsView />
      <ModalsView />
      <PortfolioDesktop />
    </ProzillaOS>
  );
}

export default App;
