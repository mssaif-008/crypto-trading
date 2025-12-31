const axios = require('axios');

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// In-memory cache for trending coins (TTL: 5 minutes)
const cache = {
  trendingCoins: {
    data: null,
    timestamp: null,
    ttl: 5 * 60 * 1000, // 5 minutes in ms
  },
};

// Retry logic with exponential backoff
const retryAxios = async (axiosCall, maxRetries = 3, delayMs = 1000) => {
  let lastError;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await axiosCall();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        const delay = delayMs * Math.pow(2, i);
        console.log(`Retry attempt ${i + 1}/${maxRetries - 1} after ${delay}ms`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
};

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
    // Check cache first
    const now = Date.now();
    if (
      cache.trendingCoins.data &&
      cache.trendingCoins.timestamp &&
      now - cache.trendingCoins.timestamp < cache.trendingCoins.ttl
    ) {
      console.log('Returning cached trending coins');
      return res.status(200).json({
        success: true,
        data: cache.trendingCoins.data,
        cached: true,
      });
    }

    // Fetch from CoinGecko with retry
    const response = await retryAxios(
      () =>
        axios.get('https://api.coingecko.com/api/v3/coins/markets', {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 20,
            page: 1,
            sparkline: false,
          },
        }),
      3,
      1000
    );

    // Update cache
    cache.trendingCoins.data = response.data;
    cache.trendingCoins.timestamp = now;

    res.status(200).json({
      success: true,
      data: response.data,
      cached: false,
    });
  } catch (error) {
    console.error('getTrendingCoins error:', {
      message: error.message,
      stack: error.stack,
      responseStatus: error.response?.status,
      responseData: error.response?.data,
    });

    // If cache exists but expired, return it as fallback
    if (cache.trendingCoins.data) {
      console.log('Returning stale cache as fallback due to error');
      return res.status(200).json({
        success: true,
        data: cache.trendingCoins.data,
        cached: true,
        stale: true,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch crypto data',
      error: error.response?.data || error.message,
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
    console.error('getCoinDetails error:', {
      message: error.message,
      stack: error.stack,
      responseStatus: error.response?.status,
      responseData: error.response?.data,
    });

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
    console.error('searchCoins error:', {
      message: error.message,
      stack: error.stack,
      responseStatus: error.response?.status,
      responseData: error.response?.data,
    });

    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message,
    });
  }
};
