const express = require('express');
const cors = require('cors');

const config = require('./config/config');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');

const errorHandler = require('./middleware/errorHandler');

async function start() {
  await connectDB();

  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Optional root route (prevents "Cannot GET /" confusion)
  app.get('/', (req, res) => {
    res.json({ message: 'Contacts API running' });
  });

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/contacts', contactRoutes);

  // Error handler (must be last)
  app.use(errorHandler);

  const port = config.port;
  app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
}

start();
