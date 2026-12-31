import app from './app.js';
import { env } from './config/env.js';
import { connectDb } from './config/db.js';

try {
  await connectDb(env.mongoUri);
  app.listen(env.port, () => console.log(`API on http://localhost:${env.port}`));
} catch (err) {
  console.error('Could not start:', err.message);
  process.exit(1);
}
