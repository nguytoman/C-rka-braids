import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BraidCard from '../components/BraidCard'
import Motto from '../components/Motto'

const FILTERS = ['Vše', 'Box Braids', 'Kanekalon', 'Jumbo Braids', 'Cornrows']

const GALLERY_ITEMS = [
  { id: 1, title: 'Silver Box Braids', category: 'Box Braids', image: '/images/fd4a34c81287bca633bf4c6fb140b678-816x991.jpeg' },
  { id: 2, title: 'Blond Kanekalon', category: 'Kanekalon', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.41.09-816x1021.png' },
  { id: 3, title: 'High Ponytail Cornrows', category: 'Cornrows', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.45.31-816x663.png' },
  { id: 4, title: 'Silver Jumbo Braids', category: 'Jumbo Braids', image: '/images/fd4a34c81287bca633bf4c6fb140b678-816x991.jpeg' },
  { id: 5, title: 'Festival Kanekalon', category: 'Kanekalon', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.41.09-816x1021.png' },
  { id: 6, title: 'Feed-in Cornrows', category: 'Cornrows', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.45.31-816x663.png' },
  { id: 7, title: 'Box Braids s kroužky', category: 'Box Braids', image: '/images/fd4a34c81287bca633bf4c6fb140b678-816x991.jpeg' },
  { id: 8, title: 'Jumbo Kanekalon', category: 'Jumbo Braids', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.41.09-816x1021.png' },
  { id: 9, title: 'Cornrow set', category: 'Cornrows', image: '/images/snicc81mek20obrazovky202026-03-1720vc2a09.45.31-816x663.png' },
]

export default function Gallery() {
  const [active, setActive] = useState('Vše')
  const [lightbox, setLightbox] = useState(null) // index into `filtered`

  const filtered = active === 'Vše'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((i) => i.category === active)

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const prev = useCallback(() =>
    setLightbox((i) => (i - 1 + filtered.length) % filtered.length), [filtered.length])

  const next = useCallback(() =>
    setLightbox((i) => (i + 1) % filtered.length), [filtered.length])

  useEffect(() => {
    if (lightbox === null) return
    const handler = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox() }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next, closeLightbox])

  return (
    <div className="bg-[#EEEAE6] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-10">
          <h1 className="font-bebas text-6xl text-[#1A1A1A] mb-2">Galerie</h1>
          <p className="font-dm text-[#1A1A1A]/60">Inspirace na tvůj příští set</p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
              className={`font-bebas tracking-widest text-sm px-6 py-2 transition-colors ${
                active === f
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, idx) => (
            <BraidCard
              key={item.id}
              image={item.image}
              title={item.title}
              category={item.category}
              onClick={() => setLightbox(idx)}
              variant="shadow-offset"
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="font-dm text-center text-[#1A1A1A]/40 py-20">Žádné fotky v této kategorii.</p>
        )}
      </div>
      <Motto />

      {/* CTA banner */}
      <section className="bg-[#1A1A1A] py-16 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-bebas text-5xl md:text-6xl text-white mb-4">
            Připravená na<br />
            <span className="text-[#F9D0E0]">nový look?</span>
          </h2>
          <p className="font-dm text-white/60 mb-8 max-w-md mx-auto">
            Zapiš se na termín a pojď společně vymyslet tvoje vysněné copánky.
          </p>
          <Link
            to="/rezervace"
            className="bg-[#F9D0E0] text-[#1A1A1A] font-bebas text-2xl tracking-widest px-12 py-4 inline-block hover:bg-white transition-colors"
            style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
          >
            Rezervovat termín
          </Link>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 text-white font-bebas text-4xl px-4 py-2 hover:text-[#F9D0E0] transition-colors select-none"
              aria-label="Předchozí"
            >
              ‹
            </button>

            {/* Image */}
            <div className="max-w-3xl w-full px-16">
              <img
                src={filtered[lightbox].image}
                alt={filtered[lightbox].title}
                className="w-full max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              <div
                className="mt-3 flex items-baseline gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="font-bebas text-white text-2xl">{filtered[lightbox].title}</p>
                <span className="font-dm text-[#F9D0E0] text-xs uppercase tracking-widest">{filtered[lightbox].category}</span>
                <span className="font-dm text-white/30 text-xs ml-auto">{lightbox + 1} / {filtered.length}</span>
              </div>
            </div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 text-white font-bebas text-4xl px-4 py-2 hover:text-[#F9D0E0] transition-colors select-none"
              aria-label="Další"
            >
              ›
            </button>

            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white font-bebas text-2xl px-3 py-1 hover:text-[#F9D0E0] transition-colors"
              aria-label="Zavřít"
            >
              ESC
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
