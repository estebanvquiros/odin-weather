function convertToImperial(weatherData) {
  if (!weatherData) return null;
  return {
    ...weatherData,
    temperature: toFahrenheit(weatherData.temperature),
    windspeed: toMph(weatherData.windspeed),
    feelslike: toFahrenheit(weatherData.feelslike),
    temperatureMax: toFahrenheit(weatherData.temperatureMax),
    temperatureMin: toFahrenheit(weatherData.temperatureMin),
  };
}

function toMph(kmh) {
  if (kmh == null) return null;
  return kmh * 0.621371;
}

function toFahrenheit(celsius) {
  if (celsius == null) return null;
  return celsius * 1.8 + 32;
}

export { convertToImperial };
