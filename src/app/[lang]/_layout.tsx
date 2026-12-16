/**
 * Área de um idioma (/en, /es...). Carrega o curso do endereço e o progresso gravado dele.
 * Cada idioma tem os seus próprios dados (provas, palavras, sequência de dias).
 */
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

import { courseById } from '@/content/courses';
import { CourseProvider } from '@/state/CourseProvider';
import { StudyProvider, useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { ErrorBox, Loading, Screen } from '@/ui';

function CourseStack() {
  const { status, error, retry } = useStudy();
  const { colors } = useTheme();
  if (status === 'loading') return <Loading />;
  if (status === 'error')
    return (
      <Screen edges={['top', 'left', 'right']}>
        <ErrorBox message={error ?? 'Erro ao carregar.'} onRetry={retry} />
      </Screen>
    );
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.grad1 },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: '700' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.bg },
        headerBackTitle: 'Voltar',
      }}>
      {/* Para criar uma área nova: um arquivo em src/app/[lang]/(tabs) vira aba; outras telas entram aqui. */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="teste/prova" options={{ title: 'Prova', gestureEnabled: false, headerBackVisible: false }} />
      <Stack.Screen name="teste/resultado/[id]" options={{ title: 'Resultado' }} />
      <Stack.Screen name="palavras/treino" options={{ title: 'Treino do dia', gestureEnabled: false }} />
      <Stack.Screen name="palavras/dia/[n]" options={{ title: 'Palavras' }} />
    </Stack>
  );
}

export default function CourseLayout() {
  const { lang } = useLocalSearchParams<{ lang: string }>();
  const course = courseById(lang);
  if (!course) return <Redirect href="/" />;
  return (
    <CourseProvider course={course}>
      <StudyProvider key={course.id} course={course}>
        <CourseStack />
      </StudyProvider>
    </CourseProvider>
  );
}
