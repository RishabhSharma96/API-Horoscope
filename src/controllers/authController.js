const User = require('../models/User')
const jwt = require('jsonwebtoken')
const { getZodiac } = require('../utils/zodiac')

const secret = process.env.JWT_SECRET 
const expires = process.env.JWT_EXPIRES_IN 

exports.signup = async (req, res) => {
    const { name, email, password, birthdate } = req.body

    if (!name || !email || !password || !birthdate) {
        return res.status(400).json({ message: 'Missing fields' })
    } else {
        const existing = await User.findOne({ email })

        if (existing) {
            return res.status(409).json({ message: 'Email already registered' })
        } else {
            const zodiac = getZodiac(birthdate)
            const passwordHash = await User.hashPassword(password)
            const user = await User.create({ name, email, passwordHash, birthdate, zodiac })
            const token = jwt.sign(
                { id: user._id, zodiac: user.zodiac },
                secret,
                { expiresIn: expires }
            )

            return res.status(201).json({
                token,
                user: { id: user._id, name: user.name, email: user.email, zodiac: user.zodiac },
            })
        }
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: 'Missing fields' })
    } else {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' })
        } else {
            const ok = await user.verifyPassword(password)

            if (!ok) {
                return res.status(401).json({ message: 'Invalid credentials' })
            } else {
                const token = jwt.sign(
                    { id: user._id, zodiac: user.zodiac },
                    secret,
                    { expiresIn: expires }
                )

                return res.json({ token })
            }
        }
    }
}
