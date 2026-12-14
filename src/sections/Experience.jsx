import SectionHeading from '../components/SectionHeading.jsx'
import ExperienceCard from '../components/ExperienceCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <section id="experience" className="wrap py-20">
      <SectionHeading title="Experience." />
      {experience.map((e) => <Reveal key={e.org}><ExperienceCard {...e} /></Reveal>)}
    </section>
  )
}
