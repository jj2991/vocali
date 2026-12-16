/** Componentes de navegação próprios: ações do topo, linhas de menu e títulos de seção. */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '../config/brand';
import { useTheme } from '../state/ThemeProvider';
import { GlassFill, useGlassShadow } from './glass';
import { Txt } from './index';

export type IconName = keyof typeof Ionicons.glyphMap;

export function IconButton({ icon, label, onPress, testID, badge }: { icon: IconName; label: string; onPress: () => void; testID?: string; badge?: number }) {
  const { colors } = useTheme();
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={8} style={{ padding: 6 }}>
      <Ionicons name={icon} size={22} color={colors.text} />
      {badge ? (
        <View style={{ position: 'absolute', top: 2, right: 2, minWidth: 16, height: 16, paddingHorizontal: 3, borderRadius: 8, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
          <Txt style={{ fontSize: 10, color: '#fff', fontWeight: '700' }}>{badge}</Txt>
        </View>
      ) : null}
    </Pressable>
  );
}

export function MenuRow({ icon, title, subtitle, href, onPress, testID, right }: { icon: IconName; title: string; subtitle?: string; href?: Href; onPress?: () => void; testID?: string; right?: ReactNode }) {
  const { colors } = useTheme();
  const shadow = useGlassShadow();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress ?? (() => href && router.push(href))}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.md,
        padding: space.md,
        minHeight: 60,
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: StyleSheet.hairlineWidth * 2,
        borderColor: colors.border,
        opacity: pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        ...shadow,
      })}>
      <GlassFill radius={radius.lg} />
      <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={20} color={colors.primaryText} />
      </View>
      <View style={{ flex: 1 }}>
        <Txt variant="label">{title}</Txt>
        {subtitle ? <Txt variant="small">{subtitle}</Txt> : null}
      </View>
      {right ?? <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </Pressable>
  );
}

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, marginTop: space.sm }}>
      <Txt variant="heading" style={{ flex: 1 }}>{title}</Txt>
      {action}
    </View>
  );
}
