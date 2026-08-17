import { Droplets, Wind } from 'lucide-react'

function WeatherCard({ data }) {
  if (!data) return null;

  const weather = data.weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`;

  return (
    <div className="weather-card">
      <h2 style={{ fontSize: '1.75rem', color: '#0f172a' }}>{data.name}</h2>
      
      <div className="weather-icon-container">
        <img src={iconUrl} alt={weather.description} className="weather-icon" />
      </div>
      
      <div className="temperature">
        {Math.round(data.main.temp)}°C
      </div>
      
      <div className="condition">
        {weather.description}
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <Droplets size={24} color="#0284c7" />
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        
        <div className="detail-item">
          <Wind size={24} color="#0284c7" />
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{data.wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
