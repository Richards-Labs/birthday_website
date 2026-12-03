interface StarSpec {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
}

const STARS: StarSpec[] = [
  { left: '8%', top: '14%', size: 2, delay: '0.2s', duration: '14s', opacity: 0.35 },
  { left: '19%', top: '34%', size: 1.5, delay: '1.8s', duration: '12s', opacity: 0.25 },
  { left: '28%', top: '10%', size: 2.5, delay: '0.9s', duration: '16s', opacity: 0.4 },
  { left: '42%', top: '22%', size: 1.5, delay: '3.1s', duration: '13s', opacity: 0.22 },
  { left: '56%', top: '8%', size: 2, delay: '1.1s', duration: '15s', opacity: 0.38 },
  { left: '68%', top: '26%', size: 2.5, delay: '2.4s', duration: '11s', opacity: 0.3 },
  { left: '81%', top: '12%', size: 1.5, delay: '0.6s', duration: '17s', opacity: 0.34 },
  { left: '91%', top: '29%', size: 2, delay: '2.9s', duration: '14s', opacity: 0.28 },
  { left: '14%', top: '76%', size: 2, delay: '1.4s', duration: '15s', opacity: 0.25 },
  { left: '36%', top: '84%', size: 2.5, delay: '3.6s', duration: '12s', opacity: 0.32 },
  { left: '62%', top: '78%', size: 1.5, delay: '0.4s', duration: '16s', opacity: 0.24 },
  { left: '86%', top: '82%', size: 2, delay: '2.1s', duration: '13s', opacity: 0.3 },
];

export function CosmicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060D1A]"
    >
      {/* Top Aurora Horizon Wash (Navy #0F2340 + Warm Gold #C9A227) */}
      <div
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[140vw] h-[54vh] rounded-[100%] blur-3xl opacity-85"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(201,162,39,0.28) 0%, rgba(15,35,64,0.88) 48%, rgba(6,13,26,0) 80%)',
        }}
      />
      <div
        className="absolute top-0 inset-x-0 h-[38vh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(201,162,39,0.16) 0%, rgba(15,35,64,0.65) 45%, rgba(6,13,26,0) 100%)',
        }}
      />

      {/* Subtle Bottom Vignette */}
      <div
        className="absolute bottom-0 inset-x-0 h-[35vh]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(15,35,64,0.5) 0%, rgba(6,13,26,0) 75%)',
        }}
      />

      {/* Drifting Firefly Particles */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="cosmic-star absolute rounded-full bg-[#F5F0E8] animate-firefly"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
