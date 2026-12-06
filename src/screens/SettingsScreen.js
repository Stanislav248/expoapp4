import React, { useState, useCallback } from 'react';
import { View, Text, Switch, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { getUnit, saveUnit, resetAll, DEFAULT_UNIT } from '../utils/storage';

export default function SettingsScreen() {
  const { isDark, colors, toggleTheme, resetTheme } = useTheme();
  const [unit, setUnit] = useState(DEFAULT_UNIT);

  useFocusEffect(
    useCallback(() => {
      getUnit().then(setUnit);
    }, [])
  );

  const changeUnit = async (next) => {
    setUnit(next);
    await saveUnit(next);
  };

  const handleReset = () => {
    Alert.alert('Скинути налаштування', 'Усі збережені дані буде видалено. Продовжити?', [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Скинути',
        style: 'destructive',
        onPress: async () => {
          await resetAll();
          await resetTheme();
          setUnit(DEFAULT_UNIT);
        },
      },
    ]);
  };

  const UnitButton = ({ value, label }) => {
    const active = unit === value;
    return (
      <TouchableOpacity
        onPress={() => changeUnit(value)}
        style={[
          styles.unitBtn,
          { borderColor: colors.primary, backgroundColor: active ? colors.primary : 'transparent' },
        ]}
      >
        <Text style={{ color: active ? '#fff' : colors.primary, fontWeight: '600' }}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.text }]}>{isDark ? '🌙 Темна тема' : '☀️ Світла тема'}</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.text }]}>🌡️ Температура</Text>
        <View style={{ flexDirection: 'row' }}>
          <UnitButton value="celsius" label="°C" />
          <UnitButton value="fahrenheit" label="°F" />
        </View>
      </View>

      <TouchableOpacity style={styles.reset} onPress={handleReset}>
        <Text style={styles.resetText}>Скинути налаштування</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 12,
  },
  label: { fontSize: 17 },
  unitBtn: { paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1.5, borderRadius: 8, marginLeft: 8 },
  reset: { marginTop: 24, backgroundColor: '#FF3B30', padding: 14, borderRadius: 12, alignItems: 'center' },
  resetText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
