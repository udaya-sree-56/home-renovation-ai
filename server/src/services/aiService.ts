import OpenAI from 'openai';
import Replicate from 'replicate';
import https from 'https';

let _openai: OpenAI | null = null;
let _replicate: Replicate | null = null;

function getOpenAI(): OpenAI {
  if (!_openai) {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here')
      throw new Error('OPENAI_API_KEY is not configured');
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _openai;
}

function getReplicate(): Replicate {
  if (!_replicate) {
    if (!process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_API_TOKEN === 'your_replicate_api_token_here')
      throw new Error('REPLICATE_API_TOKEN is not configured');
    _replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
  }
  return _replicate;
}

function hasOpenAI(): boolean {
  return !!(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here');
}

function hasReplicate(): boolean {
  return !!(process.env.REPLICATE_API_TOKEN && process.env.REPLICATE_API_TOKEN !== 'your_replicate_api_token_here');
}

export interface RoomAnalysis {
  roomType: string;
  dimensions: { length: number; width: number; height: number };
  lighting: { natural: string; artificial: string; quality: string };
  existingFurniture: Array<{ item: string; condition: string; keepOrReplace: string }>;
  floorType: string;
  wallColor: string;
  issues: string[];
  suggestions: string[];
}

function extractJSON(text: string): string {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  return match ? match[1].trim() : text.trim();
}

// Fetch image from URL and convert to base64
async function urlToBase64(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      const chunks: Buffer[] = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('base64')));
      res.on('error', reject);
    }).on('error', reject);
  });
}

// Generate image via Pollinations.ai (completely free, no key needed, fast)
async function generateWithPollinations(prompt: string): Promise<string> {
  const encodedPrompt = encodeURIComponent(prompt);
  const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&enhance=true`;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Follow redirects
      if (res.statusCode === 301 || res.statusCode === 302) {
        https.get(res.headers.location!, (res2) => {
          const chunks: Buffer[] = [];
          res2.on('data', (chunk) => chunks.push(chunk));
          res2.on('end', () => resolve(Buffer.concat(chunks).toString('base64')));
          res2.on('error', reject);
        }).on('error', reject);
        return;
      }
      const chunks: Buffer[] = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('base64')));
      res.on('error', reject);
    }).on('error', reject);
  });
}

// Generate image via Hugging Face free inference API (no key needed for public models)
async function generateWithHuggingFace(prompt: string): Promise<string> {
  const response = await fetch(
    'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.HUGGINGFACE_TOKEN ? { Authorization: `Bearer ${process.env.HUGGINGFACE_TOKEN}` } : {})
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { width: 1024, height: 1024, num_inference_steps: 25 }
      })
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`HuggingFace error: ${err}`);
  }

  const buffer = await response.arrayBuffer();
  return Buffer.from(buffer).toString('base64');
}

export class AIService {
  async analyzeRoom(imageBase64: string): Promise<RoomAnalysis> {
    if (!hasOpenAI()) {
      return {
        roomType: 'Living Room',
        dimensions: { length: 5, width: 4, height: 2.8 },
        lighting: { natural: 'Good', artificial: 'Moderate', quality: 'Warm' },
        existingFurniture: [
          { item: 'Sofa', condition: 'Good', keepOrReplace: 'Keep' },
          { item: 'Coffee Table', condition: 'Fair', keepOrReplace: 'Replace' }
        ],
        floorType: 'Hardwood',
        wallColor: 'Beige',
        issues: ['Limited storage', 'Poor lighting in corners'],
        suggestions: ['Add accent lighting', 'Consider open shelving']
      };
    }
    try {
      const response = await getOpenAI().chat.completions.create({
        model: 'gpt-4o',
        messages: [{
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this room. Respond ONLY with raw JSON: {"roomType":string,"dimensions":{"length":number,"width":number,"height":number},"lighting":{"natural":string,"artificial":string,"quality":string},"existingFurniture":[{"item":string,"condition":string,"keepOrReplace":string}],"floorType":string,"wallColor":string,"issues":[string],"suggestions":[string]}'
            },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
          ]
        }],
        max_tokens: 1500
      });
      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No analysis received');
      return JSON.parse(extractJSON(content));
    } catch (error) {
      console.error('Room analysis error:', error);
      throw new Error('Failed to analyze room image');
    }
  }

  async generateDesignImage(
    originalImageBase64: string,
    style: string,
    roomType: string,
    prompt: string
  ): Promise<string> {
    const designPrompt = `${style} interior design, ${roomType}, renovated, ${prompt}, photorealistic, high quality, 8k, professional interior photography, beautiful lighting, modern furniture`;

    // Option 1: Pollinations.ai — completely free, no key, fast (~3-5s)
    try {
      console.log('Generating image with Pollinations.ai (free)...');
      return await generateWithPollinations(designPrompt);
    } catch (err: any) {
      console.error('Pollinations failed:', err?.message);
    }

    // Option 2: Use DALL-E 3 if OpenAI key is available
    if (hasOpenAI()) {
      try {
        console.log('Generating image with DALL-E 3...');
        const response = await getOpenAI().images.generate({
          model: 'dall-e-3',
          prompt: designPrompt,
          n: 1,
          size: '1024x1024',
          quality: 'standard',
          response_format: 'b64_json'
        });
        const b64 = response.data[0]?.b64_json;
        if (b64) return b64;
      } catch (err: any) {
        console.error('DALL-E 3 failed:', err?.message);
      }
    }

    // Option 3: Use Replicate if token is available
    if (hasReplicate()) {
      try {
        console.log('Generating image with Replicate SDXL...');
        const output = await getReplicate().run(
          'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b',
          {
            input: {
              prompt: designPrompt,
              negative_prompt: 'blurry, low quality, distorted, unrealistic',
              num_inference_steps: 30,
              guidance_scale: 7.5,
              width: 1024,
              height: 1024
            }
          }
        );
        const url = Array.isArray(output) ? output[0] : (output as string);
        if (url) return await urlToBase64(url);
      } catch (err: any) {
        console.error('Replicate failed:', err?.message);
      }
    }

    // Option 4: Hugging Face free inference
    try {
      console.log('Generating image with Hugging Face (free)...');
      return await generateWithHuggingFace(designPrompt);
    } catch (err: any) {
      console.error('HuggingFace failed:', err?.message);
    }

    // Final fallback: return original image
    console.warn('All image generation methods failed, returning original image');
    return originalImageBase64;
  }

  async generateRecommendations(
    analysis: RoomAnalysis,
    style: string,
    budget: { min: number; max: number },
    region: string
  ) {
    if (!hasOpenAI()) {
      const mid = Math.round((budget.min + budget.max) / 2);
      return {
        items: [
          { category: 'Furniture', item: `${style} Sofa`, description: `A stylish ${style} sofa`, estimatedCost: Math.round(mid * 0.3), priority: 'High', retailer: 'IKEA', productUrl: 'https://www.ikea.com' },
          { category: 'Lighting', item: 'Pendant Light', description: 'Modern pendant light', estimatedCost: Math.round(mid * 0.1), priority: 'Medium', retailer: 'Wayfair', productUrl: 'https://www.wayfair.com' },
          { category: 'Decor', item: 'Area Rug', description: `${style} area rug`, estimatedCost: Math.round(mid * 0.15), priority: 'Medium', retailer: 'Wayfair', productUrl: 'https://www.wayfair.com' },
          { category: 'Paint', item: 'Wall Paint', description: 'Fresh neutral tone', estimatedCost: Math.round(mid * 0.05), priority: 'Low', retailer: 'Home Depot', productUrl: 'https://www.homedepot.com' }
        ],
        costEstimate: {
          total: mid,
          breakdown: {
            furniture: Math.round(mid * 0.4),
            decor: Math.round(mid * 0.15),
            lighting: Math.round(mid * 0.1),
            flooring: Math.round(mid * 0.15),
            paint: Math.round(mid * 0.05),
            labor: Math.round(mid * 0.15)
          }
        }
      };
    }
    try {
      const response = await getOpenAI().chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `Expert interior designer for ${region}. Respond ONLY with raw JSON, no markdown.`
          },
          {
            role: 'user',
            content: `Analysis: ${JSON.stringify(analysis)}\nStyle: ${style}, Budget: $${budget.min}-$${budget.max}\nRespond: {"items":[{"category":string,"item":string,"description":string,"estimatedCost":number,"priority":"High"|"Medium"|"Low","retailer":string,"productUrl":string}],"costEstimate":{"total":number,"breakdown":{"furniture":number,"decor":number,"lighting":number,"flooring":number,"paint":number,"labor":number}}}`
          }
        ],
        max_tokens: 2000
      });
      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No recommendations received');
      return JSON.parse(extractJSON(content));
    } catch (error) {
      console.error('Recommendations error:', error);
      throw new Error('Failed to generate recommendations');
    }
  }
}
