module.exports = function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err);

  if (err && err.code === 11000) {
    return res.status(409).json({ message: 'Duplicate value.' });
  }

  return res.status(500).json({ message: 'Server error.' });
};
