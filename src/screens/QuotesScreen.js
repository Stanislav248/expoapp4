import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import quotes from '../data/quotes.json';

const randomIndex = (exclude) => {
  if (quotes.length < 2) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * quotes.length);
  } while (i === exclude);
  return i;
};

export default function QuotesScreen() {
  const { colors } = useTheme();
  const [index, setIndex] = useState(() => randomIndex(-1));
  const quote = quotes[index];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={styles.icon}>{quote.icon}</Text>
        <Text style={[styles.text, { color: colors.text }]}>«{quote.text}»</Text>
        <Text style={[styles.author, { color: colors.subText }]}>— {quote.author}</Text>
      </View>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => setIndex((prev) => randomIndex(prev))}
      >
        <Text style={styles.buttonText}>Нова цитата</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: { padding: 28, borderRadius: 20, borderWidth: 1, alignItems: 'center' },
  icon: { fontSize: 64, marginBottom: 16 },
  text: { fontSize: 20, lineHeight: 28, textAlign: 'center', fontStyle: 'italic' },
  author: { fontSize: 15, marginTop: 16 },
  button: { marginTop: 24, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
