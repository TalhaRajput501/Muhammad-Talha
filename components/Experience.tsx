const roles = [
  {
    title: 'Frontend Developer (Freelance)',
    client: 'US e-commerce client',
  },
  {
    title: 'Full-Stack Developer (Freelance)',
    client: 'Australian marketplace client',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto  max-w-[1300px] ">
        <p className="mono-label mb-4">Selected work history</p>
        <h2 className="mb-10 text-3xl font-bold text-foreground sm:mb-14 sm:text-4xl">Experience</h2>

        <div className="border-t border-border">
          {roles.map((role) => (
            <article key={role.title} className="grid gap-3 border-b border-border py-6 sm:grid-cols-[200px_1fr] sm:gap-8 sm:py-8">
              <p className="font-mono text-xs text-primary">[DATES TO CONFIRM]</p>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{role.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{role.client}</p>
                <p className="mt-3 text-sm text-text-muted">[Add 1–2 verified responsibilities or contributions.]</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
