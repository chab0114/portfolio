import { experience } from '../data/experience'
import { Link } from 'react-router'

// Work experience section
export default function Experience() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="border-b border-line pb-3 text-2xl font-bold">
        Experience
      </h2>

      {experience.map((job) => (
        <article key={`${job.company}-${job.dates}`} className="mt-8">
          <h3 className="text-lg font-semibold">
            {job.title}, {job.company}
          </h3>

          <p className="mt-1 font-mono text-sm text-muted">
            {job.dates} · {job.location}
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-cyan">
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          {job.slug && (
            <p className="mt-4">
              <Link
                to={`/experience/${job.slug}`}
                className="inline-block font-mono text-sm text-cyan underline underline-offset-4 hover:text-text"
              >
                View details
              </Link>
            </p>
          )}
        </article>
      ))}
    </section>
  )
}