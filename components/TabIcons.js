import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

export function ReleaseIcon({ color = '#888888', size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M8 22h8" />
      <Path d="M12 15v7" />
      <Path d="M12 15a6 6 0 0 0 6-6V3H6v6a6 6 0 0 0 6 6z" />
    </Svg>
  );
}

export function VaultIcon({ color = '#888888', size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
      <Circle cx="12" cy="12" r="9" />
      <Circle cx="12" cy="8" r="1.2" fill={color} />
      <Circle cx="16" cy="12" r="1.2" fill={color} />
      <Circle cx="12" cy="16" r="1.2" fill={color} />
      <Circle cx="8" cy="12" r="1.2" fill={color} />
    </Svg>
  );
}

export function ScannerIcon({ color = '#888888', size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M4 8V5a1 1 0 0 1 1-1h3" />
      <Path d="M16 4h3a1 1 0 0 1 1 1v3" />
      <Path d="M20 16v3a1 1 0 0 1-1 1h-3" />
      <Path d="M8 20H5a1 1 0 0 1-1-1v-3" />
    </Svg>
  );
}

export function CellarIcon({ color = '#888888', size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <Rect x="4" y="4" width="16" height="16" rx="1" />
      <Path d="M4 4l16 16" />
      <Path d="M20 4L4 20" />
    </Svg>
  );
}