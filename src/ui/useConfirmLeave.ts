import { useNavigation, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';
import { showAlert } from './dialog';

/**
 * Pede confirmação ao sair (botão Voltar do Android, gesto ou seta do topo) enquanto `active`.
 * A saída só é despachada depois que a trava é desligada, para não pedir de novo.
 */
export function useConfirmLeave(active: boolean, title: string, message: string, stay: string, leave = 'Sair') {
  const navigation = useNavigation();
  const [pending, setPending] = useState<object | null>(null);
  usePreventRemove(active && !pending, ({ data }) => {
    showAlert(title, message, [
      { text: stay, style: 'cancel' },
      { text: leave, style: 'destructive', onPress: () => setPending(data.action) },
    ]);
  });
  useEffect(() => {
    if (pending) navigation.dispatch(pending as Parameters<typeof navigation.dispatch>[0]);
  }, [pending, navigation]);
}
