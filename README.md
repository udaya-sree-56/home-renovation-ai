# AI Home Renovation

An AI-powered home renovation and interior design assistant built with React + TypeScript (client) and Node.js + Express (server).

## Features

- Upload a room photo and get an AI-generated redesign
- Choose from 6 design styles: Modern, Minimal, Luxury, Traditional, Industrial, Scandinavian
- Set a budget and get itemized recommendations with retailer links
- Room analysis with lighting, floor type, wall color detection
- Cost breakdown by category (furniture, decor, lighting, flooring, paint, labor)
- Export project as PDF
- Share project link

## Tech Stack

**Client**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Axios
- html2canvas + jsPDF

**Server**
- Node.js + Express
- TypeScript
- OpenAI API (GPT-4o + DALL-E 3)
- Replicate (SDXL)
- Pollinations.ai (free fallback)
- Multer + Sharp (image processing)
- MongoDB / Mongoose (optional)

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

Edit `server/.env`:

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
REPLICATE_API_TOKEN=your_replicate_api_token_here
# MONGODB_URI=mongodb://localhost:27017/home_renovation  (optional)
```

### 3. Run the app

```bash
npm run dev
```

- Client runs on `http://localhost:3000`
- Server runs on `http://localhost:5000`

## Project Structure

```
├── client/                 # React frontend
│   └── src/
│       ├── components/     # UI components
│       ├── pages/          # Route pages
│       ├── services/       # API + image generation
│       └── utils/          # Export utilities
├── server/                 # Express backend
│   └── src/
│       ├── routes/         # API endpoints
│       ├── services/       # AI service
│       ├── models/         # Mongoose models
│       └── middleware/     # Error handling
└── package.json            # Root scripts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload and process room image |
| POST | `/api/analysis` | Analyze room with AI |
| POST | `/api/design/recommendations` | Generate design recommendations |
| POST | `/api/design/generate` | Generate design image |
| GET/POST | `/api/projects` | List / create projects |
| GET/PUT/DELETE | `/api/projects/:id` | Get / update / delete project |
| POST | `/api/cost/estimate` | Calculate cost estimate |
| GET | `/api/health` | Health check |

## Notes

- Works without API keys using free fallbacks (Pollinations.ai for images, mock data for analysis)
- MongoDB is optional — projects are stored in memory by default
- `server/.env` is excluded from git to protect secrets
