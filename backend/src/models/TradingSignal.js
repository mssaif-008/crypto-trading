const mongoose = require('mongoose');

const tradingSignalSchema = new mongoose.Schema(
  {
    coinId: {
      type: String,
      required: true,
    },
    symbol: String,
    name: String,
    price: Number,
    priceChange24h: Number,
    marketCap: Number,
    volume24h: Number,
    signal: {
      type: String,
      enum: ['STRONG_BUY', 'BUY', 'HOLD', 'SELL', 'STRONG_SELL'],
      required: true,
    },
    signalStrength: {
      type: Number,
      min: 0,
      max: 1,
    },
    rsi: Number,
    macd: String,
    movingAverage: String,
    reasoning: String,
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, default: () => new Date(+new Date() + 24*60*60*1000) }, // 24h expiry
  },
  { timestamps: true }
);

module.exports = mongoose.model('TradingSignal', tradingSignalSchema);