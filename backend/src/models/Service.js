const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    priceFrom: { type: Number, required: true },
    durationLabel: { type: String, required: true },
    note: { type: String, default: '' },
    category: {
      type: String,
      enum: ['box-braids', 'kanekalon', 'jumbo', 'cornrows', 'other'],
      required: true,
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Service', serviceSchema)
