function convertToImperial(weatherData) {
  if (!weatherData) return null;
  return {
    ...weatherData,
    temperature: toFahrenheit(weatherData.temperature),
    windspeed: toMph(weatherData.windspeed),
    feelslike: toFahrenheit(weatherData.feelslike),
    temperatureMax: toFahrenheit(weatherData.temperatureMax),
    temperatureMin: toFahrenheit(weatherData.temperatureMin),
    dailyForecast: Array.isArray(weatherData.dailyForecast)
      ? weatherData.dailyForecast.map((day) => ({
          ...day,
          tempMax: toFahrenheit(day.tempMax),
          tempMin: toFahrenheit(day.tempMin),
        }))
      : [],
    hourlyForecast: Array.isArray(weatherData.hourlyForecast)
      ? weatherData.hourlyForecast.map((hour) => ({
          ...hour,
          temperature: toFahrenheit(hour.temperature),
        }))
      : [],
  };
}

function toMph(kmh) {
  if (!Number.isFinite(kmh)) return null;
  return kmh * 0.621371;
}

function toFahrenheit(celsius) {
  if (!Number.isFinite(celsius)) return null;
  return celsius * 1.8 + 32;
}

export { convertToImperial };
