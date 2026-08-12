import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';

function Home() {
  const webcamRef = useRef(null);
  const [aura, setAura] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const captureAura = async () => {
    if (!webcamRef.current) return;
    
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setError('Could not capture frame. Please make sure camera permissions are granted.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/detect-aura/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageSrc }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to read energy.');
      }

      setAura(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Default color is a deep cosmic purple before an aura is detected
  const currentGlowColor = aura ? aura.color : '#8A2BE2';

  return (
    <>
      <style>{`
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0; }
          10%, 90% { opacity: 1; }
          50% { top: 100%; opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeInScale {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }
        @keyframes aura-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .animate-scan-line { animation: scan 2.5s ease-in-out infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fade-in { animation: fadeInScale 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-breathe { animation: breathe 4s ease-in-out infinite; }
        .animate-spin-slow { animation: aura-spin 8s linear infinite; }
        
        /* Smooth Scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050508; }
        ::-webkit-scrollbar-thumb { background: #2d2d3d; border-radius: 4px; }
      `}</style>

      {/* Global Interactive Lighting Container */}
      <div 
        className="min-h-screen flex flex-col items-center py-10 px-4 transition-all duration-1000 ease-in-out font-sans text-white overflow-hidden relative"
        style={{ 
          background: `radial-gradient(circle at center, ${currentGlowColor}15 0%, #09090e 55%, #020204 100%)` 
        }}
      >
        
        {/* Dynamic Ambient Orbs (Lighting changes and breathes with Aura) */}
        <div 
          className="absolute top-[0%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[120px] pointer-events-none transition-all duration-1000 animate-breathe"
          style={{ backgroundColor: currentGlowColor, mixBlendMode: 'screen' }}
        ></div>
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full blur-[100px] pointer-events-none transition-all duration-1000 animate-breathe"
          style={{ backgroundColor: currentGlowColor, animationDelay: '2s', mixBlendMode: 'screen' }}
        ></div>

        <header className="text-center mb-10 relative z-10 animate-float mt-4">
          <div className="inline-block mb-3 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-300">Energy Scanner</span>
          </div>
          <h1 
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-3 transition-all duration-1000"
            style={{ 
              textShadow: `0 0 30px ${currentGlowColor}`,
              color: '#ffffff'
            }}
          >
            AURA FINDER
          </h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Center your energy. Reveal your hidden frequency.
          </p>
        </header>

        <main className="flex flex-col items-center w-full max-w-5xl z-10">
          
          {/* Circular Aura Camera Frame */}
          <div className="relative mb-10 flex items-center justify-center">
            
            {/* Spinning Aura Glow Ring */}
            <div 
              className="absolute inset-0 rounded-full blur-[20px] opacity-70 transition-all duration-1000 animate-spin-slow"
              style={{
                background: `conic-gradient(from 0deg, transparent, ${currentGlowColor}40, ${currentGlowColor}, transparent 60%)`,
                transform: 'scale(1.15)'
              }}
            ></div>

            {/* Main Camera Container */}
            <div 
              className="relative p-2 rounded-full bg-white/5 border-2 backdrop-blur-xl transition-all duration-1000 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px]"
              style={{ 
                borderColor: `${currentGlowColor}80`,
                boxShadow: `0 0 50px 10px ${currentGlowColor}30, inset 0 0 30px ${currentGlowColor}40` 
              }}
            >
              <div className="relative overflow-hidden rounded-full w-full h-full bg-black">
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  screenshotQuality={0.6}
                  videoConstraints={{
                    width: 400,
                    height: 400, // Square ratio to fill the circle perfectly
                    facingMode: 'user'
                  }}
                  className="w-full h-full object-cover block transform scale-110" // Scales slightly to ensure no black edges
                />

                {/* Scanning Overlay Animation inside the circle */}
                {loading && (
                  <>
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-all duration-300"></div>
                    <div 
                      className="absolute left-0 w-full h-[150px] animate-scan-line pointer-events-none"
                      style={{ 
                        background: `linear-gradient(to bottom, transparent, ${currentGlowColor}90, transparent)`,
                        borderBottom: `3px solid ${currentGlowColor}`,
                        boxShadow: `0 10px 20px ${currentGlowColor}`
                      }}
                    ></div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={captureAura} 
            disabled={loading}
            className="group relative px-12 py-4 text-lg font-bold rounded-full text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none mb-6 z-20"
            style={{ 
              backgroundColor: `${currentGlowColor}30`,
              border: `1px solid ${currentGlowColor}80`,
              boxShadow: `0 0 40px ${currentGlowColor}50`
            }}
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
              style={{ background: `linear-gradient(45deg, ${currentGlowColor}, transparent)` }}
            ></div>
            <span className="relative z-10 flex items-center justify-center gap-2 tracking-wide uppercase">
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Scanning Energy...
                </>
              ) : (
                'Analyze My Aura'
              )}
            </span>
          </button>

          {error && (
            <div className="mt-2 px-6 py-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 font-medium animate-fade-in backdrop-blur-md">
              ⚠️ {error}
            </div>
          )}

          {/* Glowing Aura Result Card */}
          {aura && !loading && (
            <div className="mt-6 p-[2px] rounded-[2rem] w-full max-w-lg animate-fade-in relative z-20"
                 style={{ background: `linear-gradient(135deg, ${currentGlowColor}80 0%, transparent 100%)` }}>
              
              <div className="bg-[#0b0b12]/95 backdrop-blur-3xl rounded-[1.9rem] p-8 text-center shadow-2xl relative overflow-hidden">
                
                {/* Internal Glow for Card */}
                <div 
                  className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-48 h-48 blur-[80px] opacity-40 rounded-full pointer-events-none transition-colors duration-1000"
                  style={{ backgroundColor: currentGlowColor }}
                ></div>

                <div className="relative z-10">
                  <div 
                    className="inline-block px-6 py-2 rounded-full font-extrabold text-black mb-6 text-sm md:text-base shadow-lg transition-transform hover:scale-105"
                    style={{ backgroundColor: aura.color, boxShadow: `0 0 20px ${aura.color}80` }}
                  >
                    {aura.vibe}
                  </div>
                  
                  <div className="mb-8">
                    <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">Energy Score</p>
                    <h2 
                      className="text-6xl md:text-7xl font-black tracking-tighter"
                      style={{ 
                        color: aura.color,
                        textShadow: `0 0 40px ${aura.color}60`
                      }}
                    >
                      {aura.points}
                    </h2>
                  </div>
                  
                  <p className="text-gray-200 text-lg md:text-xl font-medium leading-relaxed mb-8 px-4">
                    "{aura.description}"
                  </p>
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 transition-all hover:bg-white/10">
                      <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Detected Emotion</span>
                      <strong className="text-white text-lg capitalize drop-shadow-md">{aura.emotion}</strong>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 transition-all hover:bg-white/10">
                      <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">AI Confidence</span>
                      <strong className="text-white text-lg drop-shadow-md">{aura.confidence}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </>
  );
}

export default Home;