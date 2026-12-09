import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { personal } from '../data/portfolio'
import ResumeDownload from './ResumeDownload'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Experience', 'experience'],
  ['Projects', 'projects'], ['Skills', 'skills'], ['Education', 'education'], ['Contact', 'contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      for (const [, id] of [...links].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 180) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`nav-shell ${scrolled ? 'nav-scrolled' : ''}`}>
      <nav className="container nav" aria-label="Primary navigation">
        <button className="brand" onClick={() => goTo('home')} aria-label="Back to top">{personal.shortName}</button>
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, id]) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => goTo(id)}>{label}</button>
          ))}
        </div>
        <ResumeDownload className="nav-resume">
          <Download size={15} /> Resume
        </ResumeDownload>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  )
}
