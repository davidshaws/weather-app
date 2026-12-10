navigator.geolocation.getCurrentPosition(async (pos) => {
  const { latitude: lat, longitude: lon } = pos.coords;
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_KEY&units=metric`);
  const data = await res.json();
  renderWeather(data);
});
