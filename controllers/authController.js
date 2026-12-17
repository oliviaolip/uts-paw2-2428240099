const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

exports.register = async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    const err = new Error('Data tidak valid')
    err.status = 400
    err.detail = ['username dan password wajib diisi']
    throw err
  }

  // role sengaja diabaikan: peran ditentukan server, bukan dari body
  const hash = await bcrypt.hash(password, 10)
  const user = await User.create({ username, password: hash })

  res.status(201).json({ id: user._id, username: user.username, role: user.role })
}

exports.login = async (req, res) => {
  const { username, password } = req.body

  const user = await User.findOne({ username }).select('+password')
  const cocok = user && (await bcrypt.compare(password, user.password))

  if (!cocok) {
    const err = new Error('username atau password salah')
    err.status = 401
    throw err
  }

  const token = jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  )

  res.status(200).json({ token, role: user.role, username: user.username })
}

// GET /auth/me -> data pengguna dari token (setelah verifyToken)
exports.me = async (req, res) => {
  res.status(200).json({ id: req.user.id, username: req.user.username, role: req.user.role })
}
