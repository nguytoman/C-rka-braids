const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')

const bookingsRouter = require('./routes/bookings')
const servicesRouter = require('./routes/services')
const contactRouter = require('./routes/contact')

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(morgan('dev'))
app.use(express.json())

app.use('/api/bookings', bookingsRouter)
app.use('/api/services', servicesRouter)
app.use('/api/contact', contactRouter)

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.use((err, _req, res, _next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Interní chyba serveru' })
})

module.exports = app
