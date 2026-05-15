import React from 'react';
import { format, isToday } from 'date-fns';
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning, CloudDrizzle, CloudSnow, SunDim } from 'lucide-react';
import { getWeatherInfo } from '../api/weatherApi';
import './WeeklyForecast.css';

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

const WeeklyForecast = ({ daily , city}) => {
  if (!daily || !daily.time) return null;

  // We have up to 7 days of forecast.
  const forecastDays = daily.time.map((timeStr, index) => {
    return {
      date: new Date(timeStr),
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      code: daily.weather_code[index]
    };
  });

  return (
    <div className="weekly-forecast-container glass-panel animate-slide-up stagger-2">
      <h2 className="city-name">{city}</h2>
      <h3 className="section-title">7-Day Forecast</h3>
      <div className="weekly-list">
        {forecastDays.map((day, index) => {
          const info = getWeatherInfo(day.code);
          return (
            <div key={index} className="weekly-item glass-panel-interactive">
              <span className="weekly-day">
                {isToday(day.date) ? 'Today' : format(day.date, 'EEEE')}
              </span>
              <div className="weekly-condition">
                <WeatherIcon code={day.code} className="weekly-icon" />
                <span className="weekly-desc">{info.label}</span>
              </div>
              <div className="weekly-temps">
                <span className="temp-max">{Math.round(day.maxTemp)}°</span>
                <span className="temp-min text-secondary">{Math.round(day.minTemp)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyForecast;
