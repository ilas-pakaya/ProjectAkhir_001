require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();

// Middleware Global
app.use(cors());
app.use(express.json());

// Main Routing API
app.use('/api', apiRoutes);

// Root Endpoint (Untuk Cek Status Server)
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Welcome to Resep API Nusantara (SaaS)',
    version: '1.0.0'
  });
});

// Port & Server Listener
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;