import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const { PORT = 5050, MONGO_URI } = process.env;

try {
  if (!MONGO_URI) throw new Error('MONGO_URI is missing. Copy .env.example to .env');
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Startup failed:', err.message);
  process.exit(1);
}
