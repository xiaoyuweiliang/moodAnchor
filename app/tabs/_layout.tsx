import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/styles/colors';
import CustomTabBar from '@/components/CustomTabBar';

const TAB_HEIGHT = 56;

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        <Tabs.Screen
          name="anchor/index"
          options={{
            title: 'Anchor',
          }}
        />
        <Tabs.Screen
          name="tools/index"
          options={{
            title: 'Tools',
          }}
        />
        <Tabs.Screen
          name="gallery/index"
          options={{
            title: 'Gallery',
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: Colors.background } });
