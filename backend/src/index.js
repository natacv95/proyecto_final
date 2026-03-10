import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const { PORT = 3001 } = process.env;

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
