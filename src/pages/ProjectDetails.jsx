import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { caseStudy as c } from '../data/musiccue.js'
import { projects } from '../data/projects.js'

const Block = ({ title, children }) => (
  <section className="border-t border-sand py-10">
    <h2 className="mb-5 font-serif text-3xl">{title}</h2>
    {children}
  </section>
)
const Steps = ({ items }) => <ol className="list-decimal space-y-2 pl-5 marker:text-link">{items.map((s) => <li key={s}>{s}</li>)}</ol>
const Pairs = ({ items }) => (
  <dl className="space-y-4">{items.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>
)

export default function ProjectDetails() {
  const p = projects.find((x) => x.featured)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const prev = document.title
    document.title = `${p.name} case study | Dharshini`
    return () => { document.title = prev }
  }, [p.name])

  return (
    <article className="wrap max-w-3xl py-14">
      <Link className="text-link" to="/#projects">← All projects</Link>
      <h1 className="mt-6 font-serif text-5xl sm:text-6xl">{p.name}</h1>
      <p className="mt-2 mb-10 font-medium text-link">{p.type}</p>

      <Block title="Problem and idea"><p>{c.problem}</p></Block>
      <Block title="How it works"><Steps items={c.howItWorks} /></Block>
      <Block title="System architecture">
        <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          {c.architecture.map(([name, detail], i) => (
            <li key={name} className="contents">
              {i > 0 && <span aria-hidden="true" className="rotate-90 self-center text-accent sm:rotate-0">→</span>}
              <div className="card flex-1 p-4 text-center"><p className="font-semibold">{name}</p><p className="text-sm">{detail}</p></div>
            </li>
          ))}
        </ol>
      </Block>
      <Block title="Database schema">
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(c.schema).map(([table, cols]) => (
            <div key={table} className="card p-4"><h3 className="mb-2 font-semibold">{table}</h3><ul className="text-sm">{cols.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
      </Block>
      <Block title="Authentication workflow"><Steps items={c.auth} /></Block>
      <Block title="API structure">
        <ul className="space-y-2 text-sm">
          {c.api.map(([m, path, what]) => (
            <li key={m + path} className="flex flex-wrap gap-x-3"><code className="w-32 font-semibold">{m} {path}</code><span>{what}</span></li>
          ))}
        </ul>
      </Block>
      <Block title="Challenges and solutions"><Pairs items={c.challenges} /></Block>
      {c.screenshots.length > 0 && (
        <Block title="Screenshots">{c.screenshots.map((s) => <img key={s.src} src={s.src} alt={s.alt} className="mb-4 rounded-xl border border-sand" />)}</Block>
      )}
      <Block title="Technology decisions"><Pairs items={c.decisions} /></Block>
      <Block title="Links">
        <div className="flex flex-wrap gap-5">
          {[['Live application', p.live], ['Backend', c.backend], ['GitHub repository', p.github]].map(([label, href]) => (
            <a key={label} className="text-link" href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </Block>
    </article>
  )
}
