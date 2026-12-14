import { Link } from 'react-router-dom'
import { ArrowUpRight, Github } from 'lucide-react'

export default function ProjectCard({ name, type, description, features, tech, live, github, caseStudy, image, featured, collaborative }) {
  return (
    <article className={`card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-md ${featured ? 'lg:grid lg:grid-cols-2' : ''}`}>
      {/* typographic cover until a screenshot is added */}
      {image
        ? <img src={image} alt={`${name} interface`} className={`aspect-video w-full object-cover object-top ${featured ? 'lg:h-full' : ''}`} loading="lazy" />
        : <div className={`grid aspect-video place-items-center bg-sand font-serif text-3xl ${featured ? 'lg:aspect-auto lg:h-full' : ''}`} aria-hidden="true">{name}</div>}
      <div className="flex flex-1 flex-col p-6">
        {(featured || collaborative) && <p className="mb-2 text-xs font-semibold tracking-widest text-link">{featured ? 'FEATURED PROJECT' : 'COLLABORATIVE WORK'}</p>}
        <h3 className="font-serif text-2xl">{name}</h3>
        <p className="text-sm font-medium text-link">{type}</p>
        <p className="mt-3">{description}</p>
        {features && <ul className={`mt-3 list-disc pl-5 text-sm marker:text-accent ${featured ? 'sm:columns-2' : ''}`}>{features.map((f) => <li key={f}>{f}</li>)}</ul>}
        {tech.length > 0 && <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">{tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>}
        <div className="mt-auto flex flex-wrap gap-5 pt-5">
          {caseStudy && <Link className="text-link" to={caseStudy}>Read case study</Link>}
          {live && <a className="text-link" href={live} target="_blank" rel="noreferrer">Live demo<span className="sr-only"> of {name}</span> <ArrowUpRight size={15} /></a>}
          {github && <a className="text-link" href={github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub<span className="sr-only"> repository for {name}</span></a>}
        </div>
      </div>
    </article>
  )
}
