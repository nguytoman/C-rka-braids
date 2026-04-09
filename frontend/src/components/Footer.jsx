import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm font-dm">
        <div>
          <p className="font-bebas text-2xl text-[#F9D0E0] mb-2">Cérka Braids</p>
          <p className="text-white/60">Pletení copánků — přírodní vlasy + kanekalon</p>
          <p className="text-white/60 mt-1">Uherské Hradiště</p>
        </div>
        <div>
          <p className="font-bebas text-lg mb-2 tracking-wider">Navigace</p>
          <ul className="space-y-1 text-white/70">
            {[
              ['/', 'Home'],
              ['/galerie', 'Galerie'],
              ['/cenik', 'Ceník'],
              ['/rezervace', 'Rezervace'],
              ['/kontakt', 'Kontakt'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-[#F9D0E0] transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bebas text-lg mb-2 tracking-wider">Kontakt</p>
          <p className="text-white/70">Všehrdova 506<br />Uherské Hradiště</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-3 text-[#F9D0E0] hover:underline"
          >
            Instagram →
          </a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-4 border-t border-white/10">
        <p className="text-white/30 text-xs font-dm">
          © {new Date().getFullYear()} Cérka Braids. Všechna práva vyhrazena.
        </p>
      </div>
    </footer>
  )
}
