const RFQ = require('../models/RFQ');
const axios = require('axios');

exports.createRFQ = async (req, res) => {
  try {
    const { title, description, category, quantity, budget, deadline } = req.body;
    const rfq = await RFQ.create({
      buyer: req.user._id,
      title,
      description,
      category,
      quantity,
      budget,
      deadline
    });

    // Trigger AI Matching (AI service URL to be configured)
    // For now, we just return the RFQ. Matching will happen on a separate request or background job.
    res.status(201).json(rfq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyRFQs = async (req, res) => {
  try {
    const rfqs = await RFQ.find({ buyer: req.user._id }).sort('-createdAt');
    res.json(rfqs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRFQMatches = async (req, res) => {
  try {
    const rfqId = req.params.id;
    const rfq = await RFQ.findById(rfqId);
    
    if (!rfq) return res.status(404).json({ message: 'RFQ not found' });

    // Fetch candidate products (same category)
    const Product = require('../models/Product');
    const candidates = await Product.find({ category: rfq.category });

    if (candidates.length === 0) {
      return res.json({ rfq, matches: [], suggestedPricing: 0, message: 'No products found in this category' });
    }

    // Prepare payload for AI Microservice
    const payload = {
      rfq_text: `${rfq.title} ${rfq.description}`,
      candidates: candidates.map(p => ({
        id: p._id.toString(),
        name: p.name,
        description: p.description,
        price: p.price
      }))
    };

    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000/match';
    const response = await axios.post(aiServiceUrl, payload);

    res.json({
      rfq,
      matches: response.data.matches,
      suggestedPricing: response.data.suggested_pricing
    });
  } catch (error) {
    console.error('AI Matching Error:', error.message);
    res.status(500).json({ message: 'AI Service error: ' + error.message });
  }
};
