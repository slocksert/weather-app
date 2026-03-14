import moonCloudFastWind from './assets/icons/moon-cloud-fast-wind.png';
import moonCloudMidRain from './assets/icons/moon-cloud-mid-rain.png';
import sunCloudAngledRain from './assets/icons/sun-cloud-angled-rain.png';
import sunCloudMidRain from './assets/icons/sun-cloud-mid-rain.png';
import tornado from './assets/icons/tornado.png';
import smallMoonCloudFastWind from './assets/icons/small-moon-cloud-fast-wind.png';
import smallMoonCloudMidRain from './assets/icons/small-moon-cloud-mid-rain.png';
import smallSunCloudAngledRain from './assets/icons/small-sun-cloud-angled-rain.png';
import smallSunCloudMidRain from './assets/icons/small-sun-cloud-mid-rain.png';
import smallTornado from './assets/icons/small-tornado.png';

export const icons = {
  big: {
    moonCloudFastWind,
    moonCloudMidRain,
    sunCloudAngledRain,
    sunCloudMidRain,
    tornado,
  },
  small: {
    moonCloudFastWind: smallMoonCloudFastWind,
    moonCloudMidRain: smallMoonCloudMidRain,
    sunCloudAngledRain: smallSunCloudAngledRain,
    sunCloudMidRain: smallSunCloudMidRain,
    tornado: smallTornado,
  },
};

export const cities = [
  {
    id: 1,
    name: 'Montreal',
    country: 'Canada',
    temp: 19,
    high: 24,
    low: 18,
    condition: 'Mid Rain',
    conditionKey: 'moonCloudMidRain',
    isCurrentLocation: true,
  },
  {
    id: 2,
    name: 'Toronto',
    country: 'Canada',
    temp: 20,
    high: 21,
    low: 19,
    condition: 'Fast Wind',
    conditionKey: 'moonCloudFastWind',
    isCurrentLocation: false,
  },
  {
    id: 3,
    name: 'Tokyo',
    country: 'Japan',
    temp: 13,
    high: 16,
    low: 8,
    condition: 'Showers',
    conditionKey: 'sunCloudAngledRain',
    isCurrentLocation: false,
  },
  {
    id: 4,
    name: 'Tennessee',
    country: 'United States',
    temp: 23,
    high: 28,
    low: 19,
    condition: 'Tornado',
    conditionKey: 'tornado',
    isCurrentLocation: false,
  },
];

export const hourlyForecast = [
  { time: '12 AM', temp: 19, icon: 'moonCloudMidRain', precip: 30 },
  { time: 'Now',   temp: 19, icon: 'moonCloudFastWind', precip: null, active: true },
  { time: '2 AM',  temp: 18, icon: 'moonCloudFastWind', precip: null },
  { time: '3 AM',  temp: 19, icon: 'moonCloudMidRain', precip: null },
  { time: '4 AM',  temp: 19, icon: 'moonCloudMidRain', precip: null },
  { time: '5 AM',  temp: 18, icon: 'sunCloudMidRain', precip: null },
  { time: '6 AM',  temp: 17, icon: 'sunCloudAngledRain', precip: null },
];

export const weeklyForecast = [
  { day: 'MON', temp: 20, icon: 'moonCloudMidRain', precip: 30, active: false },
  { day: 'TUE', temp: 21, icon: 'sunCloudMidRain', precip: null, active: true },
  { day: 'WEBS', temp: 18, icon: 'sunCloudAngledRain', precip: 100, active: false },
  { day: 'THU', temp: 20, icon: 'moonCloudMidRain', precip: 50, active: false },
  { day: 'FRI', temp: 22, icon: 'sunCloudMidRain', precip: null, active: false },
];

export const weatherDetails = {
  airQuality: { level: 3, label: 'Low Health Risk' },
  uvIndex: { value: 4, label: 'Moderate' },
  sunrise: { time: '5:28 AM', sunset: '7:25 PM' },
  wind: { speed: 9.7, unit: 'km/h', direction: 'N' },
  rainfall: { amount: 1.8, unit: 'mm', label: 'in last hour', note: '1.2 mm expected in next 24h.' },
  feelsLike: { temp: 19, note: 'Similar to the actual temperature.' },
  humidity: { value: 90, note: 'The dew point is 17 right now.' },
  visibility: { value: 8, unit: 'km', note: 'Similar to the actual temperature.' },
};
