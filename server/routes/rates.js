const express = require('express');
const router = express.Router();
const ratesController = require('../controllers/ratesController');

// GET /api/rates?base=USD
router.get('/', ratesController.getRates);

// GET /api/rates/pair?from=USD&to=EUR
router.get('/pair', ratesController.getPair);

module.exports = router;
