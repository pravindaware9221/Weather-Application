import axios from 'axios';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export const fetchCoordinates = async (cityName) => {
  try {
    const response = await axios.get(GEOCODING_API, {
      params: {
        name: cityName,
        count: 1,
        language: 'en',
        format: 'json',
      },
    });

    if (response.data.results && response.data.results.length > 0) {
      const { name, latitude, longitude, country } = response.data.results[0];
      return { name, lat: latitude, lon: longitude, country };
    }
    throw new Error('City not found');
  } catch (error) {
    console.error('Error fetching coordinates:', error);
    throw error;
  }
};

export const fetchWeather = async (lat, lon) => {
  try {
    const response = await axios.get(WEATHER_API, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code,is_day',
        hourly: 'temperature_2m,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
        timezone: 'auto',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

// Open-Meteo WMO Weather interpretation codes
export const getWeatherInfo = (code) => {
  const codes = {
    0: { label: 'Clear sky', theme: 'clear-day' },
    1: { label: 'Mainly clear', theme: 'clear-day' },
    2: { label: 'Partly cloudy', theme: 'cloudy' },
    3: { label: 'Overcast', theme: 'cloudy' },
    45: { label: 'Fog', theme: 'cloudy' },
    48: { label: 'Depositing rime fog', theme: 'cloudy' },
    51: { label: 'Light drizzle', theme: 'rain' },
    53: { label: 'Moderate drizzle', theme: 'rain' },
    55: { label: 'Dense drizzle', theme: 'rain' },
    56: { label: 'Light freezing drizzle', theme: 'rain' },
    57: { label: 'Dense freezing drizzle', theme: 'rain' },
    61: { label: 'Slight rain', theme: 'rain' },
    63: { label: 'Moderate rain', theme: 'rain' },
    65: { label: 'Heavy rain', theme: 'rain' },
    66: { label: 'Light freezing rain', theme: 'rain' },
    67: { label: 'Heavy freezing rain', theme: 'rain' },
    71: { label: 'Slight snow fall', theme: 'snow' },
    73: { label: 'Moderate snow fall', theme: 'snow' },
    75: { label: 'Heavy snow fall', theme: 'snow' },
    77: { label: 'Snow grains', theme: 'snow' },
    80: { label: 'Slight rain showers', theme: 'rain' },
    81: { label: 'Moderate rain showers', theme: 'rain' },
    82: { label: 'Violent rain showers', theme: 'rain' },
    85: { label: 'Slight snow showers', theme: 'snow' },
    86: { label: 'Heavy snow showers', theme: 'snow' },
    95: { label: 'Thunderstorm', theme: 'thunderstorm' },
    96: { label: 'Thunderstorm with slight hail', theme: 'thunderstorm' },
    99: { label: 'Thunderstorm with heavy hail', theme: 'thunderstorm' },
  };
  return codes[code] || { label: 'Unknown', theme: 'clear-day' };
};
