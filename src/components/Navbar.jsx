
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile.js'

const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname !== '/') {
      setActive('projects')
      return
    }

    const onScroll = () => {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 4

      const passed = links
        .map((l) => l.toLowerCase())
        .filter((id) => {
          const el = document.getElementById(id)
          return el && el.getBoundingClientRect().top < window.innerHeight * 0.35
        })

      setActive(atEnd ? 'contact' : passed.at(-1) ?? 'home')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const items = links.map((l) => {
    const id = l.toLowerCase()

    return (
      <li key={id}>
        <Link
          to={`/#${id}`}
          onClick={() => setOpen(false)}
          aria-current={active === id ? 'true' : undefined}
          className={`block py-2 text-sm underline-offset-8 hover:text-link ${
            active === id
              ? 'font-semibold underline decoration-accent decoration-2'
              : ''
          }`}
        >
          {l}
        </Link>
      </li>
    )
  })

  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-ivory/95 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/#home" className="font-serif text-2xl">
          {profile.name}
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex gap-5 lg:gap-7">{items}</ul>
        </div>

        <button
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sand bg-ivory px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-2">{items}</ul>
        </div>
      )}
    </header>
  )
}
