export default function Forecast({ data }) {
  if (!data) return null;
  const nextHours = data.list.slice(0, 4);

  return (
    <div className="forecast-section">
      <h3>Prochaines heures</h3>
      <div className="forecast-grid">
        {nextHours.map((item, index) => (
          <div key={index} className="forecast-item">
            <p className="time">{item.dt_txt.split(" ")[1].slice(0, 5)}</p>
            <img src={`http://openweathermap.org/img/wn/${item.weather[0].icon}.png`} alt="icon" />
            <p className="temp">{Math.round(item.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
}