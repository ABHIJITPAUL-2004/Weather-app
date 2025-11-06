import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState('');

  const fetchWeather = async (cityName) => {
    setLoading(true);
    // Simulated weather data for demo purposes
    setTimeout(() => {
      setWeatherData({
        city: cityName,
        temperature: Math.floor(Math.random() * 30) + 10,
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Snowy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5
      });
      setLoading(false);
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </form>
      </header>
      
      <main>
        {weatherData && (
          <div className="weather-card">
            <h2>{weatherData.city}</h2>
            <div className="temperature">{weatherData.temperature}°C</div>
            <div className="condition">{weatherData.condition}</div>
            <div className="details">
              <p>Humidity: {weatherData.humidity}%</p>
              <p>Wind Speed: {weatherData.windSpeed} km/h</p>
            </div>
          </div>
        )}
        
        {!weatherData && !loading && (
          <div className="empty-state">
            <p>Enter a city name to get weather information</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;