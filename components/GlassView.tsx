import React from 'react';
import {
  Platform,
  StyleSheet,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { GLASS } from '../theme';

type Props = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  radius?: number;
};

export function GlassView({
  children,
  style,
  intensity = GLASS.intensity,
  radius = GLASS.radius,
}: Props) {
  // Preserve the existing non-Android rendering behavior.
  if (Platform.OS !== 'android') {
    return <View style={style}>{children}</View>;
  }

  return (
    <BlurView
      intensity={intensity}
      tint={GLASS.tint}
      experimentalBlurMethod="dimezisBlurView"
      style={[
        styles.base,
        {
          backgroundColor: GLASS.backgroundColor,
          borderColor: GLASS.borderColor,
          borderRadius: radius,
        },
        style,
      ]}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: GLASS.borderWidth,
    overflow: 'hidden',
  },
});
