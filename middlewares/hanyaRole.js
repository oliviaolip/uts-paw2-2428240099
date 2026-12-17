// Dipakai SETELAH verifyToken: periksa peran dari token, bukan dari body
module.exports = function hanyaRole(...roles) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({ message: 'Belum login' })
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Akses ditolak: peran tidak cukup' })
    }
    next()
  }
}
