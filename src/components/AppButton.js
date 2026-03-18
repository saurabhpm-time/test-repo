import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {COLORS, RADIUS, SHADOW, SPACING} from '../utils/theme';

function AppButton({
  label,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
  style,
}) {
  const isSecondary = variant === 'secondary';

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        isSecondary ? styles.secondaryButton : styles.primaryButton,
        style,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressedButton,
      ]}>
      {!isSecondary && <View style={styles.gloss} />}
      <View style={styles.content}>
        {icon}
        <Text
          style={[
            styles.label,
            isSecondary ? styles.secondaryLabel : styles.primaryLabel,
          ]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: RADIUS.pill,
    justifyContent: 'center',
    minHeight: 52,
    overflow: 'hidden',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    position: 'relative',
    ...SHADOW,
  },
  gloss: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: RADIUS.pill,
    height: 30,
    left: 14,
    position: 'absolute',
    right: 14,
    top: 6,
  },
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.xs,
    justifyContent: 'center',
    zIndex: 1,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderColor: COLORS.border,
    borderWidth: 1,
  },
  disabledButton: {
    opacity: 0.55,
  },
  pressedButton: {
    opacity: 0.94,
    transform: [{scale: 0.98}],
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
  primaryLabel: {
    color: COLORS.white,
  },
  secondaryLabel: {
    color: COLORS.textPrimary,
  },
});

export default AppButton;
