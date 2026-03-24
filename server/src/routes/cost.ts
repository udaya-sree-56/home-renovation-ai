import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Regional pricing multipliers
const REGIONAL_MULTIPLIERS = {
  'US-NY': 1.3,
  'US-CA': 1.25,
  'US-TX': 0.9,
  'US-FL': 0.95,
  'US': 1.0,
  'UK': 1.1,
  'CA': 1.05,
  'AU': 1.15
};

// Labor rates per hour by region
const LABOR_RATES = {
  'US-NY': 85,
  'US-CA': 80,
  'US-TX': 55,
  'US-FL': 60,
  'US': 65,
  'UK': 70,
  'CA': 60,
  'AU': 75
};

router.post('/estimate', asyncHandler(async (req, res) => {
  const { items, region, laborHours } = req.body;

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({
      success: false,
      error: { message: 'Items array is required' }
    });
  }

  const multiplier = REGIONAL_MULTIPLIERS[region] || 1.0;
  const laborRate = LABOR_RATES[region] || 65;

  let totalMaterials = 0;
  let totalFurniture = 0;
  let totalLabor = (laborHours || 0) * laborRate;

  const breakdown = items.map(item => {
    const adjustedCost = item.baseCost * multiplier;
    const totalCost = adjustedCost * (item.quantity || 1);

    if (item.category === 'furniture') {
      totalFurniture += totalCost;
    } else {
      totalMaterials += totalCost;
    }

    return {
      ...item,
      unitCost: adjustedCost,
      totalCost
    };
  });

  const installation = (totalMaterials + totalFurniture) * 0.15; // 15% installation fee
  const total = totalMaterials + totalFurniture + totalLabor + installation;

  res.json({
    success: true,
    data: {
      breakdown,
      summary: {
        materials: totalMaterials,
        furniture: totalFurniture,
        labor: totalLabor,
        installation,
        total
      },
      region,
      multiplier,
      laborRate
    }
  });
}));

router.get('/regions', (req, res) => {
  res.json({
    success: true,
    data: {
      regions: Object.keys(REGIONAL_MULTIPLIERS),
      multipliers: REGIONAL_MULTIPLIERS,
      laborRates: LABOR_RATES
    }
  });
});

export { router as costRoutes };