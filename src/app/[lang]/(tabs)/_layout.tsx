import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { glass, radius } from '@/config/brand';
import { useCourse } from '@/state/CourseProvider';
import { useTheme } from '@/state/ThemeProvider';
import { FlagStack } from '@/ui/Flag';
import { IconButton, type IconName } from '@/ui/extra';
import { GlassFill, useGlassShadow } from '@/ui/glass';
import { TAB_BAR_HEIGHT, tabBarBottom } from '@/ui';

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

/** Botão com a bandeira do idioma: volta para a tela de escolha do idioma. */
function LanguageButton() {
  const { course } = useCourse();
  return (
    <Pressable
      testID="trocar-idioma"
      accessibilityRole="button"
      accessibilityLabel={`${course.name}. Trocar de idioma`}
      hitSlop={8}
      onPress={() => (router.canGoBack() ? router.dismissTo('/') : router.replace('/'))}
      style={({ pressed }) => ({ marginLeft: 16, opacity: pressed ? 0.7 : 1 })}>
      <FlagStack ids={course.flags.slice(0, 1)} size={30} />
    </Pressable>
  );
}

/**
 * Abas de cada idioma. Para acrescentar uma aba: crie um arquivo em src/app/[lang]/(tabs)/ e uma linha <Tabs.Screen> aqui.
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
        headerLeft: () => <LanguageButton />,
        // Barra de abas flutuante, de vidro, com cantos arredondados.
        tabBarStyle: {
          position: 'absolute',
          marginHorizontal: 16,
          bottom: tabBarBottom(insets.bottom),
          height: TAB_BAR_HEIGHT,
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
