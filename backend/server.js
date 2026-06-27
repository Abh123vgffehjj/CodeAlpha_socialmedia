require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// ── CORS: allow everything in dev ──────────────────────────────────────────
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,   // must be false when origin is '*'
}));
app.options('*', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS,PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.sendStatus(200);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check (no auth, no DB needed) ───────────────────────────────────
app.get('/', (req, res) => res.json({ message: 'Nexus API is running ✓', status: 'ok' }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ── Connect DB then mount routes ───────────────────────────────────────────
const connectDB = require('./config/db');

(async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.warn('⚠️  MONGO_URI not set in .env — database features will not work');
    } else {
      await connectDB();
    }
  } catch (err) {
    console.error('DB connection failed:', err.message);
    console.warn('Server will still start but DB operations will fail');
  }

  // Mount routes after DB attempt so server always starts
  app.use('/api/auth',     require('./routes/auth'));
  app.use('/api/users',    require('./routes/users'));
  app.use('/api/posts',    require('./routes/posts'));
  app.use('/api/comments', require('./routes/comments'));

  const { notFound, errorHandler } = require('./middleware/errorHandler');
  app.use(notFound);
  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('╔══════════════════════════════════════╗');
    console.log(`║  Nexus API running on port ${PORT}      ║`);
    console.log('╚══════════════════════════════════════╝');
    console.log('');
    console.log('  Open this in browser to confirm:');
    console.log(`  → http://localhost:${PORT}/`);
    console.log('');
    if (!process.env.MONGO_URI)         console.log('  ⚠️  MONGO_URI   missing in .env');
    if (!process.env.JWT_SECRET)        console.log('  ⚠️  JWT_SECRET  missing in .env');
    if (!process.env.CLOUDINARY_CLOUD_NAME) console.log('  ⚠️  CLOUDINARY  vars missing in .env');
    console.log('');
  });
})();
