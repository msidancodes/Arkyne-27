
import './AmbientParticles.css';

const particles = Array.from({ length: 28 }, (_, index) => {
  const size = 1.5 + (index % 4) * 0.8;

  return {
    id: index,
    left: `${(index * 37 + 13) % 100}%`,
    top: `${(index * 53 + 7) % 100}%`,
    delay: `${(index % 11) * -1.7}s`,
    duration: `${14 + (index % 8) * 2.5}s`,
    size: `${size}px`,
    drift: `${12 + (index % 5) * 9}px`,
    glow: index % 5 === 0 ? 'ember-bright' : '',
  };
});

export default function AmbientParticles() {
  return (
    <div className="ambient-particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`ambient-particle ${particle.glow}`}
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
            '--ember-drift': particle.drift,
          }}
        />
      ))}
    </div>
  );
}
