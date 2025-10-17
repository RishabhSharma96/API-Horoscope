const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const Schema = mongoose.Schema

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    birthdate: { type: Date, required: true },
    zodiac: { type: String, required: true },
  },
  { timestamps: true }
)

UserSchema.methods.verifyPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash)
}

UserSchema.statics.hashPassword = function (password) {
  return bcrypt.hash(password, 10)
}

module.exports = mongoose.model('User', UserSchema)
