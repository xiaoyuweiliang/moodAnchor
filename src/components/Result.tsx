import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MoodConfig, Task } from '@/types';
import { triggerHaptic, HapticPatterns } from '@/services/haptics';
import { Colors } from '@/styles/colors';

interface Props {
  mood: MoodConfig;
  tasks: Task[];
  comfortMessage: string;
  onClose: () => void;
  hapticsEnabled: boolean;
  date?: number;
  mode?: 'new' | 'history';
}

export default function Result({ mood, tasks, comfortMessage, onClose, hapticsEnabled, date, mode = 'new' }: Props) {
  useEffect(() => {
    if (mode === 'new') triggerHaptic(HapticPatterns.SUCCESS, hapticsEnabled);
  }, []);

  const displayDate = date ? new Date(date) : new Date();

  return (
    <View style={styles.container}>
      <View style={[styles.glow, { backgroundColor: mood.color }]} />
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={[styles.badge, { color: mood.textColor }]}>{mode === 'history' ? 'Record' : 'Prescription'}</Text>
          <Text style={styles.dateText}>{displayDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</Text>
        </View>
        <View style={styles.comfortWrap}>
          <View style={[styles.comfortBar, { backgroundColor: mood.textColor }]} />
          <Text style={styles.comfort}>"{comfortMessage}"</Text>
        </View>
        <View style={styles.tasks}>
          {tasks.map((task, idx) => (
            <View key={task.id} style={styles.taskRow}>
              <Text style={styles.taskNum}>0{idx + 1}</Text>
              <View style={styles.taskLine} />
              <Text style={[styles.taskText, task.completed && mode === 'history' && styles.taskDone]}>{task.text}</Text>
            </View>
          ))}
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.footerLabel}>Soulmate</Text>
          <View style={[styles.footerBar, { backgroundColor: mood.textColor }]} />
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.actionBtn} onPress={onClose}>
          <View style={styles.actionIconWrap}>
            <Ionicons name="share-outline" size={20} color={Colors.textLight} />
          </View>
          <Text style={styles.actionLabel}>Share</Text>
        </Pressable>
        <Pressable style={styles.actionBtn} onPress={onClose}>
          <View style={styles.actionIconWrap}>
            <Ionicons name="download-outline" size={20} color={Colors.textLight} />
          </View>
          <Text style={styles.actionLabel}>Save</Text>
        </Pressable>
        <Pressable style={[styles.actionBtn, styles.actionPrimary]} onPress={onClose}>
          <View style={[styles.actionIconWrap, mode === 'new' ? styles.actionPrimaryIcon : null]}>
            <Ionicons name={mode === 'new' ? 'checkmark' : 'arrow-back'} size={24} color={mode === 'new' ? Colors.white : Colors.text} />
          </View>
          <Text style={styles.actionLabel}>{mode === 'new' ? 'Done' : 'Back'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(250,250,249,0.95)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  glow: { position: 'absolute', width: 300, height: 300, borderRadius: 150, opacity: 0.3 },
  card: { width: '100%', maxWidth: 400, backgroundColor: Colors.white, borderRadius: 32, padding: 40, borderWidth: 1, borderColor: Colors.stone[100], marginBottom: 32 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  badge: { fontSize: 12, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6 },
  dateText: { fontSize: 10, fontFamily: 'SpaceMono', color: Colors.textMuted },
  comfortWrap: { marginBottom: 32, paddingLeft: 16 },
  comfortBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, borderRadius: 2, opacity: 0.3 },
  comfort: { fontSize: 20, fontFamily: 'CormorantGaramond', color: Colors.text, lineHeight: 28, fontStyle: 'italic' },
  tasks: { gap: 24 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  taskNum: { fontSize: 10, fontFamily: 'SpaceMono', color: Colors.text },
  taskLine: { width: 24, height: 1, backgroundColor: Colors.text },
  taskText: { fontSize: 18, fontWeight: '500', color: Colors.textLight, flex: 1 },
  taskDone: { color: Colors.textMuted, textDecorationLine: 'line-through' },
  cardFooter: { marginTop: 32, paddingTop: 24, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
  footerLabel: { fontSize: 10, letterSpacing: 2, color: Colors.textMuted, textTransform: 'uppercase', marginBottom: 4 },
  footerBar: { height: 4, width: 40, borderRadius: 2, opacity: 0.5 },
  actions: { flexDirection: 'row', gap: 16 },
  actionBtn: { alignItems: 'center', gap: 8 },
  actionIconWrap: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.white, borderWidth: 1, borderColor: 'rgba(28,25,23,0.1)', justifyContent: 'center', alignItems: 'center' },
  actionPrimaryIcon: { backgroundColor: Colors.black, borderColor: 'transparent' },
  actionPrimary: {},
  actionLabel: { fontSize: 10, fontWeight: '600', letterSpacing: 2, color: Colors.textLight, textTransform: 'uppercase' },
});
