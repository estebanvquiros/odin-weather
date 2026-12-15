async function fetchWeatherData(location) {
  const url = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?`,
  );

  url.searchParams.append("unitGroup", "metric");
  url.searchParams.append("include", "current,days");
  url.searchParams.append("contentType", "json");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Cannot fetch data from VisualCrossing (HTTP: ${response.status})`,
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export { fetchWeatherData };
