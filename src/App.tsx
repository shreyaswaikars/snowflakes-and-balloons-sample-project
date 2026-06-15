import React, { useState, useEffect, useCallback } from 'react';
import { ActiveEffect, SnowflakeParticle, BalloonParticle } from './types';
import { ParticleCanvas } from './components/ParticleCanvas';
import { ControlPanel } from './components/ControlPanel';

export default function App() {
  const [activeEffect, setActiveEffect] = useState<ActiveEffect>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(5.0);
  const [fadeAllOut, setFadeAllOut] = useState<boolean>(false);

  // Stats Counters
  const [snowflakeCount, setSnowflakeCount] = useState<number>(0);
  const [balloonCount, setBalloonCount] = useState<number>(0);

  // Particles Arrays
  const [snowflakes, setSnowflakes] = useState<SnowflakeParticle[]>([]);
  const [balloons, setBalloons] = useState<BalloonParticle[]>([]);

  // Function to trigger an effect
  const handleTriggerEffect = (type: 'snowflakes' | 'balloons') => {
    if (isAnimating) return; // Prevent double trigger

    // Reset state for new run
    setFadeAllOut(false);
    setTimeLeft(5.0);
    setActiveEffect(type);
    setIsAnimating(true);

    if (type === 'snowflakes') {
      setSnowflakes([]);
      setSnowflakeCount(0);
    } else {
      setBalloons([]);
      setBalloonCount(0);
    }
  };

  // Immediate abort trigger
  const handleStopEffect = () => {
    setFadeAllOut(true);
    // Allow a fast fade-out before fully resetting the display state
    setTimeout(() => {
      setIsAnimating(false);
      setActiveEffect(null);
      setSnowflakes([]);
      setBalloons([]);
    }, 450);
  };

  // Callback to clean up completed particles from states
  const handleParticleComplete = useCallback((id: string, type: 'snowflakes' | 'balloons') => {
    if (type === 'snowflakes') {
      setSnowflakes((prev) => prev.filter((p) => p.id !== id));
    } else {
      setBalloons((prev) => prev.filter((p) => p.id !== id));
    }
  }, []);

  // Main Simulation Interval Loop
  useEffect(() => {
    if (!isAnimating || !activeEffect) {
      return;
    }

    // Ticker decrement loop (runs every 100ms)
    const timeInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(timeInterval);
          setFadeAllOut(true);

          // Graceful fade out window of 800ms, then reset
          setTimeout(() => {
            setIsAnimating(false);
            setActiveEffect(null);
            setSnowflakes([]);
            setBalloons([]);
          }, 800);

          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    // Spawning ticks loop
    const spawnRate = activeEffect === 'snowflakes' ? 140 : 200;
    const spawnInterval = setInterval(() => {
      const now = Date.now();
      const id = `${activeEffect}-${now}-${Math.random()}`;

      if (activeEffect === 'snowflakes') {
        const item: SnowflakeParticle = {
          id,
          x: Math.random() * 95 + 2.5, // keep within margin
          size: Math.floor(Math.random() * 10) + 20, // 20px - 30px medium snowflake size
          duration: Math.random() * 1.5 + 3.2, // 3.2s to 4.7s travel height
          opacity: Math.random() * 0.25 + 0.7, // clean visibility
          swayAmount: Math.random() * 5 + 2.5, // 2.5px to 7.5px sways offset
          rotationSpeed: Math.random() * 0.8 + 0.4,
          createdAt: now,
        };
        setSnowflakes((prev) => [...prev, item]);
        setSnowflakeCount((prev) => prev + 1);
      } else if (activeEffect === 'balloons') {
        const colors = [
          '#1e3a8a', // Executive Navy
          '#0f766e', // Corporate Teal
          '#991b1b', // Burgundy Red
          '#4f46e5', // Royal Indigo
          '#701a75', // Crimson Plum
          '#d97706', // Champagne Gold
          '#334155', // Charcoal Gray
          '#166534', // Forest Slate
        ];
        // Select rich corporate hue
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const item: BalloonParticle = {
          id,
          x: Math.random() * 90 + 5, // keep nicely within limits
          size: Math.floor(Math.random() * 8) + 32, // 32px - 40px medium balloon size
          duration: Math.random() * 1.8 + 4.0, // 4.0s to 5.8s travel height
          opacity: Math.random() * 0.2 + 0.75, // professional opacity
          swayAmount: Math.random() * 4 + 2, // gentle horizontal floating sway
          color: randomColor,
          liftSpeed: Math.random() * 0.4 + 0.8,
          createdAt: now,
        };
        setBalloons((prev) => [...prev, item]);
        setBalloonCount((prev) => prev + 1);
      }
    }, spawnRate);

    return () => {
      clearInterval(timeInterval);
      clearInterval(spawnInterval);
    };
  }, [isAnimating, activeEffect]);

  // Operational Log message helper
  const getOperationalLog = () => {
    if (!isAnimating) return 'OPERATIONAL LOG: SYSTEM IDLE - AWAITING PROTOCOL INPUT';
    if (activeEffect === 'snowflakes') return `OPERATIONAL LOG: GENERATING SNOWFLAKES [COUNT: ${snowflakeCount}] [TIME: ${timeLeft.toFixed(1)}s]`;
    if (activeEffect === 'balloons') return `OPERATIONAL LOG: RELEASING BALLOONS [COUNT: ${balloonCount}] [TIME: ${timeLeft.toFixed(1)}s]`;
    return 'OPERATIONAL LOG: DISCHARGING ATMOSPHERICS';
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between overflow-hidden">
      
      {/* Outer Executive Control Border Wrap */}
      <div className="flex-1 flex flex-col bg-slate-50 text-slate-900 border-8 border-slate-200 relative overflow-hidden">
        
        {/* Atmo-Console Premium Header */}
        <header className="h-20 bg-white border-b border-slate-300 px-6 sm:px-8 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
              <div className="w-5 h-1 bg-white"></div>
            </div>
            <h1 className="text-xl font-bold tracking-tight uppercase text-slate-800 font-sans">
              SimuCorp <span className="font-light text-slate-500 font-sans">Atmo-Console</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6 text-xs font-semibold text-slate-400 uppercase tracking-widest">
            <span className="hidden md:inline">
              System Status: {isAnimating ? 'Processing' : 'Online'}
            </span>
            
            <span className={`px-3 py-1 rounded-full text-xs font-bold font-sans transition-colors duration-300 ${
              isAnimating 
                ? activeEffect === 'snowflakes'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-pink-100 text-pink-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {isAnimating 
                ? activeEffect === 'snowflakes' 
                  ? 'Snowing' 
                  : 'Floating' 
                : 'Ready'
              }
            </span>
          </div>
        </header>

        {/* Main Chamber - Dotted Interactive Space */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 sm:px-20 relative overflow-hidden">
          
          {/* Decorative Dotted Matrix Grid */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none" 
            style={{ 
              backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }}
          />

          {/* Particle rendering container overlay */}
          <ParticleCanvas
            snowflakes={snowflakes}
            balloons={balloons}
            activeEffect={activeEffect}
            fadeAllOut={fadeAllOut}
            onAnimationComplete={handleParticleComplete}
          />

          {/* Interactive controls panel element */}
          <ControlPanel
            activeEffect={activeEffect}
            isAnimating={isAnimating}
            timeLeft={timeLeft}
            onTriggerEffect={handleTriggerEffect}
            onStopEffect={handleStopEffect}
            snowflakeCount={snowflakeCount}
            balloonCount={balloonCount}
          />

        </main>

        {/* SimuCorp Operations Terminal Log Footer */}
        <footer className="h-16 bg-slate-800 text-slate-400 flex flex-col sm:flex-row items-center px-6 sm:px-10 justify-between gap-1 sm:gap-4 text-xs font-mono z-10 border-t border-slate-700">
          <div>ID: SC-992-ALPHA</div>
          <div className="text-center truncate max-w-lg font-semibold tracking-wide text-slate-300">
            {getOperationalLog()}
          </div>
          <div className="hidden sm:block">©2026 SIMUCORP GLOBAL</div>
        </footer>

      </div>
    </div>
  );
}

