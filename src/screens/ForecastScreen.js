import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { getSelectedCity, getUnit } from '../utils/storage';
import WeatherIcon, { getWeatherInfo } from '../components/WeatherIcon';
import DailyCard from '../components/DailyCard';

export default function ForecastScreen() {
  const { colors } = useTheme();
  const [city, setCity] = useState(null);
  const [unit, setUnit] = useState('celsius');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const savedCity = await getSelectedCity();
      const savedUnit = await getUnit();
      setCity(savedCity);
      setUnit(savedUnit);

      let url =
        `https://api.open-meteo.com/v1/forecast?latitude=${savedCity.lat}&longitude=${savedCity.lon}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
      if (savedUnit === 'fahrenheit') url += '&temperature_unit=fahrenheit';

      const response = await fetch(url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const json = await response.json();
      setWeather(json);
    } catch (e) {
      setWeather(null);
      setError('Не вдалося завантажити дані. Перевірте підключення до інтернету.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Перезавантажуємо дані щоразу, коли екран отримує фокус (місто/одиниці могли змінитись)
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !weather) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[styles.error, { color: colors.text }]}>{error}</Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={load}>
          <Text style={styles.buttonText}>Спробувати ще раз</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { current, daily } = weather;
  const info = getWeatherInfo(current.weather_code);
  const days = daily.time.map((date, i) => ({
    date,
    code: daily.weather_code[i],
    min: daily.temperature_2m_min[i],
    max: daily.temperature_2m_max[i],
  }));

  const header = (
    <View style={[styles.current, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.city, { color: colors.text }]}>{city.name}</Text>
      <WeatherIcon code={current.weather_code} size={72} />
      <Text style={[styles.temp, { color: colors.text }]}>
        {Math.round(current.temperature_2m)}
        {unitSymbol}
      </Text>
      <Text style={[styles.desc, { color: colors.subText }]}>{info.desc}</Text>
      <View style={styles.row}>
        <Text style={[styles.meta, { color: colors.text }]}>💧 {current.relative_humidity_2m}%</Text>
        <Text style={[styles.meta, { color: colors.text }]}>💨 {Math.round(current.wind_speed_10m)} км/год</Text>
      </View>
      <Text style={[styles.section, { color: colors.text }]}>Прогноз на {days.length} днів</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={days}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => <DailyCard {...item} />}
        ListHeaderComponent={header}
        contentContainerStyle={{ padding: 16 }}
        refreshing={loading}
        onRefresh={load}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  error: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  button: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  current: { alignItems: 'center', padding: 20, borderRadius: 18, borderWidth: 1, marginBottom: 16 },
  city: { fontSize: 26, fontWeight: '700', marginBottom: 6 },
  temp: { fontSize: 54, fontWeight: '200', marginTop: 4 },
  desc: { fontSize: 18, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  meta: { fontSize: 16 },
  section: { alignSelf: 'flex-start', fontSize: 17, fontWeight: '600', marginTop: 20 },
});
