import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useAppTheme } from '../hooks/useAppTheme';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

interface DotMatrixBackdropProps {
  width?: number;
  height?: number;
  variant?: 'top-right' | 'edge-flank';
}

function buildDitherPath(
  width: number,
  height: number,
  variant: 'top-right' | 'edge-flank'
): string {
  const step = 5;
  const dot = 2.6;
  const cols = Math.floor(width / step);
  const rows = Math.floor(height / step);
  const parts: string[] = [];

  for (let row = 0; row < rows; row++) {
    const ny = row / Math.max(rows - 1, 1);
    for (let col = 0; col < cols; col++) {
      const nx = col / Math.max(cols - 1, 1);

      let density = 0;
      if (variant === 'top-right') {
        const dx = 1 - nx;
        const dy = ny;
        const dist = Math.sqrt(dx * dx * 1.1 + dy * dy * 1.6);
        const wave = Math.sin(nx * 5.2 + ny * 3.1) * 0.08;
        density = Math.max(0, 1 - dist * 1.25 + wave);
      } else {
        const leftDist = Math.sqrt(nx * nx * 2.4 + (ny - 0.55) * (ny - 0.55) * 1.5);
        const rightDist = Math.sqrt((1 - nx) * (1 - nx) * 2.2 + (1 - ny) * (1 - ny) * 1.8);
        const wave = Math.sin(nx * 6.0 - ny * 4.0) * 0.07;
        density = Math.max(0, Math.max(1 - leftDist * 1.3, 1 - rightDist * 1.35) + wave);
      }

      const threshold = (BAYER_4X4[row & 3][col & 3] + 0.5) / 16;
      if (density > threshold) {
        const x = col * step;
        const y = row * step;
        parts.push(`M${x} ${y}h${dot}v${dot}h-${dot}Z`);
      }
    }
  }

  return parts.join('');
}

export function DotMatrixBackdrop({
  width = 240,
  height = 140,
  variant = 'top-right',
}: DotMatrixBackdropProps) {
  const { colors, isDark } = useAppTheme();

  // Single merged SVG path keeps the halftone matrix to one GPU draw call.
  const pathData = useMemo(() => buildDitherPath(width, height, variant), [width, height, variant]);

  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.container, { width, height }]}
    >
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path
          d={pathData}
          fill={colors.matrix}
          fillOpacity={isDark ? 0.34 : 0.28}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
  },
});
