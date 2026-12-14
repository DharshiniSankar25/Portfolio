import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="bg-mist py-20">
      <div className="wrap">
        <SectionHeading title="Things I've built." subtitle="A collection of applications, experiments and projects I've worked on." />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.name} className={p.featured ? 'md:col-span-2' : ''}><ProjectCard {...p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
