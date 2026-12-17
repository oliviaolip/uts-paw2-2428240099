const PosBankSampah = require('../models/PosBankSampah');


exports.create = async (req, res) => {
  const { kode, nama } = req.body;
  const data = await PosBankSampah.create({ kode, nama });
  res.status(201).json(data);
};


exports.list = async (req, res) => {
  const data = await PosBankSampah.find().sort({ kode: 1 });
  res.status(200).json(data);
};