const express = require('express');
const cors = require('cors');
const path = require('path');

const portfolioRoutes = require('./routes/portfolio');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error('Szerver hiba:', err.message);
  res.status(500).json({ error: 'Belső szerverhiba történt.' });
});

app.listen(PORT, () => {
  console.log(`Portfolio API szerver fut: http://localhost:${PORT}`);
  console.log(`Elérhető végpontok:`);
  console.log(`  GET  /api/health`);
  console.log(`  GET  /api/portfolio`);
  console.log(`  GET  /api/portfolio/projects`);
  console.log(`  GET  /api/portfolio/projects/:id`);
  console.log(`  POST /api/contact`);
});
