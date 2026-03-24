import express from 'express';
import { AIService } from '../services/aiService.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();
const aiService = new AIService();

router.post('/generate', asyncHandler(async (req, res) => {
  const { imageBase64, style, roomType, customPrompt } = req.body;

  if (!imageBase64 || !style || !roomType) {
    return res.status(400).json({
      success: false,
      error: { message: 'Image, style, and room type are required' }
    });
  }

  try {
    const generatedImageBase64 = await aiService.generateDesignImage(
      imageBase64,
      style,
      roomType,
      customPrompt || ''
    );

    res.json({
      success: true,
      data: {
        imageBase64: generatedImageBase64,
        style,
        roomType
      }
    });
  } catch (error) {
    console.error('Design generation error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Failed to generate design' }
    });
  }
}));

router.post('/recommendations', asyncHandler(async (req, res) => {
  const { analysis, style, budget, region } = req.body;

  if (!analysis || !style || !budget) {
    return res.status(400).json({
      success: false,
      error: { message: 'Analysis, style, and budget are required' }
    });
  }

  try {
    const recommendations = await aiService.generateRecommendations(
      analysis,
      style,
      budget,
      region || 'US'
    );
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Failed to generate recommendations' }
    });
  }
}));

export { router as designRoutes };