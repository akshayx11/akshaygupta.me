import { useMemo, type FC } from "react";
import {
  Desktop,
  ModalsView,
  ProzillaOS,
  Taskbar,
  WindowsView,
  type InferSlots,
  type TaskbarIndicatorsProps,
} from "prozilla-os";
import { Skin } from "@prozilla-os/skins";
import { appsConfig } from "./apps/appRegistry";
import {
  ModeLinksIndicator,
  ThemeToggleIndicator,
  getSavedThemePreference,
  getSystemPrefersDark,
  resolveProzillaTheme,
} from "./components/TaskbarControls";
import { PROFILE } from "./data/profile";
import { virtualDriveConfig } from "./data/virtualDrive";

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
      <Desktop />
    </ProzillaOS>
  );
}

export default App;
