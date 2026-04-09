import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/cenik', label: 'Ceník' },
  { to: '/kontakt', label: 'Kontakt' },
]


export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-[#1A1A1A] text-white">
      <div className="max-w-6xl mx-auto px-4 flex items-center h-14 overflow-visible">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/323E0176-957F-414E-8FB7-15F6458174FF.png"
            alt="Dcérka Braids"
            className="h-[72px] w-[72px] object-cover rounded-full"
          />
          <span style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }} className="text-xl text-[#F9D0E0]">Cérka Braids</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-6 items-center font-dm text-sm font-medium ml-auto">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-[#F9D0E0] border-b-2 border-[#F9D0E0] pb-0.5'
                  : 'hover:text-[#F9D0E0] transition-colors'
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/rezervace"
            className="bg-[#1A1A1A] text-white px-6 py-2 font-bebas tracking-widest text-sm hover:bg-[#F9D0E0] hover:text-[#1A1A1A] transition-colors"
            style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
          >
            Chci copánky
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 ml-auto"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#1A1A1A] border-t border-white/10"
          >
            <div className="flex flex-col px-4 py-4 gap-4 font-dm">
              {links.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'text-[#F9D0E0] font-bold' : 'text-white hover:text-[#F9D0E0] transition-colors'
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="/rezervace"
                onClick={() => setOpen(false)}
                className="bg-[#1A1A1A] text-white text-center px-8 py-2.5 font-bebas tracking-widest hover:bg-[#F9D0E0] hover:text-[#1A1A1A] transition-colors"
                style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
              >
                Chci copánky
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
