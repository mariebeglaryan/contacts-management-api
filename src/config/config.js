require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

if (!config.mongoUri) throw new Error('Missing MONGO_URI in .env');
if (!config.jwtSecret) throw new Error('Missing JWT_SECRET in .env');

module.exports = config;
