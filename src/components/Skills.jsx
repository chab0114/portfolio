import { site } from '../data/site'

// Skills
export default function Skills() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="border-b border-line pb-3 text-2xl font-bold">Skills</h2>

      {site.skills.map((group) => (
        <div key={group.group} className="mt-6">
          <h3 className="font-mono text-sm uppercase tracking-widest text-muted">
            {group.group}
          </h3>

          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}
                className="border border-line bg-panel px-3 py-1 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}