export default function WeatherCard({ data }) {
  if (!data) return null;
  return (
    <div className="weather-card">
      <h2>{data.name}</h2>
      <div className="main-temp">{Math.round(data.main.temp)}°C</div>
      <p className="description">{data.weather[0].description}</p>
      <div className="details-grid">
        <div className="detail-item"><span>💧</span> {data.main.humidity}%</div>
        <div className="detail-item"><span>💨</span> {data.wind.speed} m/s</div>
      </div>
    </div>
  );
}