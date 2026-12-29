async function fetchWeatherData(location) {
  const url = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}`,
  );

  url.searchParams.append("unitGroup", "metric");
  url.searchParams.append("include", "current,days,hours");
  url.searchParams.append("contentType", "json");

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 400) {
      const error = new Error(`Could not find weather data for "${location}"`);
      error.isInputError = true;
      throw error;
    }
    if (response.status === 429) {
      throw new Error("Too many requests. Please try again in a moment");
    }
    throw new Error(`Weather service error (HTTP ${response.status})`);
  }

  return await response.json();
}

export { fetchWeatherData };
