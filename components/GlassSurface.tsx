import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { GLASS } from '../theme';
import { GlassView } from './GlassView';

type GlassSurfaceProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  radius?: number;
};

/**
 * Backwards-compatible glass surface API.
 * Rendering and visual tokens are centralized in GlassView and theme.
 */
export function GlassSurface({
  children,
  style,
  intensity = GLASS.intensity,
  radius = GLASS.radius,
}: GlassSurfaceProps) {
  return (
    <GlassView intensity={intensity} radius={radius} style={style}>
      {children}
    </GlassView>
  );
}
