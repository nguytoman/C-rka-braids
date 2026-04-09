import { motion } from 'framer-motion'
import BookingForm from '../components/BookingForm'
import Motto from '../components/Motto'

export default function Booking() {
  return (
    <div className="bg-[#EEEAE6] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="font-bebas text-6xl text-[#1A1A1A] mb-2">Rezervace</h1>
          <p className="font-dm text-[#1A1A1A]/60 max-w-md mx-auto">
            Vyplň formulář a Cérka se ti co nejdřív ozve pro potvrzení termínu.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <BookingForm />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="font-dm text-sm text-[#1A1A1A]/50">
            Nebo napiš přímo na{' '}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#F9D0E0] hover:underline font-medium"
            >
              Instagram
            </a>
          </p>
        </motion.div>
      </div>
      <Motto />
    </div>
  )
}
