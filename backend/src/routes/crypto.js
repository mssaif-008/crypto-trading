const express = require('express');
const router = express.Router();
const cryptoController = require('../controllers/cryptoController');

// Public routes (no auth required for crypto data)
router.get('/trending', cryptoController.getTrendingCoins);
router.get('/details/:coinId', cryptoController.getCoinDetails);
router.get('/search', cryptoController.searchCoins);

module.exports = router;