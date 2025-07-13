import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export interface ToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

export const Toggle: React.FC<ToggleProps> = ({
  value,
  onValueChange,
  disabled = false,
  style,
  size = 'medium',
}) => {
  const translateX = useSharedValue(value ? 1 : 0);
  const backgroundColor = useSharedValue(value ? 1 : 0);

  React.useEffect(() => {
    translateX.value = withTiming(value ? 1 : 0, { duration: 200 });
    backgroundColor.value = withTiming(value ? 1 : 0, { duration: 200 });
  }, [value, translateX, backgroundColor]);

  const sizeStyles = styles[size];
  const thumbSize = size === 'small' ? 16 : size === 'medium' ? 20 : 24;
  const trackWidth = size === 'small' ? 40 : size === 'medium' ? 48 : 56;

  const animatedTrackStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: backgroundColor.value
        ? '#000000'
        : disabled
        ? '#d1d5db'
        : '#e5e7eb',
    };
  });

  const animatedThumbStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: translateX.value * (trackWidth - thumbSize - 4),
        },
      ],
    };
  });

  return (
    <TouchableOpacity
      onPress={() => !disabled && onValueChange(!value)}
      disabled={disabled}
      style={[style]}
      activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.track,
          sizeStyles,
          { width: trackWidth },
          animatedTrackStyle,
          disabled && styles.disabled,
        ]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
            },
            animatedThumbStyle,
          ]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: {
    borderRadius: 20,
    padding: 2,
    justifyContent: 'center',
  },
  small: {
    height: 24,
  },
  medium: {
    height: 28,
  },
  large: {
    height: 32,
  },
  thumb: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  disabled: {
    opacity: 0.5,
  },
});