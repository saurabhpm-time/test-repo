import React from 'react';
import {KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AmbientBackground from './AmbientBackground';
import {COLORS, LAYOUT, SPACING} from '../utils/theme';

function ScreenWrapper({children, scrollable = true, contentContainerStyle}) {
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.staticContent, contentContainerStyle]}>{children}</View>
  );

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.safeArea}>
      <AmbientBackground />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}>
        <View style={styles.contentShell}>{content}</View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.secondary,
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    maxWidth: LAYOUT.maxContentWidth,
    padding: SPACING.lg,
  },
  staticContent: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
    maxWidth: LAYOUT.maxContentWidth,
    padding: SPACING.lg,
  },
  contentShell: {
    flex: 1,
  },
});

export default ScreenWrapper;
