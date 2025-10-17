const signs = [
    { name: 'Capricorn', start: '12-22', end: '01-19' },
    { name: 'Aquarius', start: '01-20', end: '02-18' },
    { name: 'Pisces', start: '02-19', end: '03-20' },
    { name: 'Aries', start: '03-21', end: '04-19' },
    { name: 'Taurus', start: '04-20', end: '05-20' },
    { name: 'Gemini', start: '05-21', end: '06-20' },
    { name: 'Cancer', start: '06-21', end: '07-22' },
    { name: 'Leo', start: '07-23', end: '08-22' },
    { name: 'Virgo', start: '08-23', end: '09-22' },
    { name: 'Libra', start: '09-23', end: '10-22' },
    { name: 'Scorpio', start: '10-23', end: '11-21' },
    { name: 'Sagittarius', start: '11-22', end: '12-21' },
]

function getZodiac(dateInput) {
    const d = new Date(dateInput)

    if (isNaN(d)) {
        throw new Error('Invalid date')
    }

    const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
    const dd = String(d.getUTCDate()).padStart(2, '0')
    const md = `${mm}-${dd}`

    for (const z of signs) {
        const start = z.start
        const end = z.end

        if (start <= end) {
            if (md >= start && md <= end) {
                return z.name
            }
        } else {
            if (md >= start || md <= end) {
                return z.name
            }
        }
    }

    return null
}

module.exports = { getZodiac }
