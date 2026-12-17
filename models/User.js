const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'username wajib diisi'],
      unique: true,
      trim: true,
      minlength: [3, 'username minimal 3 karakter']
    },
    // password disimpan sebagai hash bcrypt, tidak pernah dikembalikan ke klien
    password: {
      type: String,
      required: [true, 'password wajib diisi'],
      select: false
    },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
  },
  { versionKey: false }
)

module.exports = mongoose.model('User', userSchema)
