export default function ExperienceCard({ role, org, dates, place, summary, points, tech }) {
  return (
    <article className="grid gap-4 border-t border-sand py-8 md:grid-cols-[1fr_2.5fr] md:gap-10">
      <p className="text-sm">{dates && <span className="block font-semibold">{dates}</span>}{place}</p>
      <div>
        <h3 className="font-serif text-2xl">{role}</h3>
        <p className="font-medium text-link">{org}</p>
        <p className="mt-3">{summary}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-accent">{points.map((p) => <li key={p}>{p}</li>)}</ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
      </div>
    </article>
  )
}
