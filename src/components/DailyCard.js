import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon, { getWeatherInfo } from './WeatherIcon';
import { useTheme } from '../context/ThemeContext';

const DAYS = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const dd = String(d).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  return `${DAYS[date.getDay()]}, ${dd}.${mm}`;
}

export default function DailyCard({ date, code, min, max }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.left}>
        <Text style={[styles.date, { color: colors.text }]}>{formatDate(date)}</Text>
        <Text style={[styles.desc, { color: colors.subText }]}>{getWeatherInfo(code).desc}</Text>
      </View>
      <WeatherIcon code={code} size={30} />
      <View style={styles.temps}>
        <Text style={[styles.max, { color: colors.text }]}>{Math.round(max)}°</Text>
        <Text style={[styles.min, { color: colors.subText }]}>{Math.round(min)}°</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  left: { flex: 1 },
  date: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 13, marginTop: 2 },
  temps: { flexDirection: 'row', alignItems: 'baseline', marginLeft: 14, width: 80, justifyContent: 'flex-end' },
  max: { fontSize: 18, fontWeight: '700', marginRight: 8 },
  min: { fontSize: 16 },
});
