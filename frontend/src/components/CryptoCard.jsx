"use client"

export default function CryptoCard({ signal }) {
  const isPositive = signal.priceChange24h > 0
  const signalColor = signal.signal === "BUY" ? "emerald" : signal.signal === "SELL" ? "rose" : "amber"

  const colorConfig = {
    emerald: {
      bg: "from-emerald-500/10 to-emerald-600/5",
      border: "border-emerald-500/20",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/10",
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    },
    rose: {
      bg: "from-rose-500/10 to-rose-600/5",
      border: "border-rose-500/20",
      text: "text-rose-400",
      glow: "shadow-rose-500/10",
      badge: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    },
    amber: {
      bg: "from-amber-500/10 to-amber-600/5",
      border: "border-amber-500/20",
      text: "text-amber-400",
      glow: "shadow-amber-500/10",
      badge: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    },
  }

  const config = colorConfig[signalColor]

  const formatPrice = (price) => {
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    if (price < 100) return `$${price.toFixed(2)}`
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const formatMarketCap = (cap) => {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`
    return `$${cap.toLocaleString()}`
  }

  return (
    <div className="relative group h-full">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${config.bg} rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100`}
      />
      <div
        className={`relative h-full bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 backdrop-blur-xl border ${config.border} rounded-2xl p-6 transition-all duration-300 hover:border-opacity-40`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white mb-1 truncate">{signal.name}</h3>
            <p className="text-sm text-zinc-500 font-medium">{signal.symbol}</p>
          </div>
          <div className={`px-3 py-1 rounded-lg border text-xs font-bold ${config.badge} whitespace-nowrap`}>
            {signal.signal}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-zinc-500 mb-1">Current Price</p>
            <p className="text-2xl font-bold text-white tabular-nums">{formatPrice(signal.currentPrice)}</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-zinc-500 mb-1">24h Change</p>
              <p className={`text-sm font-semibold tabular-nums ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                {isPositive ? "+" : ""}
                {signal.priceChange24h.toFixed(2)}%
              </p>
            </div>
            <div className="flex-1 text-right">
              <p className="text-xs text-zinc-500 mb-1">Market Cap</p>
              <p className="text-sm font-semibold text-zinc-300 tabular-nums">{formatMarketCap(signal.marketCap)}</p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-zinc-500">Signal Strength</p>
              <p className={`text-xs font-bold ${config.text} tabular-nums`}>
                {(signal.signalStrength * 100).toFixed(0)}%
              </p>
            </div>
            <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className={`h-full ${config.text} bg-current transition-all duration-1000`}
                style={{ width: `${signal.signalStrength * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
