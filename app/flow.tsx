import { useMoodAnchor } from '@/context/MoodAnchorContext';
import { AppView } from '@/types';
import Settings from '@/components/Settings';
import Reflection from '@/components/Reflection';
import Questionnaire from '@/components/Questionnaire';
import Result from '@/components/Result';
import GroundingMode from '@/components/modes/GroundingMode';
import SoftnessMode from '@/components/modes/SoftnessMode';
import ConnectionMode from '@/components/modes/ConnectionMode';
import ReleaseMode from '@/components/modes/ReleaseMode';
import CourageMode from '@/components/modes/CourageMode';
import { MoodType } from '@/types';
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/styles/colors';

export default function FlowScreen() {
  const {
    view,
    setView,
    selectedMood,
    questions,
    isStandaloneMode,
    hapticsEnabled,
    finalTasks,
    finalComfortMessage,
    viewingEntry,
    handleReflectionSubmit,
    handleQuestionnaireComplete,
    handleStandaloneClose,
    handleInteractionComplete,
    handleCloseResult,
    closeSettings,
    setHapticsEnabled,
  } = useMoodAnchor();
  const router = useRouter();

  const goBack = () => {
    setView(AppView.HOME);
    router.back();
  };

  if (view === AppView.SETTINGS) {
    return (
      <Settings
        onBack={() => {
          closeSettings();
          router.back();
        }}
        hapticsEnabled={hapticsEnabled}
        onToggleHaptics={() => setHapticsEnabled(!hapticsEnabled)}
      />
    );
  }

  if (view === AppView.REFLECTION && selectedMood) {
    return (
      <View style={styles.full}>
        <Pressable style={styles.closeBtn} onPress={goBack}>
          <Ionicons name="close" size={24} color={Colors.textLight} />
        </Pressable>
        <Reflection mood={selectedMood} onSubmit={handleReflectionSubmit} isGenerating={false} />
      </View>
    );
  }

  if (view === AppView.QUESTIONNAIRE && selectedMood) {
    const qs = questions.length > 0 ? questions : ['Are you here?', 'Can you breathe?', 'Is it safe?'];
    return (
      <View style={styles.full}>
        <Questionnaire mood={selectedMood} questions={qs} onComplete={handleQuestionnaireComplete} hapticsEnabled={hapticsEnabled} />
      </View>
    );
  }

  if (view === AppView.INTERACTION && selectedMood) {
    const onComplete = () => {
      handleInteractionComplete();
      if (isStandaloneMode) {
        router.back();
      }
    };
    const props = { onComplete, hapticsEnabled };
    let Interaction = null;
    switch (selectedMood.type) {
      case MoodType.GROUNDING:
        Interaction = <GroundingMode {...props} />;
        break;
      case MoodType.SOFTNESS:
        Interaction = <SoftnessMode {...props} />;
        break;
      case MoodType.CONNECTION:
        Interaction = <ConnectionMode {...props} />;
        break;
      case MoodType.RELEASE:
        Interaction = <ReleaseMode {...props} />;
        break;
      case MoodType.COURAGE:
        Interaction = <CourageMode {...props} />;
        break;
      default:
        Interaction = <GroundingMode {...props} />;
    }
    return (
      <View style={styles.full}>
        {isStandaloneMode && (
          <Pressable style={[styles.closeBtn, styles.closeRight]} onPress={() => { handleStandaloneClose(); router.back(); }}>
            <Ionicons name="close" size={24} color={Colors.textLight} />
          </Pressable>
        )}
        {Interaction}
      </View>
    );
  }

  if (view === AppView.LOADING && selectedMood) {
    return (
      <View style={[styles.full, styles.centered]}>
        <View style={[styles.orb, { backgroundColor: selectedMood.color }]} />
        <ActivityIndicator size="large" color={Colors.textLight} style={styles.loader} />
        <Text style={styles.loadingTitle}>Crystallizing insight...</Text>
        <Text style={styles.loadingSub}>Synthesizing your experience</Text>
      </View>
    );
  }

  if (view === AppView.RESULT && selectedMood) {
    return (
      <Result
        mood={selectedMood}
        tasks={finalTasks.length > 0 ? finalTasks : [{ id: 'd1', text: 'Breathe', completed: false }, { id: 'd2', text: 'Relax', completed: false }, { id: 'd3', text: 'Safe', completed: false }]}
        comfortMessage={finalComfortMessage || 'You are enough.'}
        onClose={() => {
          handleCloseResult();
          router.back();
        }}
        hapticsEnabled={hapticsEnabled}
        mode="new"
      />
    );
  }

  if (view === AppView.HISTORY && viewingEntry) {
    return (
      <Result
        mood={viewingEntry.mood}
        tasks={viewingEntry.tasks}
        comfortMessage={viewingEntry.comfortMessage || 'You are enough.'}
        onClose={() => {
          setView(AppView.HOME);
          router.back();
        }}
        hapticsEnabled={hapticsEnabled}
        date={viewingEntry.timestamp}
        mode="history"
      />
    );
  }

  return null;
}

const styles = StyleSheet.create({
  full: { flex: 1, backgroundColor: Colors.background },
  centered: { justifyContent: 'center', alignItems: 'center' },
  closeBtn: { position: 'absolute', top: 48, left: 24, zIndex: 50, padding: 8 },
  closeRight: { left: undefined, right: 24 },
  orb: { width: 128, height: 128, borderRadius: 64, opacity: 0.6 },
  loader: { position: 'absolute' },
  loadingTitle: { marginTop: 32, fontSize: 24, fontFamily: 'CormorantGaramond', color: Colors.text },
  loadingSub: { marginTop: 8, fontSize: 14, color: Colors.textMuted },
});
