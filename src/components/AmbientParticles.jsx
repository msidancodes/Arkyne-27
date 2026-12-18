
import './AmbientParticles.css';

const particles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 9) * -0.8}s`,
  duration: `${10 + (index % 7) * 1.5}s`,
  size: `${2 + (index % 3)}px`,
}));

export default function AmbientParticles() {
  return (
    <div className="ambient-particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="ambient-particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  );
}
