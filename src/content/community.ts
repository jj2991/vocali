/**
 * Comunidade em modo demonstração: alunos FICTÍCIOS (não são pessoas reais da referência).
 * Mensagens ficam só no aparelho e recebem uma resposta automática.
 * Com backend próprio, perfis e mensagens passariam a ser reais.
 */
export interface Peer {
  id: string;
  name: string;
  handle: string;
  speaks: string;
  studies: string;
  bio?: string;
  interests: string[];
  activeDaysAgo: number;
  autoReply: string;
}

export const INTERESTS = ['Viagens', 'Música', 'Arte', 'Natureza', 'Filmes e séries', 'Livros', 'Negócios', 'Tecnologia', 'Ciência', 'Esportes', 'Culinária'];

export const PEERS: Peer[] = [
  { id: 'p1', name: 'Bruna K.', handle: 'bruna-k', speaks: 'Português', studies: 'Inglês A2', bio: 'Quero viajar sozinha no ano que vem.', interests: ['Viagens', 'Música'], activeDaysAgo: 1, autoReply: 'Hi! Nice to meet you. Where would you like to travel?' },
  { id: 'p2', name: 'Tom W.', handle: 'tom-w', speaks: 'Inglês', studies: 'Português B1', bio: 'Native speaker, happy to help.', interests: ['Livros', 'Natureza'], activeDaysAgo: 3, autoReply: 'Hey! Happy to practise. What do you like to read?' },
  { id: 'p3', name: 'Diego R.', handle: 'diego-r', speaks: 'Português', studies: 'Inglês B1', interests: ['Tecnologia', 'Esportes'], activeDaysAgo: 5, autoReply: 'Hello! Do you work with tech too?' },
  { id: 'p4', name: 'Aiko S.', handle: 'aiko-s', speaks: 'Japonês', studies: 'Inglês A2', bio: 'I love cooking and films.', interests: ['Culinária', 'Filmes e séries'], activeDaysAgo: 2, autoReply: 'Hi! What is your favourite film?' },
  { id: 'p5', name: 'Marcos L.', handle: 'marcos-l', speaks: 'Português', studies: 'Inglês A1', interests: ['Negócios'], activeDaysAgo: 12, autoReply: 'Hi! I am a beginner too. How are you?' },
  { id: 'p6', name: 'Clara M.', handle: 'clara-m', speaks: 'Espanhol', studies: 'Inglês B2', bio: 'Art student from Valencia.', interests: ['Arte', 'Viagens', 'Música'], activeDaysAgo: 0, autoReply: 'Hello! Have you ever been to Spain?' },
];

export const WEEK_THEME = { title: 'Uma viagem', prompt: 'Conte sobre um lugar que você visitou ou quer visitar, e por quê.' };
