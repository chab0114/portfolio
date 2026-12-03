import { Link } from 'react-router'
import { projects } from '../data/projects'

// Projects section
export default function Projects() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="border-b border-line pb-3 text-2xl font-bold">Projects</h2>

      {projects.map((project) => (
        <article
          key={project.id}
          className="mt-8 border border-line bg-panel p-5"
        > 
          {project.image && (
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="mb-5 aspect-video w-full border border-line object-cover"
              />
          )}
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-muted">{project.summary}</p>

          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-cyan">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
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
            <ul className="mt-4 flex flex-wrap gap-x-5">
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

          {project.slug && (
            <p className="mt-4">
              <Link
                to={`/projects/${project.slug}`}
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