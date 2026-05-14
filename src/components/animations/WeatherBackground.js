import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RainEffect, SnowEffect, ThunderEffect, CloudEffect, SunEffect, NightEffect, AmbientParticles } from './WeatherEffects';
import './WeatherBackground.css';

const WeatherBackground = ({ theme, isDay }) => {
  const getEffect = () => {
    switch (theme) {
      case 'rain':
        return <RainEffect key="rain" />;
      case 'snow':
        return <SnowEffect key="snow" />;
      case 'thunderstorm':
        return <ThunderEffect key="thunder" />;
      case 'cloudy':
        return <CloudEffect key="cloudy" />;
      case 'clear-day':
        return isDay ? <SunEffect key="sun" /> : <NightEffect key="night" />;
      default:
        return isDay ? <SunEffect key="sun" /> : <NightEffect key="night" />;
    }
  };

  return (
    <>
      <div className="weather-background-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${theme}-${isDay}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ width: '100%', height: '100%', position: 'absolute' }}
          >
            {getEffect()}
          </motion.div>
        </AnimatePresence>
      </div>
      <AmbientParticles />
    </>
  );
};

export default WeatherBackground;
