const Booking = require('../models/Booking')
const { sendBookingNotification } = require('../utils/mailer')

async function createBooking(req, res) {
  try {
    const { name, contact, serviceType, date, note } = req.body
    const booking = await Booking.create({ name, contact, serviceType, date, note })

    try {
      await sendBookingNotification(booking)
    } catch (mailErr) {
      console.error('Email error (non-fatal):', mailErr.message)
    }

    res.status(201).json({ message: 'Rezervace přijata', id: booking._id })
  } catch (err) {
    res.status(500).json({ error: 'Nepodařilo se uložit rezervaci' })
  }
}

module.exports = { createBooking }
