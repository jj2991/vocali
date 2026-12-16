import * as Speech from 'expo-speech';

/** Lê o texto em voz alta com a voz em inglês do aparelho (no navegador, a voz do sistema). */
export function speak(text: string) {
  try {
    Speech.stop();
    Speech.speak(text, { language: 'en-US', rate: 0.9 });
  } catch {
    // Sem voz disponível: ignora.
  }
}
