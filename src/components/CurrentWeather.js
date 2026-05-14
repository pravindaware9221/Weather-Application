import React from 'react';
import { Wind, Droplets, CloudRain, MapPin, Cloud, Sun, CloudLightning, Snowflake, CloudDrizzle, CloudSnow, SunDim } from 'lucide-react';
import { getWeatherInfo } from '../api/weatherApi';
import { format } from 'date-fns';
import './CurrentWeather.css';

const WeatherIcon = ({ code, size = 48, className = '' }) => {
  const iconProps = { size, className };
  // WMO codes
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

const CurrentWeather = ({ location, current }) => {
  if (!current || !location) return null;

  const { temperature_2m, wind_speed_10m, relative_humidity_2m, precipitation, weather_code } = current;
  const weatherInfo = getWeatherInfo(weather_code);
  const currentDate = format(new Date(), 'EEEE, do MMM yyyy | p');

  return (
    <div className="current-weather-card glass-panel glass-panel-interactive animate-slide-up">
      <div className="cw-header">
        <div className="flex-center location-wrapper">
          <MapPin size={24} className="location-icon" />
          <h2 className="location-name">{location.name}{location.country ? `, ${location.country}` : ''}</h2>
        </div>
        <p className="text-secondary date-text">{currentDate}</p>
      </div>

      <div className="cw-body">
        <div className="temp-section">
          <WeatherIcon code={weather_code} size={84} className="main-weather-icon" />
          <div className="temp-display">
            <span className="temp-value">{Math.round(temperature_2m)}°</span>
            <span className="weather-desc">{weatherInfo.label}</span>
          </div>
        </div>

        <div className="details-section">
          <div className="detail-item">
            <Wind size={20} className="detail-icon" />
            <div className="detail-info">
              <span className="detail-label">Wind</span>
              <span className="detail-value">{wind_speed_10m} km/h</span>
            </div>
          </div>
          
          <div className="detail-item">
            <Droplets size={20} className="detail-icon" />
            <div className="detail-info">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{relative_humidity_2m}%</span>
            </div>
          </div>
          
          <div className="detail-item">
            <CloudRain size={20} className="detail-icon" />
            <div className="detail-info">
              <span className="detail-label">Rain</span>
              <span className="detail-value">{precipitation} mm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
