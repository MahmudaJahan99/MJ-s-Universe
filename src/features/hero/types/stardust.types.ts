export type StardustTitleProps = {
  text: string;
  isVisible: boolean;
};

export type ParticleTarget = {
  x: number;
  y: number;
};

export type Particle = {
  x: number;
  y: number;

  startX: number;
  startY: number;

  targetX: number;
  targetY: number;

  previousX: number;
  previousY: number;

  progress: number;
  speed: number;

  size: number;
  opacity: number;

  angle: number;
  swirl: number;

  phase: number;
  twinkle: number;

  color: string;
  sparkle: boolean;
};
