import { site } from '../data/site'

// Top section
export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className='font-mono text-sm uppercase tracking-widest text-cyan'>
        {site.role}
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
        {site.name}
      </h1>

      <div className="mt-5 flex gap-1.5">
        <div className="h-0.5 w-14 bg-cyan" />
        <div className="h-0.5 w-2.5 bg-magenta" />
      </div>

      <p className="mt-4">{site.pitch}</p>

      <p className="mt-4">
        {site.location} ·{' '}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>
      </p>

      <ul className="mt-6 flex gap-4">
        {site.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-line px-5 py-2.5 transition hover:border-cyan"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}