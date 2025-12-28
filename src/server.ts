import app from './app';
import dotenv from 'dotenv';

// .env dosyasını oku
dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  ################################################
  🛡️  Sunucu ${PORT} portunda ayağa kalktı! 🛡️
  ################################################
  `);
});