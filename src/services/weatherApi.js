const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE = 'https://api.openweathermap.org/data/2.5';

export function mapConditionToIcon(weatherId, pod = 'd') {
  const isNight = pod === 'n';

  if (weatherId >= 200 && weatherId < 300) return isNight ? 'moonCloudMidRain' : 'sunCloudAngledRain'; // Thunderstorm
  if (weatherId >= 300 && weatherId < 400) return isNight ? 'moonCloudMidRain' : 'sunCloudMidRain';   // Drizzle
  if (weatherId >= 500 && weatherId < 600) return isNight ? 'moonCloudMidRain' : 'sunCloudAngledRain'; // Rain
  if (weatherId >= 600 && weatherId < 700) return isNight ? 'moonCloudFastWind' : 'sunCloudMidRain';  // Snow
  if (weatherId >= 700 && weatherId < 800) return isNight ? 'moonCloudFastWind' : 'sunCloudFastWind'; // Atmosphere
  if (weatherId === 800) return isNight ? 'moonCloudFastWind' : 'sunCloudMidRain';                    // Clear
  if (weatherId >= 801 && weatherId < 900) return isNight ? 'moonCloudFastWind' : 'sunCloudMidRain'; // Clouds
  if (weatherId === 781) return 'tornado';

  return isNight ? 'moonCloudMidRain' : 'sunCloudMidRain';
}

export function mapConditionLabel(weatherId, description) {
  if (weatherId === 781) return 'Tornado';
  if (weatherId >= 200 && weatherId < 300) return 'Thunderstorm';
  if (weatherId >= 300 && weatherId < 400) return 'Drizzle';
  if (weatherId >= 500 && weatherId < 511) return 'Rain';
  if (weatherId >= 511 && weatherId < 600) return 'Showers';
  if (weatherId >= 600 && weatherId < 700) return 'Snow';
  if (weatherId >= 700 && weatherId < 800) return 'Mist';
  if (weatherId === 800) return 'Clear';
  if (weatherId === 801) return 'Partly Cloudy';
  if (weatherId >= 802) return 'Cloudy';
  return description.charAt(0).toUpperCase() + description.slice(1);
}

export function degToCardinal(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

export function formatHour(dt, timezoneOffset) {
  const localMs = (dt + timezoneOffset) * 1000;
  const d = new Date(localMs);
  const h = d.getUTCHours();
  if (h === 0) return '12 AM';
  if (h < 12) return `${h} AM`;
  if (h === 12) return '12 PM';
  return `${h - 12} PM`;
}

export function formatDayShort(dt, timezoneOffset) {
  const localMs = (dt + timezoneOffset) * 1000;
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  return days[new Date(localMs).getUTCDay()];
}


export async function fetchCurrentWeather(city) {
  const res = await fetch(
    `${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) throw new Error(`City not found: ${city}`);
  return res.json();
}

export async function fetchCurrentWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) throw new Error('Failed to fetch weather by location');
  return res.json();
}

export async function fetchForecast(lat, lon) {
  const res = await fetch(
    `${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&cnt=40`
  );
  if (!res.ok) throw new Error('Failed to fetch forecast');
  return res.json();
}

export async function fetchAirPollution(lat, lon) {
  const res = await fetch(
    `${BASE}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
  );
  if (!res.ok) throw new Error('Failed to fetch air pollution');
  return res.json();
}


export function transformCurrentWeather(raw) {
  const w = raw.weather[0];
  return {
    id: raw.id,
    name: raw.name,
    country: raw.sys.country,
    lat: raw.coord.lat,
    lon: raw.coord.lon,
    temp: Math.round(raw.main.temp),
    high: Math.round(raw.main.temp_max),
    low: Math.round(raw.main.temp_min),
    feelsLike: Math.round(raw.main.feels_like),
    humidity: raw.main.humidity,
    pressure: raw.main.pressure,
    visibility: Math.round(raw.visibility / 1000),
    windSpeed: raw.wind.speed,
    windDeg: raw.wind.deg,
    windDirection: degToCardinal(raw.wind.deg),
    condition: mapConditionLabel(w.id, w.description),
    conditionKey: mapConditionToIcon(w.id, raw.sys.pod ?? 'd'),
    weatherId: w.id,
    sunrise: raw.sys.sunrise,
    sunset: raw.sys.sunset,
    timezoneOffset: raw.timezone,
    isCurrentLocation: false,
  };
}

export function transformForecast(raw, timezoneOffset) {
  const hourly = raw.list.slice(0, 8).map((item, i) => {
    const w = item.weather[0];
    const pod = item.sys?.pod ?? 'd';
    return {
      time: i === 0 ? 'Now' : formatHour(item.dt, timezoneOffset),
      temp: Math.round(item.main.temp),
      icon: mapConditionToIcon(w.id, pod),
      precip: item.pop > 0 ? Math.round(item.pop * 100) : null,
      active: i === 0,
    };
  });

  const dayMap = {};
  raw.list.forEach(item => {
    const day = formatDayShort(item.dt, timezoneOffset);
    if (!dayMap[day]) dayMap[day] = [];
    dayMap[day].push(item);
  });

  const daily = Object.entries(dayMap).slice(0, 5).map(([day, items], i) => {
    const mid = items[Math.floor(items.length / 2)];
    const w = mid.weather[0];
    const temps = items.map(it => it.main.temp);
    return {
      day,
      temp: Math.round(Math.max(...temps)),
      icon: mapConditionToIcon(w.id, 'd'),
      precip: mid.pop > 0 ? Math.round(mid.pop * 100) : null,
      active: i === 0,
    };
  });

  return { hourly, daily };
}

export function transformAirPollution(raw) {
  const aqi = raw.list[0].main.aqi;
  const labels = ['', 'Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
  return {
    level: aqi,
    label: labels[aqi] ?? 'Unknown',
  };
}

export function formatTime(unixTs, timezoneOffset) {
  const localMs = (unixTs + timezoneOffset) * 1000;
  const d = new Date(localMs);
  const h = d.getUTCHours();
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m} ${ampm}`;
}
