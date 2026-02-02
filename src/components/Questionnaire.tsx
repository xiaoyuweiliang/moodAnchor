import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MoodConfig, MoodType } from '@/types';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';
import { Colors } from '@/styles/colors';

interface Props {
  mood: MoodConfig;
  questions: string[];
  onComplete: (answers: { question: string; answer: string }[]) => void;
  hapticsEnabled: boolean;
}

export default function Questionnaire({ mood, questions, onComplete, hapticsEnabled }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question: string; answer: string }[]>([]);
  const qs = questions.length > 0 ? questions : ['Are you here?', 'Can you breathe?', 'Is it safe?'];

  const handleAnswer = (answer: 'Yes' | 'No') => {
    triggerHaptic(HapticPatterns.HEAVY, hapticsEnabled);
    const newAnswers = [...answers, { question: qs[currentIndex], answer }];
    setAnswers(newAnswers);
    if (currentIndex < qs.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progress = ((currentIndex + 1) / qs.length) * 100;

  return (
    <View style={styles.container}>
      <View style={[styles.progressBar, { width: `${progress}%`, backgroundColor: mood.textColor }]} />
      <View style={styles.content}>
        <Text style={styles.question}>{qs[currentIndex]}</Text>
        <View style={styles.buttons}>
          <Pressable style={styles.yesNoBtn} onPress={() => handleAnswer('No')}>
            <Text style={styles.yesNoText}>NO</Text>
          </Pressable>
          <Pressable style={styles.yesNoBtn} onPress={() => handleAnswer('Yes')}>
            <Text style={styles.yesNoText}>YES</Text>
          </Pressable>
        </View>
        <Text style={styles.hint}>Tap to answer</Text>
      </View>
      <Text style={styles.pagination}>
        {currentIndex + 1} / {qs.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  progressBar: { height: 4, backgroundColor: Colors.stone[200] },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  question: { fontSize: 28, fontFamily: 'CormorantGaramond', color: Colors.text, textAlign: 'center', marginBottom: 32 },
  buttons: { width: '100%', maxWidth: 320, gap: 16 },
  yesNoBtn: { height: 96, borderRadius: 12, backgroundColor: Colors.stone[200], justifyContent: 'center', alignItems: 'center' },
  yesNoText: { fontSize: 24, fontFamily: 'CormorantGaramond', letterSpacing: 4, color: Colors.stone[600] },
  hint: { fontSize: 10, letterSpacing: 2, color: Colors.textMuted, marginTop: 24, textTransform: 'uppercase' },
  pagination: { position: 'absolute', bottom: 48, alignSelf: 'center', fontSize: 12, fontWeight: '700', letterSpacing: 2, color: Colors.textMuted },
});
