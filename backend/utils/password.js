const bcrypt = require('bcryptjs');

module.exports.hashPassword = async (plain) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
};

module.exports.comparePassword = async (plain, hash) => {
  return bcrypt.compare(plain, hash);
};
