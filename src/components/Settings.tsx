import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/styles/colors';

interface Props {
  onBack: () => void;
  hapticsEnabled: boolean;
  onToggleHaptics: () => void;
}

export default function Settings({ onBack, hapticsEnabled, onToggleHaptics }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={20} color={Colors.text} />
        </Pressable>
        <Text style={styles.title}>Settings</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.sectionLabel}>Preferences</Text>
        <View style={styles.card}>
          <Pressable style={styles.row} onPress={onToggleHaptics}>
            <View style={[styles.iconWrap, { backgroundColor: '#FECACA40' }]}>
              <Ionicons name="phone-portrait-outline" size={20} color="#9F1239" />
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Haptic Feedback</Text>
              <Text style={styles.rowSub}>Vibrations during interactions</Text>
            </View>
            <View style={[styles.toggle, hapticsEnabled && styles.toggleOn]}>
              <View style={[styles.toggleKnob, hapticsEnabled && styles.toggleKnobOn]} />
            </View>
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>About</Text>
        <View style={styles.card}>
          <Pressable style={[styles.row, styles.borderBottom]}>
            <View style={[styles.iconWrap, { backgroundColor: '#BAE6FD40' }]}>
              <Ionicons name="shield-outline" size={20} color="#0369A1" />
            </View>
            <Text style={styles.rowTitle}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </Pressable>
          <Pressable style={[styles.row, styles.borderBottom]}>
            <View style={[styles.iconWrap, { backgroundColor: '#E9D5FF40' }]}>
              <Ionicons name="information-circle-outline" size={20} color="#7C3AED" />
            </View>
            <Text style={styles.rowTitle}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </Pressable>
          <Pressable style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: '#FDE04740' }]}>
              <Ionicons name="heart-outline" size={20} color="#854D0E" />
            </View>
            <Text style={styles.rowTitle}>Rate Soulmate</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </Pressable>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoText}>M</Text>
        </View>
        <Text style={styles.footerTitle}>Soulmate</Text>
        <Text style={styles.footerVer}>Version 1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingTop: 48, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: Colors.stone[100] },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.stone[100], justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  title: { fontSize: 24, fontFamily: 'CormorantGaramond', color: Colors.text },
  scroll: { flex: 1 },
  content: { padding: 24, paddingBottom: 32 },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2, color: Colors.textMuted, marginBottom: 16, marginLeft: 8, textTransform: 'uppercase' },
  card: { backgroundColor: Colors.white, borderRadius: 24, borderWidth: 1, borderColor: Colors.stone[100], marginBottom: 32, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  rowSub: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  iconWrap: { width: 40, height: 40, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  toggle: { width: 48, height: 28, borderRadius: 14, backgroundColor: Colors.stone[200], padding: 2, justifyContent: 'center' },
  toggleOn: { backgroundColor: Colors.black },
  toggleKnob: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.white, alignSelf: 'flex-start' },
  toggleKnobOn: { alignSelf: 'flex-end' },
  borderBottom: { borderBottomWidth: 1, borderBottomColor: Colors.stone[50] },
  footer: { padding: 32, alignItems: 'center', paddingBottom: 48 },
  logoWrap: { width: 48, height: 48, borderRadius: 16, backgroundColor: Colors.stone[100], justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  logoText: { fontSize: 20, fontFamily: 'CormorantGaramond', fontWeight: '700', color: Colors.textMuted },
  footerTitle: { fontSize: 14, fontFamily: 'CormorantGaramond', color: Colors.text },
  footerVer: { fontSize: 10, color: Colors.textMuted, marginTop: 4, letterSpacing: 2 },
});
