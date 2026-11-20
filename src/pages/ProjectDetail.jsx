import { Link, useParams } from "react-router";
import { projects } from "../data/projects";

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

      <ul className="mt-8 list-disc space-y-3 pl-5 marker:text-cyan">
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

      {project.links.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-5">
          {project.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-cyan underline underline-offset-4 hover:text-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
