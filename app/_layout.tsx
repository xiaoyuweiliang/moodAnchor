import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { useEffect, useState } from 'react';
import { MoodAnchorProvider } from '@/context/MoodAnchorContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await Font.loadAsync({
          SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
          CormorantGaramond: require('../assets/fonts/node_modules_expogooglefonts_cormorantgaramond_500medium_cormorantgaramond_500medium.ttf'),
        });
      } finally {
        setFontsLoaded(true);
        await SplashScreen.hideAsync();
      }
    })();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <MoodAnchorProvider>
        <Stack screenOptions={{ headerShown: false, gestureEnabled: true }}>
          <Stack.Screen name="index" options={{ gestureEnabled: false }} />
          <Stack.Screen name="tabs" options={{ gestureEnabled: false }} />
          <Stack.Screen name="flow" options={{ presentation: 'fullScreenModal', gestureEnabled: true }} />
        </Stack>
      </MoodAnchorProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
