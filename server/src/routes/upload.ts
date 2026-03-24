import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

router.post('/', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: { message: 'No image file provided' }
    });
  }

  try {
    // Process and optimize the image
    const processedImage = await sharp(req.file.buffer)
      .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toBuffer();

    // Convert to base64 for AI processing
    const base64Image = processedImage.toString('base64');
    
    // Generate unique filename
    const filename = `${uuidv4()}.jpg`;
    
    // In production, you'd save to cloud storage (AWS S3, etc.)
    // For now, we'll return the base64 data
    
    res.json({
      success: true,
      data: {
        filename,
        base64: base64Image,
        size: processedImage.length,
        dimensions: {
          width: 1024,
          height: 1024
        }
      }
    });
  } catch (error) {
    console.error('Image processing error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Failed to process image' }
    });
  }
}));

export { router as uploadRoutes };