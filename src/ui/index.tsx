/** Componentes visuais próprios. Toda a aparência vem de config/brand.ts via useTheme(). */
import { forwardRef, useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
  type TextProps,
  type ViewStyle,
} from 'react-native';
import { useSegments } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets, type Edge } from 'react-native-safe-area-context';

import { radius, space } from '../config/brand';
import { useTheme } from '../state/ThemeProvider';
import { Backdrop, GlassFill, useGlassShadow } from './glass';

/** Altura da barra de abas flutuante (usada também em app/[lang]/(tabs)/_layout.tsx). */
export const TAB_BAR_HEIGHT = 72;

/** Distância da barra de abas até a borda de baixo da tela. */
export const tabBarBottom = (insetBottom: number) => Math.max(insetBottom, 12);

/**
 * true nas telas das abas (onde a barra flutuante cobre o rodapé).
 * As rotas ficam em /[lang]/(tabs)/..., então o grupo (tabs) pode estar em qualquer posição.
 */
export function useInTabs() {
  const seg = useSegments() as string[];
  return seg.includes('(tabs)');
}

/** Espaço livre no fim da rolagem: acima da barra de abas (nas abas) ou da área segura de baixo (nas demais telas). */
export function useBottomSpace(hasFooter = false) {
  const inTabs = useInTabs();
  const insets = useSafeAreaInsets();
  if (inTabs) return TAB_BAR_HEIGHT + tabBarBottom(insets.bottom) + space.xl;
  if (hasFooter) return space.lg;
  return insets.bottom + space.xxl;
}

type Variant = 'title' | 'heading' | 'body' | 'muted' | 'small' | 'label' | 'display';

export function Txt({ variant = 'body', style, ...rest }: TextProps & { variant?: Variant }) {
  const { colors } = useTheme();
  const v: Record<Variant, object> = {
    display: { fontSize: 34, fontWeight: '800', letterSpacing: -0.8, color: colors.text },
    title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.6, color: colors.text },
    heading: { fontSize: 19, fontWeight: '700', letterSpacing: -0.3, color: colors.text },
    body: { fontSize: 16, color: colors.text, lineHeight: 22, letterSpacing: -0.2 },
    muted: { fontSize: 15, color: colors.textMuted, lineHeight: 21, letterSpacing: -0.1 },
    small: { fontSize: 13, color: colors.textMuted, letterSpacing: -0.05 },
    label: { fontSize: 15, fontWeight: '600', letterSpacing: -0.2, color: colors.text },
  };
  return <Text maxFontSizeMultiplier={2} style={[v[variant], style]} {...rest} />;
}

/** Tela com área segura, rolagem e ajuste ao teclado. */
export function Screen({
  children,
  scroll = true,
  edges = ['left', 'right'],
  footer,
}: {
  children: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  footer?: ReactNode;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = useBottomSpace(!!footer);
  const body = scroll ? (
    <ScrollView
      testID="tela-rolagem"
      contentContainerStyle={{ padding: space.lg, gap: space.lg, paddingBottom: bottom }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive">
      {children}
    </ScrollView>
  ) : (
    <View style={{ flex: 1, padding: space.lg, gap: space.lg, paddingBottom: bottom }}>{children}</View>
  );
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        {body}
        {footer ? (
          <View style={{ padding: space.lg, paddingBottom: space.lg + insets.bottom, borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors.separator, overflow: 'hidden' }}>
            <GlassFill radius={0} />
            {footer}
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Card({ children, style, onPress, accessibilityLabel, testID }: { children: ReactNode; style?: ViewStyle; onPress?: () => void; accessibilityLabel?: string; testID?: string }) {
  const { colors } = useTheme();
  const shadow = useGlassShadow();
  const r = (style?.borderRadius as number | undefined) ?? radius.lg;
  const base: ViewStyle = { backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, borderWidth: StyleSheet.hairlineWidth * 2, borderColor: colors.border, gap: space.sm, ...shadow };
  if (!onPress)
    return (
      <View testID={testID} style={[base, style]}>
        <GlassFill radius={r} />
        {children}
      </View>
    );
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={({ pressed }) => [base, style, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}>
      <GlassFill radius={r} />
      {children}
    </Pressable>
  );
}

type ButtonKind = 'primary' | 'secondary' | 'ghost' | 'danger';

/**
 * Envolve uma ação para que chamadas repetidas enquanto ela roda sejam ignoradas
 * (trava síncrona: dois toques no mesmo quadro não disparam a ação duas vezes).
 */
export function useSingleFlight(action: () => unknown | Promise<unknown>) {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const run = async () => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      await action();
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };
  return { busy, run };
}

/**
 * Botão que ignora toques enquanto a ação anterior não termina (evita registros duplicados).
 */
export function Button({
  title,
  onPress,
  kind = 'primary',
  disabled,
  testID,
  icon,
}: {
  title: string;
  onPress: () => unknown | Promise<unknown>;
  kind?: ButtonKind;
  disabled?: boolean;
  testID?: string;
  icon?: string;
}) {
  const { colors } = useTheme();
  const { busy, run } = useSingleFlight(onPress);
  const bg = { primary: colors.primary, secondary: colors.cardAlt, ghost: 'transparent', danger: 'transparent' }[kind];
  const glow: ViewStyle = kind === 'primary' ? { shadowColor: colors.primary, shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 3 } : {};
  const fg = { primary: colors.primaryText, secondary: colors.text, ghost: colors.primary, danger: colors.danger }[kind];
  const off = disabled || busy;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!off, busy }}
      disabled={off}
      onPress={run}
      style={({ pressed }) => ({
        backgroundColor: bg,
        minHeight: 50,
        paddingVertical: space.md,
        paddingHorizontal: space.xl,
        borderRadius: radius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: space.sm,
        opacity: off ? 0.5 : pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.97 : 1 }],
        borderWidth: kind === 'danger' ? 1 : 0,
        borderColor: colors.danger,
        ...glow,
      })}>
      {busy ? <ActivityIndicator color={fg} /> : null}
      <Text maxFontSizeMultiplier={1.6} style={{ color: fg, fontSize: 17, fontWeight: '600', letterSpacing: -0.3, textAlign: 'center' }}>
        {icon ? `${icon}  ` : ''}
        {title}
      </Text>
    </Pressable>
  );
}

export const Field = forwardRef<TextInputInstance, TextInputProps & { label: string; error?: string; hint?: string }>(function Field(
  { label, error, hint, style, multiline, ...rest },
  ref,
) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: space.xs }}>
      <Txt variant="label">{label}</Txt>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        maxFontSizeMultiplier={2}
        style={[
          {
            minHeight: multiline ? 96 : 50,
            borderWidth: error ? 1 : StyleSheet.hairlineWidth * 2,
            borderColor: error ? colors.danger : colors.border,
            backgroundColor: colors.card,
            color: colors.text,
            borderRadius: radius.md,
            paddingHorizontal: space.md,
            paddingVertical: space.sm,
            fontSize: 16,
            textAlignVertical: multiline ? 'top' : 'center',
          },
          style,
        ]}
        {...rest}
      />
      {error ? <Txt variant="small" style={{ color: colors.danger }}>{error}</Txt> : hint ? <Txt variant="small">{hint}</Txt> : null}
    </View>
  );
});

export function Chip({ label, selected, onPress, testID }: { label: string; selected?: boolean; onPress?: () => void; testID?: string }) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 7,
        minHeight: 34,
        justifyContent: 'center',
        borderRadius: radius.pill,
        backgroundColor: selected ? colors.primary : colors.chip,
      }}>
      <Text maxFontSizeMultiplier={1.6} style={{ color: selected ? colors.primaryText : colors.text, fontSize: 14, fontWeight: '600' }}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Row({ children, style, wrap }: { children: ReactNode; style?: ViewStyle; wrap?: boolean }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: wrap ? 'wrap' : 'nowrap' }, style]}>{children}</View>;
}

export function EmptyState({ title, message, action }: { title: string; message: string; action?: ReactNode }) {
  return (
    <Card style={{ alignItems: 'center', paddingVertical: space.xxl }}>
      <Txt variant="heading" style={{ textAlign: 'center' }}>{title}</Txt>
      <Txt variant="muted" style={{ textAlign: 'center' }}>{message}</Txt>
      {action}
    </Card>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { colors } = useTheme();
  return (
    <View accessibilityRole="alert" style={{ backgroundColor: colors.cardAlt, borderLeftWidth: 4, borderColor: colors.danger, padding: space.md, borderRadius: radius.md, gap: space.sm }}>
      <Txt style={{ color: colors.danger }}>{message}</Txt>
      {onRetry ? <Button kind="secondary" title="Tentar novamente" onPress={onRetry} /> : null}
    </View>
  );
}

export function Banner({ text, tone = 'info' }: { text: string; tone?: 'info' | 'warning' }) {
  const { colors } = useTheme();
  return (
    <View style={{ backgroundColor: tone === 'warning' ? colors.cardAlt : colors.chip, padding: space.md, borderRadius: radius.md }}>
      <Txt variant="small" style={{ color: tone === 'warning' ? colors.warning : colors.text }}>{text}</Txt>
    </View>
  );
}

export function ProgressBar({ value, max, label }: { value: number; max: number; label?: string }) {
  const { colors } = useTheme();
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max, now: Math.min(value, max) }}>
      <View style={{ height: 8, backgroundColor: colors.cardAlt, borderRadius: radius.pill, overflow: 'hidden' }}>
        <LinearGradient colors={[colors.primary, colors.primary2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${pct * 100}%`, height: '100%', borderRadius: radius.pill }} />
      </View>
    </View>
  );
}

export function Loading() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
      <Backdrop />
      <ActivityIndicator color={colors.primary} size="large" accessibilityLabel="Carregando" />
    </View>
  );
}

export function Stat({ label, value }: { label: string; value: string | number }) {
  const { colors } = useTheme();
  return (
    <Card style={{ flex: 1, minWidth: 130, gap: 2 }}>
      <Txt variant="title" style={{ color: colors.primary }}>{String(value)}</Txt>
      <Txt variant="small">{label}</Txt>
    </Card>
  );
}
