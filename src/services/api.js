const API_KEY = "bf0fc126a216f4b9fc3af54c12024b92";

export const getWeather = async (city) => {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
  return res.json();
};

export const getForecast = async (city) => {
  const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
  return res.json();
};