import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navLinks'
import { usePortalCreditos } from '../context/PortalCreditosContext'

export default function Navbar({ activeSection }) {
  const { hayCreditos } = usePortalCreditos()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const esHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transparente = esHome && !scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${transparente
          ? 'bg-white shadow-sm md:bg-transparent md:shadow-none md:backdrop-blur-none'
          : 'bg-white/98 backdrop-blur-md shadow-md'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">

        {/* Logo */}
        <div className="flex-1 flex items-center">
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src="/logo-navbar-new.png"
              alt="Agencia Calidad San Juan"
              className="h-10 w-auto max-w-[200px] object-contain object-left sm:h-12 md:h-14 md:max-w-[240px] lg:h-16 lg:max-w-[300px]"
            />
          </Link>
        </div>

        {/* Nav links */}
        <div className="flex-1 flex justify-center">
          <ul className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  to={href}
                  className={`relative text-sm font-semibold transition-colors duration-300
                    after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0
                    after:transition-all after:duration-300 hover:after:w-full
                    ${!transparente
                      ? 'text-gray-700 hover:text-primary after:bg-primary'
                      : 'text-gray-800 hover:text-primary after:bg-primary'
                    }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA + hamburguesa */}
        <div className="flex-1 flex justify-end items-center gap-2">
          {hayCreditos && (
            <Link
              to="/portal-creditos"
              className={`hidden md:inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-300
                ${!transparente
                  ? 'bg-primary text-white hover:bg-orange-600 shadow-sm'
                  : 'bg-white text-primary border border-white hover:bg-orange-50 shadow-sm'
                }`}
            >
              Portal de Créditos
            </Link>
          )}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 px-4 overflow-hidden transition-all duration-300
          ${menuOpen ? 'max-h-96 py-4' : 'max-h-0 py-0'}`}
      >
        <div className="space-y-3">
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              to={href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 font-medium py-2 hover:text-primary transition-colors"
            >
              {label}
            </Link>
          ))}
          {hayCreditos && (
            <Link
              to="/portal-creditos"
              onClick={() => setMenuOpen(false)}
              className="btn-primary block text-center mt-2"
            >
              Portal de Créditos
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
