import { Router } from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { prisma } from '../config/prisma.js';
import { requireAdminAuth, signAdminToken } from '../middleware/auth.js';
import {
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  validateBody,
} from '../middleware/validate.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many login attempts. Please wait 15 minutes and try again.',
  },
});

router.post('/login', loginLimiter, validateBody(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.validatedBody;
    const normalizedEmail = email.toLowerCase();

    const admin = await prisma.adminUser.findUnique({
      where: { email: normalizedEmail },
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    const passwordValid = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    const updated = await prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        lastLoginAt: true,
      },
    });

    const token = signAdminToken(updated);

    res.json({
      success: true,
      token,
      user: updated,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireAdminAuth, (req, res) => {
  res.json({
    success: true,
    user: req.admin,
  });
});

router.put(
  '/profile',
  requireAdminAuth,
  validateBody(updateProfileSchema),
  async (req, res, next) => {
    try {
      const updates = {};
      if (req.validatedBody.name) updates.name = req.validatedBody.name;
      if (req.validatedBody.email) {
        updates.email = req.validatedBody.email.toLowerCase();
      }
      if (req.validatedBody.avatar !== undefined) {
        updates.avatar = req.validatedBody.avatar;
      }

      const updated = await prisma.adminUser.update({
        where: { id: req.admin.id },
        data: updates,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          avatar: true,
          lastLoginAt: true,
        },
      });

      res.json({ success: true, user: updated });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/change-password',
  requireAdminAuth,
  validateBody(changePasswordSchema),
  async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.validatedBody;
      const admin = await prisma.adminUser.findUnique({
        where: { id: req.admin.id },
      });

      const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
      if (!valid) {
        return res.status(400).json({
          success: false,
          error: 'Current password is incorrect.',
        });
      }

      const passwordHash = await bcrypt.hash(newPassword, 12);
      await prisma.adminUser.update({
        where: { id: req.admin.id },
        data: { passwordHash },
      });

      res.json({
        success: true,
        message: 'Password updated successfully.',
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
