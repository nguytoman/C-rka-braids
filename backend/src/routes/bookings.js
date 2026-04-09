const express = require('express')
const { body } = require('express-validator')
const { createBooking } = require('../controllers/bookingController')
const { validate } = require('../middleware/validate')
const { bookingLimiter } = require('../middleware/rateLimiter')

const router = express.Router()

const bookingValidation = [
  body('name').trim().notEmpty().withMessage('Jméno je povinné'),
  body('contact').trim().notEmpty().withMessage('Kontakt je povinný'),
  body('serviceType').notEmpty().withMessage('Typ copánků je povinný'),
  body('date').isISO8601().withMessage('Neplatné datum'),
  body('note').optional().trim(),
]

router.post('/', bookingLimiter, bookingValidation, validate, createBooking)

module.exports = router
