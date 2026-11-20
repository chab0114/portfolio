import { education } from '../data/education'

// Education section
export default function Education() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="border-b border-line pb-3 text-2xl font-bold">
        Education
      </h2>

      {education.map((item) => (
        <article key={`${item.school}-${item.dates}`} className="mt-6">
          <h3 className="text-lg font-semibold">{item.program}</h3>
          <p className="mt-1 font-mono text-sm text-muted">
            {item.school}, {item.location} · {item.dates}
          </p>
        </article>
      ))}
    </section>
  )
}