/**
 * Conversa com IA. CONFIRMADO: a IA começa; tons Normal/Descontraída/Sem filtro; cenários; tema livre;
 * correção do que você disse; missão "conversa guiada com 5 turnos".
 * MODO DEMONSTRAÇÃO: sem backend de IA, as falas são roteirizadas e a correção usa regras simples.
 */
export type Tone = 'normal' | 'descontraida' | 'sem-filtro';

export const TONES: Record<Tone, { label: string; description: string }> = {
  normal: { label: 'Normal', description: 'Simpática e direta.' },
  descontraida: { label: 'Descontraída', description: 'Mais informal, com gírias leves.' },
  'sem-filtro': { label: 'Sem filtro', description: 'Fala o que pensa, sem rodeios.' },
};

export interface Scenario {
  id: string;
  title: string;
  description: string;
  lines: string[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'livre',
    title: 'Conversa livre',
    description: 'Sem roteiro. A IA puxa assunto sobre o seu dia.',
    lines: [
      'Hi! How is your day going so far?',
      'Nice. What did you do this morning?',
      'Sounds good. Do you usually do that on weekdays?',
      'Interesting! What are your plans for the evening?',
      'Great. Is there anything you are looking forward to this week?',
      'Thanks for chatting with me! Let’s look at a few things you said.',
    ],
  },
  {
    id: 'cafe',
    title: 'No café',
    description: 'Você pede algo; a IA atende.',
    lines: [
      'Hi there! Welcome to Bean Corner. What can I get you?',
      'Sure. What size would you like: small, medium or large?',
      'Would you like anything to eat with that?',
      'Is that for here or to go?',
      'Perfect. How would you like to pay?',
      'Here you go. Enjoy! Now, a few notes on what you said.',
    ],
  },
  {
    id: 'entrevista',
    title: 'Entrevista de emprego',
    description: 'Perguntas sobre você e sobre o que você faz.',
    lines: [
      'Good morning. Thanks for coming. Could you tell me a little about yourself?',
      'What do you do in your current job?',
      'What is something you are proud of at work?',
      'Why are you interested in this position?',
      'Do you have any questions for me?',
      'Thank you, that’s all for today. Here is some feedback on your English.',
    ],
  },
  {
    id: 'amigo',
    title: 'Reencontrar um amigo',
    description: 'Vocês não se veem há tempos. Conte as novidades.',
    lines: [
      'No way! It’s been ages! How have you been?',
      'What have you been up to lately?',
      'Are you still living in the same place?',
      'How is your family doing?',
      'We should meet up properly. When are you free?',
      'Great catching up! Here are a few tips about what you said.',
    ],
  },
  {
    id: 'informacao',
    title: 'Pedir informação',
    description: 'Você está perdido na rua e precisa de ajuda.',
    lines: [
      'You look a bit lost. Can I help you?',
      'Ah, I know that place. Are you walking or taking the bus?',
      'OK. Do you see the pharmacy on the corner?',
      'Turn left there and walk for about five minutes. Is that clear?',
      'Anything else you need?',
      'Good luck! Now let’s check a couple of things you said.',
    ],
  },
  {
    id: 'aeroporto',
    title: 'No aeroporto',
    description: 'Uma conversa com quem espera o mesmo voo.',
    lines: [
      'Excuse me, is this the gate for the flight to Lisbon?',
      'Great, thanks. Are you travelling for work or for fun?',
      'Nice! Have you been there before?',
      'I heard the flight has a small delay. Do you know anything about it?',
      'Well, at least we have time for a coffee. Do you travel a lot?',
      'Oh, they’re calling us. Have a good flight! A few notes on your English:',
    ],
  },
];

export function topicScenario(topic: string): Scenario {
  const t = topic.trim();
  return {
    id: `tema:${t}`,
    title: t,
    description: 'Tema escolhido por você.',
    lines: [
      `So, you want to talk about ${t}. What made you choose this topic?`,
      'Interesting. How often do you think about it?',
      'What is the best part of it for you?',
      'And the most difficult part?',
      'If a friend asked you for advice about it, what would you say?',
      'Great conversation! Here are a few notes on what you said.',
    ],
  };
}

export const REQUIRED_TURNS = 5;
