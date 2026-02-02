import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';
import { Colors } from '@/styles/colors';

interface Props {
  onComplete: () => void;
  hapticsEnabled: boolean;
}

export default function ConnectionMode({ onComplete, hapticsEnabled }: Props) {
  const [progress, setProgress] = useState(0);
  const [touchCount, setTouchCount] = useState(0);

  useEffect(() => {
    if (touchCount >= 2) {
      triggerHaptic(HapticPatterns.HEARTBEAT, hapticsEnabled);
      const id = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(id);
            onComplete();
            return 100;
          }
          if (prev % 15 === 0) triggerHaptic(HapticPatterns.HEARTBEAT, hapticsEnabled);
          return prev + 1;
        });
      }, 30);
      return () => clearInterval(id);
    } else {
      setProgress(0);
    }
  }, [touchCount, hapticsEnabled, onComplete]);

  return (
    <Pressable
      style={styles.container}
      onTouchStart={(e) => setTouchCount(e.nativeEvent.touches.length)}
      onTouchEnd={(e) => setTouchCount(e.nativeEvent.touches.length)}
      onTouchMove={(e) => setTouchCount(e.nativeEvent.touches.length)}
    >
      <View style={styles.grid} />
      <View style={styles.leftNode}>
        <View style={[styles.node, touchCount > 0 && styles.nodeActive]} />
        <View style={styles.nodeCore} />
      </View>
      <View style={styles.rightNode}>
        <View style={[styles.node, touchCount > 1 && styles.nodeActive]} />
        <View style={styles.nodeCore} />
      </View>
      {progress > 0 && <View style={[styles.beam, { height: 4 + progress / 20 }]} />}
      <Text style={styles.hint}>TOUCH BOTH SIDES</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  grid: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'transparent', opacity: 0.3 },
  leftNode: { position: 'absolute', left: 40, top: '50%', marginTop: -48, width: 96, height: 96, borderRadius: 48, borderWidth: 1, borderColor: '#e0f2fe', backgroundColor: '#f0f9ff', justifyContent: 'center', alignItems: 'center' },
  rightNode: { position: 'absolute', right: 40, top: '50%', marginTop: -48, width: 96, height: 96, borderRadius: 48, borderWidth: 1, borderColor: '#e0f2fe', backgroundColor: '#f0f9ff', justifyContent: 'center', alignItems: 'center' },
  node: { position: 'absolute', width: 96, height: 96, borderRadius: 48 },
  nodeActive: { borderWidth: 2, borderColor: '#38bdf8' },
  nodeCore: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#0ea5e9' },
  beam: { position: 'absolute', left: 70, right: 70, top: '50%', marginTop: -2, backgroundColor: '#0ea5e9', borderRadius: 2 },
  hint: { position: 'absolute', bottom: 80, alignSelf: 'center', fontSize: 12, fontWeight: '500', letterSpacing: 2, color: Colors.textMuted },
});
