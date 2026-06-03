import React from 'react';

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

export default WeatherCard;