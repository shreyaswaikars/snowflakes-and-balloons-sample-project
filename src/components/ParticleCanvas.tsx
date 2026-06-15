import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Snowflake } from 'lucide-react';
import { BalloonSVG } from './BalloonSVG';
import { SnowflakeParticle, BalloonParticle } from '../types';

interface ParticleCanvasProps {
  snowflakes: SnowflakeParticle[];
  balloons: BalloonParticle[];
  activeEffect: 'snowflakes' | 'balloons' | null;
  fadeAllOut: boolean; // triggers graceful fade out when simulation finishes
  onAnimationComplete: (id: string, type: 'snowflakes' | 'balloons') => void;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  snowflakes,
  balloons,
  activeEffect,
  fadeAllOut,
  onAnimationComplete,
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
      {/* Snowflakes Layer */}
      <AnimatePresence>
        {activeEffect === 'snowflakes' &&
          snowflakes.map((flake) => (
            <motion.div
              key={flake.id}
              className="absolute"
              style={{
                left: `${flake.x}%`,
                top: '-40px',
                width: flake.size,
                height: flake.size,
              }}
              initial={{
                y: -50,
                x: 0,
                opacity: 0,
                rotate: 0,
              }}
              animate={{
                y: '110vh',
                // Swaying horizontal motion keyframes
                x: [0, flake.swayAmount * 1.5, -flake.swayAmount * 1.5, 0],
                opacity: fadeAllOut ? 0 : [0, flake.opacity, flake.opacity, 0],
                rotate: [0, flake.rotationSpeed * 360],
              }}
              exit={{ opacity: 0 }}
              transition={{
                y: { duration: flake.duration, ease: 'linear' },
                x: { duration: flake.duration, ease: 'easeInOut', times: [0, 0.35, 0.7, 1] },
                opacity: fadeAllOut 
                  ? { duration: 0.6, ease: 'easeOut' }
                  : { duration: flake.duration, ease: 'linear', times: [0, 0.1, 0.9, 1] },
                rotate: { duration: flake.duration, ease: 'linear' },
              }}
              onAnimationComplete={() => onAnimationComplete(flake.id, 'snowflakes')}
            >
              <Snowflake
                size={flake.size}
                className="text-slate-200/90 drop-shadow-sm filter stroke-[1.25]"
                style={{
                  color: 'rgba(226, 232, 240, 0.9)',
                }}
              />
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Balloons Layer */}
      <AnimatePresence>
        {activeEffect === 'balloons' &&
          balloons.map((balloon) => (
            <motion.div
              key={balloon.id}
              className="absolute"
              style={{
                left: `${balloon.x}%`,
                bottom: '-120px',
                width: balloon.size,
                height: balloon.size * 1.5,
              }}
              initial={{
                y: 120,
                x: 0,
                opacity: 0,
              }}
              animate={{
                y: '-120vh',
                // Subtle horizontal drift and sway
                x: [0, balloon.swayAmount * 2, -balloon.swayAmount * 2, balloon.swayAmount],
                opacity: fadeAllOut ? 0 : [0, balloon.opacity, balloon.opacity, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                y: { duration: balloon.duration, ease: 'easeOut' },
                x: { duration: balloon.duration, ease: 'easeInOut', times: [0, 0.3, 0.7, 1] },
                opacity: fadeAllOut
                  ? { duration: 0.6, ease: 'easeOut' }
                  : { duration: balloon.duration, ease: 'linear', times: [0, 0.1, 0.85, 1] },
              }}
              onAnimationComplete={() => onAnimationComplete(balloon.id, 'balloons')}
            >
              <BalloonSVG color={balloon.color} size={balloon.size} />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
};
