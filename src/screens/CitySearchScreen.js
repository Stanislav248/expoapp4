import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet, Keyboard,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { saveSelectedCity } from '../utils/storage';

const POPULAR = [
  { name: 'Київ', lat: 50.45, lon: 30.52 },
  { name: 'Львів', lat: 49.84, lon: 24.03 },
  { name: 'Івано-Франківськ', lat: 48.92, lon: 24.71 },
  { name: 'Одеса', lat: 46.48, lon: 30.73 },
  { name: 'Харків', lat: 49.99, lon: 36.23 },
];

export default function CitySearchScreen({ navigation }) {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const search = async () => {
    const name = query.trim();
    if (!name) {
      setMessage('Введіть назву міста.');
      return;
    }
    Keyboard.dismiss();
    setLoading(true);
    setMessage('');
    setResults([]);
    try {
      const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}` +
        `&count=5&language=uk&format=json`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const json = await response.json();
      if (!json.results || json.results.length === 0) {
        setMessage(`Місто «${name}» не знайдено. Спробуйте іншу назву.`);
      } else {
        setResults(json.results);
      }
    } catch (e) {
      setMessage('Помилка пошуку. Перевірте підключення до інтернету.');
    } finally {
      setLoading(false);
    }
  };

  const selectCity = async (city) => {
    await saveSelectedCity(city);
    setQuery('');
    setResults([]);
    setMessage('');
    navigation.navigate('Forecast');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchRow}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder="Назва міста (укр. або англ.)"
          placeholderTextColor={colors.subText}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
        />
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={search}>
          <Text style={styles.buttonText}>Знайти</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 20 }} size="large" color={colors.primary} />}
      {!!message && <Text style={[styles.message, { color: colors.subText }]}>{message}</Text>}

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id ?? `${item.latitude}-${item.longitude}`)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.item, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => selectCity({ name: item.name, lat: item.latitude, lon: item.longitude })}
          >
            <Text style={[styles.itemTitle, { color: colors.text }]}>
              {item.name}
              {item.country ? `, ${item.country}` : ''}
            </Text>
            {!!item.admin1 && <Text style={{ color: colors.subText }}>{item.admin1}</Text>}
          </TouchableOpacity>
        )}
        style={{ marginTop: 12 }}
      />

      <Text style={[styles.popularTitle, { color: colors.subText }]}>Популярні міста</Text>
      <View style={styles.popular}>
        {POPULAR.map((c) => (
          <TouchableOpacity
            key={c.name}
            style={[styles.chip, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => selectCity(c)}
          >
            <Text style={{ color: colors.text }}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  searchRow: { flexDirection: 'row' },
  input: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16 },
  button: { marginLeft: 10, paddingHorizontal: 18, justifyContent: 'center', borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  message: { marginTop: 16, fontSize: 15, textAlign: 'center' },
  item: { padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  itemTitle: { fontSize: 17, fontWeight: '600' },
  popularTitle: { fontSize: 14, marginTop: 16, marginBottom: 8 },
  popular: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8, marginBottom: 8 },
});
