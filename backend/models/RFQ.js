const mongoose = require('mongoose');

const rfqSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true },
  budget: { type: Number },
  deadline: { type: Date },
  status: { type: String, enum: ['open', 'closed', 'matched'], default: 'open' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RFQ', rfqSchema);
