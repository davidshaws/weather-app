async function getForecast(city, apiKey) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  const data = await res.json();
  return data.list.filter((_, i) => i % 8 === 0).map((d) => ({
    date: d.dt_txt.split(" ")[0],
    temp: d.main.temp,
    desc: d.weather[0].description
  }));
}
