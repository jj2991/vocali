/**
 * Diálogos de confirmação. No iPhone e no Android usa o alerta nativo; na web (prévia no navegador)
 * o Alert do React Native não faz nada, então mostramos um diálogo próprio.
 */
import { useEffect, useState } from 'react';
import { Alert, Modal, Platform, Pressable, View, type AlertButton } from 'react-native';

import { radius, space } from '../config/brand';
import { useTheme } from '../state/ThemeProvider';
import { GlassFill } from './glass';
import { Button, Txt } from './index';

type Dialog = { title: string; message?: string; buttons: AlertButton[] };
let show: ((d: Dialog) => void) | null = null;

export function showAlert(title: string, message?: string, buttons?: AlertButton[]) {
  if (Platform.OS !== 'web') return Alert.alert(title, message, buttons);
  show?.({ title, message, buttons: buttons?.length ? buttons : [{ text: 'OK' }] });
}

export function DialogHost() {
  const { colors } = useTheme();
  const [d, setD] = useState<Dialog | null>(null);
  useEffect(() => {
    show = setD;
    return () => {
      show = null;
    };
  }, []);
  if (!d) return null;
  const close = (b?: AlertButton) => {
    setD(null);
    b?.onPress?.();
  };
  const cancel = d.buttons.find((b) => b.style === 'cancel');
  return (
    <Modal transparent visible animationType="fade" onRequestClose={() => close(cancel)}>
      <Pressable accessibilityLabel="Fechar" onPress={() => close(cancel)} style={{ flex: 1, backgroundColor: colors.scrim, alignItems: 'center', justifyContent: 'center', padding: space.lg }}>
        <Pressable onPress={() => {}} style={{ width: '100%', maxWidth: 420, backgroundColor: colors.card, borderRadius: radius.xl, padding: space.xl, gap: space.md, borderWidth: 1, borderColor: colors.border }}>
          <GlassFill radius={radius.xl} intensity={80} />
          <Txt variant="heading">{d.title}</Txt>
          {d.message ? <Txt variant="muted">{d.message}</Txt> : null}
          <View style={{ gap: space.sm }}>
            {d.buttons.map((b, i) => (
              <Button key={i} title={b.text ?? 'OK'} kind={b.style === 'destructive' ? 'danger' : b.style === 'cancel' ? 'secondary' : 'primary'} onPress={() => close(b)} />
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
