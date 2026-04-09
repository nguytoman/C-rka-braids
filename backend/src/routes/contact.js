const express = require('express')
const { body } = require('express-validator')
const { sendContactMessage } = require('../controllers/contactController')
const { validate } = require('../middleware/validate')
const { generalLimiter } = require('../middleware/rateLimiter')

const router = express.Router()

router.post(
  '/',
  generalLimiter,
  [
    body('name').trim().notEmpty().withMessage('Jméno je povinné'),
    body('email').isEmail().withMessage('Neplatný e-mail'),
    body('message').trim().notEmpty().withMessage('Zpráva je povinná'),
  ],
  validate,
  sendContactMessage
)

module.exports = router
