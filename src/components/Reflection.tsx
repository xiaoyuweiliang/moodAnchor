import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MoodConfig } from '@/types';
import { MOOD_SCENARIOS } from '@/constants';
import { Colors } from '@/styles/colors';

interface Props {
  mood: MoodConfig;
  onSubmit: (input: string) => void;
  isGenerating: boolean;
}

export default function Reflection({ mood, onSubmit }: Props) {
  const [isCustomInput, setIsCustomInput] = useState(false);
  const [inputText, setInputText] = useState('');
  const scenarios = MOOD_SCENARIOS[mood.type] || [];

  const handleScenarioSelect = (text: string) => onSubmit(text);
  const handleCustomSubmit = () => {
    if (inputText.trim()) onSubmit(inputText);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.moodLabel, { color: mood.textColor }]}>{mood.label}</Text>
        <Text style={styles.title}>What brings you here?</Text>
      </View>
      {!isCustomInput ? (
        <View style={styles.chips}>
          {scenarios.map((text, idx) => (
            <Pressable key={idx} style={styles.chip} onPress={() => handleScenarioSelect(text)}>
              <Text style={styles.chipText}>{text}</Text>
            </Pressable>
          ))}
          <Pressable style={styles.chipDashed} onPress={() => setIsCustomInput(true)}>
            <Ionicons name="create-outline" size={18} color={Colors.textMuted} />
            <Text style={styles.chipDashedText}>Something else...</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.custom}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="I'm feeling..."
            placeholderTextColor={Colors.textMuted}
            multiline
            autoFocus
          />
          <View style={styles.customActions}>
            <Pressable style={styles.keyboardBtn} onPress={() => setIsCustomInput(false)}>
              <Ionicons name="keypad-outline" size={24} color={Colors.textMuted} />
            </Pressable>
            <Pressable style={[styles.submitBtn, !inputText.trim() && styles.submitDisabled]} onPress={handleCustomSubmit} disabled={!inputText.trim()}>
              <Ionicons name="arrow-forward" size={24} color={Colors.white} />
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 80, maxWidth: 400, alignSelf: 'center', width: '100%' },
  header: { marginBottom: 32 },
  moodLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
  title: { fontSize: 36, fontFamily: 'CormorantGaramond', color: Colors.text, lineHeight: 42 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  chip: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, backgroundColor: Colors.white, borderWidth: 1, borderColor: 'rgba(28,25,23,0.05)' },
  chipText: { fontSize: 18, fontWeight: '500', color: Colors.textLight },
  chipDashed: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.textMuted },
  chipDashedText: { fontSize: 18, color: Colors.textMuted },
  custom: { flex: 1 },
  input: { flex: 1, fontSize: 24, lineHeight: 32, color: Colors.text, paddingVertical: 16, textAlignVertical: 'top' },
  customActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  keyboardBtn: { padding: 12 },
  submitBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.black, justifyContent: 'center', alignItems: 'center' },
  submitDisabled: { opacity: 0.3 },
});
