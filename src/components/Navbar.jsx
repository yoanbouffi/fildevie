import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const links = [
    { to: '/', label: 'Accueil' },
    { to: '/creations', label: 'Créations' },
    { to: '/comment-ca-marche', label: 'Comment ça marche' },
    { to: '/commande', label: 'Commande sur mesure' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(201,168,76,0.2)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="group flex flex-col items-start">
              <span className="font-serif text-2xl font-light tracking-[0.15em] text-ink group-hover:text-gold transition-colors duration-300">
                Fil de Vie
              </span>
              <span className="text-[9px] tracking-[0.4em] uppercase font-sans font-light text-gold mt-0.5">
                Broderie artisanale
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-[11px] tracking-widest uppercase font-sans font-light transition-colors duration-300 relative group ${
                    isActive(link.to) ? 'text-gold' : 'text-ink-light hover:text-gold'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive(link.to) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
              <Link
                to="/commande"
                className="ml-4 btn-gold text-[10px]"
              >
                Commander
              </Link>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 group"
              aria-label="Menu"
            >
              <span
                className={`block w-6 h-px bg-ink transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-ink transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-ink transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-serif text-3xl font-light transition-colors duration-300 ${
                isActive(link.to) ? 'text-gold' : 'text-ink hover:text-gold'
              }`}
              style={{ transitionDelay: menuOpen ? `${i * 80}ms` : '0ms' }}
            >
              {link.label}
            </Link>
          ))}
          <div className="w-12 h-px bg-gold mt-4" />
          <Link
            to="/commande"
            className="btn-gold mt-2"
          >
            Commander
          </Link>
        </div>
      </div>
    </>
  )
}
