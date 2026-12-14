import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="bg-mist py-20">
      <Reveal className="wrap">
        <SectionHeading title="A little about me." />
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
          <div className="max-w-2xl space-y-4">
            <p>I'm currently pursuing a Bachelor's degree in Computer Science and Engineering. My interests lie in software development, particularly building applications that address practical problems.</p>
            <p>I've worked on full-stack applications, web development assignments and Python-based tools. Through these experiences, I've become increasingly interested in understanding the engineering decisions behind software—not just getting an application to work, but understanding why it works the way it does.</p>
            <p>I'm continuously improving my problem-solving skills, exploring new technologies and working towards becoming a stronger software developer.</p>
          </div>
          <aside className="card self-start p-6" aria-label="Education">
            <h3 className="font-serif text-2xl">Sri Sairam Engineering College</h3>
            <p className="mt-2">B.E. Computer Science and Engineering</p>
            <p className="mt-4 text-sm">2024 – 2028 · CGPA: 9.13</p>
          </aside>
        </div>
      </Reveal>
    </section>
  )
}
