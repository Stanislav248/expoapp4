import React from 'react';
import { Text } from 'react-native';

const WEATHER_MAP = [
  { codes: [0], icon: '☀️', desc: 'Ясно' },
  { codes: [1], icon: '🌤️', desc: 'Переважно ясно' },
  { codes: [2], icon: '⛅', desc: 'Мінлива хмарність' },
  { codes: [3], icon: '☁️', desc: 'Похмуро' },
  { codes: [45, 48], icon: '🌫️', desc: 'Туман' },
  { codes: [51, 53, 55], icon: '🌦️', desc: 'Мряка' },
  { codes: [56, 57], icon: '🌧️', desc: 'Крижана мряка' },
  { codes: [61, 63, 65], icon: '🌧️', desc: 'Дощ' },
  { codes: [66, 67], icon: '🌨️', desc: 'Крижаний дощ' },
  { codes: [71, 73, 75], icon: '❄️', desc: 'Снігопад' },
  { codes: [77], icon: '🌨️', desc: 'Снігові зерна' },
  { codes: [80, 81, 82], icon: '🌦️', desc: 'Зливовий дощ' },
  { codes: [85, 86], icon: '❄️', desc: 'Снігова злива' },
  { codes: [95], icon: '⛈️', desc: 'Гроза' },
  { codes: [96, 99], icon: '⛈️', desc: 'Гроза з градом' },
];

export function getWeatherInfo(code) {
  const found = WEATHER_MAP.find((w) => w.codes.includes(code));
  return found || { icon: '❓', desc: 'Невідомо' };
}

export default function WeatherIcon({ code, size = 32 }) {
  return <Text style={{ fontSize: size }}>{getWeatherInfo(code).icon}</Text>;
}
