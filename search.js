document.getElementById("search").addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = e.target.city.value.trim();
  if (!city) return;
  const data = await getWeather(city, "YOUR_API_KEY");
  renderWeather(data);
});
