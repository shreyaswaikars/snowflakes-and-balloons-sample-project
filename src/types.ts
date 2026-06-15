export interface BaseParticle {
  id: string;
  x: number; // percentage width (0 - 100)
  size: number; // width/height in px
  duration: number; // animation speed in seconds
  opacity: number;
  swayAmount: number; // horizontal variance
  createdAt: number;
}

export interface SnowflakeParticle extends BaseParticle {
  rotationSpeed: number; // degrees of rotation per second
}

export interface BalloonParticle extends BaseParticle {
  color: string; // HEX or tailwind class for the balloon
  liftSpeed: number; // vertical speed factor
}

export type ActiveEffect = 'snowflakes' | 'balloons' | null;
