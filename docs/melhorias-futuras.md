# Melhorias futuras

Ideias guardadas para escolher depois de testar a v0.2. Nada desta lista foi implementado.

## Para fechar o que está bloqueado
- **Teste de nivelamento** (F33): um teste curto que separe o que você entende do que produz e sugira o nível.
- **Quadro** (F41): uma tela infinita com formas, setas e mão livre, usando `react-native-skia`, que exige um build de desenvolvimento.
- **Google Agenda e Pausar semana** (F42): exportar a rotina como .ics, que é mais simples que OAuth, e uma pausa que não quebre a sequência.

## Backend próprio (destrava o modo demonstração)
- Contas reais com sincronização entre aparelhos e e-mail de recuperação de senha.
- IA para conversa, correção, leituras, exercícios e conjuntos de qualquer tema, com um limite de uso definido por você.
- Comunidade e professor reais, com moderação e bloqueio de usuários.
- Login com Google e Apple.

## Estudo
- Áudio e pronúncia com `expo-speech`, que funciona no Expo Go.
- Modo inverso nas sessões: mostrar a tradução e pedir o termo.
- Mais conteúdo original: níveis A1 e B1 e mais temas.
- Vários idiomas ao mesmo tempo, cada um com a própria rotina e nível.

## Hábito
- Lembrete diário com `expo-notifications`, disparado só quando há missão aberta.
- Sons ao concluir, respeitando a preferência que já é salva.
- Uma animação da Lumi para cada estágio.

## Técnico
- Testes de ponta a ponta no aparelho com Maestro, para iOS e Android.
- Trocar o AsyncStorage por SQLite se o histórico crescer muito.
- Exportar e importar os próprios dados (backup).
