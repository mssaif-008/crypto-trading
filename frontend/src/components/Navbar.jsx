"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { isAuthenticated, user, logout, loading } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const navLink =
    "relative text-sm font-medium text-gray-300 hover:text-emerald-400 transition"

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0b1220]/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LEFT - LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-emerald-500/10 border border-emerald-400/30">
            <span className="text-emerald-400 font-bold text-lg">CS</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-semibold leading-none">CryptoSignal</h1>
            <p className="text-xs text-slate-400">Market signals & watchlist</p>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">
          {isAuthenticated && (
            <>
              <Link to="/dashboard" className={navLink}>Dashboard</Link>
            </>
          )}

          {loading ? null : isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-md text-sm bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
            >
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className={navLink}>Login</Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-500 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-300"
        >
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#0b1220] px-4 py-3 space-y-2">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 py-2">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="w-full mt-2 py-2 rounded bg-red-600/10 text-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block py-2 text-slate-300">Login</Link>
              <Link to="/signup" className="block py-2 text-emerald-400">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
