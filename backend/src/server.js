import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.routes.js';
import prisma from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: 'Trop de requêtes, veuillez réessayer plus tard.' },
});
app.use('/api', limiter);

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$connect();
    res.json({ status: 'ok', service: 'Babana Go API (MySQL/Prisma)' });
  } catch (error) {
    console.error('Erreur de connexion à la base de données:', error);
    res.status(500).json({ message: 'Erreur interne du serveur.' });
  }
});

app.use('/api', apiRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur.' });
});

async function startServer() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Connexion réussie : backend Express connecté à MySQL/MariaDB (base babana_go).');
  } catch (error) {
    console.error('❌ Connexion MySQL/MariaDB impossible :', error.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Backend démarré sur http://localhost:${PORT}`);
  });
}

startServer();
