import type { Particle, ParticleTarget } from "../types/stardust.types";

// -------------------- PARTICLE GENERATION --------------------
export function createParticles(
  targets: ParticleTarget[],
  width: number,
  height: number,
): Particle[] {
  const centerX = width / 2;
  const centerY = height / 2;

  const colors = [
    "233, 227, 215", // Starlight
    "214, 185, 135", // Champagne
    "184, 169, 201", // Lavender
  ];

  return targets.map((target) => {
    const angle = Math.random() * Math.PI * 2;

    const radius = 0.75 + Math.random() * 0.25;

    const startX = Math.max(
      3,
      Math.min(width - 3, centerX + Math.cos(angle) * width * 0.48 * radius),
    );

    const startY = Math.max(
      3,
      Math.min(height - 3, centerY + Math.sin(angle) * height * 0.48 * radius),
    );

    return {
      x: startX,
      y: startY,

      startX,
      startY,

      targetX: target.x,
      targetY: target.y,

      previousX: startX,
      previousY: startY,

      progress: 0,
      speed: 0.0004 + Math.random() * 0.0001,

      size: Math.random() * 1.4 + 0.6,
      opacity: Math.random() * 0.5 + 0.5,

      angle,
      swirl: Math.random() * 35 + 15,

      phase: Math.random() * Math.PI * 2,
      twinkle: Math.random() * 0.7 + 0.3,

      color: colors[Math.floor(Math.random() * colors.length)],
      sparkle: Math.random() < 0.018,
    };
  });
}

// -------------------- PARTICLE RENDERING --------------------
export function drawParticles(
  context: CanvasRenderingContext2D,
  particles: Particle[],
  width: number,
  height: number,
  time: number,
  delta: number,
) {
  context.clearRect(0, 0, width, height);

  context.globalCompositeOperation = "lighter";

  particles.forEach((particle) => {
    particle.previousX = particle.x;
    particle.previousY = particle.y;

    // Progress from 0 to 1.
    particle.progress = Math.min(1, particle.progress + delta * particle.speed);

    // Ease-out movement.
    const easedProgress = 1 - Math.pow(1 - particle.progress, 3);

    // Base journey.
    const baseX =
      particle.startX + (particle.targetX - particle.startX) * easedProgress;

    const baseY =
      particle.startY + (particle.targetY - particle.startY) * easedProgress;

    // Curved, swirling movement.
    const swirlAmount =
      Math.sin(particle.progress * Math.PI * 3 + particle.angle) *
      particle.swirl *
      (1 - easedProgress);

    particle.x =
      baseX + Math.cos(particle.angle + particle.progress * 5) * swirlAmount;

    particle.y =
      baseY + Math.sin(particle.angle + particle.progress * 5) * swirlAmount;

    // Settle precisely on the letter coordinates.
    if (particle.progress >= 1) {
      particle.x = particle.targetX;
      particle.y = particle.targetY;
    }

    // Twinkle.
    const twinkle =
      0.7 + Math.sin(time * 0.004 + particle.phase) * 0.3 * particle.twinkle;

    const alpha = particle.opacity * twinkle;

    // Light trails.
    if (particle.progress < 0.98) {
      context.beginPath();

      context.moveTo(particle.previousX, particle.previousY);

      context.lineTo(particle.x, particle.y);

      context.strokeStyle = `rgba(${particle.color}, ${alpha * 0.22})`;

      context.lineWidth = Math.max(0.5, particle.size * 0.7);

      context.lineCap = "round";

      context.stroke();
    }

    // Outer glow.
    context.beginPath();

    context.arc(particle.x, particle.y, particle.size * 3.5, 0, Math.PI * 2);

    context.fillStyle = `rgba(${particle.color}, ${alpha * 0.16})`;

    context.fill();

    // Bright particle core.
    context.beginPath();

    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

    context.fillStyle = `rgba(${particle.color}, ${alpha})`;

    context.fill();

    // Four-point sparkles.
    if (particle.sparkle && alpha > 0.25) {
      const sparkleSize = particle.size * 4;

      context.beginPath();

      context.moveTo(particle.x - sparkleSize, particle.y);

      context.lineTo(particle.x + sparkleSize, particle.y);

      context.moveTo(particle.x, particle.y - sparkleSize);

      context.lineTo(particle.x, particle.y + sparkleSize);

      context.strokeStyle = `rgba(255, 245, 225, ${alpha * 0.75})`;

      context.lineWidth = 0.7;

      context.stroke();
    }
  });

  context.globalCompositeOperation = "source-over";
}
