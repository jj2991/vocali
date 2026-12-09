# Mapa funcional (v0.2)

Referência funcional: a conta do Jorge na referência, levantada em 2026-12-04 só em modo consulta (notas em `levantamento-referencia.md`). O app novo tem identidade própria (nome provisório **Vocali**, mascote **Lumi**), conteúdo original e nenhum dado importado.

**Decisões do Jorge (2026-12-04): sem tela de login, e "Tudo liberado".** Não copiamos os limites do plano gratuito nem o bloqueio PRO. Tudo o que a referência oferece no PRO e que funciona sem servidor (Caderno, temas, vários conjuntos) está aberto. O que depende de IA ou de outras pessoas funciona em **modo demonstração**, com aviso visível na tela.

## Legenda

- **Na referência:**
  - **Confirmado**: visto na tela durante o levantamento.
  - **Inferido**: a tela existe, mas o resultado da ação não foi verificado, porque alteraria o histórico, gastaria créditos ou enviaria mensagens. O app segue uma hipótese documentada.
  - **Bloqueado**: não dá para reproduzir sem uma decisão ou sem uma integração externa.
- **No app:**
  - **Implementado e testado**: coberto por teste automatizado.
  - **Implementado, validar**: existe e passa no typecheck e no empacotamento, mas falta teste automatizado ou validação num aparelho.
  - **Bloqueado**: não implementado; o motivo está na coluna de critério.

## Fluxos

| ID | Fluxo | Na referência | Tela no app | Critério de aceite (verificável) | Como testar | No app |
|---|---|---|---|---|---|---|
| F01 | Abrir o app sem login | Decisão do Jorge (2026-12-04): sem tela de login | Jornada | Primeira abertura cria um perfil local com dados de exemplo e cai na Jornada; reabrir não cria outro perfil | percursos "sem tela de login" e "reabrir não cria outro perfil" | Implementado e testado |
| F02 | Dados de exemplo | Próprio do app | Configurações › Restaurar / Apagar | Exemplo: 8 palavras vistas e 4 anotações; apagar deixa tudo vazio e persiste | percurso "reabrir não cria outro perfil" | Implementado e testado |
| F03 | Recuperar senha | Inferido | — | — | — | Fora do escopo: sem login, por decisão do Jorge (o serviço continua testado em `conta.test.ts`) |
| F04 | Isolamento por usuário | Requisito | — (perfil único no aparelho) | Dados gravados por perfil; perfis diferentes não se veem | `conta.test.ts` | Implementado e testado (na camada de dados) |
| F05 | Jornada: fases, ciclos e 8 missões em ordem | Confirmado | aba Jornada | 4 fases × 4 ciclos × 8 missões; uma missão por vez; card AGORA + "A seguir"; contagem para o marco | `regras.test.ts` (jornada) | Implementado e testado |
| F06 | Missão conclui ao fazer a atividade certa | Inferido | Jornada → atividade | Aprender 10 soma palavras do conjunto do ciclo; conversa só conta com 5+ turnos; Cronometrado com 8+ acertos; Sobrevivência com 5+ rodadas | `regras.test.ts`; percurso "missão de vocabulário" | Implementado e testado |
| F07 | Trocar tema do ciclo | Confirmado (botão); resultado inferido | Jornada › Trocar tema → Novo conjunto | O ciclo passa a usar o conjunto escolhido, que entra na estante | `regras.test.ts` (setCycleTheme) | Implementado, validar |
| F08 | Desafio da semana e pérolas | Confirmado | Jornada, Progresso, Lumi | Seg–Dom: 2 dias equilibrados, 3 partidas, 2 conversas de 5 turnos; semana cumprida = 1 pérola que não some | `regras.test.ts` | Implementado e testado |
| F09 | Marcos da fase | Confirmado (nome e lugar) | Jornada › Marcos, Notificações | Fechar as 32 missões de uma fase registra o marco | — | Implementado, validar |
| F10 | Plano de hoje | Confirmado | aba Hoje | Mostra missão AGORA + blocos da rotina do dia, "X de Y concluídas · faltam N min"; dia fecha quando tudo está feito (+20 XP) | `regras.test.ts` (plan) | Implementado e testado |
| F11 | Concluir bloco da rotina | Inferido | Hoje › Concluir | Conta uma vez por dia por bloco (toque repetido não duplica) | `regras.test.ts` (completeBlock) | Implementado e testado |
| F12 | Semana / mês da rotina | Confirmado | Hoje › Semana | Lista dias com blocos ou "descanso"; alterna semana e mês | percurso "todas as áreas" | Implementado, validar |
| F13 | Editar rotina | Confirmado | Minha rotina | Adicionar/remover blocos e minutos; salvar avisa que vale a partir de amanhã | `regras.test.ts` (scheduleRoutine) | Implementado e testado (regra); tela a validar |
| F14 | Vocabulário do dia | Confirmado | Vocabulário | Revisar quando há vencidas; senão "Aprender 10"; estante vazia pede um conjunto | `regras.test.ts` (dailyCard) | Implementado e testado |
| F15 | Estante de conjuntos | Confirmado | Vocabulário | Progresso por conjunto (novas/aprendendo/dominadas); tirar da estante mantém o histórico | percurso "missão de vocabulário" | Implementado e testado ("Tirar da estante" a validar) |
| F16 | Sessão de palavras (múltipla escolha) | Confirmado (tela); resultado inferido | Vocabulário › Aprender 10 / Fixar | Termo + classe + exemplo + 4 opções; errou volta 1× no fim; resultado mostra erros com "Guardar na Caixa"; XP +10 | percursos "missão de vocabulário" e "sair da sessão" | Implementado e testado |
| F17 | Sair da sessão no meio | Confirmado (botão) | Sessão (Voltar/gesto/Android) | Pede confirmação; respostas já dadas ficam salvas | percurso "sair da sessão" | Implementado e testado |
| F18 | Ver palavras e "Guardar na Caixa" | Confirmado | Vocabulário › Ver as palavras | Lista com estágio; guardar 2× não duplica | `regras.test.ts` (addNote) | Implementado e testado |
| F19 | Novo conjunto (tema + nível) | Confirmado | Vocabulário › Novo conjunto | Temas com conteúdo local entram na estante; os demais aparecem como "requer IA" | percurso "todas as áreas" | Implementado, validar |
| F20 | Caixa: anotar (5 tipos) | Confirmado (formulário); salvar inferido | Botão Anotar (quase todas as telas) | Campo principal obrigatório; segundo opcional; duplicata recusada; "Anotar e continuar" limpa e mantém o foco | percursos "Caixa" e "Anotar e continuar" | Implementado e testado |
| F21 | Caixa: acervo, arquivados, filtro, busca, editar, excluir | Confirmado (abas e filtro) | Caixa | Filtra por tipo e texto; arquivar move de aba; excluir pede confirmação | percurso "Caixa" | Implementado e testado |
| F22 | Caixa: revisão espaçada | Inferido | Caixa › Revisar | Mostra vencidas; Lembrei/Não lembrei reagenda; +3 XP | `regras.test.ts` (reviewNote) | Implementado e testado (regra); tela a validar |
| F23 | Jogos do dia (3 modos) | Confirmado (modos citados); jogo inferido | Jogos | Partida (10), Cronometrado (60 s), Sobrevivência (3 vidas); exige 4+ palavras vistas; erros viram anotações | `regras.test.ts`; percurso "jogo" | Implementado e testado (baralho vem da estante, sem IA) |
| F24 | Leituras (texto, diálogo, história ramificada) | Confirmado (tela); geração inferida | Leituras | Gera por tipo e conjunto; perguntas contam uma vez; palavras do texto vão para a Caixa | percurso "todas as áreas" | Implementado, validar (biblioteca local: modo demo) |
| F25 | Exercícios a partir da Caixa | Confirmado (tela); geração inferida | Exercícios | Gera até 5 itens das anotações; rascunho salvo; entregar exige todas as respostas; +25 XP | percurso "exercício" | Implementado e testado (modelo fixo: modo demo) |
| F26 | Conversa com IA | Confirmado (tons, cenários); conversa inferida | Conversar | A IA começa; 5 turnos cumprem a missão; correções podem ir para a Caixa | percurso "conversa de 5 turnos" | Implementado e testado (roteiro + regras: modo demo) |
| F27 | Comunidade: alunos, filtros, tema da semana | Confirmado (estrutura) | Comunidade | Lista alunos fictícios com filtro por interesse | percurso "todas as áreas" | Implementado, validar (alunos fictícios: modo demo) |
| F28 | Comunidade: mensagens | Inferido | Comunidade › aluno | Enviar grava a conversa; resposta automática uma vez; conta para a missão | percurso "todas as áreas" | Implementado, validar (local: modo demo) |
| F29 | Publicar meu perfil | Confirmado (botão) | Comunidade › Meu perfil | Exige 1+ interesse; marca como publicado | — | Implementado, validar (local: modo demo) |
| F30 | Progresso: semana/mês, recorde, equilíbrio, áreas, retrato | Confirmado | aba Progresso | Minutos e dias do período; equilíbrio vs alvo do nível (A2 80/20); retrato por estágio | `regras.test.ts` (periodStats, streak) | Implementado e testado (regra); tela a validar |
| F31 | Mascote: estágios, meta, semana, conquistas, extrato | Confirmado | Lumi | 5 estágios (500 XP no 2º), meta 20/40/80 com bônus +20 fora da conta, 14 conquistas, extrato desde +40 | `regras.test.ts` (xp, conquistas) | Implementado e testado |
| F32 | Nível (CEFR) | Confirmado | topo › nível | Lista A1–C2 com descrição; escolher atualiza o nível | percurso "todas as áreas" | Implementado, validar |
| F33 | Teste de nivelamento | Confirmado (botão); teste não aberto | — | — | — | Bloqueado: conteúdo do teste não foi visto (refazer o teste alteraria o nível do Jorge) |
| F34 | Cronômetro de estudo | Confirmado (5–60 min) | topo › cronômetro | Conta o tempo, pausa e registra minutos no Progresso | — | Implementado, validar |
| F35 | Notificações (sino) | Confirmado (painel vazio) | topo › sino | Lista conquistas e marcos; badge some ao abrir | — | Implementado, validar |
| F36 | Meu perfil | Confirmado (nomes dos campos) | Conta › Meu perfil | Nome, idioma, presença da Lumi, lembrete + hora, sons | — | Implementado, validar (lembrete é só preferência) |
| F37 | Configurações | Confirmado | Conta › Configurações | Tema claro/escuro/sistema; avisos; restaurar exemplo; apagar dados | — | Implementado, validar |
| F38 | Professor | Confirmado (convite) | Conta › Meus professores | Mostra código e compartilha convite | — | Implementado, validar (sem vínculo real: modo demo) |
| F39 | Tutorial | Confirmado (4 etapas) | Conta › Como funciona | 4 passos com voltar/próximo | — | Implementado, validar |
| F40 | Caderno | Confirmado (PRO) | Praticar/Conta › Caderno | Páginas por matéria, busca, editar, excluir com confirmação | — | Implementado, validar |
| F41 | Quadro (tela infinita) | Confirmado (PRO) | — | — | — | Bloqueado: precisa de biblioteca de desenho; ver melhorias futuras |
| F42 | Google Agenda e Pausar semana | Confirmado (botões) | — | — | — | Bloqueado: Agenda exige integração Google; Pausar não foi testado na referência |
| F43 | Recuperação após falha ao gravar | Requisito | todas as gravações | Erro visível, nada muda, o que foi digitado fica, nova tentativa funciona | percurso "falha ao gravar" | Implementado e testado |
| F44 | Toque duplo não duplica | Requisito | todos os botões | Ação roda uma vez enquanto a anterior não termina; ações com id são idempotentes | `botao.test.tsx`; `regras.test.ts` | Implementado e testado |
| F45 | Persistência ao reabrir | Requisito | todas | Fechar e abrir o app mantém Jornada, Vocabulário, Caixa e XP | percursos "missão de vocabulário", "Caixa", "exercício" | Implementado e testado |

## Hipóteses a revisar

Todas estão marcadas no código com `HIPÓTESE` ou `Inferido`:

- O que acontece depois de responder na sessão de palavras: erro volta uma vez no fim e a primeira resposta agenda a revisão.
- Os limites dos estágios do mascote depois do 2º (1500, 3500, 7000 XP).
- O que conta como "fechar o dia": missão do dia e todos os blocos da rotina.
- A divisão entre input e produção: vocabulário, jogos e leituras são input; conversa, exercício e mensagem são produção.
- Os critérios de 3 conquistas: voltar depois de 7 dias, estudar tarde da noite e a conquista secreta.
- Cada erro no jogo vira uma anotação de Vocabulário.
- A revisão da Caixa usa a mesma repetição espaçada das palavras.
