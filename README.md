# Vocali (nome provisório)

App de idiomas para iPhone e Android, feito com Expo (SDK 58), React Native, TypeScript e Expo Router. O visual azul-marinho com vidro (tema claro e escuro) foi mantido da versão anterior.

Ao abrir o app, a pessoa escolhe o idioma pela bandeira: **inglês** (americano) ou **espanhol** (da América Latina). Cada idioma tem as mesmas duas abas e o seu próprio progresso. O app lembra o último idioma escolhido, e a bandeira no canto da tela volta para a escolha.

- **Teste de proficiência:** escolha um tema e faça uma prova de 65 questões (10 por nível, A1 a C2, mais 5 de leitura), com 40 segundos por questão. No fim, o app mostra o nível estimado e explica cada questão no idioma estudado (em inglês ou em espanhol), inclusive as corretas.
- **Palavras do dia:** 10 palavras ou expressões por dia, com tradução, pronúncia (IPA e áudio), exemplo e um treino rápido. O progresso fica salvo no aparelho.

A versão anterior (v0.2, com Jornada, Caixa, Jogos etc.) está guardada em `app-idiomas-v0.2.zip`.

## Instalar e iniciar

Pré-requisito: Node.js 20 ou mais recente.

```bash
cd app-idiomas
npm install
npx expo start
```

```bash
npm run typecheck   # checagem de tipos (tsc --noEmit)
npm test            # 28 testes automatizados (Jest)
```

## Abrir no celular

Funciona no **Expo Go** (versão compatível com o SDK 58): rode `npx expo start` e leia o QR code (iPhone: Câmera; Android: "Scan QR code" no Expo Go). Celular e computador no mesmo Wi-Fi, ou use `npx expo start --tunnel`.

Prévia no navegador: https://claude.ai/artifact/GuQagKNy25dn8eVwUeuvcR. Para remontar: `npx expo export --platform web` e `python3 docs/montar-previa-web.py dist previa-web/vocali.html` (gera um único HTML que também abre direto do disco).

## Como funciona a prova

| Regra | Valor (em `src/domain/proficiency.ts`) |
|---|---|
| Questões por nível | 10 (`QUESTIONS_PER_LEVEL`), A1, A2, B1, B2, C1, C2 |
| Leitura | 5 questões, uma de cada tipo (R1 aviso curto … R5 texto argumentativo) |
| Tempo | 40 s por questão (`SECONDS_PER_QUESTION`) |
| Tempo esgotado | vale a alternativa marcada; sem marcação, conta como errada |
| Voltar | não é possível voltar a uma questão; sair pede confirmação e encerra a prova |
| Nível | maior nível de uma sequência a partir do A1 com pelo menos 7 de 10 (`PASS_MARK`) |

**Sem repetir:** cada tema tem pelo menos 100 questões por nível e 50 de leitura (10 de cada tipo), o bastante para 10 provas sem nenhuma questão repetida. O app guarda as questões já usadas por tema; quando um nível acaba, aquele grupo recomeça. As alternativas são embaralhadas a cada prova.

**Explicações no idioma estudado:** cada questão de gramática indica um padrão (`a1_be`, `b2_wish`, `b1_subj_deseo`...). O texto da explicação vem do `patterns.ts` do idioma (`src/content/en/` ou `src/content/es/`): a regra do padrão, por que a resposta certa está certa e por que cada alternativa errada não serve. As questões de leitura trazem as três explicações na própria linha.

## Como acrescentar conteúdo

Cada idioma fica numa pasta própria: `src/content/en/` (inglês) e `src/content/es/` (espanhol). Dentro dela: `index.ts` (dados do curso: nome, bandeiras, cores, voz, temas), `patterns.ts` (regras e explicações), `themes/` (questões) e `words/` (palavras do dia).

**Novo tema de prova:** copie um arquivo de `src/content/<idioma>/themes/`, mude `id`, `title`, `subtitle` e `icon`, escreva as questões e inclua o tema em `themes` no `index.ts` do idioma. Formato:

```
padrão|frase com ___|certa|errada1|errada2[|observação em inglês]
R1|texto e pergunta|certa|errada1|errada2|por que a certa|por que errada1|por que errada2
```

O teste `__tests__/banco.test.ts` confere tudo: 3 alternativas diferentes, lacuna presente, explicação para cada alternativa, nada repetido e pelo menos 10 provas possíveis.

**Mais palavras:** crie `src/content/<idioma>/words/d07.ts` (100 linhas = 10 dias) no formato `termo||tradução|exemplo|tradução do exemplo` e inclua o arquivo no `words/index.ts` do idioma. A pronúncia (AFI) é preenchida por script: no inglês, `python3 docs/preencher-ipa.py <cmudict.dict> src/content/en/words/d07.ts` (dicionário CMU: https://github.com/cmusphinx/cmudict); no espanhol, `python3 docs/preencher-ipa-es.py src/content/es/words/d07.ts` (regras da América Latina, sem dicionário). Hoje são 600 itens por idioma (60 dias); depois do último dia, a sequência recomeça.

**Novo idioma:** crie `src/content/<id>/` com a mesma estrutura (pode copiar a do espanhol), acrescente a bandeira em `src/ui/Flag.tsx` se for nova, inclua o curso em `src/content/courses.ts` e o `id` em `CourseId` (`src/content/course.ts`). A tela inicial, as abas e o progresso separado funcionam sozinhos. O teste do banco passa a conferir o novo idioma automaticamente.

**Nova aba:** crie a tela em `src/app/[lang]/(tabs)/` e acrescente um `<Tabs.Screen>` em `src/app/[lang]/(tabs)/_layout.tsx`. Ela aparece em todos os idiomas; use `useCourse()` para saber qual idioma está aberto. Telas sem aba (como a prova) ficam em `src/app/[lang]/` e são registradas em `src/app/[lang]/_layout.tsx`.

## Onde mudar cada coisa

| O que | Onde |
|---|---|
| Nome, cores, espaçamentos | `src/config/brand.ts` (e `name` em `app.json`) |
| Componentes visuais e vidro | `src/ui/index.tsx`, `src/ui/extra.tsx`, `src/ui/glass.tsx` |
| Tema claro/escuro | `src/state/ThemeProvider.tsx`, tela `src/app/aparencia.tsx` |
| Tela inicial (escolha do idioma) | `src/app/index.tsx`, bandeiras em `src/ui/Flag.tsx` |
| Idiomas disponíveis | `src/content/courses.ts` |
| Motor da prova | `src/domain/proficiency.ts` |
| Estado salvo (provas, palavras, sequência de dias) | `src/domain/study.ts`, `src/state/StudyProvider.tsx` |
| Questões e explicações | `src/content/<idioma>/themes/` e `patterns.ts` |
| Palavras do dia | `src/content/<idioma>/words/` |
| Áudio das palavras | `src/state/CourseProvider.tsx` (voz do próprio aparelho, `expo-speech`, no idioma do curso) |

## Decisões assumidas

- Temas do inglês: Trabalho, Viagens e turismo, Culinária mundial, Tecnologia, Saúde e bem-estar e Vida cotidiana. No espanhol, os mesmos temas, com Culinária latino-americana no lugar de Culinária mundial.
- Espanhol da América Latina: "ustedes" (nunca "vosotros"), vocabulário latino-americano nas questões e, nas palavras do dia, termos de vários países marcados com a região (México, Argentina, Colômbia...) e falsos amigos para quem fala português. As explicações da prova são em espanhol.
- A voz do espanhol é `es-MX` (a mais comum nos aparelhos entre as variantes latino-americanas). A pronúncia escrita segue o seseo e o yeísmo.
- Se o app for fechado no meio de uma prova, ela é encerrada na próxima abertura e aparece no histórico como "encerrada antes do fim".
- O dia das palavras vira à meia-noite do aparelho. Um dia novo só libera o próximo pacote; os anteriores continuam acessíveis.
- Pronúncia do inglês em IPA americana (dicionário CMU); o áudio usa a voz em inglês do aparelho.
- Os dados ficam só no aparelho (AsyncStorage, prefixo `idiomas:v1:`). O inglês continua com as chaves de antes (quem já usava não perde nada); o espanhol usa o prefixo `es:`. Não há login.
