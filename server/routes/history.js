const express = require('express');
const router = express.Router();
const historyController = require('../controllers/historyController');

// GET /api/history?limit=20
router.get('/', historyController.getHistory);

// POST /api/convert (also mounted on /api/convert)
router.post('/', historyController.convert);

// DELETE /api/history
router.delete('/', historyController.clearHistory);

module.exports = router;
