import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export interface ProgressBarProps {
  progress: number; // 0-100
  showLabel?: boolean;
  color?: string;
  backgroundColor?: string;
  height?: number;
  style?: ViewStyle;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showLabel = false,
  color = '#000000',
  backgroundColor = '#e5e7eb',
  height = 8,
  style,
}) => {
  const progressValue = useSharedValue(0);

  React.useEffect(() => {
    progressValue.value = withTiming(Math.max(0, Math.min(100, progress)), {
      duration: 300,
    });
  }, [progress, progressValue]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progressValue.value}%`,
    };
  });

  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <Text style={styles.label}>{Math.round(progress)}%</Text>
      )}
      <View
        style={[
          styles.track,
          { backgroundColor, height, borderRadius: height / 2 },
        ]}>
        <Animated.View
          style={[
            styles.progress,
            { backgroundColor: color, height, borderRadius: height / 2 },
            animatedStyle,
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
    textAlign: 'right',
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
  },
});