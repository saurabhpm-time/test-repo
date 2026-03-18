import React, {useEffect, useState} from 'react';
import {ActivityIndicator, StatusBar, StyleSheet, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppNavigator from './src/navigation/AppNavigator';
import {getOnboardingComplete, setOnboardingComplete} from './src/utils/storage';
import {preloadSounds, releaseSounds} from './src/utils/soundEffects';
import {COLORS} from './src/utils/theme';

function App() {
  const [isReady, setIsReady] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    MaterialCommunityIcons.loadFont().catch(() => {
      // Native font registration is the primary path; this is a safe fallback.
    });
    preloadSounds();
    getOnboardingComplete()
      .then(value => {
        setHasCompletedOnboarding(value);
      })
      .finally(() => {
        setIsReady(true);
      });

    return () => {
      releaseSounds();
    };
  }, []);

  const handleFinishOnboarding = async () => {
    await setOnboardingComplete();
    setHasCompletedOnboarding(true);
  };

  if (!isReady) {
    return (
      <SafeAreaProvider>
        <View style={styles.loader}>
          <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />
          <ActivityIndicator color="#91EAF2" size="large" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />
        <AppNavigator
          hasCompletedOnboarding={hasCompletedOnboarding}
          onFinishOnboarding={handleFinishOnboarding}
        />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    alignItems: 'center',
    backgroundColor: COLORS.dark,
    flex: 1,
    justifyContent: 'center',
  },
});

export default App;
