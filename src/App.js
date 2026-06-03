import React, { useState } from 'react';
import './App.css';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city);
  };
  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search 🔍</button>
      </form>
    </div>
  );
}

function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys.country}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt={data.weather[0].description}
      />
      <h3>{Math.round(data.main.temp)}°C</h3>
      <p className="description">{data.weather[0].description}</p>
      <div className="details">
        <div className="detail-item">
          <span>💧 Humidity</span>
          <span>{data.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span>🌬️ Wind</span>
          <span>{data.wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span>🌡️ Feels Like</span>
          <span>{Math.round(data.main.feels_like)}°C</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = "3fb9e2de48244a0192d23b8933f2f9bf";

  const fetchWeather = async (city) => {
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== 200) {
        setError('City not found! Please try again.');
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>
      <SearchBar onSearch={fetchWeather} />
      {loading && <p className="loading">Fetching weather...</p>}
      {error && <p className="error-message">❌ {error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;