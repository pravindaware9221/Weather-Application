import React, { useState, useEffect } from 'react';
import './Home.css';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import HourlyForecast from '../components/HourlyForecast';
import WeeklyForecast from '../components/WeeklyForecast';
import { fetchCoordinates, fetchWeather, getWeatherInfo } from '../api/weatherApi';
import WeatherBackground from '../components/animations/WeatherBackground';
import { motion } from 'framer-motion';

const Home = ({ defaultView = 'dashboard' }) => {
  const [location, setLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [themeClass, setThemeClass] = useState('theme-clear-day');

  const loadWeatherForCity = async (cityName) => {
    try {
      setLoading(true);
      setError(null);

      const loc = await fetchCoordinates(cityName);
      setLocation(loc);

      const weather = await fetchWeather(loc.lat, loc.lon);
      setWeatherData(weather);

      // Update theme based on current weather code
      if (weather && weather.current) {
        const info = getWeatherInfo(weather.current.weather_code);
        setThemeClass(`theme-${info.theme}`);
      }

    } catch (err) {
      setError(err.message || 'Failed to fetch weather data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Default city on initial load
    loadWeatherForCity('Pune');
  }, []);

  const handleSearch = (cityName) => {
    loadWeatherForCity(cityName);
  };

  return (
    <div className={`app-container ${themeClass}`}>
      <WeatherBackground theme={themeClass.replace('theme-', '')} isDay={weatherData?.current?.is_day ?? 1} />
      
      <motion.div 
        className="dashboard-layout"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div className="loading-container">
            <span className="loader"></span>
            <p>Fetching weather data...</p>
          </div>
        )}

        {error && (
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', borderColor: 'rgba(255,100,100,0.5)' }}>
            <h3>Oops!</h3>
            <p className="text-secondary">{error}</p>
          </div>
        )}

        {!loading && !error && weatherData && (
          <div className="dashboard-grid">
            {defaultView === 'dashboard' && (
              <>
                <div className="left-column">
                  <CurrentWeather location={location} current={weatherData.current} />
                </div>
                <div className="right-column">
                  <HourlyForecast hourly={weatherData.hourly} />
                  <WeeklyForecast daily={weatherData.daily} />
                </div>
              </>
            )}
            
            {defaultView === 'hourly' && (
              <div className="full-width-column">
                 <HourlyForecast hourly={weatherData.hourly} city={location?.name} />
              </div>
            )}

            {defaultView === 'weekly' && (
              <div className="full-width-column">
        
              <WeeklyForecast daily={weatherData.daily} city={location?.name}/>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Home;
