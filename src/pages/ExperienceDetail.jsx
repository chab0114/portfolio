import { Link, useParams } from 'react-router'
import { experience } from '../data/experience'

export default function ExperienceDetail() {
  const { slug } = useParams()
  const job = experience.find((item) => item.slug === slug)

  if (!job) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-6">
          <Link
            to="/"
            className="font-mono text-sm text-cyan underline underline-offset-4 hover:text-text"
          >
            Back to home
          </Link>
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p>
        <Link
          to="/"
          className="font-mono text-sm text-cyan underline underline-offset-4 hover:text-text"
        >
          Back to home
        </Link>
      </p>

      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-5xl">
        {job.title}
      </h1>

      <div className="mt-5 flex gap-1.5">
        <div className="h-0.5 w-14 bg-cyan" />
        <div className="h-0.5 w-2.5 bg-magenta" />
      </div>

      <p className="mt-5 text-lg">{job.company}</p>
      <p className="mt-1 font-mono text-sm text-muted">
        {job.dates} · {job.location}
      </p>

      <ul className="mt-8 list-disc space-y-3 pl-5 marker:text-cyan">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </main>
  )
}