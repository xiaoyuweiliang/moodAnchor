import React, { useState, useRef, useEffect, useMemo } from "react";
import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import { triggerHaptic, HapticPatterns } from "@/services/haptics";
import { Colors } from "@/styles/colors";

interface Props {
  onComplete: () => void;
  hapticsEnabled: boolean;
}

export default function GroundingMode({ onComplete, hapticsEnabled }: Props) {
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const particles = useMemo(() => {
    const { width, height } = Dimensions.get("window");
    const baseRadius = Math.min(width, height) * 0.4;
    return Array.from({ length: 60 }).map((_, i) => {
      const angle = (i / 60) * Math.PI * 2;
      const radius = baseRadius + Math.random() * baseRadius * 0.6;
      return {
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      };
    });
  }, []);

  // when progress fills up, notify parent once
  useEffect(() => {
    if (progress >= 100) {
      onComplete();
    }
  }, [progress, onComplete]);

  const startInteraction = () => {
    triggerHaptic(HapticPatterns.HEAVY, hapticsEnabled);
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (hapticsEnabled && prev < 100 && prev % 10 === 0)
          triggerHaptic(10, hapticsEnabled);
        if (prev >= 99) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 100;
        }
        return prev + 1;
      });
    }, 40);
  };

  const endInteraction = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const decay = setInterval(() => {
      setProgress((prev) => (prev <= 0 ? (clearInterval(decay), 0) : prev - 3));
    }, 10);
  };

  const shakeX = progress > 50 ? (Math.random() * (progress - 50)) / 8 : 0;
  const shakeY = progress > 50 ? (Math.random() * (progress - 50)) / 8 : 0;

  return (
    <Pressable
      style={[
        styles.container,
        {
          transform: [
            {
              translateX: shakeX,
            },
            {
              translateY: shakeY,
            },
          ],
        },
      ]}
      onPressIn={startInteraction}
      onPressOut={endInteraction}
    >
      {/* 中央「井」区域 */}
      <View style={styles.center}>
        <View
          style={[
            styles.well,
            { width: 80 + progress * 2, height: 80 + progress * 2 },
          ]}
        />
        {progress > 5 && (
          <View
            style={[
              styles.core,
              { width: progress * 1.5, height: progress * 1.5, opacity: 1 },
            ]}
          />
        )}
        {/* 外圈粒子，随进度向中心聚拢并稍微放大/变亮 */}
        {particles.map((p) => {
          const ratio = progress / 100;
          const baseX = p.x * (1 - ratio);
          const baseY = p.y * (1 - ratio);
          // 更大的弹跳：加大振幅 & 提高频率，并用 id 做相位偏移避免完全同步
          const pulse = 1 + 0.38 * Math.sin((progress / 3) + p.id * 0.6);
          const x = baseX * pulse;
          const y = baseY * pulse;
          const scale = 1 + ratio / 1.5 + 0.22 * Math.sin((progress / 2.8) + p.id * 0.8);
          const opacity = 0.4 + ratio / 2;

          return (
            <View
              key={p.id}
              style={[
                styles.particle,
                {
                  transform: [
                    { translateX: x },
                    { translateY: y },
                    { scale },
                  ],
                  opacity,
                },
              ]}
            />
          );
        })}
      </View>
      <View style={styles.footer}>
        <Text style={styles.hint}>HOLD TO CENTER</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e5e5e0",
    justifyContent: "center",
    alignItems: "center",
  },
  particle: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#57534e",
  },
  center: { justifyContent: "center", alignItems: "center" },
  well: {
    borderRadius: 999,
    backgroundColor: "#e5e5e0",
    position: "absolute",
    shadowColor: "#c8c8c4",
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  core: {
    borderRadius: 999,
    backgroundColor: Colors.stone[500],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  footer: { position: "absolute", bottom: 80, alignItems: "center" },
  hint: {
    fontSize: 12,
    fontWeight: "500",
    letterSpacing: 2,
    color: Colors.stone[500],
    marginBottom: 12,
  },
  progressTrack: {
    width: 96,
    height: 2,
    backgroundColor: Colors.stone[300],
    borderRadius: 1,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: Colors.stone[500] },
});
