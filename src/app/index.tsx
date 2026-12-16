/**
 * Tela inicial: escolha do idioma. Sempre em azul-marinho profundo (nos dois temas), com as
 * bandeiras em destaque. Mostra, para cada idioma, o ponto em que a pessoa parou.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Course, CourseId } from '@/content/course';
import { COURSES } from '@/content/courses';
import { score } from '@/domain/proficiency';
import type { ProvaState, WordsState } from '@/domain/study';
import { totalLearned } from '@/domain/study';
import { studyKeys } from '@/state/StudyProvider';
import { readJson, writeJson } from '@/storage/kv';
import { FlagStack } from '@/ui/Flag';

const KEY_LAST = 'idioma';

interface Summary {
  level?: string;
  tests: number;
  day: number;
  learned: number;
}

async function loadSummary(c: Course): Promise<Summary> {
  const k = studyKeys(c);
  const p = await readJson<ProvaState>(k.prova);
  const w = await readJson<WordsState>(k.words);
  const last = p?.results?.[0];
  return {
    level: last ? score(last.questions, last.answers).level : undefined,
    tests: p?.results?.length ?? 0,
    day: w?.days?.length ?? 0,
    learned: w ? totalLearned(w) : 0,
  };
}

const describe = (s?: Summary) => {
  if (!s || (!s.tests && !s.day)) return 'Comece com uma prova de nível ou com as palavras de hoje';
  const parts = [];
  if (s.level) parts.push(`Último nível: ${s.level}`);
  if (s.day) parts.push(`Palavras: dia ${s.day}`);
  if (!s.level && s.tests) parts.push(`${s.tests} ${s.tests === 1 ? 'prova' : 'provas'}`);
  return parts.join(' · ');
};

/** Balões de saudação que flutuam no fundo. */
const BUBBLES: { text: string; top: string; left?: string; right?: string; size: number; o: number }[] = [
  // Ficam em áreas livres (ao lado do logo e abaixo dos cartões) para não cobrir o texto.
  { text: 'Hello!', top: '7%', right: '30%', size: 14, o: 0.45 },
  { text: '¡Hola!', top: '6%', right: '5%', size: 16, o: 0.55 },
  { text: 'How are you?', top: '83%', left: '5%', size: 13, o: 0.3 },
  { text: '¿Qué tal?', top: '84.5%', right: '6%', size: 13, o: 0.32 },
  { text: 'Nice to meet you', top: '88.5%', left: '16%', size: 12, o: 0.22 },
  { text: 'Mucho gusto', top: '89.5%', right: '9%', size: 12, o: 0.24 },
];

function LanguageCard({ course, summary, last, index, onPress }: { course: Course; summary?: Summary; last: boolean; index: number; onPress: () => void }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then((reduce) => {
        if (!alive) return;
        if (reduce) anim.setValue(1);
        else Animated.timing(anim, { toValue: 1, duration: 520, delay: 180 + index * 140, useNativeDriver: true }).start();
      });
    return () => {
      alive = false;
    };
  }, [anim, index]);
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });

  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY }] }}>
      <Pressable
        testID={`idioma-${course.id}`}
        accessibilityRole="button"
        accessibilityLabel={`${course.name} ${course.variant}. ${describe(summary)}`}
        onPress={onPress}
        style={({ pressed }) => [styles.card, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
        <LinearGradient colors={[course.accent[0], course.accent[1]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, { borderRadius: 28, opacity: 0.9 }]} />
        <LinearGradient colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 0.8 }} style={[StyleSheet.absoluteFill, { borderRadius: 28 }]} />
        <Text style={styles.cardHello} accessibilityElementsHidden importantForAccessibility="no">
          {course.hello}
        </Text>
        <View style={styles.cardRow}>
          <View style={styles.flagHalo}>
            <FlagStack ids={course.flags} size={68} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            {last ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Continuar</Text>
              </View>
            ) : null}
            <Text style={styles.cardTitle}>{course.name}</Text>
            <Text style={styles.cardSub}>
              {course.nativeName} · {course.variant}
            </Text>
          </View>
          <View style={styles.go}>
            <Ionicons name="arrow-forward" size={20} color="#0A1630" />
          </View>
        </View>
        <Text style={styles.cardInfo}>{describe(summary)}</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function LanguagePicker() {
  const insets = useSafeAreaInsets();
  const [summaries, setSummaries] = useState<Partial<Record<CourseId, Summary>>>({});
  const [last, setLast] = useState<string | null>(null);
  const head = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(head, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, [head]);

  // Ao voltar de um idioma, atualiza o resumo de onde a pessoa parou.
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        const entries = await Promise.all(COURSES.map(async (c) => [c.id, await loadSummary(c).catch(() => undefined)] as const));
        const l = await readJson<string>(KEY_LAST).catch(() => null);
        if (!alive) return;
        setSummaries(Object.fromEntries(entries));
        setLast(l);
      })();
      return () => {
        alive = false;
      };
    }, []),
  );

  const choose = (c: Course) => {
    writeJson(KEY_LAST, c.id).catch(() => {});
    router.push({ pathname: '/[lang]', params: { lang: c.id } });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#071127' }}>
      <LinearGradient colors={['#1B3A6B', '#0A1630', '#071127']} locations={[0, 0.55, 1]} style={StyleSheet.absoluteFill} />
      {/* Brilhos suaves de fundo. */}
      <View pointerEvents="none" style={[styles.glow, { top: -120, right: -100, backgroundColor: '#3B6FD8' }]} />
      <View pointerEvents="none" style={[styles.glow, { bottom: -160, left: -140, backgroundColor: '#2F8FE0', opacity: 0.22 }]} />
      {BUBBLES.map((b) => (
        <View key={b.text} pointerEvents="none" style={[styles.bubble, { top: b.top as `${number}%`, left: b.left as `${number}%` | undefined, right: b.right as `${number}%` | undefined, opacity: b.o }]}>
          <Text style={[styles.bubbleText, { fontSize: b.size }]}>{b.text}</Text>
        </View>
      ))}

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingTop: insets.top + 28, paddingBottom: insets.bottom + 24, paddingHorizontal: 22, gap: 18, maxWidth: 560, width: '100%', alignSelf: 'center' }}>
        <Animated.View style={{ opacity: head, transform: [{ translateY: head.interpolate({ inputRange: [0, 1], outputRange: [-12, 0] }) }], gap: 10, marginTop: 36 }}>
          <View style={styles.logoRow}>
            <View style={styles.logo}>
              <Ionicons name="chatbubbles" size={20} color="#FFFFFF" />
            </View>
            <Text style={styles.brand}>Vocali</Text>
          </View>
          <Text accessibilityRole="header" style={styles.title}>
            Qual idioma você quer estudar hoje?
          </Text>
          <Text style={styles.lead}>Escolha uma bandeira. Cada idioma tem a sua prova de nível, as palavras do dia e o seu próprio progresso.</Text>
        </Animated.View>

        <View style={{ gap: 16, marginTop: 8 }}>
          {COURSES.map((c, i) => (
            <LanguageCard key={c.id} course={c} index={i} summary={summaries[c.id]} last={last === c.id} onPress={() => choose(c)} />
          ))}
        </View>

        <View style={{ flex: 1 }} />
        <Pressable testID="inicio-aparencia" accessibilityRole="button" onPress={() => router.push('/aparencia')} style={styles.footerBtn}>
          <Ionicons name="contrast-outline" size={16} color="#A6B5D3" />
          <Text style={styles.footerText}>Aparência (claro ou escuro)</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: { position: 'absolute', width: 360, height: 360, borderRadius: 180, opacity: 0.32 },
  bubble: { position: 'absolute', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderBottomLeftRadius: 4, backgroundColor: 'rgba(255,255,255,0.10)', borderWidth: StyleSheet.hairlineWidth * 2, borderColor: 'rgba(255,255,255,0.18)' },
  bubbleText: { color: '#FFFFFF', fontWeight: '600', letterSpacing: -0.2 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#3B6FD8', alignItems: 'center', justifyContent: 'center' },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', letterSpacing: -0.4 },
  title: { color: '#FFFFFF', fontSize: 36, lineHeight: 40, fontWeight: '800', letterSpacing: -1 },
  lead: { color: '#C9D6EE', fontSize: 16, lineHeight: 23 },
  card: { borderRadius: 28, padding: 20, gap: 14, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth * 2, borderColor: 'rgba(255,255,255,0.28)', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  cardHello: { position: 'absolute', right: 18, top: 6, fontSize: 44, fontWeight: '900', color: 'rgba(255,255,255,0.10)', letterSpacing: -1.5 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  flagHalo: { padding: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.14)' },
  badge: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, marginBottom: 2 },
  badgeText: { color: '#0A1630', fontSize: 11, fontWeight: '800', letterSpacing: 0.2 },
  cardTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', letterSpacing: -0.6 },
  cardSub: { color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: '600' },
  go: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  cardInfo: { color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 19, backgroundColor: 'rgba(7,17,39,0.25)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden' },
  footerBtn: { flexDirection: 'row', alignSelf: 'center', alignItems: 'center', gap: 6, padding: 10 },
  footerText: { color: '#A6B5D3', fontSize: 13, fontWeight: '600' },
});
