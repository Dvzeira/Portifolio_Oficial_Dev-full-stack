import { useState, useEffect } from 'react'

interface NavbarProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

const links = [
  { id: 'home', label: 'Início' },
  { id: 'projects', label: 'Projetos' },
  { id: 'about', label: 'Sobre' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contato' },
]

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = document.querySelectorAll('section')
      const scrollY = window.scrollY + 100

      sections.forEach(section => {
        const top = section.offsetTop
        const height = section.clientHeight
        const id = section.getAttribute('id') || ''
        if (scrollY >= top && scrollY < top + height) {
          setActiveSection(id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMenuOpen(false)
  }

  const navBg = isScrolled
    ? theme === 'dark' ? 'rgba(10, 10, 15, 0.98)' : 'rgba(255, 255, 255, 0.98)'
    : undefined

  return (
    <nav className="navbar" style={{ background: navBg, backdropFilter: isScrolled ? 'blur(40px)' : undefined }}>
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Portfólio</h2>
        </div>

        <ul className={`nav-links${isMenuOpen ? ' open' : ''}`}>
          {links.map(link => (
            <li key={link.id}>
              <button
                className={`nav-link${activeSection === link.id ? ' active' : ''}`}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="theme-toggle" onClick={toggleTheme} aria-label="Alternar tema">
          <span className="sun-icon" style={{ opacity: theme === 'dark' ? 0.4 : 1 }}>☀️</span>
          <span className="moon-icon" style={{ opacity: theme === 'dark' ? 1 : 0.4 }}>🌙</span>
        </button>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(prev => !prev)}
          aria-label="Menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
