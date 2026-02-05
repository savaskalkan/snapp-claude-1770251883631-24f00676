import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  StatusBar,
} from 'react-native';
import { AppTheme } from '../theme/AppTheme';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';

type ResetPageParams = {
  currentCount: number;
  onReset: () => void;
};

interface ResetPageProps {
  route: RouteProp<{ Reset: ResetPageParams }, 'Reset'>;
  navigation: NavigationProp<any>;
}

export default function ResetPage({ route, navigation }: ResetPageProps) {
  const { currentCount = 0, onReset } = route.params || {};

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const iconRotateAnim = useRef(new Animated.Value(0)).current;
  const confirmScale = useRef(new Animated.Value(1)).current;
  const cancelScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.spring(fadeAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    // Icon rotation animation
    Animated.loop(
      Animated.timing(iconRotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const handleConfirmReset = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(confirmScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(confirmScale, {
        toValue: 1,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    // Call the reset callback
    if (onReset) {
      onReset();
    }

    // Navigate back
    setTimeout(() => {
      navigation.goBack();
    }, 300);
  };

  const handleCancel = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(cancelScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(cancelScale, {
        toValue: 1,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate back
    setTimeout(() => {
      navigation.goBack();
    }, 200);
  };

  const spin = iconRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppTheme.colors.background} />

      {/* Main Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Warning Icon */}
        <View style={styles.iconContainer}>
          <Animated.View
            style={{
              transform: [{ rotate: spin }],
            }}
          >
            <Ionicons name="refresh-circle" size={100} color={AppTheme.colors.warning} />
          </Animated.View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Reset Counter?</Text>

        {/* Description */}
        <Text style={styles.description}>
          This will reset your counter from{' '}
          <Text style={styles.currentValue}>{currentCount}</Text> to{' '}
          <Text style={styles.resetValue}>0</Text>.
        </Text>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="information-circle" size={20} color={AppTheme.colors.info} />
            <Text style={styles.infoText}>This action cannot be undone</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          {/* Cancel Button */}
          <Animated.View style={[styles.buttonWrapper, { transform: [{ scale: cancelScale }] }]}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.cancelButton,
                { opacity: pressed ? AppTheme.opacity.pressed : 1 },
              ]}
              onPress={handleCancel}
            >
              <Ionicons name="close-circle-outline" size={24} color={AppTheme.colors.textSecondary} />
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
          </Animated.View>

          {/* Confirm Button */}
          <Animated.View style={[styles.buttonWrapper, { transform: [{ scale: confirmScale }] }]}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.confirmButton,
                { opacity: pressed ? AppTheme.opacity.pressed : 1 },
              ]}
              onPress={handleConfirmReset}
            >
              <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
              <Text style={styles.confirmButtonText}>Yes, Reset</Text>
            </Pressable>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Background Decoration */}
      <Animated.View
        style={[
          styles.backgroundCircle,
          {
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.05],
            }),
            transform: [
              {
                scale: scaleAnim.interpolate({
                  inputRange: [0.8, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    ...AppTheme.elevation.xl,
  },
  iconContainer: {
    marginBottom: AppTheme.spacing.xl,
  },
  title: {
    fontSize: AppTheme.typography.fontSize.display,
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.text,
    marginBottom: AppTheme.spacing.md,
    textAlign: 'center',
  },
  description: {
    fontSize: AppTheme.typography.fontSize.lg,
    color: AppTheme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: AppTheme.typography.fontSize.lg * AppTheme.typography.lineHeight.relaxed,
    marginBottom: AppTheme.spacing.xl,
  },
  currentValue: {
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.primary,
    fontSize: AppTheme.typography.fontSize.xl,
  },
  resetValue: {
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.error,
    fontSize: AppTheme.typography.fontSize.xl,
  },
  infoCard: {
    backgroundColor: AppTheme.colors.info + '10',
    borderLeftWidth: 3,
    borderLeftColor: AppTheme.colors.info,
    borderRadius: AppTheme.borderRadius.md,
    padding: AppTheme.spacing.md,
    marginBottom: AppTheme.spacing.xl,
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.sm,
  },
  infoText: {
    fontSize: AppTheme.typography.fontSize.sm,
    color: AppTheme.colors.info,
    fontWeight: AppTheme.typography.fontWeight.medium,
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
    width: '100%',
    marginTop: AppTheme.spacing.md,
  },
  buttonWrapper: {
    flex: 1,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.md,
    borderRadius: AppTheme.borderRadius.md,
    gap: AppTheme.spacing.sm,
    ...AppTheme.elevation.sm,
  },
  cancelButton: {
    backgroundColor: AppTheme.colors.surface,
    borderWidth: 2,
    borderColor: AppTheme.colors.border,
  },
  cancelButtonText: {
    fontSize: AppTheme.typography.fontSize.md,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    color: AppTheme.colors.textSecondary,
  },
  confirmButton: {
    backgroundColor: AppTheme.colors.error,
  },
  confirmButtonText: {
    fontSize: AppTheme.typography.fontSize.md,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    color: '#FFFFFF',
  },
  backgroundCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: AppTheme.borderRadius.full,
    backgroundColor: AppTheme.colors.warning,
    zIndex: -1,
  },
});
