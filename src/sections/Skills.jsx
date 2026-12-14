import SectionHeading from '../components/SectionHeading.jsx'
import SkillGroup from '../components/SkillGroup.jsx'
import Reveal from '../components/Reveal.jsx'
import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="wrap py-20">
      <SectionHeading title="Skills." />
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([title, items]) => <SkillGroup key={title} title={title} items={items} />)}
      </Reveal>
    </section>
  )
}
