import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useMoodAnchor } from '@/context/MoodAnchorContext';
import Gallery from '@/components/Gallery';
import { Colors } from '@/styles/colors';
import TabHeader from '@/components/TabHeader';

export default function GalleryTab() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gallery, handleToggleTask, handleSelectEntry } = useMoodAnchor();

  const onSelectEntry = (entry: Parameters<typeof handleSelectEntry>[0]) => {
    handleSelectEntry(entry);
    router.push('/flow');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 80 }]}>
      <TabHeader />
      <Gallery entries={gallery} onToggleTask={handleToggleTask} onSelectEntry={onSelectEntry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background,
    
   },
});
