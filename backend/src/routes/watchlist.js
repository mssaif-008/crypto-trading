const express = require('express');
const router = express.Router();
const watchlistController = require('../controllers/watchlistController');
const { protect } = require('../middleware/auth');

router.use(protect); // All routes protected

router.get('/', watchlistController.getWatchlist);
router.post('/', watchlistController.addToWatchlist);
router.delete('/:coinId', watchlistController.removeFromWatchlist);

module.exports = router;