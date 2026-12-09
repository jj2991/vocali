import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { AppProvider, useApp } from '@/state/AppProvider';
import { ThemeProvider, useTheme } from '@/state/ThemeProvider';
import { ErrorBox, Loading, Screen } from '@/ui';
import { DialogHost } from '@/ui/dialog';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Navigator() {
  const { status, loadError, retryLoad } = useApp();
  const { colors, scheme } = useTheme();

  useEffect(() => {
    if (status !== 'loading') SplashScreen.hideAsync().catch(() => {});
  }, [status]);

  // Só monta as rotas depois de saber se há sessão: assim um link direto não é perdido.
  if (status === 'loading') return <Loading />;
  if (status === 'error')
    return (
      <Screen edges={['top', 'left', 'right']}>
        <ErrorBox message={loadError ?? 'Erro ao carregar.'} onRetry={retryLoad} />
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
        <Stack.Protected guard>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="vocabulario/index" options={{ title: 'Vocabulário' }} />
          <Stack.Screen name="vocabulario/sessao" options={{ title: 'Sessão', gestureEnabled: false }} />
          <Stack.Screen name="vocabulario/conjunto/[id]" options={{ title: 'Palavras do conjunto' }} />
          <Stack.Screen name="vocabulario/novo-conjunto" options={{ title: 'Novo conjunto', presentation: 'modal' }} />
          <Stack.Screen name="caixa/index" options={{ title: 'Caixa de Descobertas' }} />
          <Stack.Screen name="caixa/nova" options={{ title: 'Nova anotação', presentation: 'modal' }} />
          <Stack.Screen name="caixa/revisar" options={{ title: 'Revisar anotações' }} />
          <Stack.Screen name="jogos/index" options={{ title: 'Jogos do dia' }} />
          <Stack.Screen name="jogos/partida" options={{ title: 'Partida', gestureEnabled: false }} />
          <Stack.Screen name="leituras/index" options={{ title: 'Leituras' }} />
          <Stack.Screen name="leituras/[id]" options={{ title: 'Leitura' }} />
          <Stack.Screen name="exercicios/index" options={{ title: 'Exercícios' }} />
          <Stack.Screen name="exercicios/[id]" options={{ title: 'Exercício' }} />
          <Stack.Screen name="conversar/index" options={{ title: 'Conversar com IA' }} />
          <Stack.Screen name="conversar/[id]" options={{ title: 'Conversa' }} />
          <Stack.Screen name="comunidade/index" options={{ title: 'Comunidade' }} />
          <Stack.Screen name="comunidade/[peerId]" options={{ title: 'Aluno' }} />
          <Stack.Screen name="comunidade/meu-perfil" options={{ title: 'Meu perfil na comunidade', presentation: 'modal' }} />
          <Stack.Screen name="semana" options={{ title: 'Semana' }} />
          <Stack.Screen name="rotina" options={{ title: 'Minha rotina' }} />
          <Stack.Screen name="lumi" options={{ title: 'Lumi' }} />
          <Stack.Screen name="professor" options={{ title: 'Meus professores' }} />
          <Stack.Screen name="perfil" options={{ title: 'Meu perfil' }} />
          <Stack.Screen name="configuracoes" options={{ title: 'Configurações' }} />
          <Stack.Screen name="tutorial" options={{ title: 'Como funciona', presentation: 'modal' }} />
          <Stack.Screen name="caderno/index" options={{ title: 'Caderno' }} />
          <Stack.Screen name="caderno/[id]" options={{ title: 'Página' }} />
          <Stack.Screen name="nivel" options={{ title: 'Seu nível', presentation: 'modal' }} />
          <Stack.Screen name="cronometro" options={{ title: 'Cronômetro de estudo', presentation: 'modal' }} />
          <Stack.Screen name="notificacoes" options={{ title: 'Notificações', presentation: 'modal' }} />
        </Stack.Protected>
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Navigator />
        <DialogHost />
      </AppProvider>
    </ThemeProvider>
  );
}
