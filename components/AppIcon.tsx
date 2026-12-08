import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { ICON_SIZE } from '../theme';

type Props = {
  name: React.ComponentProps<typeof Ionicons>['name'];
  size?: keyof typeof ICON_SIZE;
  color?: string;
};

export default function AppIcon({
  name,
  size = 'md',
  color = '#F8FAFC',
}: Props) {
  return <Ionicons name={name} size={ICON_SIZE[size]} color={color} />;
}
