import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { glass, radius } from '@/config/brand';
import { useTheme } from '@/state/ThemeProvider';
import { IconButton, type IconName } from '@/ui/extra';
import { GlassFill, useGlassShadow } from '@/ui/glass';

const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} color={color as string} size={size} />;
  };

function HeaderActions() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 8 }}>
      <IconButton testID="topo-aparencia" icon="contrast-outline" label="Aparência (claro ou escuro)" onPress={() => router.push('/aparencia')} />
    </View>
  );
}

/**
 * Abas do app. Para acrescentar uma aba: crie um arquivo em src/app/(tabs)/ e uma linha <Tabs.Screen> aqui.
 */
export default function TabsLayout() {
  const { colors } = useTheme();
  const shadow = useGlassShadow(true);
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.grad1 },
        headerTitleStyle: { color: colors.text, fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
        headerTitleAlign: 'left',
        headerShadowVisible: false,
        headerRight: () => <HeaderActions />,
        // Barra de abas flutuante, de vidro, com cantos arredondados.
        tabBarStyle: {
          position: 'absolute',
          marginHorizontal: 16,
          bottom: Math.max(insets.bottom, 12),
          height: 72,
          paddingTop: 8,
          paddingBottom: 12,
          borderRadius: radius.xl,
          borderTopWidth: 0,
          borderWidth: StyleSheet.hairlineWidth * 2,
          borderColor: colors.border,
          backgroundColor: colors.card,
          ...shadow,
        },
        tabBarBackground: () => <GlassFill radius={radius.xl} intensity={glass.barBlur} />,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Teste de proficiência', tabBarLabel: 'Teste', tabBarIcon: icon('ribbon-outline') }} />
      <Tabs.Screen name="palavras" options={{ title: 'Palavras do dia', tabBarLabel: 'Palavras', tabBarIcon: icon('book-outline') }} />
    </Tabs>
  );
}
