import { AppShell } from "@/components/app-shell"
import { PlaceholderPage } from "@/components/placeholder-page"

export default function SettingsPage() {
  return (
    <AppShell>
      <PlaceholderPage
        title="Settings"
        description="Manage workspace preferences and account options."
        cards={[
          { title: "Profile", description: "Update account details and display preferences." },
          { title: "Model Defaults", description: "Choose the default AI model, tone, language, and output type." },
          { title: "Appearance", description: "Theme controls can live here when dark mode is connected." },
        ]}
      />
    </AppShell>
  )
}
