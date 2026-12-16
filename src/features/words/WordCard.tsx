import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '@/config/brand';
import type { Word } from '@/content/types';
import { useCourse } from '@/state/CourseProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Row, Txt } from '@/ui';

/** Cartão de uma palavra: termo, pronúncia, tradução (toque para mostrar), exemplo e "Aprendi". */
export function WordCard({ word, index, learned, onToggle }: { word: Word; index: number; learned: boolean; onToggle: () => void }) {
  const { colors } = useTheme();
  const { speak } = useCourse();
  const [open, setOpen] = useState(false);
  return (
    <View
      testID={`palavra-${index}`}
      style={{ backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, gap: space.sm, borderWidth: StyleSheet.hairlineWidth * 2, borderColor: learned ? colors.success : colors.border }}>
      <Row style={{ alignItems: 'flex-start' }}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${word.term}. ${open ? 'Esconder' : 'Mostrar'} tradução`} onPress={() => setOpen(!open)} style={{ flex: 1, gap: 2 }}>
          <Txt testID={`termo-${index}`} variant="heading">{word.term}</Txt>
          {word.ipa ? <Txt variant="small">/{word.ipa}/</Txt> : null}
        </Pressable>
        <Pressable testID={`ouvir-${index}`} accessibilityRole="button" accessibilityLabel={`Ouvir ${word.term}`} hitSlop={8} onPress={() => speak(word.term)} style={{ padding: 6 }}>
          <Ionicons name="volume-high-outline" size={22} color={colors.primary2} />
        </Pressable>
        <Pressable testID={`aprendi-${index}`} accessibilityRole="checkbox" accessibilityState={{ checked: learned }} accessibilityLabel={`Aprendi ${word.term}`} hitSlop={8} onPress={onToggle} style={{ padding: 6 }}>
          <Ionicons name={learned ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={learned ? colors.success : colors.textMuted} />
        </Pressable>
      </Row>
      {open ? (
        <View style={{ gap: 6 }}>
          <Txt testID={`traducao-${index}`} style={{ fontWeight: '700', color: colors.primary2 }}>
            {word.pt}
          </Txt>
          <Pressable accessibilityRole="button" accessibilityLabel={`Ouvir o exemplo: ${word.example}`} onPress={() => speak(word.example)}>
            <Txt style={{ fontStyle: 'italic' }}>
              “{word.example}” <Ionicons name="volume-medium-outline" size={15} color={colors.primary2} />
            </Txt>
          </Pressable>
          <Txt variant="small">{word.examplePt}</Txt>
        </View>
      ) : (
        <Pressable onPress={() => setOpen(true)} accessibilityRole="button" testID={`mostrar-${index}`}>
          <Txt variant="small" style={{ color: colors.primary2 }}>
            Toque para ver a tradução e um exemplo
          </Txt>
        </Pressable>
      )}
    </View>
  );
}
