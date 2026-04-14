const express = require('express');
const router = express.Router();
const { createRFQ, getMyRFQs, getRFQMatches } = require('../controllers/rfqController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createRFQ)
  .get(protect, getMyRFQs);

router.get('/:id/matches', protect, getRFQMatches);

module.exports = router;
