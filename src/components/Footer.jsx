import { profile } from '../data/profile.js'

export default function Footer() {
  const links = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['Email', profile.email && `mailto:${profile.email}`],
  ]
  return (
    <footer className="border-t border-sand py-8 text-sm">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="flex gap-5">
          {links.map(([label, href]) => (
            <li key={label}>{href ? <a className="text-link" href={href}>{label}</a> : <span className="opacity-70">{label}</span>}</li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
