import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

const router = Router();

router.get('/', async (_req, res) => {
  let dbStatus = 'disconnected';
  let dbError = null;

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'connected';
  } catch (err) {
    dbError = err?.message || 'Database connection failed';
  }

  const ok = dbStatus === 'connected';
  res.status(ok ? 200 : 503).json({
    success: ok,
    service: 'mnl-group-backend',
    timestamp: new Date().toISOString(),
    database: dbStatus,
    cloudinary: isCloudinaryConfigured() ? 'configured' : 'not_configured',
    ...(dbError ? { error: dbError } : {}),
  });
});

export default router;
