const express = require('express');
const cors = require('cors');
require('dotenv').config();

console.log('KEY CHECK:', JSON.stringify(process.env.NEWS_API_KEY));

const newsRoutes = require('./src/routes/news');

const app = express();
const PORT = process.env.PORT || 5000;


// Middleware
app.use(cors()); // allows your React frontend (different port/origin) to call this API
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// Routes
app.use('/api/news', newsRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'News backend is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(PORT, () => {
  console.log(` News backend running at http://localhost:${PORT}`);
});