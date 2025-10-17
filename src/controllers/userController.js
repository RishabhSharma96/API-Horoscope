const User = require('../models/User')
const jwt = require('jsonwebtoken')

exports.me = async (req, res) => {
    try {
        console.log(req.user)
        const user = await User.findById(req.user.id).select('-passwordHash')

        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        } else {
            return res.json({ user })
        }

    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}
