import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle } from 'react-native';

export interface AvatarProps {
  source?: { uri: string };
  name?: string;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
  showStatus?: boolean;
  statusColor?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'medium',
  style,
  showStatus = false,
  statusColor = '#22c55e',
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const sizeStyles = styles[size];

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.avatar, sizeStyles]}>
        {source ? (
          <Image source={source} style={[styles.image, sizeStyles]} />
        ) : (
          <Text style={[styles.initials, styles[`${size}Text`]]}>
            {name ? getInitials(name) : '?'}
          </Text>
        )}
      </View>
      {showStatus && (
        <View
          style={[
            styles.status,
            styles[`${size}Status`],
            { backgroundColor: statusColor },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  avatar: {
    borderRadius: 50,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  small: {
    width: 32,
    height: 32,
  },
  medium: {
    width: 48,
    height: 48,
  },
  large: {
    width: 64,
    height: 64,
  },
  image: {
    borderRadius: 50,
  },
  initials: {
    color: '#6b7280',
    fontWeight: '500',
  },
  smallText: {
    fontSize: 12,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 20,
  },
  status: {
    position: 'absolute',
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  smallStatus: {
    width: 10,
    height: 10,
    bottom: 0,
    right: 0,
  },
  mediumStatus: {
    width: 12,
    height: 12,
    bottom: 2,
    right: 2,
  },
  largeStatus: {
    width: 16,
    height: 16,
    bottom: 2,
    right: 2,
  },
});