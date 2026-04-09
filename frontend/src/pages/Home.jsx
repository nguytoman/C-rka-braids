import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StarburstLogo from '../components/StarburstLogo'
import Hero from '../components/Hero'

export default function Home() {
  return (
    <div className="bg-[#EEEAE6]">
      <Hero />

      {/* About */}
      <section className="max-w-6xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-bebas text-5xl text-[#1A1A1A] mb-4">Kdo je Cérka?</h2>
          <p className="font-dm text-[#1A1A1A]/70 text-base leading-relaxed mb-4">
            Cérka je tvoje lokální braiderka z Uherského Hradiště. Specializuje se na pletení
            přírodních vlasů i kanekalonových copánků — od jemných cornrows po výrazné jumbo braids.
          </p>
          <p className="font-dm text-[#1A1A1A]/70 text-base leading-relaxed mb-6">
            Každý set copánků je originální kousek — přizpůsobený délce vlasů, stylu
            a příležitosti. Festival, pláž nebo jen každodenní look? Cérka to zvládne.
          </p>
          <Link
            to="/cenik"
            className="font-dm font-bold text-[#F9D0E0] hover:underline text-sm"
          >
            Zobrazit ceník →
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative overflow-hidden rounded-2xl"
        >
          <img
            src="/images/fd4a34c81287bca633bf4c6fb140b678-816x991.jpeg"
            alt="Silver box braids ukázka"
            className="w-full h-full object-cover max-h-[480px]"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-5">
            <span className="font-bebas text-white text-2xl tracking-widest">Silver Box Braids ✦</span>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
