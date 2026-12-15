import { Link } from 'react-router-dom'
import { Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile.js'


export default function Hero() {
  return (
    <section id="home" className="wrap grid items-center gap-12 py-20 md:grid-cols-[1.4fr_1fr] md:py-32">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-link">COMPUTER SCIENCE ENGINEERING STUDENT</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Building software that solves practical problems.</h1>
        <p className="mt-6 max-w-xl">I'm Dharshini S, a Computer Science Engineering student interested in software development and building applications that turn ideas into useful products. I enjoy working across the stack, understanding how systems work, and solving problems through technology.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link className="btn-primary" to="/#projects">Explore My Work</Link>
          <a className="p-2 hover:text-link" href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><Github /></a>
          {profile.linkedin
            ? <a className="p-2 hover:text-link" href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer"><Linkedin /></a>
            : <span className="p-2 opacity-50" title="LinkedIn URL not added yet"><Linkedin aria-label="LinkedIn (coming soon)" /></span>}
        </div>
      </div>
      {/* abstract layered-system visual */}
      <svg viewBox="0 0 320 320" className="hidden w-full max-w-sm justify-self-end md:block" aria-hidden="true" fill="none" strokeWidth="1.5">
        <circle cx="160" cy="160" r="150" className="fill-mist" />
        {[90, 145, 200].map((y, i) => (
          <path key={y} d={`M160 ${y - 40} L250 ${y} L160 ${y + 40} L70 ${y} Z`} className={`stroke-navy ${['fill-paper', 'fill-sand', 'fill-accent'][i]}`} />
        ))}
        <path d="M70 90V200M250 90V200" className="stroke-navy" strokeDasharray="3 5" />
      </svg>
    </section>
  )
}
