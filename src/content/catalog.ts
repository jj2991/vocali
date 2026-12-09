/**
 * Catálogo de conjuntos de vocabulário (conteúdo original escrito para este app).
 * Na referência, cada conjunto é um tema + nível. Temas sem conteúdo local exigem IA (backend próprio).
 */
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const LEVEL_INFO: Record<Level, { name: string; description: string }> = {
  A1: { name: 'Iniciante', description: 'Reconheço palavras e frases muito simples sobre mim e o que está à minha volta.' },
  A2: { name: 'Pré-intermediário', description: 'Entendo e digo o básico sobre mim. Formo frases simples, mas prefiro que falem devagar comigo.' },
  B1: { name: 'Intermediário', description: 'Me viro em viagens e conversas do dia a dia, e conto experiências com alguma segurança.' },
  B2: { name: 'Intermediário superior', description: 'Converso com fluência razoável, entendo textos mais longos e defendo uma opinião.' },
  C1: { name: 'Avançado', description: 'Uso o idioma com flexibilidade no trabalho e nos estudos, inclusive em assuntos complexos.' },
  C2: { name: 'Proficiente', description: 'Entendo praticamente tudo e me expresso com precisão e naturalidade.' },
};

export type PartOfSpeech = 'substantivo' | 'verbo' | 'adjetivo' | 'advérbio' | 'expressão';

export interface Word {
  id: string;
  term: string;
  translation: string;
  pos: PartOfSpeech;
  example: string;
}

export interface VocabSet {
  id: string;
  theme: string;
  level: Level;
  words: Word[];
}

/** Temas sugeridos (todos). Os que têm conteúdo local aparecem como "prontos". */
export const THEMES = [
  'Viagem e aeroporto',
  'No restaurante',
  'No médico',
  'No escritório',
  'Esportes e lazer',
  'Tecnologia do dia a dia',
  'Sentimentos',
  'Natureza e animais',
  'Casa e reformas',
  'Festas e celebrações',
  'Direções e trânsito',
  'Hotel e hospedagem',
  'Roupas e moda',
  'Dinheiro e pagamentos',
  'Estudos e escola',
  'Amigos e relacionamentos',
  'Cozinha e receitas',
  'Saúde e hábitos',
] as const;

type Raw = [term: string, translation: string, pos: PartOfSpeech, example: string];

function build(id: string, theme: string, level: Level, raw: Raw[]): VocabSet {
  return {
    id,
    theme,
    level,
    words: raw.map(([term, translation, pos, example], i) => ({ id: `${id}-${i + 1}`, term, translation, pos, example })),
  };
}

export const SETS: VocabSet[] = [
  build('viagem-a2', 'Viagem e aeroporto', 'A2', [
    ['suitcase', 'mala', 'substantivo', 'My suitcase is too heavy to carry upstairs.'],
    ['boarding pass', 'cartão de embarque', 'substantivo', 'Keep your boarding pass in your pocket.'],
    ['window seat', 'assento na janela', 'substantivo', 'I always ask for a window seat.'],
    ['to land', 'pousar', 'verbo', 'We will land in about twenty minutes.'],
    ['to take off', 'decolar', 'verbo', 'The plane took off an hour late.'],
    ['customs', 'alfândega', 'substantivo', 'It took ages to get through customs.'],
    ['round trip', 'ida e volta', 'substantivo', 'A round trip is cheaper on weekdays.'],
    ['layover', 'escala', 'substantivo', 'We have a three-hour layover in Lisbon.'],
    ['to miss a flight', 'perder o voo', 'expressão', 'Hurry up or we will miss our flight!'],
    ['carry-on', 'bagagem de mão', 'substantivo', 'Liquids in your carry-on must be small.'],
    ['jet lag', 'cansaço da viagem (fuso)', 'substantivo', 'My jet lag lasted almost a week.'],
    ['aisle', 'corredor', 'substantivo', 'Can I have a seat next to the aisle?'],
  ]),
  build('restaurante-a2', 'No restaurante', 'A2', [
    ['menu', 'cardápio', 'substantivo', 'Could we see the menu, please?'],
    ['to order', 'pedir', 'verbo', 'Are you ready to order?'],
    ['bill', 'conta', 'substantivo', 'Can we have the bill, please?'],
    ['tip', 'gorjeta', 'substantivo', 'We left a small tip on the table.'],
    ['starter', 'entrada', 'substantivo', 'Let’s share a starter first.'],
    ['main course', 'prato principal', 'substantivo', 'Fish is my favourite main course.'],
    ['spicy', 'apimentado', 'adjetivo', 'Is this soup very spicy?'],
    ['to book a table', 'reservar uma mesa', 'expressão', 'I booked a table for eight o’clock.'],
    ['waiter', 'garçom', 'substantivo', 'The waiter brought us some water.'],
    ['takeaway', 'para viagem', 'substantivo', 'Let’s get a takeaway tonight.'],
    ['to be full', 'estar satisfeito', 'expressão', 'No dessert for me, I’m full.'],
    ['still water', 'água sem gás', 'substantivo', 'A bottle of still water, please.'],
  ]),
  build('medico-a2', 'No médico', 'A2', [
    ['appointment', 'consulta', 'substantivo', 'I have an appointment at ten.'],
    ['headache', 'dor de cabeça', 'substantivo', 'Too much screen time gives me a headache.'],
    ['fever', 'febre', 'substantivo', 'She stayed home with a fever.'],
    ['prescription', 'receita médica', 'substantivo', 'You need a prescription for this medicine.'],
    ['to feel dizzy', 'sentir tontura', 'expressão', 'I feel dizzy when I stand up quickly.'],
    ['sore throat', 'dor de garganta', 'substantivo', 'Hot tea helps with a sore throat.'],
    ['to cough', 'tossir', 'verbo', 'He coughed all night.'],
    ['pharmacy', 'farmácia', 'substantivo', 'Is there a pharmacy near here?'],
    ['painkiller', 'analgésico', 'substantivo', 'Take a painkiller after lunch.'],
    ['to get better', 'melhorar', 'expressão', 'I hope you get better soon.'],
    ['allergic', 'alérgico', 'adjetivo', 'I’m allergic to peanuts.'],
    ['check-up', 'exame de rotina', 'substantivo', 'I go for a check-up every year.'],
  ]),
  build('escritorio-a2', 'No escritório', 'A2', [
    ['meeting', 'reunião', 'substantivo', 'The meeting starts at nine sharp.'],
    ['deadline', 'prazo', 'substantivo', 'The deadline is next Friday.'],
    ['coworker', 'colega de trabalho', 'substantivo', 'My coworker helped me with the report.'],
    ['to hand in', 'entregar', 'expressão', 'Please hand in your timesheet today.'],
    ['spreadsheet', 'planilha', 'substantivo', 'I updated the spreadsheet with the new prices.'],
    ['to be off', 'estar de folga', 'expressão', 'I’m off on Monday.'],
    ['boss', 'chefe', 'substantivo', 'My boss is very patient.'],
    ['to schedule', 'agendar', 'verbo', 'Let’s schedule a call for tomorrow.'],
    ['busy', 'ocupado', 'adjetivo', 'Sorry, I’m busy right now.'],
    ['to run late', 'estar atrasado', 'expressão', 'I’m running late, start without me.'],
    ['printer', 'impressora', 'substantivo', 'The printer is out of paper again.'],
    ['to log in', 'entrar (no sistema)', 'expressão', 'I can’t log in to my email.'],
  ]),
  build('dinheiro-a2', 'Dinheiro e pagamentos', 'A2', [
    ['cash', 'dinheiro vivo', 'substantivo', 'Do you accept cash?'],
    ['change', 'troco', 'substantivo', 'Keep the change.'],
    ['receipt', 'recibo', 'substantivo', 'Can I have a receipt, please?'],
    ['cheap', 'barato', 'adjetivo', 'This market is really cheap.'],
    ['expensive', 'caro', 'adjetivo', 'Rent is expensive in big cities.'],
    ['to save', 'economizar', 'verbo', 'I’m saving for a new bike.'],
    ['to borrow', 'pegar emprestado', 'verbo', 'Can I borrow ten dollars?'],
    ['to lend', 'emprestar', 'verbo', 'She lent me her umbrella.'],
    ['discount', 'desconto', 'substantivo', 'Students get a ten percent discount.'],
    ['to afford', 'ter condições de pagar', 'verbo', 'I can’t afford a new car.'],
    ['bank account', 'conta bancária', 'substantivo', 'I opened a bank account online.'],
    ['to pay by card', 'pagar com cartão', 'expressão', 'Can I pay by card?'],
  ]),
  build('casa-a2', 'Casa e reformas', 'A2', [
    ['to move house', 'mudar de casa', 'expressão', 'We moved house last spring.'],
    ['landlord', 'proprietário (do aluguel)', 'substantivo', 'Our landlord fixed the heater.'],
    ['to paint', 'pintar', 'verbo', 'We painted the bedroom blue.'],
    ['leak', 'vazamento', 'substantivo', 'There is a leak under the sink.'],
    ['to fix', 'consertar', 'verbo', 'Can you fix the door handle?'],
    ['tidy', 'arrumado', 'adjetivo', 'Her desk is always tidy.'],
    ['stairs', 'escada', 'substantivo', 'The stairs are very steep.'],
    ['to plug in', 'ligar na tomada', 'expressão', 'Plug in the kettle, please.'],
    ['neighbour', 'vizinho', 'substantivo', 'Our neighbour has a noisy dog.'],
    ['drawer', 'gaveta', 'substantivo', 'The keys are in the top drawer.'],
    ['to tidy up', 'arrumar', 'expressão', 'Let’s tidy up before the guests arrive.'],
    ['rent', 'aluguel', 'substantivo', 'The rent is due on the fifth.'],
  ]),
];

export function getSet(id: string): VocabSet | undefined {
  return SETS.find((s) => s.id === id);
}

export function findWord(wordId: string): { set: VocabSet; word: Word } | undefined {
  for (const set of SETS) {
    const word = set.words.find((w) => w.id === wordId);
    if (word) return { set, word };
  }
  return undefined;
}

export function setsFor(level: Level): VocabSet[] {
  return SETS.filter((s) => s.level === level);
}
