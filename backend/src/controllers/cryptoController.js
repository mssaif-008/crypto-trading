const axios = require('axios');

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// Simple trend analysis (in production, use proper ML)
const analyzeTrend = (coin) => {
  const change = coin.market_cap_change_percentage_24h || 0;
  const volume = coin.total_volume || 0;
  const marketCap = coin.market_cap || 0;

  let signal = 'HOLD';
  let strength = 0.5;

  if (change > 5 && volume > marketCap * 0.01) {
    signal = 'STRONG_BUY';
    strength = 0.9;
  } else if (change > 2) {
    signal = 'BUY';
    strength = 0.7;
  } else if (change < -5) {
    signal = 'STRONG_SELL';
    strength = 0.9;
  } else if (change < -2) {
    signal = 'SELL';
    strength = 0.7;
  }

  return { signal, strength };
};

exports.getTrendingCoins = async (req, res) => {
  try {
    const response = await axios.get(
      `${COINGECKO_API}/markets?vs_currency=usd&order=market_cap_desc&per_page=20&sparkline=false&price_change_percentage=24h`
    );

    const signals = response.data.map((coin) => {
      const { signal, strength } = analyzeTrend(coin);
      return {
        coinId: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        priceChange24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap,
        volume24h: coin.total_volume,
        image: coin.image,
        signal,
        signalStrength: strength,
        reasoning: `24h change: ${coin.price_change_percentage_24h?.toFixed(2)}% | Market Cap: $${(coin.market_cap / 1e9).toFixed(2)}B`,
      };
    });

    res.status(200).json({
      success: true,
      data: signals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch crypto data',
      error: error.message,
    });
  }
};

exports.getCoinDetails = async (req, res) => {
  try {
    const { coinId } = req.params;

    const response = await axios.get(
      `${COINGECKO_API}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`
    );

    const coin = response.data;
    const { signal, strength } = analyzeTrend(coin.market_data);

    res.status(200).json({
      success: true,
      data: {
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        description: coin.description?.en || 'N/A',
        image: coin.image?.large,
        currentPrice: coin.market_data?.current_price?.usd,
        marketCap: coin.market_data?.market_cap?.usd,
        volume24h: coin.market_data?.total_volume?.usd,
        priceChange24h: coin.market_data?.price_change_percentage_24h,
        highLow24h: {
          high: coin.market_data?.high_24h?.usd,
          low: coin.market_data?.low_24h?.usd,
        },
        signal,
        signalStrength: strength,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch coin details',
      error: error.message,
    });
  }
};

exports.searchCoins = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a search query',
      });
    }

    const response = await axios.get(
      `${COINGECKO_API}/search?query=${query}`
    );

    const results = response.data.coins.slice(0, 10).map((coin) => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      image: coin.large,
    }));

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message,
    });
  }
};
