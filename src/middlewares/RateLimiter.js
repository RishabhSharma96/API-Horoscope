const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: { message: 'Too many requests, try later' },
    keyGenerator: (req) => {
        if (req.user && req.user.id) {
            return req.user.id
        } else {
            return req.ip
        }
    },
})

module.exports = limiter