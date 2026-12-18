import multer from 'multer';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'video/mp4',
  'video/webm',
]);

export const uploadMedia = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25MB max
  },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      const err = new Error(
        'Unsupported file type. Allowed formats: JPEG, PNG, WEBP, AVIF, MP4, WEBM.'
      );
      err.statusCode = 400;
      return cb(err);
    }
    cb(null, true);
  },
});
