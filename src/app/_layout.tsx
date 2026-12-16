import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { StudyProvider, useStudy } from '@/state/StudyProvider';
import { ThemeProvider, useTheme } from '@/state/ThemeProvider';
import { ErrorBox, Loading, Screen } from '@/ui';
import { DialogHost } from '@/ui/dialog';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Navigator() {
  const { status, error, retry } = useStudy();
  const { colors, scheme } = useTheme();

  useEffect(() => {
    if (status !== 'loading') SplashScreen.hideAsync().catch(() => {});
  }, [status]);

  if (status === 'loading') return <Loading />;
  if (status === 'error')
    return (
      <Screen edges={['top', 'left', 'right']}>
        <ErrorBox message={error ?? 'Erro ao carregar.'} onRetry={retry} />
      </Screen>
    );

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.grad1 },
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text, fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
          headerBackTitle: 'Voltar',
        }}>
        {/* Para criar uma área nova: um arquivo em src/app/(tabs) vira aba; outras telas entram aqui. */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="teste/prova" options={{ title: 'Prova', gestureEnabled: false, headerBackVisible: false }} />
        <Stack.Screen name="teste/resultado/[id]" options={{ title: 'Resultado' }} />
        <Stack.Screen name="palavras/treino" options={{ title: 'Treino do dia', gestureEnabled: false }} />
        <Stack.Screen name="palavras/dia/[n]" options={{ title: 'Palavras' }} />
        <Stack.Screen name="aparencia" options={{ title: 'Aparência', presentation: 'modal' }} />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <StudyProvider>
        <Navigator />
        <DialogHost />
      </StudyProvider>
    </ThemeProvider>
  );
}
