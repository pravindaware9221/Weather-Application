import React, { useMemo } from 'react';
import './WeatherBackground.css';
import { motion } from 'framer-motion';

// Generates an array of random values for particles
const useRandomParticles = (count, options) => {
  return useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * options.durMax + options.durMin}s`,
      animationDelay: `-${Math.random() * options.delayMax}s`,
      opacity: Math.random() * options.opacityMax + options.opacityMin,
      size: `${Math.random() * options.sizeMax + options.sizeMin}px`
    }));
  }, [count, options]);
};

export const RainEffect = () => {
  const drops = useRandomParticles(80, { durMin: 0.5, durMax: 0.5, delayMax: 2, opacityMin: 0.2, opacityMax: 0.6, sizeMin: 1, sizeMax: 2 });
  return (
    <div className="rain-container">
      {drops.map(d => (
        <div key={d.id} className="drop" style={{ left: d.left, animationDuration: d.animationDuration, animationDelay: d.animationDelay, opacity: d.opacity, width: d.size }} />
      ))}
    </div>
  );
};

export const SnowEffect = () => {
  const flakes = useRandomParticles(100, { durMin: 3, durMax: 5, delayMax: 5, opacityMin: 0.3, opacityMax: 0.8, sizeMin: 2, sizeMax: 6 });
  return (
    <div className="snow-container">
      {flakes.map(f => (
        <div key={f.id} className="flake" style={{ left: f.left, animationDuration: f.animationDuration, animationDelay: f.animationDelay, opacity: f.opacity, width: f.size, height: f.size }} />
      ))}
    </div>
  );
};

export const ThunderEffect = () => {
  return (
    <>
      <RainEffect />
      <div className="thunder-flash" />
    </>
  );
};

export const CloudEffect = () => {
  const clouds = useRandomParticles(5, { durMin: 30, durMax: 60, delayMax: 30, opacityMin: 0.3, opacityMax: 0.6, sizeMin: 200, sizeMax: 500 });
  return (
    <div className="cloud-container">
      {clouds.map(c => (
        <div key={c.id} className="cloud" style={{ top: `${Math.random() * 40}%`, animationDuration: c.animationDuration, animationDelay: c.animationDelay, opacity: c.opacity, width: c.size, height: c.size }} />
      ))}
    </div>
  );
};

export const SunEffect = () => {
  return (
    <div className="sun-glow" />
  );
};

export const NightEffect = () => {
  const stars = useRandomParticles(150, { durMin: 2, durMax: 5, delayMax: 5, opacityMin: 0.2, opacityMax: 1, sizeMin: 1, sizeMax: 3 });
  return (
    <div className="snow-container">
      {stars.map(s => (
        <div key={s.id} className="star" style={{ left: s.left, top: s.top, animationDuration: s.animationDuration, animationDelay: s.animationDelay, width: s.size, height: s.size }} />
      ))}
    </div>
  );
};

// Ambient floating particles using framer-motion for a premium feel
export const AmbientParticles = () => {
  const particles = useRandomParticles(40, { durMin: 10, durMax: 20, delayMax: 0, opacityMin: 0.1, opacityMax: 0.4, sizeMin: 2, sizeMax: 5 });
  
  return (
    <div className="weather-background-container" style={{ zIndex: -1 }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: parseFloat(p.animationDuration),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
