const express = require('express')
const { createProxyMiddleware } = require('http-proxy-middleware')
const userRoutes = require('./user')
const horoscopeRoutes = require('./horoscope')
const authRoutes = require('./auth')
const router = express.Router()

router.use('/auth', authRoutes)
router.use('/user', userRoutes)
router.use('/horoscope', horoscopeRoutes)

module.exports = router