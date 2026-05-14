import { AppShell } from "@/components/app-shell"
import { PlaceholderPage } from "@/components/placeholder-page"

export default function HistoryPage() {
  return (
    <AppShell>
      <PlaceholderPage
        title="History"
        description="Review generated prompts and reuse prior ideas."
        cards={[
          { title: "Recent Prompts", description: "Generated prompts will appear here once persistence is added." },
          { title: "Copied Items", description: "Keep track of prompts you copied for later reuse." },
          { title: "Saved Drafts", description: "Store unfinished prompt ideas and polish them later." },
        ]}
      />
    </AppShell>
  )
}
