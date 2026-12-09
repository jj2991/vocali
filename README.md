# Vocali (nome provisório)

App de estudo de idiomas para iPhone e Android, feito com Expo (SDK 58), React Native, TypeScript e Expo Router. Ele usa a experiência da referência como guia funcional, mas tem nome, mascote (Lumi), visual e conteúdo próprios. Funciona sozinho: os dados ficam no aparelho, separados por usuário, e nada foi importado da referência.

## Instalar e iniciar

Pré-requisito: Node.js 20 ou mais recente.

```bash
cd app-idiomas
npm install
npx expo start
```

Outros comandos:

```bash
npm run typecheck   # checagem de tipos (tsc --noEmit)
npm test            # 44 testes automatizados (Jest)
```

Se os testes de percurso faltarem memória numa máquina pequena, use `NODE_OPTIONS=--max-old-space-size=4096 npm test`.

## Abrir no celular

**Funciona no Expo Go**, sem build de desenvolvimento.

1. Instale o **Expo Go** (App Store ou Google Play), numa versão compatível com o **SDK 58** (a atual das lojas).
2. No computador, rode `npx expo start`.
3. **iPhone:** aponte a Câmera para o QR code do terminal. **Android:** no Expo Go, toque em "Scan QR code".
4. O celular precisa estar no mesmo Wi-Fi que o computador. Se não conectar, use `npx expo start --tunnel`.

Prévia no navegador: https://claude.ai/artifact/GuQagKNy25dn8eVwUeuvcR (mesmo código exportado para a web; `docs/montar-previa-web.py` monta a página).

## Roteiro de 5 minutos

1. **Abrir (20 s):** o app abre direto na **Jornada**, sem tela de login, já com dados de exemplo. A missão AGORA é "Aprender 10 palavras", em 8 de 10.
2. **Fazer a missão (1 min 30 s):** toque em **Começar**. Responda as 4 palavras que faltam (erre uma de propósito para vê-la voltar no fim). No resultado, guarde a palavra errada na Caixa e toque em **Voltar para a Jornada**: a missão AGORA mudou.
3. **Ver o efeito (40 s):** na aba **Hoje**, o plano avançou. Abra o sino ou a **Lumi** (aba Conta) para ver o XP novo no extrato.
4. **Anotar (1 min):** toque no botão **Anotar** (canto inferior), escolha **Correção**, escreva `"I have 30 years" → "I am 30 years old"` e toque em **Anotar e continuar**. Anote mais uma e feche. Em **Praticar › Caixa**, filtre por tipo e busque.
5. **Conversar (1 min):** em **Praticar › Conversar com IA**, abra **Conversa livre** e responda 5 vezes (ex.: "i have went to the beach"). Toque em **Encerrar e ver correções** e guarde uma correção.
6. **Voltar com segurança (20 s):** abra **Praticar › Jogos › Partida**, responda uma rodada e toque em Voltar (ou no botão Voltar do Android): aparece a confirmação.
7. **Reabrir (30 s):** feche o app de vez e abra de novo. Tudo continua lá (missão, Caixa, XP).

Para começar do zero: **Conta › Configurações › Apagar meus dados de estudo**. Para voltar ao exemplo: **Restaurar dados de exemplo**.

## Onde mudar cada coisa

| O que | Onde |
|---|---|
| Nome, slogan, cores, espaçamentos | `src/config/brand.ts` (e `name` em `app.json`) |
| Componentes visuais | `src/ui/index.tsx`, `src/ui/extra.tsx` |
| Telas e navegação | `src/app/` (cada arquivo é uma rota; abas em `src/app/(tabs)/_layout.tsx`; todas as rotas em `src/app/_layout.tsx`) |
| Jornada (fases, ciclos, missões, desafio da semana) | `src/domain/journey.ts` |
| Plano de hoje e rotina | `src/domain/plan.ts`, `src/domain/routine.ts` |
| XP, metas e estágios da Lumi | `src/domain/xp.ts` (`XP_RULES`, `GOALS`, `STAGES`) |
| Conquistas | `src/domain/achievements.ts` |
| Repetição espaçada | `src/domain/srs.ts` (`SRS_RULES`) |
| Vocabulário, jogos, exercícios, Caixa | `src/domain/vocab.ts`, `games.ts`, `exercises.ts`, `inbox.ts` |
| Conteúdo original (palavras, leituras, roteiros, alunos fictícios) | `src/content/` |
| Ações que gravam dados (todas puras e testáveis) | `src/state/actions.ts` |
| Tudo o que é calculado a partir dos dados | `src/domain/derive.ts` |
| Dados de demonstração | `src/features/demo/seed.ts` |
| Contas locais | `src/features/auth/authService.ts` |
| Gravação no aparelho | `src/storage/` |

Documentos: `docs/mapa-funcional.md` (45 fluxos com critério de aceite e situação), `docs/levantamento-referencia.md` (notas do levantamento), `docs/melhorias-futuras.md`.

## Integrações

| Integração | Situação | O que falta |
|---|---|---|
| Contas e dados | **Sem login (pedido do Jorge):** o app cria um perfil local na primeira abertura, com dados de exemplo. Os dados ficam só neste aparelho. O código de contas (`authService.ts`) continua no projeto, mas sem telas, caso o login volte a ser necessário. | Backend próprio (ex.: Supabase) e `EXPO_PUBLIC_BACKEND_URL` / `EXPO_PUBLIC_BACKEND_ANON_KEY`. `src/storage/` é o ponto de troca. |
| IA (conversa, leituras, exercícios, temas livres, baralhos) | **Modo demonstração**, com aviso na tela: roteiros, biblioteca local e regras simples | Um endpoint de IA no backend próprio. Os pontos de troca são `generateReading`, `topicScenario`/`SCENARIOS`, `buildExercise` e `correct`. |
| Comunidade e professor | **Modo demonstração:** alunos fictícios, mensagens só no aparelho | Backend próprio com perfis e mensagens reais. |
| Lembretes por e-mail | Preferência salva | Envio de e-mail pelo backend. |
| Lembrete diário | Preferência salva, sem notificação | `expo-notifications` (ver melhorias futuras). |
| Login com Google | Removido junto com a tela de login | IDs OAuth em `EXPO_PUBLIC_GOOGLE_*_CLIENT_ID`, se o login voltar. |

Copie `.env.example` para `.env` só quando for ativar alguma delas.

## O que foi testado e onde

- **Testes automatizados (Jest, rodando no Node):**
  - 44 testes passando: 26 de regras, 6 de contas, 1 do botão contra toque duplo, e 11 percursos entre telas com o roteador real.
  - Os percursos cobrem: abrir direto na Jornada, persistência ao reabrir, sair no meio com confirmação, falha ao gravar com nova tentativa e a abertura de todas as áreas.
- **Typecheck:** `tsc --noEmit` sem erros.
- **Empacotamento:** `npx expo export --platform ios --platform android` gera os dois pacotes sem erro.
- **Não testado:** iPhone, Android ou simulador. O app ainda não foi aberto num aparelho. O teclado, as áreas seguras e o botão Voltar do Android foram tratados no código, mas precisam ser conferidos no aparelho.

## Limitações conhecidas

- **Bloqueados:**
  - Teste de nivelamento: não foi aberto na referência.
  - Quadro (tela infinita).
  - Google Agenda e Pausar semana.
- O conteúdo é pequeno e de inglês A2: 6 conjuntos de 12 palavras e 7 leituras. Os temas sem conteúdo aparecem como "requer IA".
- Os dados ficam só no aparelho: desinstalar o app apaga tudo.
- As hipóteses sobre o que não pôde ser verificado na referência estão listadas no fim do mapa funcional.
