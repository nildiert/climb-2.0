import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

/**
 * Small responsive helper used throughout the demo app. It exposes a boolean flag
 * that allows us to easily tweak paddings or flex directions based on the
 * current viewport width.
 */
export function useResponsive() {
  const { width } = useWindowDimensions();

  return useMemo(
    () => ({
      isLarge: width >= 900,
      isMedium: width >= 600 && width < 900,
    }),
    [width],
  );
}
