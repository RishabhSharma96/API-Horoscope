const express = require('express')
const router = express.Router()
const auth = require('../middlewares/auth')
const rateLimiter = require('../middlewares/RateLimiter')
const { today, history } = require('../controllers/horoscopeController')

/**
 * @swagger
 * /api/horoscope/today:
 *   get:
 *     summary: Get today's horoscope
 *     tags: [Horoscope]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Today's horoscope retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 date:
 *                   type: string
 *                   format: date
 *                   example: "2002-05-14"
 *                 zodiac:
 *                   type: string
 *                   example: "Aries"
 *                 text:
 *                   type: string
 *                   example: "Today is a great day for new beginnings!"
 *       401:
 *         description: No token provided
 *       403:
 *         description: Invalid or expired token
 *       404:
 *         description: User not found
 *       429:
 *         description: Too many requests
 */
router.get('/today', auth, rateLimiter, today)

/**
 * @swagger
 * /api/horoscope/history:
 *   get:
 *     summary: Get horoscope history
 *     tags: [Horoscope]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Horoscope history retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 history:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       user:
 *                         type: string
 *                       zodiac:
 *                         type: string
 *                       date:
 *                         type: string
 *                         format: date
 *                       text:
 *                         type: string
 *       401:
 *         description: No token provided
 *       403:
 *         description: Invalid or expired token
 *       404:
 *         description: User not found
 *       429:
 *         description: Too many requests
 */
router.get('/history', auth, rateLimiter, history)

module.exports = router
