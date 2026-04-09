import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Motto from '../components/Motto'

const SERVICES = [
  {
    name: 'Box Braids',
    price: 'od 800 Kč',
    duration: '3–6 hodin',
    note: 'dle délky a hustoty',
    desc: 'Klasické box braids jsou nadčasový styl, který ochrání tvoje vlasy a vydrží týdny. Každý copánek je pletený do čtvercových sekcí, díky čemuž působí čistě a symetricky. Vhodné pro všechny délky vlasů. Cena závisí na délce a hustotě copánků.',
  },
  {
    name: 'Kanekalon Braids',
    price: 'od 600 Kč',
    duration: '2–4 hodiny',
    note: 'kanekalon v ceně',
    desc: 'Copánky s přidáním kanekalon vlasů pro extra délku a objem. Kanekalon je lehký syntetický materiál, který se přirozeně splývá s vlastními vlasy. Výsledek je hustý a plný look. Kanekalon vlasy jsou zahrnuty v ceně.',
  },
  {
    name: 'Jumbo Braids',
    price: 'od 500 Kč',
    duration: '1.5–3 hodiny',
    note: 'rychlý efektní look',
    desc: 'Silné a výrazné copánky pro ty, kdo chtějí okamžitý efekt bez dlouhého sezení. Jumbo braids jsou rychlejší varianta s výrazným boldem stylem. Skvělá volba pro festivalový nebo každodenní look s charakterem.',
  },
  {
    name: 'Cornrows',
    price: 'od 400 Kč',
    duration: '1–2 hodiny',
    note: 'dle složitosti vzoru',
    desc: 'Copánky přiléhavé ke skalpu ve vzorech rovných nebo zakřivených linií. Cornrows jsou elegantní, praktické a velmi oblíbené jak pro sport, tak pro každodenní nošení. Složitější vzory a geometrické designy jsou samozřejmě možné.',
  },
  {
    name: 'Feed-in Braids',
    price: 'od 700 Kč',
    duration: '2–4 hodiny',
    note: 'přirozený vzhled',
    desc: 'Technika, při které jsou vlasy přidávány postupně, takže copánek vypadá zcela přirozeně a nevytváří zbytečný tlak u kořínků. Výsledek je hladký, přirozený přechod od vlastních vlasů. Šetrné ke skalpu i k vlastním vlasům.',
  },
  {
    name: 'Dětské copánky',
    price: 'od 300 Kč',
    duration: '1–2 hodiny',
    note: 'pro malé princezny',
    desc: 'Jemné a hravé copánky přizpůsobené citlivé dětské pokožce hlavy. Pracuji trpělivě a v příjemném tempu, aby byl zážitek příjemný i pro nejmenší. Vhodné od 3 let. Výběr stylů přizpůsobím věku a délce vlásků.',
  },
]

const CUT = 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)'

export default function Pricing() {
  return (
    <div className="bg-[#EEEAE6] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h1 className="font-bebas text-6xl text-[#1A1A1A] mb-2">Ceník</h1>
          <p className="font-dm text-[#1A1A1A]/60 max-w-md mx-auto text-sm">
            Orientační ceny — finální cena závisí na délce a hustotě vlasů.
            Kanekalon na přání.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="relative h-full"
            >
              <div
                className="bg-[#1A1A1A] p-7 h-full flex flex-col cursor-default"
                style={{ clipPath: CUT }}
              >
                {/* Cut corner accent */}
                <div
                  className="absolute top-0 right-0 w-[22px] h-[22px] bg-[#F9D0E0]"
                  style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
                />

                {/* Top: duration + name + price */}
                <div className="shrink-0">
                  <p className="font-bebas text-white/40 text-xs tracking-[0.2em] uppercase mb-3">
                    {service.duration}
                  </p>
                  <p className="font-bebas text-white text-2xl leading-tight tracking-wide mb-1">
                    {service.name}
                  </p>
                  <p className="font-bebas text-[#F9D0E0] text-5xl leading-none">
                    {service.price}
                  </p>
                </div>

                {/* Middle: desc — grows to fill */}
                <div className="mt-5 pt-4 border-t border-white/10 flex-1">
                  <p className="font-dm text-white/55 text-xs leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                {/* Bottom: note — pinned */}
                <div className="shrink-0 mt-4 pt-3 border-t border-white/10">
                  <p className="font-dm text-white/30 text-xs tracking-wide">
                    {service.note}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div
            className="bg-[#1A1A1A] p-10"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 30px 100%, 0 calc(100% - 30px))',
            }}
          >
            <p className="font-bebas text-white text-3xl mb-6 tracking-wide">Co je v ceně?</p>
            <ul className="font-dm text-white/60 text-sm space-y-3 mb-8">
              <li className="flex gap-3 items-start">
                <span className="text-[#F9D0E0] mt-0.5">✦</span>
                Konzultace o stylu a délce
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#F9D0E0] mt-0.5">✦</span>
                Profesionální pletení
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#F9D0E0] mt-0.5">✦</span>
                Kanekalon vlasy (u kanekalon stylů)
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#F9D0E0] mt-0.5">✦</span>
                Tipy na péči o copánky
              </li>
            </ul>
            <Link
              to="/rezervace"
              className="bg-[#F9D0E0] text-[#1A1A1A] font-bebas text-xl tracking-widest px-10 py-3 inline-block hover:bg-white transition-colors"
              style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
            >
              Rezervovat termín
            </Link>
          </div>
        </motion.div>
      </div>
      <Motto />
    </div>
  )
}
