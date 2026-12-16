# Vocali (nome provisório)

App de inglês para iPhone e Android, feito com Expo (SDK 58), React Native, TypeScript e Expo Router. Versão 2: o app foi zerado e recomeçou com duas abas. O visual azul-marinho com vidro (tema claro e escuro) foi mantido.

- **Teste de proficiência:** escolha um tema e faça uma prova de 65 questões (10 por nível, A1 a C2, mais 5 de leitura), com 40 segundos por questão. No fim, o app mostra o nível estimado e explica cada questão em inglês, inclusive as corretas.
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

**Explicações em inglês:** cada questão de gramática indica um padrão (`a1_be`, `b2_wish`...). O texto da explicação vem de `src/content/proficiency/patterns.ts`: a regra do padrão, por que a resposta certa está certa e por que cada alternativa errada não serve. As questões de leitura trazem as três explicações na própria linha.

## Como acrescentar conteúdo

**Novo tema de prova:** copie um arquivo de `src/content/proficiency/themes/`, mude `id`, `title`, `subtitle` e `icon`, escreva as questões e registre o tema em `src/content/proficiency/index.ts`. Formato:

```
padrão|frase com ___|certa|errada1|errada2[|observação em inglês]
R1|texto e pergunta|certa|errada1|errada2|por que a certa|por que errada1|por que errada2
```

O teste `__tests__/banco.test.ts` confere tudo: 3 alternativas diferentes, lacuna presente, explicação para cada alternativa, nada repetido e pelo menos 10 provas possíveis.

**Mais palavras:** crie `src/content/words/d07.ts` (100 linhas = 10 dias) no formato `termo||tradução|exemplo em inglês|tradução do exemplo`, inclua o arquivo em `src/content/words/data.ts` e preencha a pronúncia com `python3 docs/preencher-ipa.py <cmudict.dict> src/content/words/d07.ts` (dicionário CMU: https://github.com/cmusphinx/cmudict). Hoje são 600 itens (60 dias); depois do último dia, a sequência recomeça.

**Nova aba:** crie a tela em `src/app/(tabs)/` e acrescente um `<Tabs.Screen>` em `src/app/(tabs)/_layout.tsx`. Telas sem aba (como a prova) ficam em `src/app/` e são registradas em `src/app/_layout.tsx`.

## Onde mudar cada coisa

| O que | Onde |
|---|---|
| Nome, cores, espaçamentos | `src/config/brand.ts` (e `name` em `app.json`) |
| Componentes visuais e vidro | `src/ui/index.tsx`, `src/ui/extra.tsx`, `src/ui/glass.tsx` |
| Tema claro/escuro | `src/state/ThemeProvider.tsx`, tela `src/app/aparencia.tsx` |
| Motor da prova | `src/domain/proficiency.ts` |
| Estado salvo (provas, palavras, sequência de dias) | `src/domain/study.ts`, `src/state/StudyProvider.tsx` |
| Questões e explicações | `src/content/proficiency/` |
| Palavras do dia | `src/content/words/` |
| Áudio das palavras | `src/features/words/speak.ts` (voz do próprio aparelho, `expo-speech`) |

## Decisões assumidas

- Temas iniciais: Trabalho, Viagens e turismo, Culinária mundial, Tecnologia, Saúde e bem-estar e Vida cotidiana.
- Se o app for fechado no meio de uma prova, ela é encerrada na próxima abertura e aparece no histórico como "encerrada antes do fim".
- O dia das palavras vira à meia-noite do aparelho. Um dia novo só libera o próximo pacote; os anteriores continuam acessíveis.
- Pronúncia em IPA americana (dicionário CMU); o áudio usa a voz em inglês do aparelho.
- Os dados ficam só no aparelho (AsyncStorage, prefixo `idiomas:v1:`). Não há login.
