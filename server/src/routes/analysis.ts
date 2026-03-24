import express from 'express';
import { AIService } from '../services/aiService.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();
const aiService = new AIService();

router.post('/', asyncHandler(async (req, res) => {
  const { imageBase64 } = req.body;

  if (!imageBase64) {
    return res.status(400).json({
      success: false,
      error: { message: 'Image data is required' }
    });
  }

  try {
    const analysis = await aiService.analyzeRoom(imageBase64);
    
    res.json({
      success: true,
      data: analysis
    });
  } catch (error: any) {
    console.error('Analysis error:', error);
    res.status(500).json({
      success: false,
      error: { message: error?.message || 'Failed to analyze room' }
    });
  }
}));

export { router as analysisRoutes };