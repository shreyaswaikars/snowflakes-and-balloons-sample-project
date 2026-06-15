import React from 'react';
import { motion } from 'motion/react';
import { Snowflake, Trash2 } from 'lucide-react';
import { ActiveEffect } from '../types';

interface ControlPanelProps {
  activeEffect: ActiveEffect;
  isAnimating: boolean;
  timeLeft: number;
  onTriggerEffect: (type: 'snowflakes' | 'balloons') => void;
  onStopEffect: () => void;
  snowflakeCount: number;
  balloonCount: number;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  activeEffect,
  isAnimating,
  timeLeft,
  onTriggerEffect,
  onStopEffect,
  snowflakeCount,
  balloonCount,
}) => {
  // Calculate percentage of 5 seconds completed for the timeline bar
  const progressPercent = (timeLeft / 5) * 100;

  return (
    <div className="w-full max-w-2xl flex flex-col items-center z-10">
      
      {/* Simulation Header Text */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-light text-slate-700 tracking-tight mb-2">
          Atmospheric Distribution Engine
        </h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
          Select a simulation protocol below to initialize environmental displacement variables in the main chamber.
        </p>
      </div>

      {/* Corporate Style Interactive Command Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-8 w-full mb-10">
        
        {/* Snowflakes Button */}
        <motion.button
          id="btn-trigger-snowflakes"
          whileHover={!isAnimating ? { scale: 1.03, y: -4 } : {}}
          whileTap={!isAnimating ? { scale: 0.98 } : {}}
          onClick={() => onTriggerEffect('snowflakes')}
          disabled={isAnimating}
          className={`group w-64 h-48 bg-white border rounded-xl flex flex-col items-center justify-center gap-4 transition-all ${
            activeEffect === 'snowflakes'
              ? 'border-blue-400 ring-2 ring-blue-100 shadow-xl'
              : isAnimating
              ? 'opacity-40 cursor-not-allowed border-slate-200'
              : 'border-slate-200 shadow-lg hover:shadow-xl hover:border-slate-400 cursor-pointer'
          }`}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 ${
            activeEffect === 'snowflakes'
              ? 'bg-blue-500 text-white'
              : 'bg-blue-50 text-blue-500 group-hover:scale-110'
          }`}>
            <Snowflake 
              size={28} 
              className={activeEffect === 'snowflakes' ? 'animate-spin-slow' : ''} 
            />
          </div>
          <span className="font-bold text-xs text-slate-800 uppercase tracking-widest">
            Snowflakes
          </span>
          <div className={`h-1 w-12 rounded transition-all duration-300 ${
            activeEffect === 'snowflakes' ? 'bg-blue-600 w-20' : 'bg-blue-400'
          }`} />
        </motion.button>

        {/* Balloons Button */}
        <motion.button
          id="btn-trigger-balloons"
          whileHover={!isAnimating ? { scale: 1.03, y: -4 } : {}}
          whileTap={!isAnimating ? { scale: 0.98 } : {}}
          onClick={() => onTriggerEffect('balloons')}
          disabled={isAnimating}
          className={`group w-64 h-48 bg-white border rounded-xl flex flex-col items-center justify-center gap-4 transition-all ${
            activeEffect === 'balloons'
              ? 'border-pink-400 ring-2 ring-pink-100 shadow-xl'
              : isAnimating
              ? 'opacity-40 cursor-not-allowed border-slate-200'
              : 'border-slate-200 shadow-lg hover:shadow-xl hover:border-slate-400 cursor-pointer'
          }`}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 ${
            activeEffect === 'balloons'
              ? 'bg-pink-500 text-white'
              : 'bg-pink-50 text-pink-500 group-hover:scale-110'
          }`}>
            <svg 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              className="w-7 h-7"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="1.75" 
                d="M7 11l5-5m0 0l5 5m-5-5v12"
              />
            </svg>
          </div>
          <span className="font-bold text-xs text-slate-800 uppercase tracking-widest">
            Balloons
          </span>
          <div className={`h-1 w-12 rounded transition-all duration-300 ${
            activeEffect === 'balloons' ? 'bg-pink-600 w-20' : 'bg-pink-400'
          }`} />
        </motion.button>

      </div>

      {/* Progress Monitor & Administrative Stats Panel */}
      <div className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Displacement Ticker
          </span>
          <span className="text-xs font-mono font-semibold text-slate-600 px-2 py-0.5 bg-slate-100 rounded">
            {isAnimating ? `${timeLeft.toFixed(1)}s active` : 'Off-line'}
          </span>
        </div>

        {/* Dynamic countdown bar with smooth transition */}
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden mb-5 border border-slate-200/50">
          <div 
            className={`h-full rounded-full transition-all duration-100 ease-linear ${
              activeEffect === 'snowflakes' 
                ? 'bg-blue-400' 
                : activeEffect === 'balloons' 
                ? 'bg-pink-400' 
                : 'bg-slate-300'
            }`}
            style={{ width: `${isAnimating ? progressPercent : 0}%` }}
          />
        </div>

        {/* Operational Telemetry Grid */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="border-r border-slate-100 py-1">
            <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Discharge Span
            </span>
            <span className="block text-sm font-bold text-slate-700 mt-1 font-mono">
              5.0 Seconds
            </span>
          </div>
          <div className="border-r border-slate-100 py-1">
            <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Particle Load
            </span>
            <span className="block text-sm font-bold text-slate-700 mt-1 font-mono">
              Medium (1x)
            </span>
          </div>
          <div className="py-1">
            <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Telemetry Count
            </span>
            <span className="block text-sm font-bold text-slate-700 mt-1 font-mono">
              {activeEffect === 'snowflakes' 
                ? snowflakeCount 
                : activeEffect === 'balloons' 
                ? balloonCount 
                : 0
              }
            </span>
          </div>
        </div>
      </div>

      {/* Abort option */}
      {isAnimating && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6"
        >
          <button
            id="btn-abort-simulation"
            onClick={onStopEffect}
            className="flex items-center gap-2 text-xs text-rose-600 hover:text-white bg-slate-100 hover:bg-rose-600 px-4 py-2 rounded-lg border border-slate-200 transition-colors font-semibold uppercase tracking-widest cursor-pointer"
          >
            <Trash2 size={13} />
            Halt Operation
          </button>
        </motion.div>
      )}

    </div>
  );
};

