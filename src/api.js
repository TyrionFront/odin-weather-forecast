const API_KEY = process.env.VISUAL_CROSSING_API_KEY;
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

export async function fetchWeather(location) {
  const url = `${BASE_URL}/${encodeURIComponent(location)}?unitGroup=metric&key=${API_KEY}&contentType=json`;
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('Location not found. Please check the spelling and try again.');
    }
    throw new Error(`Failed to fetch weather data: ${response.statusText}`);
  }

  const data = await response.json();
  return processWeatherData(data);
}

function processWeatherData(data) {
  const current = data.currentConditions;
  const today = data.days[0];

  return {
    location: data.resolvedAddress,
    timezone: data.timezone,
    description: current.conditions,
    icon: current.icon,
    tempC: current.temp,
    feelsLikeC: current.feelslike,
    humidity: current.humidity,
    windSpeed: current.windspeed,
    uvIndex: current.uvindex,
    visibility: current.visibility,
    sunrise: current.sunrise,
    sunset: current.sunset,
    highC: today.tempmax,
    lowC: today.tempmin,
    forecast: data.days.slice(0, 7).map((day) => ({
      date: day.datetime,
      icon: day.icon,
      description: day.conditions,
      highC: day.tempmax,
      lowC: day.tempmin,
    })),
  };
}
