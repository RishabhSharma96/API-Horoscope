const horoscopes = require('../data/horoscopes.json')
const HoroscopeHistory = require('../models/HoroscopeHistory')
const User = require('../models/User')

function pickTextForZodiac(zodiac) {
    const arr = horoscopes[zodiac] || ['Have a good day']
    const idx = Math.floor(Math.random() * arr.length)
    return arr[idx]
}

exports.today = async (req, res) => {
    const user = await User.findById(req.user.id)

    if (!user) {
        return res.status(404).json({ message: 'User not found' })
    } else {
        const zodiac = user.zodiac
        const text = pickTextForZodiac(zodiac)
        const date = new Date()

        await HoroscopeHistory.create({ user: user._id, zodiac, date, text })

        return res.json({ date: date.toISOString().split('T')[0], zodiac, text })
    }
}

exports.history = async (req, res) => {
    const docs = await HoroscopeHistory.find({ user: req.user.id })
        .sort({ date: -1 })
        .lean()

    return res.json({ history: docs })
}
