export function celsiusToFahrenheit(c) {
  return Math.round((c * 9) / 5 + 32);
}

export function formatTemp(tempC, unit) {
  if (unit === 'F') {
    return `${celsiusToFahrenheit(tempC)}°F`;
  }
  return `${Math.round(tempC)}°C`;
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function getWeatherCategory(icon) {
  if (!icon) return 'default';

  if (icon.includes('snow') || icon.includes('sleet')) return 'snow';
  if (icon.includes('rain') || icon.includes('showers') || icon.includes('drizzle')) return 'rain';
  if (icon.includes('thunder') || icon.includes('storm')) return 'storm';
  if (icon.includes('fog') || icon.includes('mist') || icon.includes('haze')) return 'fog';
  if (icon.includes('wind')) return 'wind';
  if (icon.includes('cloud') || icon.includes('overcast') || icon.includes('partly')) return 'cloudy';
  if (icon.includes('clear') || icon.includes('sunny')) return 'clear';

  return 'default';
}

export function getWeatherEmoji(icon) {
  const emojiMap = {
    'clear-day': '☀️',
    'clear-night': '🌙',
    'partly-cloudy-day': '⛅',
    'partly-cloudy-night': '🌤️',
    'cloudy': '☁️',
    'fog': '🌫️',
    'wind': '💨',
    'rain': '🌧️',
    'showers-day': '🌦️',
    'showers-night': '🌧️',
    'thunder-rain': '⛈️',
    'thunder-showers-day': '⛈️',
    'thunder-showers-night': '⛈️',
    'snow': '❄️',
    'snow-showers-day': '🌨️',
    'snow-showers-night': '🌨️',
    'sleet': '🌨️',
  };
  return emojiMap[icon] || '🌡️';
}
