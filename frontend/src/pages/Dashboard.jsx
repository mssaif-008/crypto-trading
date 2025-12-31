"use client"

import { useState, useEffect } from "react"
import { cryptoAPI } from "../services/api"
import CryptoCard from "../components/CryptoCard"

export default function Dashboard() {
  const [signals, setSignals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState("ALL")

  useEffect(() => {
    fetchSignals()
  }, [])

  const fetchSignals = async () => {
    setLoading(true)
    try {
      const res = await cryptoAPI.getTrendingCoins()
      const coins = res.data?.data || []

      const formatted = coins.map((coin) => ({
        coinId: coin.id,
        name: coin.name,
        symbol: coin.symbol?.toUpperCase(),
        currentPrice: coin.current_price,
        priceChange24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap,
        signal:
          coin.price_change_percentage_24h > 3
            ? "BUY"
            : coin.price_change_percentage_24h < -3
            ? "SELL"
            : "HOLD",
      }))

      setSignals(formatted)
      setError(null)
    } catch (e) {
      setError("Failed to load market data")
    } finally {
      setLoading(false)
    }
  }

  const filtered = signals.filter((s) =>
    filter === "ALL" ? true : s.signal === filter
  )

  const buy = signals.filter((s) => s.signal === "BUY").length
  const sell = signals.filter((s) => s.signal === "SELL").length
  const hold = signals.filter((s) => s.signal === "HOLD").length

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-20">
      {/* PAGE CONTAINER */}
      <div className="max-w-[1600px] mx-auto px-6 space-y-14">

        {/* HEADER */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-white">Market Signals</h1>
          <p className="text-sm text-zinc-500">
            Real-time cryptocurrency market insights
          </p>
        </div>

        {/* SUMMARY ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard label="Active Signals" value={signals.length} color="emerald" />
          <SummaryCard label="Buy Signals" value={buy} color="green" />
          <SummaryCard label="Sell Signals" value={sell} color="rose" />
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
          <div className="flex gap-3">
            {["ALL", "BUY", "SELL"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition
                  ${
                    filter === t
                      ? "bg-white/10 text-white border border-white/20"
                      : "bg-white/5 text-zinc-400 hover:bg-white/10"
                  }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={fetchSignals}
            className="px-5 py-2 rounded-lg bg-emerald-600/10 text-emerald-400 hover:bg-emerald-600/20 transition"
          >
            Refresh
          </button>
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-10 h-10 border-2 border-white/20 border-t-emerald-400 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {filtered.map((coin) => (
              <CryptoCard key={coin.coinId} signal={coin} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- SMALL COMPONENT ---------- */

function SummaryCard({ label, value, color }) {
  const colors = {
    emerald: "from-emerald-500/20 to-emerald-600/10 text-emerald-400",
    green: "from-green-500/20 to-green-600/10 text-green-400",
    rose: "from-rose-500/20 to-rose-600/10 text-rose-400",
  }

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${colors[color]} p-6 border border-white/10`}
    >
      <p className="text-sm uppercase tracking-wide text-zinc-400 mb-1">
        {label}
      </p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  )
}
