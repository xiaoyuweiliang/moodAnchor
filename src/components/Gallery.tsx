import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GalleryEntry, MoodType } from '@/types';
import { Colors } from '@/styles/colors';

const AFFIRMATIONS = [
  'You are prioritizing yourself.',
  'Small steps move mountains.',
  'This moment matters.',
  'Gentleness is strength.',
  'You are doing enough.',
];

function getMoodColor(type: MoodType): string {
  switch (type) {
    case MoodType.GROUNDING: return '#D4D4D8';
    case MoodType.SOFTNESS: return '#FECACA';
    case MoodType.CONNECTION: return '#BAE6FD';
    case MoodType.RELEASE: return '#FED7AA';
    case MoodType.COURAGE: return '#FDE047';
    default: return '#E5E7EB';
  }
}

function getMoodIcon(type: MoodType): keyof typeof Ionicons.glyphMap {
  switch (type) {
    case MoodType.GROUNDING: return 'earth';
    case MoodType.SOFTNESS: return 'flower';
    case MoodType.CONNECTION: return 'heart';
    case MoodType.RELEASE: return 'leaf';
    case MoodType.COURAGE: return 'sunny';
    default: return 'sparkles';
  }
}

function isToday(ts: number) {
  const d = new Date(ts);
  const t = new Date();
  return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() === t.getFullYear();
}

interface Props {
  entries: GalleryEntry[];
  onToggleTask: (entryId: string, taskId: string) => void;
  onSelectEntry: (entry: GalleryEntry) => void;
}

export default function Gallery({ entries, onToggleTask, onSelectEntry }: Props) {
  const [affirmation, setAffirmation] = useState<string | null>(null);
  const totalAnchors = entries.length;
  const moodCounts = entries.reduce((acc, e) => {
    acc[e.mood.type] = (acc[e.mood.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const sortedEntries = [...entries].reverse();
  const latestEntry = sortedEntries[0];
  const isLatestToday = latestEntry && isToday(latestEntry.timestamp);

  const handleTaskPress = (e: any, entryId: string, taskId: string, completed: boolean) => {
    if (!completed) {
      setAffirmation(AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
      setTimeout(() => setAffirmation(null), 3000);
    }
    onToggleTask(entryId, taskId);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {affirmation && (
        <View style={styles.toast}>
          <Ionicons name="sparkles" size={18} color="#FDE047" />
          <Text style={styles.toastText}>{affirmation}</Text>
        </View>
      )}
      <Text style={styles.title}>Mindful Journey</Text>
      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Anchors</Text>
          <Text style={styles.statValue}>{totalAnchors}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Spectrum</Text>
          <View style={styles.bars}>
            {[MoodType.GROUNDING, MoodType.SOFTNESS, MoodType.CONNECTION, MoodType.RELEASE, MoodType.COURAGE].map((type) => {
              const count = moodCounts[type] || 0;
              const pct = totalAnchors > 0 ? Math.max(0.1, count / totalAnchors) : 0.1;
              const barHeight = Math.max(4, 48 * pct);
              return <View key={type} style={[styles.bar, { height: barHeight, backgroundColor: getMoodColor(type) }]} />;
            })}
          </View>
        </View>
      </View>

      {isLatestToday && latestEntry && (
        <View style={styles.activeSection}>
          <View style={styles.activeHeader}>
            <View style={styles.activeBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.activeLabel}>Active Session</Text>
            </View>
          </View>
          <Pressable style={styles.activeCard} onPress={() => onSelectEntry(latestEntry)}>
            <Text style={styles.activeDate}>{new Date(latestEntry.timestamp).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</Text>
            <Text style={styles.activeMood}>{latestEntry.mood.label}</Text>
            {latestEntry.comfortMessage ? (
              <Text style={styles.activeComfort}>"{latestEntry.comfortMessage}"</Text>
            ) : (
              <Text style={styles.activePlaceholder}>Tiny acts of kindness for yourself.</Text>
            )}
            {latestEntry.tasks.map((task) => (
              <Pressable
                key={task.id}
                style={[styles.taskRow, task.completed && styles.taskRowDone]}
                onPress={(e) => handleTaskPress(e, latestEntry.id, task.id, task.completed)}
              >
                <View style={[styles.taskCheck, task.completed && styles.taskCheckDone]}>
                  {task.completed && <Ionicons name="checkmark" size={12} color={Colors.white} />}
                </View>
                <Text style={[styles.taskText, task.completed && styles.taskTextDone]}>{task.text}</Text>
              </Pressable>
            ))}
            {latestEntry.userInput ? <Text style={styles.activeUserInput}>"{latestEntry.userInput}"</Text> : null}
          </Pressable>
        </View>
      )}

      <Text style={styles.archiveLabel}>Past Records</Text>
      {entries.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No records yet</Text>
        </View>
      ) : (
        sortedEntries.map((entry, index) => {
          if (index === 0 && isLatestToday) return null;
          const completedCount = entry.tasks.filter((t) => t.completed).length;
          const totalCount = entry.tasks.length;
          return (
            <Pressable key={entry.id} style={styles.entryCard} onPress={() => onSelectEntry(entry)}>
              <View style={styles.entryHeader}>
                <View style={[styles.entryIconWrap, { backgroundColor: getMoodColor(entry.mood.type) + '30' }]}>
                  <Ionicons name={getMoodIcon(entry.mood.type)} size={14} color={entry.mood.textColor} />
                </View>
                <Text style={styles.entryMood}>{entry.mood.label}</Text>
                <Text style={styles.entryDate}>{new Date(entry.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.textMuted} />
              </View>
              {entry.comfortMessage && <Text style={styles.entryComfort}>"{entry.comfortMessage}"</Text>}
              {entry.userInput && !entry.comfortMessage && <Text style={styles.entryUserInput}>"{entry.userInput}"</Text>}
              <View style={styles.entryProgress}>
                {entry.tasks.map((t, i) => (
                  <View key={i} style={[styles.progressDot, t.completed && styles.progressDotDone]} />
                ))}
                <Text style={styles.progressText}>{completedCount}/{totalCount}</Text>
              </View>
            </Pressable>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  toast: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.black, paddingHorizontal: 24, paddingVertical: 16, borderRadius: 999, marginBottom: 24, alignSelf: 'center' },
  toastText: { fontSize: 18, fontFamily: 'CormorantGaramond', color: Colors.white },
  title: { fontSize: 36, fontFamily: 'CormorantGaramond', color: Colors.text, marginBottom: 24 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: Colors.white, padding: 20, borderRadius: 16, borderWidth: 1, borderColor: Colors.stone[100], minHeight: 128 },
  statLabel: { fontSize: 12, letterSpacing: 2, color: Colors.textMuted, marginBottom: 8, textTransform: 'uppercase' },
  statValue: { fontSize: 40, fontFamily: 'CormorantGaramond', color: Colors.text },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 48, marginTop: 8 },
  bar: { flex: 1, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  activeSection: { marginBottom: 24 },
  activeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  activeBadge: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#22C55E' },
  activeLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 2, color: Colors.textLight, textTransform: 'uppercase' },
  activeCard: { backgroundColor: Colors.black, borderRadius: 16, padding: 24 },
  activeDate: { fontSize: 12, fontFamily: 'SpaceMono', color: 'rgba(255,255,255,0.3)', marginBottom: 8 },
  activeMood: { fontSize: 20, fontFamily: 'CormorantGaramond', color: Colors.white, marginBottom: 8 },
  activeComfort: { fontSize: 18, fontFamily: 'CormorantGaramond', color: 'rgba(255,255,255,0.8)', marginBottom: 24, paddingLeft: 12, borderLeftWidth: 2, borderLeftColor: 'rgba(255,255,255,0.2)' },
  activePlaceholder: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 24 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 8 },
  taskRowDone: { backgroundColor: 'rgba(34,197,94,0.2)' },
  taskCheck: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  taskCheckDone: { backgroundColor: '#22C55E', borderColor: '#22C55E' },
  taskText: { fontSize: 14, color: Colors.white, flex: 1 },
  taskTextDone: { color: 'rgba(255,255,255,0.5)', textDecorationLine: 'line-through' },
  activeUserInput: { fontSize: 10, fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', marginTop: 16, textAlign: 'right' },
  archiveLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 2, color: Colors.textMuted, marginBottom: 16, textTransform: 'uppercase' },
  empty: { height: 160, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(28,25,23,0.05)', borderRadius: 16 },
  emptyText: { fontSize: 12, color: Colors.textMuted, textTransform: 'uppercase' },
  entryCard: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.stone[100] },
  entryHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  entryIconWrap: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  entryMood: { flex: 1, fontSize: 14, fontFamily: 'CormorantGaramond', color: Colors.text },
  entryDate: { fontSize: 10, fontFamily: 'SpaceMono', color: Colors.textMuted },
  entryComfort: { fontSize: 14, fontFamily: 'CormorantGaramond', fontStyle: 'italic', color: Colors.textLight, marginTop: 8 },
  entryUserInput: { fontSize: 12, fontStyle: 'italic', color: Colors.textMuted, marginTop: 8, paddingLeft: 8, borderLeftWidth: 2, borderLeftColor: Colors.stone[200] },
  entryProgress: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  progressDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(28,25,23,0.1)' },
  progressDotDone: { backgroundColor: '#4ADE80' },
  progressText: { fontSize: 10, fontFamily: 'SpaceMono', color: Colors.textMuted },
});
