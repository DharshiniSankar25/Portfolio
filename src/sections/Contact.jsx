import Reveal from '../components/Reveal.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const rows = [
    ['Email', 'dharshsankar25@gmail.com', profile.email && `mailto:${profile.email}`],
    ['LinkedIn', profile.linkedin || 'https://www.linkedin.com/in/dharshini-sankar-1513b1321/', profile.linkedin],
    ['GitHub', profile.github.replace('https://', 'https://github.com/DharshiniSankar25'), profile.github],
  ]
  return (
    <section id="contact" className="bg-paper py-20">
      <Reveal className="wrap grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl">Have an idea or opportunity?</h2>
          <p className="mt-4 max-w-md">I'm always interested in connecting with people, exploring opportunities and working on meaningful software projects.</p>
          <a className="btn-primary mt-8" href={profile.email ? `mailto:${profile.email}` : profile.github}>Get in touch</a>
        </div>
        <dl className="divide-y divide-sand">
          {rows.map(([label, text, href]) => (
            <div key={label} className="py-4">
              <dt className="text-xs font-semibold tracking-widest text-link">{label.toUpperCase()}</dt>
              <dd className="break-all">{href ? <a className="block py-1 hover:underline" href={href}>{text}</a> : text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
