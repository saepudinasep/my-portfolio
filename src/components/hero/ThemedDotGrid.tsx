'use client';

import DotGrid from './background';
import { useTheme } from '@/components/theme/ThemeProvider';

const colors = {
  dark: { base: '#2F293A', active: '#20b2a6' },
  light: { base: '#cbd5e1', active: '#0f9488' },
};

export default function ThemedDotGrid() {
  const { theme } = useTheme();
  return (
    <DotGrid
      dotSize={2}
      gap={15}
      baseColor={colors[theme].base}
      activeColor={colors[theme].active}
      proximity={120}
      shockRadius={250}
      shockStrength={5}
      resistance={750}
      returnDuration={1.5}
    />
  );
}
