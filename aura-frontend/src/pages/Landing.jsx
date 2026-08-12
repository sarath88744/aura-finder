import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between py-12 px-6 bg-[#0b0b12] text-white relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header / Logo */}
      <nav className="w-full max-w-5xl flex justify-between items-center z-10">
        <span className="text-xl font-bold tracking-widest text-purple-400">✨ AURA.AI</span>
        <span className="text-xs tracking-wider px-3 py-1 bg-white/10 rounded-full border border-white/10 text-gray-300">
          V1.0 LIVE
        </span>
      </nav>

      {/* Main Hero Section */}
      <main className="flex flex-col items-center text-center max-w-3xl z-10 my-auto">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium tracking-wide">
          Facial Expression & Vibe Analysis Engine
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Discover Your <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(168,85,247,0.5)]">
            True Frequency
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl">
          Align your face with our real-time computer vision engine. Scan your expression, reveal your current aura, and track your aura points.
        </p>

        {/* Enter Button -> Navigates to /finder */}
        <Link
          to="/finder"
          className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:shadow-[0_0_45px_rgba(147,51,234,0.8)] transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
        >
          <span>Enter Aura Finder</span>
          <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </main>

      {/* Feature Highlights */}
      <footer className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 z-10 mt-12">
        <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
          <div className="text-2xl mb-2">📸</div>
          <h3 className="font-semibold text-white mb-1">Webcam AI Scan</h3>
          <p className="text-xs text-gray-400">Instant real-time emotion recognition via deep neural models.</p>
        </div>

        <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
          <div className="text-2xl mb-2">✨</div>
          <h3 className="font-semibold text-white mb-1">Aura Point Scoring</h3>
          <p className="text-xs text-gray-400">Gain or lose points depending on your dominant mood and vibe.</p>
        </div>

        <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-center">
          <div className="text-2xl mb-2">🔒</div>
          <h3 className="font-semibold text-white mb-1">100% Private</h3>
          <p className="text-xs text-gray-400">Processed entirely in temporary memory. Zero video stored.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;