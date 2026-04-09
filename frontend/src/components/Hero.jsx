import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
})

export default function Hero() {
  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center text-center px-4 sm:px-8 gap-4 sm:gap-6 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/gettyimages-643923751.jpg.webp"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6">
        <motion.h1
          {...fadeUp(0.1)}
          className="font-bebas text-white"
          style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            letterSpacing: '0.02em',
            lineHeight: 1,
          }}
        >
          Copánky od Klárky
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            to="/rezervace"
            className="bg-[#1A1A1A] text-white font-bebas text-lg tracking-widest px-10 py-3 inline-block hover:bg-[#F9D0E0] hover:text-[#1A1A1A] transition-colors"
            style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
          >
            Chci copánky →
          </Link>
          <Link
            to="/cenik"
            className="bg-transparent border-2 border-white text-white font-bebas text-lg tracking-widest px-10 py-3 inline-block hover:bg-white hover:text-[#1A1A1A] transition-colors"
            style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
          >
            Ceník
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
