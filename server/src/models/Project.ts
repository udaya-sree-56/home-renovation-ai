import mongoose from 'mongoose';

export interface IProject extends mongoose.Document {
  id: string;
  name: string;
  originalImage: string;
  generatedImages: string[];
  roomType: string;
  style: string;
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  analysis: {
    roomDimensions: {
      length: number;
      width: number;
      height: number;
    };
    lighting: {
      natural: string;
      artificial: string;
      quality: string;
    };
    existingFurniture: Array<{
      item: string;
      condition: string;
      keepOrReplace: string;
    }>;
    floorType: string;
    wallColor: string;
    issues: string[];
  };
  recommendations: {
    furniture: Array<{
      item: string;
      description: string;
      estimatedCost: number;
      priority: string;
      retailer?: string;
      imageUrl?: string;
    }>;
    materials: Array<{
      type: string;
      description: string;
      estimatedCost: number;
      coverage: string;
    }>;
    layout: {
      description: string;
      tips: string[];
    };
  };
  costEstimate: {
    furniture: number;
    materials: number;
    labor: number;
    installation: number;
    total: number;
    breakdown: Array<{
      category: string;
      items: Array<{
        name: string;
        quantity: number;
        unitCost: number;
        totalCost: number;
      }>;
    }>;
  };
  region: string;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  originalImage: { type: String, required: true },
  generatedImages: [{ type: String }],
  roomType: { type: String, required: true },
  style: { type: String, required: true },
  budget: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
    currency: { type: String, default: 'USD' }
  },
  analysis: {
    roomDimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    lighting: {
      natural: String,
      artificial: String,
      quality: String
    },
    existingFurniture: [{
      item: String,
      condition: String,
      keepOrReplace: String
    }],
    floorType: String,
    wallColor: String,
    issues: [String]
  },
  recommendations: {
    furniture: [{
      item: String,
      description: String,
      estimatedCost: Number,
      priority: String,
      retailer: String,
      imageUrl: String
    }],
    materials: [{
      type: String,
      description: String,
      estimatedCost: Number,
      coverage: String
    }],
    layout: {
      description: String,
      tips: [String]
    }
  },
  costEstimate: {
    furniture: Number,
    materials: Number,
    labor: Number,
    installation: Number,
    total: Number,
    breakdown: [{
      category: String,
      items: [{
        name: String,
        quantity: Number,
        unitCost: Number,
        totalCost: Number
      }]
    }]
  },
  region: { type: String, default: 'US' }
}, {
  timestamps: true
});

export const Project = mongoose.model<IProject>('Project', projectSchema);