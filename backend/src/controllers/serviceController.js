const Service = require('../models/Service')

async function listServices(req, res) {
  try {
    const services = await Service.find({ active: true })
    res.json(services)
  } catch (err) {
    res.status(500).json({ error: 'Chyba při načítání služeb' })
  }
}

module.exports = { listServices }
