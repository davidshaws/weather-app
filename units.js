function toFahrenheit(celsius) { return (celsius * 9) / 5 + 32; }
function formatTemp(celsius, unit = "C") {
  return unit === "C" ? `${celsius.toFixed(1)}°C` : `${toFahrenheit(celsius).toFixed(1)}°F`;
}
