import { Router } from 'express';
import { requireAdminAuth } from '../middleware/auth.js';
import { uploadMedia } from '../middleware/upload.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';
import { env } from '../config/env.js';

const router = Router();

router.post(
  '/media',
  requireAdminAuth,
  uploadMedia.single('file'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'No file attached. Send multipart/form-data with field "file".',
        });
      }

      const subFolder = String(req.body.folder || 'general').replace(/[^a-zA-Z0-9_-]/g, '');
      const folder = `${env.cloudinary.folder}/${subFolder || 'general'}`;

      const uploaded = await uploadBufferToCloudinary(req.file.buffer, {
        folder,
        resourceType: 'auto',
      });

      res.status(201).json({
        success: true,
        data: uploaded,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
