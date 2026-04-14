from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from sentence_transformers import SentenceTransformer, util
import torch
import numpy as np

app = FastAPI()

# Load a lightweight, high-performance model
try:
    model = SentenceTransformer('all-MiniLM-L6-v2')
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

class ProductCandidate(BaseModel):
    id: str
    name: str
    description: str
    price: float

class MatchRequest(BaseModel):
    rfq_text: str
    candidates: List[ProductCandidate]

@app.post("/match")
async def match_rfq(request: MatchRequest):
    if not model:
        raise HTTPException(status_code=500, detail="AI Model not loaded")
    
    if not request.candidates:
        return {"matches": [], "suggested_pricing": 0}

    # Encode RFQ and Product Descriptions
    rfq_embedding = model.encode(request.rfq_text, convert_to_tensor=True)
    product_descriptions = [f"{p.name} {p.description}" for p in request.candidates]
    product_embeddings = model.encode(product_descriptions, convert_to_tensor=True)

    # Compute Cosine Similarities
    cosine_scores = util.cos_sim(rfq_embedding, product_embeddings)[0]

    # Combine scores with product data
    results = []
    prices = []
    for i, p in enumerate(request.candidates):
        score = float(cosine_scores[i])
        results.append({
            "product_id": p.id,
            "name": p.name,
            "similarity_score": score,
            "price": p.price
        })
        # Use products with > 0.4 similarity for pricing suggestion
        if score > 0.4:
            prices.append(p.price)

    # Sort by similarity score
    results = sorted(results, key=lambda x: x['similarity_score'], reverse=True)

    # Calculate suggested pricing based on top matches
    suggested_pricing = np.mean(prices) if prices else 0

    return {
        "matches": results[:10],  # Return top 10 matches
        "suggested_pricing": float(suggested_pricing)
    }

@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
