import React, { useState, useRef } from 'react';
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
import { NavigationProp } from '@react-navigation/native';

interface CounterPageProps {
  navigation: NavigationProp<any>;
}

export default function CounterPage({ navigation }: CounterPageProps) {
  const [count, setCount] = useState(0);

  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const incrementScale = useRef(new Animated.Value(1)).current;
  const decrementScale = useRef(new Animated.Value(1)).current;

  // Entrance animation on mount
  React.useEffect(() => {
    Animated.spring(fadeAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, []);

  // Counter pulse animation when value changes
  React.useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1.15,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [count]);

  const handleIncrement = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(incrementScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(incrementScale, {
        toValue: 1,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(count + 1);
  };

  const handleDecrement = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(decrementScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(decrementScale, {
        toValue: 1,
        tension: 100,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(count - 1);
  };

  const navigateToReset = () => {
    navigation.navigate('Reset', { currentCount: count, onReset: () => setCount(0) });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={AppTheme.colors.background} />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0],
              }),
            }],
          },
        ]}
      >
        <Ionicons name="calculator" size={32} color={AppTheme.colors.primary} />
        <Text style={styles.headerTitle}>Simple Counter 23</Text>
      </Animated.View>

      {/* Counter Display Card */}
      <Animated.View
        style={[
          styles.counterCard,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.counterIconContainer}>
          <Ionicons
            name="infinite"
            size={40}
            color={AppTheme.colors.primary}
            style={{ opacity: 0.3 }}
          />
        </View>

        <Text style={styles.counterLabel}>Current Count</Text>
        <Text style={styles.counterValue}>{count}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="trending-up" size={16} color={AppTheme.colors.success} />
            <Text style={styles.statText}>
              {count > 0 ? `+${count}` : count}
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons
              name={count >= 0 ? 'happy-outline' : 'sad-outline'}
              size={16}
              color={count >= 0 ? AppTheme.colors.success : AppTheme.colors.error}
            />
            <Text style={styles.statText}>
              {count >= 0 ? 'Positive' : 'Negative'}
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Action Buttons */}
      <Animated.View
        style={[
          styles.buttonsContainer,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              }),
            }],
          },
        ]}
      >
        {/* Decrement Button */}
        <Animated.View style={{ transform: [{ scale: decrementScale }] }}>
          <Pressable
            style={({ pressed }) => [
              styles.actionButton,
              styles.decrementButton,
              { opacity: pressed ? AppTheme.opacity.pressed : 1 },
            ]}
            onPress={handleDecrement}
          >
            <Ionicons name="remove" size={32} color="#FFFFFF" />
            <Text style={styles.buttonLabel}>Decrease</Text>
          </Pressable>
        </Animated.View>

        {/* Increment Button */}
        <Animated.View style={{ transform: [{ scale: incrementScale }] }}>
          <Pressable
            style={({ pressed }) => [
              styles.actionButton,
              styles.incrementButton,
              { opacity: pressed ? AppTheme.opacity.pressed : 1 },
            ]}
            onPress={handleIncrement}
          >
            <Ionicons name="add" size={32} color="#FFFFFF" />
            <Text style={styles.buttonLabel}>Increase</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>

      {/* Reset Button */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0],
            }),
          }],
        }}
      >
        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            { opacity: pressed ? AppTheme.opacity.pressed : 1 },
          ]}
          onPress={navigateToReset}
          disabled={count === 0}
        >
          <Ionicons
            name="refresh"
            size={20}
            color={count === 0 ? AppTheme.colors.textMuted : AppTheme.colors.error}
          />
          <Text style={[
            styles.resetButtonText,
            count === 0 && styles.resetButtonTextDisabled,
          ]}>
            Reset Counter
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: AppTheme.spacing.xl,
    gap: AppTheme.spacing.md,
  },
  headerTitle: {
    fontSize: AppTheme.typography.fontSize.heading,
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.text,
  },
  counterCard: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xl,
    marginVertical: AppTheme.spacing.xl,
    alignItems: 'center',
    ...AppTheme.elevation.lg,
  },
  counterIconContainer: {
    width: 80,
    height: 80,
    borderRadius: AppTheme.borderRadius.full,
    backgroundColor: AppTheme.colors.primaryLight + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.md,
  },
  counterLabel: {
    fontSize: AppTheme.typography.fontSize.md,
    fontWeight: AppTheme.typography.fontWeight.medium,
    color: AppTheme.colors.textSecondary,
    marginBottom: AppTheme.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  counterValue: {
    fontSize: 72,
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.primary,
    marginVertical: AppTheme.spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: AppTheme.colors.divider,
    width: '100%',
    justifyContent: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.xs,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: AppTheme.colors.divider,
  },
  statText: {
    fontSize: AppTheme.typography.fontSize.sm,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    color: AppTheme.colors.textSecondary,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
    marginTop: AppTheme.spacing.lg,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: AppTheme.spacing.xl,
    borderRadius: AppTheme.borderRadius.lg,
    gap: AppTheme.spacing.sm,
    ...AppTheme.elevation.md,
  },
  decrementButton: {
    backgroundColor: AppTheme.colors.error,
  },
  incrementButton: {
    backgroundColor: AppTheme.colors.success,
  },
  buttonLabel: {
    fontSize: AppTheme.typography.fontSize.md,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    color: '#FFFFFF',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
    borderRadius: AppTheme.borderRadius.md,
    backgroundColor: AppTheme.colors.surface,
    marginTop: AppTheme.spacing.xl,
    gap: AppTheme.spacing.sm,
    ...AppTheme.elevation.sm,
  },
  resetButtonText: {
    fontSize: AppTheme.typography.fontSize.md,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    color: AppTheme.colors.error,
  },
  resetButtonTextDisabled: {
    color: AppTheme.colors.textMuted,
  },
});
