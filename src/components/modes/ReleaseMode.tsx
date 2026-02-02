import React, { useRef } from 'react';
import { View, Text, StyleSheet, PanResponder, Animated } from 'react-native';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';
import { Colors } from '@/styles/colors';

interface Props {
  onComplete: () => void;
  hapticsEnabled: boolean;
}

export default function ReleaseMode({ onComplete, hapticsEnabled }: Props) {
  const y = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, g) => {
        if (g.dy < -50 && Math.abs(g.dy) % 8 < 2) triggerHaptic(5, hapticsEnabled);
        y.setValue(g.dy);
        // 根据 y 值计算旋转：向上滑动时旋转，最多 10 度
        const rotateValue = g.dy < 0 ? Math.max(0, Math.min(10, (-g.dy / 300) * 10)) : 0;
        rotate.setValue(rotateValue);
        // 根据 y 值计算缩放：向上滑动时缩小，最多到 0.5
        const scaleValue = g.dy < 0 ? Math.max(0.5, 1 + (g.dy / 300) * 0.5) : 1;
        scale.setValue(scaleValue);
      },
      onPanResponderRelease: (_, g) => {
        if (g.vy < -0.5 || g.dy < -250) {
          triggerHaptic(HapticPatterns.SNAP, hapticsEnabled);
          // 释放时随机旋转角度
          const randomRotate = Math.random() * 90 - 45;
          Animated.parallel([
            Animated.timing(y, { toValue: -1200, duration: 500, useNativeDriver: true }),
            Animated.timing(rotate, { toValue: randomRotate, duration: 500, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 0.2, duration: 500, useNativeDriver: true }),
          ]).start(() => onComplete());
        } else {
          Animated.parallel([
            Animated.spring(y, { toValue: 0, useNativeDriver: true, stiffness: 200, damping: 15 }),
            Animated.spring(rotate, { toValue: 0, useNativeDriver: true, stiffness: 200, damping: 15 }),
            Animated.spring(scale, { toValue: 1, useNativeDriver: true, stiffness: 200, damping: 15 }),
          ]).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      {/* 中轴虚线（用多个短段模拟，避免 RN 对 dashed 的警告） */}
      <View style={styles.stemContainer} pointerEvents="none">
        {Array.from({ length: 40 }).map((_, index) => (
          <View key={index} style={styles.stemSegment} />
        ))}
      </View>
      <View style={styles.target}>
        <View style={styles.targetLine} />
        <Text style={styles.targetLabel}>RELEASE</Text>
      </View>
      <Animated.View
        style={[
          styles.block,
          {
            transform: [
              { translateY: y },
              {
                rotate: rotate.interpolate({
                  inputRange: [-45, 0, 10, 45],
                  outputRange: ['-45deg', '0deg', '10deg', '45deg'],
                }),
              },
              { scale },
            ],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={styles.blockInner} />
      </Animated.View>
      <Text style={styles.hint}>DRAG DOWN, FLING UP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffbeb', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120 },
  stemContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    alignSelf: 'center',
    width: 1,
    justifyContent: 'space-between',
    paddingVertical: 24,
    opacity: 0.9,
  },
  stemSegment: {
    width: 1,
    height: 8,
    borderRadius: 1,
    backgroundColor: '#d4d4d4',
  },
  target: { position: 'absolute', top: 96, alignItems: 'center', opacity: 0.4 },
  targetLine: { width: 1, height: 96, backgroundColor: '#fcd34d' },
  targetLabel: { fontSize: 10, letterSpacing: 2, color: '#92400e', marginTop: 8 },
  block: { width: 128, height: 128, backgroundColor: '#1e293b', borderRadius: 12, borderBottomWidth: 4, borderBottomColor: '#0f172a', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  blockInner: { width: 32, height: 4, borderRadius: 2, backgroundColor: '#475569', opacity: 0.5 },
  hint: { position: 'absolute', bottom: 64, fontSize: 12, fontWeight: '500', letterSpacing: 2, color: Colors.textMuted },
});
