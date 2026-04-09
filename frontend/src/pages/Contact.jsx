import { motion } from 'framer-motion'
import Motto from '../components/Motto'

export default function Contact() {
  return (
    <div className="bg-[#EEEAE6] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="font-bebas text-6xl text-[#1A1A1A] mb-2">Kontakt</h1>
          <p className="font-dm text-[#1A1A1A]/60">Najdeš mě tady</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="font-bebas text-xl text-[#F9D0E0] mb-1 tracking-wider">Adresa</p>
              <p className="font-dm text-[#1A1A1A]">Všehrdova 506<br />686 01 Uherské Hradiště</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="font-bebas text-xl text-[#F9D0E0] mb-1 tracking-wider">Provozní doba</p>
              <div className="font-dm text-[#1A1A1A] text-sm space-y-1">
                <div className="flex justify-between"><span>Po – Pá</span><span>9:00 – 18:00</span></div>
                <div className="flex justify-between"><span>Sobota</span><span>9:00 – 15:00</span></div>
                <div className="flex justify-between text-[#1A1A1A]/40"><span>Neděle</span><span>zavřeno</span></div>
              </div>
            </div>

            <div className="bg-[#F9D0E0] rounded-2xl p-6 text-[#1A1A1A]">
              <p className="font-bebas text-xl mb-1 tracking-wider">Sociální sítě</p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="font-dm font-medium text-[#1A1A1A] hover:underline flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @cerka.braids
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden shadow-sm min-h-[350px]"
          >
            <iframe
              title="Cérka Braids mapa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2614.0!2d17.4607!3d49.0671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47127f3a3c3c3c3c%3A0x0!2sV%C5%A1ehrdova%20506%2C%20686%2001%20Uhersk%C3%A9%20Hradi%C5%A1t%C4%9B!5e0!3m2!1scs!2scz!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: 350, border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
      <Motto />
    </div>
  )
}
