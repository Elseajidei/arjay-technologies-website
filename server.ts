import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { getApps, getApp, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { createServer as createViteServer } from 'vite';
import {
  getOrRotateDailyHeroImage,
  startDailyImageScheduler,
} from './server/dailyImageService.ts';

const firebaseConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let projectId = '';
if (fs.existsSync(firebaseConfigPath)) {
  try {
    const raw = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8'));
    if (raw?.projectId && raw.projectId !== 'remixed-project-id') {
      projectId = raw.projectId;
    }
  } catch {
    // ignore malformed config
  }
}

const adminApp = projectId
  ? getApps().length
    ? getApp()
    : initializeApp({ projectId })
  : null;

const PRIMARY_ADMIN_EMAIL = 'jideijeevan50@gmail.com';

const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const dailyHeroDir = path.resolve(process.cwd(), 'public', 'daily-hero');
if (!fs.existsSync(dailyHeroDir)) {
  fs.mkdirSync(dailyHeroDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '.jpg';
    const base = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '_')
      .slice(0, 32);
    cb(null, `${base || 'media'}_${Date.now()}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, and WebP images are permitted.'));
    }
  },
});

async function requireVerifiedAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  if (!adminApp) {
    res.status(503).json({ error: 'Authentication service is not configured.' });
    return;
  }
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Administrator authorization token required.' });
    return;
  }
  try {
    const decoded = await getAuth(adminApp).verifyIdToken(token);
    if (!decoded.email_verified || (decoded.email || '').toLowerCase() !== PRIMARY_ADMIN_EMAIL) {
      res.status(403).json({ error: 'Forbidden: verified administrator privileges required.' });
      return;
    }
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  startDailyImageScheduler();

  app.use('/uploads', express.static(uploadsDir));
  app.use('/daily-hero', express.static(dailyHeroDir));

  app.get('/api/daily-hero-image', async (_req, res) => {
    try {
      const payload = await getOrRotateDailyHeroImage();
      res.json(payload);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Unable to load daily image state.',
      });
    }
  });

  app.post('/api/upload', requireVerifiedAdmin, upload.single('image'), (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: 'No valid image file uploaded.' });
      return;
    }
    res.json({ url: `/uploads/${req.file.filename}` });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARJAY TECHNOLOGIES Biomedical Engineering running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
