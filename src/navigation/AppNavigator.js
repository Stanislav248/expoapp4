import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../context/ThemeContext';
import ForecastScreen from '../screens/ForecastScreen';
import CitySearchScreen from '../screens/CitySearchScreen';
import QuotesScreen from '../screens/QuotesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ emoji, focused }) => (
  <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>
);

export default function AppNavigator() {
  const { isDark, colors } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;

  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        initialRouteName="Forecast"
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subText,
        }}
      >
        <Tab.Screen
          name="Forecast"
          component={ForecastScreen}
          options={{ title: 'Прогноз', tabBarIcon: ({ focused }) => <TabIcon emoji="🌤️" focused={focused} /> }}
        />
        <Tab.Screen
          name="Cities"
          component={CitySearchScreen}
          options={{ title: 'Міста', tabBarIcon: ({ focused }) => <TabIcon emoji="🔍" focused={focused} /> }}
        />
        <Tab.Screen
          name="Quotes"
          component={QuotesScreen}
          options={{ title: 'Цитати', tabBarIcon: ({ focused }) => <TabIcon emoji="💬" focused={focused} /> }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Налаштування', tabBarIcon: ({ focused }) => <TabIcon emoji="⚙️" focused={focused} /> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
