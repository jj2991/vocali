/** Componentes de navegação próprios: botão flutuante "Anotar", ações do topo, linhas de menu. */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { radius, space } from '../config/brand';
import { useTheme } from '../state/ThemeProvider';
import { GlassFill, useGlassShadow } from './glass';
import { TAB_BAR_SPACE, Txt, useInTabs } from './index';

export type IconName = keyof typeof Ionicons.glyphMap;

export function Fab({ label = 'Anotar', onPress, testID = 'fab-anotar' }: { label?: string; onPress?: () => void; testID?: string }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const inTabs = useInTabs();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel="Nova anotação na Caixa de Descobertas"
      onPress={onPress ?? (() => router.push('/caixa/nova'))}
      style={({ pressed }) => ({
        position: 'absolute',
        right: space.lg,
        bottom: inTabs ? TAB_BAR_SPACE - space.sm : space.lg + Math.max(0, insets.bottom - 20),
        backgroundColor: colors.primary,
        borderRadius: radius.pill,
        paddingHorizontal: space.lg + 2,
        minHeight: 50,
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.xs,
        opacity: pressed ? 0.9 : 1,
        transform: [{ scale: pressed ? 0.96 : 1 }],
        elevation: 6,
        shadowColor: colors.primary,
        shadowOpacity: 0.45,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        borderWidth: StyleSheet.hairlineWidth * 2,
        borderColor: 'rgba(255,255,255,0.35)',
      })}>
      <Ionicons name="add" size={22} color={colors.primaryText} />
      <Txt style={{ color: colors.primaryText, fontWeight: '600', fontSize: 16 }}>{label}</Txt>
    </Pressable>
  );
}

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

/** Aviso fixo de modo demonstração para áreas que, na referência, usam IA ou outras pessoas. */
export function DemoNotice({ text }: { text: string }) {
  const { colors } = useTheme();
  return (
    <View testID="aviso-demo" style={{ flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', backgroundColor: colors.cardAlt, padding: space.md, borderRadius: radius.lg }}>
      <Ionicons name="flask-outline" size={18} color={colors.warning} />
      <Txt variant="small" style={{ flex: 1, color: colors.text }}>
        <Txt variant="small" style={{ fontWeight: '700', color: colors.warning }}>Modo demonstração. </Txt>
        {text}
      </Txt>
    </View>
  );
}
