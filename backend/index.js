import dotenv from 'dotenv';
import { createApp } from './app.js';
import { connectDatabase } from './database/db.js';

dotenv.config();

const port = Number(process.env.PORT) || 8000;

async function start() {
  const database = await connectDatabase();
  const app = createApp({ database });

  app.listen(port, () => {
    console.log(`NOVA API listening on http://localhost:${port}`);
    console.log(`Data source: ${database.connected ? 'MongoDB' : 'in-memory demo catalog'}`);
  });
}

start().catch((error) => {
  console.error('Unable to start API:', error.message);
  process.exit(1);
});
