import React from 'react';
import { format } from 'date-fns';
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning, CloudDrizzle, CloudSnow, SunDim } from 'lucide-react';
import './HourlyForecast.css';

const WeatherIcon = ({ code, size = 24, className = '' }) => {
  const iconProps = { size, className };
  if (code === 0 || code === 1) return <Sun {...iconProps} />;
  if (code === 2) return <SunDim {...iconProps} />;
  if (code === 3 || code === 45 || code === 48) return <Cloud {...iconProps} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle {...iconProps} />;
  if (code >= 61 && code <= 67) return <CloudRain {...iconProps} />;
  if (code >= 71 && code <= 77) return <Snowflake {...iconProps} />;
  if (code >= 80 && code <= 82) return <CloudRain {...iconProps} />;
  if (code >= 85 && code <= 86) return <CloudSnow {...iconProps} />;
  if (code >= 95) return <CloudLightning {...iconProps} />;
  return <Sun {...iconProps} />;
};

const HourlyForecast = ({ hourly , city}) => {
  if (!hourly || !hourly.time || !hourly.temperature_2m) return null;

  const now = new Date();
  const currentIndex = hourly.time.findIndex(timeStr => {
    return new Date(timeStr).getTime() > now.getTime();
  });

  const startIndex = currentIndex !== -1 ? Math.max(0, currentIndex - 1) : 0;
  const next24Hours = hourly.time.slice(startIndex, startIndex + 24).map((time, i) => ({
    time: new Date(time),
    temp: hourly.temperature_2m[startIndex + i],
    code: hourly.weather_code[startIndex + i]
  }));

  return (
    <div className="hourly-forecast-container glass-panel animate-slide-up stagger-1">
      
      <h2 className="city-name">{city}</h2>
      <h3 className="section-title">Today</h3>
      <div className="hourly-scroll-area">
        {next24Hours.map((hour, index) => (
          <div key={index} className="hourly-card glass-panel-interactive">
            <span className="hourly-time">
              {index === 0 ? 'Now' : format(hour.time, 'h a')}
            </span>
            <WeatherIcon code={hour.code} className="hourly-icon" />
            <span className="hourly-temp">{Math.round(hour.temp)}°</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
