const jwt = require('jsonwebtoken')

// 3 tugas: baca header, isi req.user, tolak 401 bila token tidak sah
module.exports = function verifyToken(req, res, next) {
  const header = req.headers.authorization || ''
  const [skema, token] = header.split(' ')

  if (skema !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Token tidak ada, silakan login' })
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    })
    next()
  } catch (err) {
    const pesan =
      err.name === 'TokenExpiredError'
        ? 'Token kedaluwarsa, silakan login ulang'
        : 'Token tidak valid'
    return res.status(401).json({ message: pesan })
  }
}
