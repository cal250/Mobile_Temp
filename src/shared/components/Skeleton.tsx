import { StyleSheet, View } from 'react-native';

import { theme } from '../../theme';

/** Props for a simple layout-preserving skeleton block. */
export interface SkeletonProps { height?: number; }

/** Renders a muted placeholder while content is loading. */
export function Skeleton({ height = 72 }: SkeletonProps) {
  return <View style={[styles.block, { height }]} />;
}

const styles = StyleSheet.create({ block: { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radii.md } });
