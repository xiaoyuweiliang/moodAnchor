import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withSpring, withDelay, Easing, SharedValue } from 'react-native-reanimated';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Props {
  onComplete: () => void;
  hapticsEnabled: boolean;
}

interface Shard {
  id: number;
  row: number;
  col: number;
  xDir: number;
  yDir: number;
  rotate: number;
}

interface ShardComponentProps {
  shard: Shard;
  anim: {
    x: SharedValue<number>;
    y: SharedValue<number>;
    rotate: SharedValue<number>;
    opacity: SharedValue<number>;
  };
}

function ShardComponent({ shard, anim }: ShardComponentProps) {
  const shardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: anim.x.value },
      { translateY: anim.y.value },
      { rotate: `${anim.rotate.value}deg` },
    ],
    opacity: anim.opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.shard,
        {
          left: `${shard.col * 25}%`,
          top: `${shard.row * 25}%`,
          width: '25%',
          height: '25%',
        },
        shardStyle,
      ]}
    />
  );
}

export default function CourageMode({ onComplete, hapticsEnabled }: Props) {
  const [taps, setTaps] = useState(0);
  const [shattered, setShattered] = useState(false);
  
  const gridSize = 4;
  const shards = useRef<Shard[]>(
    Array.from({ length: gridSize * gridSize }).map((_, i) => {
      const row = Math.floor(i / gridSize);
      const col = i % gridSize;
      return {
        id: i,
        row,
        col,
        xDir: (col - 1.5) * 200 + (Math.random() * 100 - 50),
        yDir: (row - 1.5) * 200 + (Math.random() * 200 + 300),
        rotate: Math.random() * 90 - 45,
      };
    })
  ).current;

  // Animation values for reveal content
  const revealScale = useSharedValue(0.8);
  const revealOpacity = useSharedValue(0);
  
  // Animation value for overlay fade out
  const overlayOpacity = useSharedValue(1);
  
  // Animation values for shards
  const shardAnimations = useRef(
    shards.map(() => ({
      x: useSharedValue(0),
      y: useSharedValue(0),
      rotate: useSharedValue(0),
      opacity: useSharedValue(1),
    }))
  ).current;

  useEffect(() => {
    if (shattered) {
      // Fade out overlay
      overlayOpacity.value = withTiming(0, { duration: 200 });
      
      // Animate reveal content
      revealScale.value = withSpring(1, { damping: 12 });
      revealOpacity.value = withDelay(200, withTiming(1, { duration: 300 }));
      
      // Animate shards flying out
      shardAnimations.forEach((anim, i) => {
        const shard = shards[i];
        anim.x.value = withTiming(shard.xDir, { duration: 1200, easing: Easing.in(Easing.ease) });
        anim.y.value = withTiming(shard.yDir + 300, { duration: 1200, easing: Easing.in(Easing.ease) });
        anim.rotate.value = withTiming(shard.rotate, { duration: 1200, easing: Easing.in(Easing.ease) });
        anim.opacity.value = withTiming(0, { duration: 1200, easing: Easing.in(Easing.ease) });
      });
    }
  }, [shattered]);

  const handleTap = () => {
    if (taps >= 5) return;
    triggerHaptic(HapticPatterns.CLICK, hapticsEnabled);
    const next = taps + 1;
    setTaps(next);
    if (next >= 5) {
      triggerHaptic(HapticPatterns.SNAP, hapticsEnabled);
      setShattered(true);
      setTimeout(onComplete, 1200);
    }
  };

  const revealAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: revealScale.value }],
    opacity: revealOpacity.value,
  }));

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  // SVG paths for cracks (from center outward)
  const crackPaths = [
    taps > 0 ? 'M50 50 L35 35 M50 50 L65 30' : '',
    taps > 1 ? 'M50 50 L20 50 M50 50 L80 55' : '',
    taps > 2 ? 'M50 50 L50 25 M50 50 L40 75' : '',
    taps > 3 ? 'M50 50 L70 70 M50 50 L15 15' : '',
  ].filter(Boolean).join(' ');

  return (
    <Pressable style={styles.container} onPress={handleTap}>
      {/* Background gradient - Warm Sunrise */}
      <LinearGradient
        colors={['#fef3c7', '#e0f2fe']}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradient}
      >
        {/* Revealed content - only visible after shatter */}
        <Animated.View style={[styles.revealContent, revealAnimatedStyle]}>
          <Text style={styles.title}>Courage</Text>
          <View style={styles.bar} />
        </Animated.View>
      </LinearGradient>

      {/* Glass Overlay */}
      {!shattered && (
        <Animated.View style={[styles.overlay, overlayAnimatedStyle]}>
          {/* Cracks - SVG */}
          <View style={styles.cracksContainer}>
            <Svg
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT}
              viewBox="0 0 100 100"
              style={styles.cracksSvg}
            >
              {crackPaths && (
                <Path
                  d={crackPaths}
                  stroke="#94a3b8"
                  strokeWidth={0.2}
                  fill="none"
                />
              )}
            </Svg>
          </View>
          
          {/* Hint text */}
          <View style={styles.hintContainer}>
            <Text style={styles.hint}>TAP TO BREAK ({5 - taps})</Text>
          </View>
        </Animated.View>
      )}

      {/* Shattered Shards */}
      {shattered && (
        <View style={styles.shardsContainer} pointerEvents="none">
          {shards.map((shard, i) => (
            <ShardComponent key={shard.id} shard={shard} anim={shardAnimations[i]} />
          ))}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    overflow: 'hidden',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  revealContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontFamily: 'CormorantGaramond',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
    letterSpacing: 1,
  },
  bar: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fb923c',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  cracksContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cracksSvg: {
    position: 'absolute',
  },
  hintContainer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hint: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 3.2,
    color: '#94a3b8',
  },
  shardsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  shard: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // Clip path simulation - using a skewed rectangle
    transform: [{ skewX: '5deg' }, { skewY: '5deg' }],
  },
});
