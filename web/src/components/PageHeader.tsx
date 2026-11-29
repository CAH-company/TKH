/** Page title band on dark ground; the monogram echoes the home hero. */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string
  title: string
  lead?: string
}) {
  return (
    <div className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="monogram pointer-events-none absolute -bottom-16 -right-8 w-72 text-[#0e4a5b] sm:w-96"
      />
      <div className="container-page relative py-12 sm:py-16">
        {eyebrow && <p className="font-bold text-brass">{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {lead && <p className="mt-5 max-w-2xl text-xl text-white/85">{lead}</p>}
      </div>
    </div>
  )
}
