
const groups = [
  { title: 'AI & LLM', items: ['Mistral API', 'OpenAI', 'Groq', 'Tool Calling', 'AI Agents', 'Structured Outputs', 'Hugging Face', 'WhatsApp Automation', 'Webhooks', 'English / Roman Urdu', 'Idempotent Booking'] },
  { title: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Redux', 'Tailwind CSS', 'shadcn/ui'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'MongoDB'] },
  { title: 'Tools & DevOps', items: ['Git', 'GitHub', 'Vercel', 'Docker', 'Postman', 'Hostinger'] },
]

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto  max-w-[1300px] ">
        <p className="mono-label mb-4">Capabilities</p>
        <div className="mb-10 grid gap-6 sm:mb-14 sm:grid-cols-[0.7fr_1.3fr] sm:items-end">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Skills & tools</h2>
          <p className="max-w-[55ch] leading-7 text-text-secondary">
            A practical stack for building, shipping, and maintaining full-stack products and applied AI features.
          </p>
        </div>

        <div className="border-t border-border">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-4 border-b border-border py-6 sm:grid-cols-[0.7fr_1.3fr] sm:gap-8 sm:py-7">
              <h3 className="font-mono text-sm text-text-muted">{group.title}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
