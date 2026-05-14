import Link from "next/link"

type PlaceholderPageProps = {
  title: string
  description: string
  cards: Array<{
    title: string
    description: string
    href?: string
  }>
}

export function PlaceholderPage({ title, description, cards }: PlaceholderPageProps) {
  return (
    <main className="flex-1 overflow-auto bg-[#fafafa]">
      <header className="border-b bg-white p-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-base text-slate-500">{description}</p>
      </header>

      <section className="p-6">
        <div className="grid max-w-5xl gap-4 md:grid-cols-3">
          {cards.map((card) =>
            card.href ? (
              <Link
                key={card.title}
                href={card.href}
                className="rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-200"
              >
                <CardContent title={card.title} description={card.description} />
              </Link>
            ) : (
              <article key={card.title} className="rounded-xl border bg-white p-5 shadow-sm">
                <CardContent title={card.title} description={card.description} />
              </article>
            )
          )}
        </div>
      </section>
    </main>
  )
}

function CardContent({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h2 className="font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-base leading-7 text-slate-600">{description}</p>
    </>
  )
}
