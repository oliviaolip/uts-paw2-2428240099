const Setoran = require('../models/Setoran');

const FIELD_TOPIC = ['noSetoran', 'namaNasabah', 'beratKg', 'jenisSampah', 'lokasi', 'posBankSampahId'];
const FIELD_FILTER = ['jenisSampah', 'namaNasabah', 'noSetoran'];
const FIELD_SORT = ['beratKg', 'namaNasabah', 'noSetoran', 'jenisSampah', 'createdAt'];

function pickTopicFields(body = {}) {
  const hasil = {};
  for (const key of FIELD_TOPIC) {
    if (body[key] !== undefined) hasil[key] = body[key];
  }
  return hasil; // field di luar tabel topik otomatis diabaikan
}


exports.create = async (req, res) => {
  const data = await Setoran.create({
    ...pickTopicFields(req.body),
    dibuatOleh: req.user && req.user.id, // pemilik dicatat dari token, bukan body
  });
  res.status(201).json(data);
};

// GET /setoran/saya -> hanya setoran yang dicatat pengguna ini (wajib login)
exports.listSaya = async (req, res) => {
  const data = await Setoran.find({ dibuatOleh: req.user.id })
    .sort({ createdAt: -1 })
    .populate('posBankSampahId', 'kode nama');
  res.status(200).json(data);
};


exports.list = async (req, res) => {
  const filter = {};
  for (const key of FIELD_FILTER) {
    if (req.query[key] !== undefined && req.query[key] !== '') {
      filter[key] = req.query[key];
    }
  }

  // awalan '-' berarti urut turun (pola pertemuan 3); bidang di luar daftar diabaikan
  const bidang = String(req.query.sort || '').replace(/^-/, '');
  const arah = String(req.query.sort || '').startsWith('-') ? -1 : 1;
  const sort = FIELD_SORT.includes(bidang) ? { [bidang]: arah } : {};

  const data = await Setoran.find(filter)
    .sort(sort)
    .populate('posBankSampahId', 'kode nama');
  res.status(200).json(data); // tidak ada data cocok -> []
};

// GET /setoran/:id -> 200 dengan populate (kode, nama)
exports.detail = async (req, res) => {
  const data = await Setoran.findById(req.params.id).populate('posBankSampahId', 'kode nama');
  if (!data) {
    const err = new Error('Data setoran tidak ditemukan');
    err.status = 404;
    throw err; // ditangani errorHandler
  }
  res.status(200).json(data);
};

// PUT /setoran/:id -> 200 data baru (setelah login)
exports.update = async (req, res) => {
  const data = await Setoran.findByIdAndUpdate(
    req.params.id,
    pickTopicFields(req.body),
    { new: true, runValidators: true }
  ).populate('posBankSampahId', 'kode nama');

  if (!data) {
    const err = new Error('Data setoran tidak ditemukan');
    err.status = 404;
    throw err;
  }
  res.status(200).json(data);
};

// DELETE /setoran/:id -> 204 (khusus admin)
exports.remove = async (req, res) => {
  const data = await Setoran.findByIdAndDelete(req.params.id);
  if (!data) {
    const err = new Error('Data setoran tidak ditemukan');
    err.status = 404;
    throw err;
  }
  res.status(204).end();
};