import { AppShell } from "@/components/app-shell"
import { PlaceholderPage } from "@/components/placeholder-page"

export default function DashboardPage() {
  return (
    <AppShell>
      <PlaceholderPage
        title="Dashboard"
        description="A quick overview of your prompt workspace."
        cards={[
          { title: "Prompts Created", description: "Track prompt activity and recent output from one place.", href: "/history" },
          { title: "Favorite Templates", description: "Jump back into the templates you use most often.", href: "/templates" },
          { title: "Builder Shortcut", description: "Open Prompt Builder and create a new prompt.", href: "/prompt-builder" },
        ]}
      />
    </AppShell>
  )
}
