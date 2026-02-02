import * as Haptics from 'expo-haptics';

export const triggerHaptic = async (pattern: number | number[], enabled: boolean) => {
  if (!enabled) return;
  try {
    if (typeof pattern === 'number') {
      if (pattern > 50) await Haptics.heavyImpactAsync();
      else if (pattern > 15) await Haptics.mediumImpactAsync();
      else await Haptics.lightImpactAsync();
    } else {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  } catch (_) {}
};

export const HapticPatterns = {
  HEAVY: 200,
  HUM: [10, 10, 10, 10, 10, 10, 10],
  TEXTURE: 5,
  HEARTBEAT: [50, 100, 50, 100],
  SNAP: 50,
  CLICK: 15,
  SUCCESS: [50, 50, 100],
};
