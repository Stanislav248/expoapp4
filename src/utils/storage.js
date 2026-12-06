import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  city: 'selectedCity',
  theme: 'appTheme',
  unit: 'temperatureUnit',
};

export const DEFAULT_CITY = { name: 'Київ', lat: 50.45, lon: 30.52 };
export const DEFAULT_UNIT = 'celsius';

export async function getSelectedCity() {
  try {
    const raw = await AsyncStorage.getItem(KEYS.city);
    return raw ? JSON.parse(raw) : DEFAULT_CITY;
  } catch (e) {
    return DEFAULT_CITY;
  }
}

export async function saveSelectedCity(city) {
  await AsyncStorage.setItem(KEYS.city, JSON.stringify(city));
}

export async function getUnit() {
  try {
    const unit = await AsyncStorage.getItem(KEYS.unit);
    return unit === 'fahrenheit' ? 'fahrenheit' : DEFAULT_UNIT;
  } catch (e) {
    return DEFAULT_UNIT;
  }
}

export async function saveUnit(unit) {
  await AsyncStorage.setItem(KEYS.unit, unit);
}

export async function resetAll() {
  await AsyncStorage.multiRemove([KEYS.city, KEYS.theme, KEYS.unit]);
}
