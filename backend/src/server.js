import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`[mnl-backend] Server listening on port ${env.port} (${env.nodeEnv})`);
  if (!env.databaseUrl) {
    console.warn('[mnl-backend] Warning: DATABASE_URL is not configured yet.');
  }
});
