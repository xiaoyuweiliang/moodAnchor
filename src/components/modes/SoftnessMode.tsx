import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, PanResponder } from 'react-native';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';
import { Colors } from '@/styles/colors';

interface Props {
  onComplete: () => void;
  hapticsEnabled: boolean;
}

export default function SoftnessMode({ onComplete, hapticsEnabled }: Props) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {},
      onPanResponderMove: () => {
        progressRef.current = Math.min(300, progressRef.current + 1);
        setProgress(progressRef.current);
        if (progressRef.current % 30 === 0 && progressRef.current > 0) triggerHaptic(HapticPatterns.TEXTURE, hapticsEnabled);
        if (progressRef.current >= 300) onComplete();
      },
      onPanResponderRelease: () => {},
    })
  ).current;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <View style={styles.reveal}>
        <Text style={styles.breathe}>Breathe</Text>
      </View>
      <Text style={styles.hint}>STROKE TO REVEAL</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fce7f3' },
  reveal: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fbcfe8' },
  breathe: { fontSize: 56, fontFamily: 'CormorantGaramond', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' },
  hint: { position: 'absolute', bottom: 80, alignSelf: 'center', fontSize: 12, fontWeight: '500', letterSpacing: 2, color: Colors.textMuted },
});
