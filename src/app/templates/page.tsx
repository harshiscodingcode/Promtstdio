import { AppShell } from "@/components/app-shell"
import { PlaceholderPage } from "@/components/placeholder-page"

export default function TemplatesPage() {
  return (
    <AppShell>
      <PlaceholderPage
        title="Templates"
        description="Reusable prompt starters for common work."
        cards={[
          { title: "Blog Post", description: "Generate structured long-form content with clear sections." },
          { title: "Email", description: "Draft crisp emails with the right tone and audience." },
          { title: "Code Helper", description: "Frame technical requests with context and constraints." },
        ]}
      />
    </AppShell>
  )
}
