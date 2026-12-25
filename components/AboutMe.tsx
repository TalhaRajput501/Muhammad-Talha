export default function AboutMe() {
  return (
    <section id="about" className="border-t border-border px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto  max-w-[1300px] ">
        <p className="mono-label mb-4">About</p>
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="max-w-[14ch] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Self-taught. Learning by shipping.
          </h2>
          <div className="max-w-[68ch]">
            <p className="text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
              I’m a self-taught full-stack developer. I’ve spent a year building web applications for international freelance clients alongside senior engineers. I build products with the MERN stack and Next.js, including HandoutAI, the CompleteMe Assistant, and a clinic WhatsApp booking and queue system. I’m looking for a junior full-stack or AI product engineering role on a team that ships.
          </p>
            <p className="mt-5 flex flex-col items-start gap-1 text-sm text-text-muted sm:flex-row sm:items-center sm:gap-2">
              <span className="font-mono text-primary">LOCATION</span>
              Multan, Pakistan · Open to relocating to Lahore
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
