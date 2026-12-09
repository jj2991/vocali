import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { glass, radius } from '@/config/brand';

import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { IconButton, type IconName } from '@/ui/extra';
import { Txt } from '@/ui';
import { GlassFill, useGlassShadow } from '@/ui/glass';

const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} color={color as string} size={size} />;
  };

/** Ações do topo (confirmadas na referência): nível, cronômetro de estudo e notificações. */
function HeaderActions() {
  const { data, snap } = useApp();
  const { colors } = useTheme();
  const unseen = snap.achievements.filter((a) => a.unlocked && !data.seenAchievements.includes(a.id)).length;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingRight: 8 }}>
      <Pressable testID="topo-nivel" accessibilityRole="button" accessibilityLabel={`Seu nível: ${data.settings.level}. Ver e ajustar.`} onPress={() => router.push('/nivel')} style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: colors.chip }}>
        <Txt variant="label">{data.settings.level}</Txt>
      </Pressable>
      <IconButton testID="topo-cronometro" icon="timer-outline" label="Cronômetro de estudo" onPress={() => router.push('/cronometro')} />
      <IconButton testID="topo-sino" icon="notifications-outline" label="Notificações" badge={unseen} onPress={() => router.push('/notificacoes')} />
    </View>
  );
}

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
      <Tabs.Screen name="index" options={{ title: 'Jornada', tabBarIcon: icon('map-outline') }} />
      <Tabs.Screen name="hoje" options={{ title: 'Meu plano', tabBarLabel: 'Hoje', tabBarIcon: icon('calendar-outline') }} />
      <Tabs.Screen name="praticar" options={{ title: 'Praticar', tabBarIcon: icon('flash-outline') }} />
      <Tabs.Screen name="progresso" options={{ title: 'Progresso', tabBarIcon: icon('trending-up-outline') }} />
      <Tabs.Screen name="conta" options={{ title: 'Conta', tabBarIcon: icon('person-circle-outline') }} />
    </Tabs>
  );
}
