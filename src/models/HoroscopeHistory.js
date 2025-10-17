const mongoose = require('mongoose')
const Schema = mongoose.Schema

const HoroscopeHistorySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    zodiac: { type: String, required: true },
    date: { type: Date, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
)

module.exports = mongoose.model('HoroscopeHistory', HoroscopeHistorySchema)
