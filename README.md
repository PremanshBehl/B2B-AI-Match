# AI-Powered B2B Marketplace

A modern, full-stack B2B marketplace application featuring AI-driven semantic similarity matching between RFQs and supplier products.

## Features
- **AI Matching**: Python microservice using `sentence-transformers` to find the best supplier matches for buyer requirements.
- **Premium UI**: Dark-themed, responsive dashboard built with React and Framer Motion.
- **Role-Based Access**: Specialized views and actions for Buyers and Suppliers.
- **Dynamic Pricing**: Suggested pricing insights based on AI-ranked market matches.

## Tech Stack
- **Frontend**: React (Vite), Framer Motion, Lucide-React
- **Backend**: Node.js, Express, MongoDB
- **AI Service**: Python, FastAPI, Sentence-Transformers

## Getting Started

### 1. Prerequisites
- Node.js (v16+)
- Python (3.9+)
- MongoDB (Local or Atlas)

### 2. Setup AI Microservice
```bash
cd ai_service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Setup Backend
```bash
cd backend
npm install
# Seed initial product data
node seed.js
# Start server
node server.js
```

### 4. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## AI Model Details
The system uses the `all-MiniLM-L6-v2` model which provides a perfect balance between speed and performance for semantic search tasks. It converts text descriptions into dense vectors (embeddings) and uses cosine similarity to rank candidates.
