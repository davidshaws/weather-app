function renderWeather(data) {
  document.getElementById("city").textContent = data.name;
  document.getElementById("temp").textContent = `${data.main.temp}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
}
