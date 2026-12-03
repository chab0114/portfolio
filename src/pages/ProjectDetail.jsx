import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'

// Detail page for one project, chosen by the :slug part of the address.
// Optional fields (overview, problem, built, result, video, presentation)
// only render when the project has them.
export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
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
        {project.title}
      </h1>

      <div className="mt-5 flex gap-1.5">
        <div className="h-0.5 w-14 bg-cyan" />
        <div className="h-0.5 w-2.5 bg-magenta" />
      </div>

      <p className="mt-5 text-lg text-muted">{project.summary}</p>

      {project.links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-4">
          {project.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-line px-5 py-2.5 transition hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      {project.overview && (
        <>
          <h2 className="mt-12 font-mono text-sm uppercase tracking-widest text-muted">
            Overview
          </h2>
          <p className="mt-3 text-lg leading-relaxed">{project.overview}</p>
        </>
      )}

      {project.problem && project.built && project.result && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="border border-line bg-panel p-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
              Problem
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{project.problem}</p>
          </div>
          <div className="border border-line bg-panel p-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
              What we built
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{project.built}</p>
          </div>
          <div className="border border-line bg-panel p-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
              Result
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{project.result}</p>
          </div>
        </div>
      )}

      {project.video && (
        <>
          <h2 className="mt-12 font-mono text-sm uppercase tracking-widest text-muted">
            Demo video
          </h2>
          <video
            className="mt-3 w-full border border-line bg-panel"
            src={project.video}
            controls
            playsInline
            preload="metadata"
            aria-describedby="video-description"
          />
          {project.videoDescription && (
            <p id="video-description" className="mt-2 text-sm text-muted">
              {project.videoDescription}
            </p>
          )}
        </>
      )}

      {project.presentation && (
        <>
          <h2 className="mt-12 font-mono text-sm uppercase tracking-widest text-muted">
            Presentation
          </h2>
          <p className="mt-3">
            <a
              href={project.presentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-line px-5 py-2.5 transition hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              View the presentation (PDF)
            </a>
          </p>
        </>
      )}

      <h2 className="mt-12 font-mono text-sm uppercase tracking-widest text-muted">
        Highlights
      </h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-cyan">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <ul aria-label="Tech stack" className="mt-8 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </main>
  )
}