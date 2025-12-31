import React, { useState, useEffect } from 'react';
import { watchlistAPI, cryptoAPI } from '../services/api';

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cryptoDetails, setCryptoDetails] = useState({});

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    setLoading(true);
    try {
      const response = await watchlistAPI.getWatchlist();
      const coins = response.data.data;
      setWatchlist(coins);

      const details = {};
      for (const coin of coins) {
        try {
          const coinResponse = await cryptoAPI.getCoinDetails(coin.coinId);
          details[coin.coinId] = coinResponse.data.data;
        } catch (err) {
          console.error(`Error fetching details for ${coin.coinId}:`, err);
        }
      }
      setCryptoDetails(details);
      setError(null);
    } catch (err) {
      setError('Failed to fetch watchlist');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (coinId) => {
    try {
      await watchlistAPI.removeFromWatchlist(coinId);
      setWatchlist(watchlist.filter((c) => c.coinId !== coinId));
    } catch (err) {
      setError('Failed to remove from watchlist');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Subtle grid background */}
      <div className="fixed inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10 px-8 lg:px-12 py-16">
        {/* Header */}
        <div className="mb-20">
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">Portfolio Watchlist</h1>
          <p className="text-slate-400 text-lg mb-10">Monitor your investment portfolio in real-time</p>
          
          <div className="flex items-center space-x-10 mb-12">
            <div className="flex-1">
              <p className="text-slate-500 text-xs uppercase tracking-widest mb-3">Total Holdings</p>
              <p className="text-3xl font-semibold text-white">{watchlist.length}</p>
            </div>
            <div className="w-px h-16 bg-slate-700/50"></div>
            <div className="flex-1">
              <p className="text-slate-500 text-xs uppercase tracking-widest mb-3">Last Updated</p>
              <p className="text-sm text-slate-300">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={fetchWatchlist}
              className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 font-semibold flex items-center space-x-3 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh Data</span>
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-12">
            <div className="bg-red-500/10 border border-red-500/30 backdrop-blur-sm rounded-xl p-8 flex items-start space-x-5">
              <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
              <div>
                <p className="text-red-400 font-semibold text-lg">Something went wrong</p>
                <p className="text-red-300/70 text-base mt-2">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-48">
            <div className="relative w-24 h-24 mb-10">
              <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-blue-500 animate-spin"></div>
            </div>
            <p className="text-slate-300 font-medium text-xl mb-3">Loading your portfolio</p>
            <p className="text-slate-500 text-base">Fetching the latest market data...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && watchlist.length === 0 && (
          <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-24 text-center">
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-blue-500/10 border border-blue-500/30 mb-12">
              <svg className="w-14 h-14 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Your portfolio is empty</h2>
            <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg">Start building your watchlist by adding cryptocurrencies from the dashboard. Track your favorite assets and monitor market movements.</p>
            <a
              href="/dashboard"
              className="inline-flex items-center px-10 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              Explore Assets
              <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        )}

        {/* Watchlist Cards Grid */}
        {!loading && watchlist.length > 0 && (
          <div>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-white mb-2">Quick Overview</h2>
              <p className="text-slate-400">{watchlist.length} position{watchlist.length !== 1 ? 's' : ''} tracked</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              {watchlist.map((coin) => {
                const details = cryptoDetails[coin.coinId];
                const priceChange = details?.priceChange24h ?? 0;
                const isPositive = priceChange >= 0;

                return (
                  <div
                    key={coin.coinId}
                    className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/70 rounded-xl p-8 transition-all duration-300 hover:shadow-lg group"
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-8">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center border border-blue-400/30">
                          <span className="text-white font-bold text-xl">
                            {coin.symbol?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-lg">{coin.symbol}</p>
                          <p className="text-slate-400 text-sm mt-1">{coin.name}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemove(coin.coinId)}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all duration-300 opacity-0 group-hover:opacity-100"
                        title="Remove from watchlist"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                        </svg>
                      </button>
                    </div>

                    {/* Price Section */}
                    <div className="mb-8 pb-8 border-b border-slate-700/30">
                      <p className="text-slate-500 text-xs uppercase tracking-widest mb-3 font-medium">Current Price</p>
                      <p className="text-4xl font-bold text-white font-mono">
                        ${details?.currentPrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || 'N/A'}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="space-y-6 mb-8">
                      <div>
                        <p className="text-slate-500 text-xs uppercase tracking-widest mb-3 font-medium">24h Performance</p>
                        <div className={`flex items-center space-x-3 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            {isPositive ? (
                              <path d="M7 14l5-5 5 5H7z" />
                            ) : (
                              <path d="M7 10l5 5 5-5H7z" />
                            )}
                          </svg>
                          <span className="font-semibold font-mono text-xl">
                            {Math.abs(priceChange).toFixed(2)}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase tracking-widest mb-3 font-medium">Market Capitalization</p>
                        <p className="text-slate-300 font-mono font-semibold text-lg">
                          ${((details?.marketCap || 0) / 1e9).toFixed(1)}B
                        </p>
                      </div>
                    </div>

                    {/* Signal Badge */}
                    <div className="pt-6 border-t border-slate-700/30">
                      <p className="text-slate-500 text-xs uppercase tracking-widest mb-4 font-medium">Trading Signal</p>
                      <span
                        className={`inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold ${
                          details?.signal === 'STRONG_BUY'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : details?.signal?.includes('BUY')
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : details?.signal === 'HOLD'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-red-500/20 text-red-300 border border-red-500/40'
                        }`}
                      >
                        {details?.signal || 'ANALYZING'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Detailed Table View */}
            <div className="mt-24 pt-20 border-t border-slate-700/30">
              <h2 className="text-3xl font-bold text-white mb-3">Detailed Holdings</h2>
              <p className="text-slate-400 mb-12">Complete portfolio breakdown and analysis</p>
              <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700/50 bg-slate-900/40">
                        <th className="text-left py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">Symbol</th>
                        <th className="text-right py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">Price</th>
                        <th className="text-right py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">24h Change</th>
                        <th className="text-right py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">Market Cap</th>
                        <th className="text-center py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">Signal</th>
                        <th className="text-center py-5 px-8 text-slate-300 font-semibold text-xs uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/30">
                      {watchlist.map((coin) => {
                        const details = cryptoDetails[coin.coinId];
                        const priceChange = details?.priceChange24h ?? 0;
                        const isPositive = priceChange >= 0;

                        return (
                          <tr
                            key={coin.coinId}
                            className="hover:bg-slate-700/20 transition-colors duration-150"
                          >
                            <td className="py-5 px-8">
                              <div className="flex items-center space-x-3">
                                <div className="w-11 h-11 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                                  <span className="text-blue-300 font-bold text-sm">
                                    {coin.symbol?.charAt(0)}
                                  </span>
                                </div>
                                <div>
                                  <p className="text-white font-semibold text-base">{coin.symbol}</p>
                                  <p className="text-slate-500 text-xs mt-0.5">{coin.name}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-5 px-8 text-right">
                              <span className="text-white font-mono font-semibold text-base">
                                ${details?.currentPrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || 'N/A'}
                              </span>
                            </td>
                            <td className="py-5 px-8 text-right">
                              <span className={`font-semibold font-mono text-base ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                {isPositive ? '+' : '-'}{Math.abs(priceChange).toFixed(2)}%
                              </span>
                            </td>
                            <td className="py-5 px-8 text-right">
                              <span className="text-slate-300 font-mono text-sm">
                                ${((details?.marketCap || 0) / 1e9).toFixed(2)}B
                              </span>
                            </td>
                            <td className="py-5 px-8 text-center">
                              <span
                                className={`inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold ${
                                  details?.signal === 'STRONG_BUY'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : details?.signal?.includes('BUY')
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    : details?.signal === 'HOLD'
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                    : 'bg-red-500/20 text-red-300 border border-red-500/40'
                                }`}
                              >
                                {details?.signal || 'N/A'}
                              </span>
                            </td>
                            <td className="py-5 px-8 text-center">
                              <button
                                onClick={() => handleRemove(coin.coinId)}
                                className="px-5 py-2 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 transition-all duration-300 font-medium text-sm"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}