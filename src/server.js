require('dotenv').config()
const app = require('./app')
const mongoose = require('mongoose')

const port = process.env.PORT || 4000
const mongoUri = process.env.MONGO_URI;

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port)
  })
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
