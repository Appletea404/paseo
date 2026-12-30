import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { SettingsCard, SettingsSection, SettingsSwitch } from "@/components/settings";
import { useAppSettings } from "@/hooks/use-settings";

export function TabsSection() {
  const { t } = useTranslation();
  const { settings, updateSettings } = useAppSettings();
  const handleChange = useCallback(
    (confirmAgentTabClose: boolean) => void updateSettings({ confirmAgentTabClose }),
    [updateSettings],
  );
  return (
    <SettingsSection title={t("settings.tabs.title")}>
      <SettingsCard>
        <SettingsSwitch
          label={t("settings.tabs.confirmAgentClose")}
          hint={t("settings.tabs.confirmAgentCloseHint")}
          value={settings.confirmAgentTabClose}
          onValueChange={handleChange}
          testID="confirm-agent-tab-close-row"
        />
      </SettingsCard>
    </SettingsSection>
  );
}
