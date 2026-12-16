import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { ThemeProvider, useTheme } from '@/state/ThemeProvider';
import { DialogHost } from '@/ui/dialog';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Navigator() {
  const { colors, scheme } = useTheme();

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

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
        {/* Tela inicial: escolha do idioma. Cada idioma tem a sua área em src/app/[lang]. */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="[lang]" options={{ headerShown: false }} />
        <Stack.Screen name="aparencia" options={{ title: 'Aparência', presentation: 'modal' }} />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Navigator />
      <DialogHost />
    </ThemeProvider>
  );
}
