// Skrip sekali jalan: jadikan satu akun sebagai admin
// Pakai: npm run buat-admin -- <username>
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
  const username = process.argv[2];
  if (!username) {
    console.error('Pakai: npm run buat-admin -- <username>');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const user = await User.findOneAndUpdate(
    { username },
    { role: 'admin' },
    { new: true }
  );

  if (!user) {
    console.error('User tidak ditemukan:', username);
  } else {
    console.log(`${user.username} sekarang berperan ${user.role}`);
  }

  await mongoose.disconnect();
})();
