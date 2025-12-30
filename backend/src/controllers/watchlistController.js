const User = require('../models/User');

exports.addToWatchlist = async (req, res) => {
  try {
    const { coinId, symbol, name } = req.body;

    const user = await User.findById(req.userId);

    // Check if already in watchlist
    const exists = user.watchlist.find(
      (coin) => coin.coinId === coinId
    );
    if (exists) {
      return res.status(400).json({
        success: false,
        message: 'Coin already in watchlist',
      });
    }

    user.watchlist.push({ coinId, symbol, name });
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Coin added to watchlist',
      data: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.removeFromWatchlist = async (req, res) => {
  try {
    const { coinId } = req.params;

    const user = await User.findById(req.userId);
    user.watchlist = user.watchlist.filter(
      (coin) => coin.coinId !== coinId
    );
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Coin removed from watchlist',
      data: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    res.status(200).json({
      success: true,
      data: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
