/** Peças do visual "glass": fundo em degradê e superfícies translúcidas com desfoque. */
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { glass, radius as R } from '../config/brand';
import { useTheme } from '../state/ThemeProvider';

/** Fundo da tela: degradê suave (tons de azul). */
export function Backdrop() {
  const { colors } = useTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient colors={[colors.grad1, colors.grad2, colors.grad3]} locations={[0, 0.55, 1]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={[colors.chip, colors.chip.replace(/[\d.]+\)$/, '0)')]} start={{ x: 1, y: 0 }} end={{ x: 0.2, y: 0.6 }} style={StyleSheet.absoluteFill} />
    </View>
  );
}

/** Camada de vidro que preenche o pai (use dentro de uma View com borderRadius). */
export function GlassFill({ radius = R.lg, intensity = glass.blur }: { radius?: number; intensity?: number }) {
  const { scheme, colors } = useTheme();
  const shape = [StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' as const }];
  if (scheme !== 'dark') {
    return <BlurView pointerEvents="none" intensity={intensity} tint="systemChromeMaterialLight" style={shape} />;
  }
  // No escuro o material padrão escurece para preto/cinza; usamos o mais fino e cobrimos com azul-marinho.
  return (
    <>
      <BlurView pointerEvents="none" intensity={intensity} tint="systemUltraThinMaterialDark" style={shape} />
      <View pointerEvents="none" style={[shape, { backgroundColor: colors.glassTint }]} />
    </>
  );
}

/** Sombra suave do vidro (iOS/web) e elevação leve (Android). */
export function useGlassShadow(strong = false): ViewStyle {
  const { colors, scheme } = useTheme();
  return {
    shadowColor: colors.shadow,
    shadowOpacity: scheme === 'dark' ? 0.5 : strong ? 0.18 : 0.08,
    shadowRadius: strong ? 24 : 16,
    shadowOffset: { width: 0, height: strong ? 10 : 6 },
    elevation: Platform.OS === 'android' ? (strong ? 6 : 2) : 0,
  };
}

/** Superfície de vidro genérica (cartões, barras, diálogos). */
export function GlassView({ children, style, radius = R.lg, strong }: { children?: ReactNode; style?: StyleProp<ViewStyle>; radius?: number; strong?: boolean }) {
  const { colors } = useTheme();
  const shadow = useGlassShadow(strong);
  return (
    <View style={[{ borderRadius: radius, backgroundColor: colors.card, borderWidth: StyleSheet.hairlineWidth * 2, borderColor: colors.border }, shadow, style]}>
      <GlassFill radius={radius} />
      {children}
    </View>
  );
}
