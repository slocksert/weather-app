import { useState, useEffect, useCallback } from 'react';
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchAirPollution,
  transformCurrentWeather,
  transformForecast,
  transformAirPollution,
  formatTime,
} from '../services/weatherApi';

export function useWeather(cityName) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!cityName) return;
    setLoading(true);
    setError(null);

    try {
      const current = await fetchCurrentWeather(cityName);
      const city = transformCurrentWeather(current);

      const [forecastRaw, airRaw] = await Promise.all([
        fetchForecast(city.lat, city.lon),
        fetchAirPollution(city.lat, city.lon),
      ]);

      const forecast = transformForecast(forecastRaw, city.timezoneOffset);
      const airQuality = transformAirPollution(airRaw);

      setData({
        city,
        hourlyForecast: forecast.hourly,
        weeklyForecast: forecast.daily,
        details: {
          airQuality,
          uvIndex: { value: null, label: 'N/A' }, // not in free 2.5 tier
          sunrise: {
            time: formatTime(city.sunrise, city.timezoneOffset),
            sunset: formatTime(city.sunset, city.timezoneOffset),
          },
          wind: {
            speed: city.windSpeed,
            unit: 'km/h',
            direction: city.windDirection,
          },
          rainfall: extractRainfall(forecastRaw),
          feelsLike: {
            temp: city.feelsLike,
            note: city.feelsLike < city.temp
              ? 'Feels colder than actual temperature.'
              : city.feelsLike > city.temp
              ? 'Feels warmer than actual temperature.'
              : 'Similar to the actual temperature.',
          },
          humidity: {
            value: city.humidity,
            note: city.humidity > 70
              ? 'High humidity. Expect muggy conditions.'
              : 'Comfortable humidity levels.',
          },
          visibility: {
            value: city.visibility,
            unit: 'km',
            note: city.visibility >= 10
              ? 'Perfectly clear visibility.'
              : city.visibility >= 5
              ? 'Good visibility conditions.'
              : 'Reduced visibility — exercise caution.',
          },
          pressure: { value: city.pressure, unit: 'hPa' },
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [cityName]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}

function extractRainfall(forecastRaw) {
  const first = forecastRaw.list[0];
  const amount = first.rain?.['3h'] ?? first.snow?.['3h'] ?? 0;
  const next24 = forecastRaw.list.slice(0, 8).reduce((sum, item) => {
    return sum + (item.rain?.['3h'] ?? item.snow?.['3h'] ?? 0);
  }, 0);

  return {
    amount: parseFloat(amount.toFixed(1)),
    unit: 'mm',
    label: 'in last 3h',
    note: `${parseFloat(next24.toFixed(1))} mm expected in next 24h.`,
  };
}
