/**
 * Leituras de demonstração (originais). Na referência a IA escreve o texto no seu nível sobre o
 * assunto escolhido; aqui há uma biblioteca local por conjunto. Com backend de IA, `generateReading`
 * pode ser trocado por uma chamada remota.
 */
export type ReadingKind = 'texto' | 'dialogo' | 'historia';

export interface Question {
  q: string;
  options: string[];
  answer: number;
}

export interface StoryNode {
  id: string;
  text: string;
  choices?: { label: string; to: string }[];
}

export interface Reading {
  id: string;
  kind: ReadingKind;
  setId: string;
  title: string;
  /** Texto ou falas ("A: ..."). Para história, use `nodes`. */
  body?: string;
  nodes?: StoryNode[];
  questions: Question[];
  /** Palavras do conjunto que aparecem no texto. */
  words: string[];
}

export const READINGS: Reading[] = [
  {
    id: 'r-viagem-texto',
    kind: 'texto',
    setId: 'viagem-a2',
    title: 'A long day at the airport',
    body:
      'Marta arrived at the airport two hours early. Her suitcase was heavy, so she checked it in and kept only a small carry-on. ' +
      'At the gate, the screen said her flight had a delay of forty minutes. She bought a coffee and found a window seat in the waiting area. ' +
      'When the plane finally took off, she was tired but happy. She had a short layover in Madrid and landed in Rome just before midnight.',
    questions: [
      { q: 'What did Marta keep with her?', options: ['Her suitcase', 'A small carry-on', 'Nothing'], answer: 1 },
      { q: 'How long was the delay?', options: ['Forty minutes', 'Two hours', 'Ten minutes'], answer: 0 },
      { q: 'Where was the layover?', options: ['Rome', 'Lisbon', 'Madrid'], answer: 2 },
    ],
    words: ['suitcase', 'carry-on', 'window seat', 'to take off', 'layover', 'to land'],
  },
  {
    id: 'r-viagem-dialogo',
    kind: 'dialogo',
    setId: 'viagem-a2',
    title: 'At the check-in desk',
    body:
      'Agent: Good morning. Can I see your passport, please?\n' +
      'Leo: Sure, here you are.\n' +
      'Agent: Thank you. Are you checking any bags?\n' +
      'Leo: Just this suitcase. I have a carry-on too.\n' +
      'Agent: Would you like a window seat or an aisle seat?\n' +
      'Leo: Aisle, please. I like to stretch my legs.\n' +
      'Agent: Here is your boarding pass. Boarding starts at 9:15.',
    questions: [
      { q: 'What seat does Leo want?', options: ['Window', 'Aisle', 'Middle'], answer: 1 },
      { q: 'What does the agent give Leo at the end?', options: ['A boarding pass', 'A receipt', 'A map'], answer: 0 },
      { q: 'How many bags is Leo checking?', options: ['Two', 'None', 'One'], answer: 2 },
    ],
    words: ['suitcase', 'carry-on', 'aisle', 'boarding pass'],
  },
  {
    id: 'r-viagem-historia',
    kind: 'historia',
    setId: 'viagem-a2',
    title: 'The missed connection',
    nodes: [
      {
        id: 'start',
        text: 'Your first flight lands late. You have only twenty minutes to catch your connection. The airport is huge.',
        choices: [
          { label: 'Run to the gate', to: 'run' },
          { label: 'Ask someone for help', to: 'ask' },
        ],
      },
      {
        id: 'run',
        text: 'You run through the airport with your carry-on, but you go the wrong way. When you arrive, the gate is closed. You missed your flight.',
        choices: [{ label: 'Go to the service desk', to: 'desk' }],
      },
      {
        id: 'ask',
        text: 'A staff member checks your boarding pass and takes you through a fast lane. You arrive at the gate just in time!',
      },
      {
        id: 'desk',
        text: 'The agent is kind. She books you on the next flight and gives you a meal voucher. Not a bad ending after all.',
      },
    ],
    questions: [{ q: 'Why is the passenger in a hurry?', options: ['The first flight landed late', 'They lost their suitcase', 'They forgot the passport'], answer: 0 }],
    words: ['carry-on', 'boarding pass', 'to miss a flight', 'to land'],
  },
  {
    id: 'r-restaurante-texto',
    kind: 'texto',
    setId: 'restaurante-a2',
    title: 'Dinner for two',
    body:
      'On Friday, Ana booked a table at a small Thai restaurant. The waiter brought the menu and two glasses of still water. ' +
      'They shared a starter and ordered a spicy curry as a main course. The food was delicious, but very spicy! ' +
      'At the end, they were too full for dessert. Ana paid the bill and left a tip for the friendly waiter.',
    questions: [
      { q: 'What kind of restaurant was it?', options: ['Italian', 'Thai', 'Brazilian'], answer: 1 },
      { q: 'Why didn’t they order dessert?', options: ['They were full', 'It was expensive', 'There was no dessert'], answer: 0 },
      { q: 'Who paid the bill?', options: ['The waiter', 'Her friend', 'Ana'], answer: 2 },
    ],
    words: ['to book a table', 'waiter', 'menu', 'still water', 'starter', 'spicy', 'main course', 'to be full', 'bill', 'tip'],
  },
  {
    id: 'r-restaurante-dialogo',
    kind: 'dialogo',
    setId: 'restaurante-a2',
    title: 'Ready to order?',
    body:
      'Waiter: Hi! Are you ready to order?\n' +
      'Sam: Yes. Is the chicken soup spicy?\n' +
      'Waiter: Just a little.\n' +
      'Sam: Great, I’ll have the soup and the fish, please.\n' +
      'Waiter: Anything to drink?\n' +
      'Sam: Still water, please. And can I pay by card later?\n' +
      'Waiter: Of course.',
    questions: [
      { q: 'Is the soup very spicy?', options: ['Yes, very', 'Just a little', 'Not at all'], answer: 1 },
      { q: 'What does Sam drink?', options: ['Juice', 'Still water', 'Coffee'], answer: 1 },
      { q: 'How will Sam pay?', options: ['By card', 'In cash', 'He won’t pay'], answer: 0 },
    ],
    words: ['to order', 'spicy', 'still water'],
  },
  {
    id: 'r-medico-texto',
    kind: 'texto',
    setId: 'medico-a2',
    title: 'A bad cold',
    body:
      'Pedro woke up with a sore throat and a headache. By lunchtime he had a fever, so he made an appointment with his doctor. ' +
      'The doctor said it was just a bad cold. She gave him a prescription for a painkiller and told him to drink lots of water. ' +
      'Pedro went to the pharmacy on his way home. Three days later, he was getting better.',
    questions: [
      { q: 'What did Pedro feel first?', options: ['A fever', 'A sore throat and a headache', 'Dizzy'], answer: 1 },
      { q: 'What did the doctor give him?', options: ['A prescription', 'A check-up', 'Nothing'], answer: 0 },
      { q: 'When was he getting better?', options: ['The next day', 'Three days later', 'A week later'], answer: 1 },
    ],
    words: ['sore throat', 'headache', 'fever', 'appointment', 'prescription', 'painkiller', 'pharmacy', 'to get better'],
  },
  {
    id: 'r-escritorio-dialogo',
    kind: 'dialogo',
    setId: 'escritorio-a2',
    title: 'Before the meeting',
    body:
      'Kim: Hi, Raj. Are you coming to the meeting?\n' +
      'Raj: Yes, but I’m running late. I still have to update the spreadsheet.\n' +
      'Kim: No problem. When is the deadline?\n' +
      'Raj: Tomorrow. I need to hand it in before noon.\n' +
      'Kim: Let’s schedule a quick call after lunch if you need help.\n' +
      'Raj: Thanks! You’re the best coworker.',
    questions: [
      { q: 'Why is Raj late?', options: ['He has to update a spreadsheet', 'The printer is broken', 'He is off today'], answer: 0 },
      { q: 'When is the deadline?', options: ['Today', 'Tomorrow', 'Next week'], answer: 1 },
      { q: 'What does Kim suggest?', options: ['A call after lunch', 'Cancel the meeting', 'Work on Monday'], answer: 0 },
    ],
    words: ['meeting', 'to run late', 'spreadsheet', 'deadline', 'to hand in', 'to schedule', 'coworker'],
  },
];

export const READING_KINDS: Record<ReadingKind, { label: string; description: string }> = {
  texto: { label: 'Texto', description: 'Um texto curto para ler no seu nível.' },
  dialogo: { label: 'Diálogo', description: 'Uma conversa a duas vozes, do jeito que se fala.' },
  historia: { label: 'História', description: 'Você escolhe o caminho; a história muda com você.' },
};

/** Modo demonstração: escolhe uma leitura local que combine com tipo e conjunto. */
export function generateReading(kind: ReadingKind, setId: string | null, alreadyRead: string[]): Reading | null {
  const pool = READINGS.filter((r) => r.kind === kind && (!setId || r.setId === setId));
  return pool.find((r) => !alreadyRead.includes(r.id)) ?? pool[0] ?? null;
}

export function getReading(id: string): Reading | undefined {
  return READINGS.find((r) => r.id === id);
}
