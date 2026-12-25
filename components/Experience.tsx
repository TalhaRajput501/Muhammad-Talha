const roles = [
  {
    title: 'Frontend Developer (Freelance)',
    client: 'E-Commerce Platform, US-Based Client (Remote)',
    dates: 'Feb 2026 – Oct 2026',
    contributions: [
      'Maintained and extended a live, revenue-generating e-commerce platform, delivering client-requested features and fixes with React.js and Next.js alongside a senior developer.',
      'Built responsive UI components, integrated REST APIs, and improved SEO, responsiveness, and cross-browser compatibility.',
    ],
  },
  {
    title: 'Full-Stack Developer (Freelance)',
    client: 'Freelance Marketplace Platform, Australia-Based Client (Remote)',
    dates: 'Apr 2026 – Jun 2026',
    contributions: [
      'Developed frontend and backend features with NestJS, React.js, and Next.js, collaborating with senior developers on API integration and application architecture.',
    ],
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
              <p className="font-mono text-xs text-primary">{role.dates}</p>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{role.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{role.client}</p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-text-secondary">
                  {role.contributions.map((contribution) => (
                    <li key={contribution} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
