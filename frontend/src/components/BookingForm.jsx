import { useForm } from 'react-hook-form'
import { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'

const SERVICE_TYPES = [
  'Box Braids',
  'Kanekalon Braids',
  'Jumbo Braids',
  'Cornrows',
  'Feed-in Braids',
  'Jiné',
]

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm()

  const onSubmit = async (data) => {
    try {
      setError(null)
      await axios.post('/api/bookings', data)
      setSubmitted(true)
      reset()
    } catch (e) {
      setError('Něco se pokazilo. Zkus to prosím znovu nebo napiš na Instagram.')
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#F9D0E0] text-[#1A1A1A] rounded-3xl p-8 text-center max-w-md mx-auto"
      >
        <p className="font-bebas text-4xl mb-2">Yay! ✦</p>
        <p className="font-dm text-lg">Tvoje rezervace byla odeslána. Ozvu se ti co nejdřív!</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 bg-[#1A1A1A] text-white px-8 py-2.5 font-bebas tracking-widest text-base hover:bg-[#F9D0E0] hover:text-[#1A1A1A] transition-colors"
          style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
        >
          Odeslat další
        </button>
      </motion.div>
    )
  }

  const inputClass = (hasError) =>
    `w-full rounded-xl border-2 ${hasError ? 'border-[#F9D0E0]' : 'border-[#1A1A1A]/20'} bg-white px-4 py-3 font-dm text-sm focus:outline-none focus:border-[#F9D0E0] transition-colors`

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-3xl p-6 md:p-8 shadow-lg max-w-lg mx-auto w-full"
      noValidate
    >
      <h2 className="font-bebas text-3xl text-[#1A1A1A] mb-6">Rezervace</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-dm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block font-dm text-sm font-medium mb-1.5">Jméno *</label>
          <input
            {...register('name', { required: 'Zadej prosím své jméno' })}
            placeholder="Tvoje jméno"
            className={inputClass(errors.name)}
          />
          {errors.name && <p className="text-[#F9D0E0] text-xs mt-1 font-dm">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block font-dm text-sm font-medium mb-1.5">Telefon nebo e-mail *</label>
          <input
            {...register('contact', { required: 'Zadej telefon nebo e-mail' })}
            placeholder="+420 777 123 456 nebo tvuj@email.cz"
            className={inputClass(errors.contact)}
          />
          {errors.contact && <p className="text-[#F9D0E0] text-xs mt-1 font-dm">{errors.contact.message}</p>}
        </div>

        <div>
          <label className="block font-dm text-sm font-medium mb-1.5">Typ copánků *</label>
          <select
            {...register('serviceType', { required: 'Vyber typ copánků' })}
            className={inputClass(errors.serviceType)}
          >
            <option value="">Vyber typ...</option>
            {SERVICE_TYPES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.serviceType && <p className="text-[#F9D0E0] text-xs mt-1 font-dm">{errors.serviceType.message}</p>}
        </div>

        <div>
          <label className="block font-dm text-sm font-medium mb-1.5">Preferované datum *</label>
          <input
            type="date"
            {...register('date', { required: 'Vyber preferované datum' })}
            min={new Date().toISOString().split('T')[0]}
            className={inputClass(errors.date)}
          />
          {errors.date && <p className="text-[#F9D0E0] text-xs mt-1 font-dm">{errors.date.message}</p>}
        </div>

        <div>
          <label className="block font-dm text-sm font-medium mb-1.5">Poznámka</label>
          <textarea
            {...register('note')}
            placeholder="Délka vlasů, přání, otázky..."
            rows={3}
            className={`${inputClass(false)} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full bg-[#1A1A1A] text-white font-bebas text-xl tracking-widest py-3.5 hover:bg-[#F9D0E0] hover:text-[#1A1A1A] transition-colors disabled:opacity-50"
        style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
      >
        {isSubmitting ? 'Odesílám...' : 'Chci Copánky ✦'}
      </button>

      <p className="font-dm text-xs text-[#1A1A1A]/40 text-center mt-3">
        Cena dle délky a hustoty vlasů — potvrdím po domluvě
      </p>
    </form>
  )
}
