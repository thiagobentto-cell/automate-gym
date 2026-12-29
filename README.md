# Automate Gym — (`v1.0.0-beta.2`) • by Automate Team

Aplicativo oficial **Automate Gym** (criado pela **Automate Team**) com base oficial da planilha **Treino Thiago Bento_13-08.xlsx** (9 treinos, 74 exercícios):
- **Identidade Visual Nativa**: Modo Escuro preto fosco (`#0F0F10`) + Vermelho Fênix/Crimson (`#B42335`), emblema vetorial *Tech-Circuit Barbell* com pulso sutil nos nós e tipografia geométrica.
- **Personalização & Contraste WCAG AAA/AA**: 3 modos base (*Escuro [Padrão]*, *Claro*, *Automático [Sistema]*) e 5 cores de destaque (*Vermelho Fênix*, *Azul Elétrico*, *Verde Esmeralda*, *Laranja Neon*, *Roxo Cíclico*).
- **Temporizador de Descanso Automático Universal**: Dispara automaticamente ao concluir qualquer série (*Aquecimento*, *Reconhecimento* e *Válidas*), identificando a série concluída (`Descanso Aquec. #1`, etc.) com controles `-15s`, `+15s`, `Pausar/Retomar` e `Pular`.
- **Vídeos de Referência (YouTube)**: Botão compacto `▶ Vídeo` ao lado do título de cada um dos 74 exercícios, com pontos-chave de execução e URL customizável salva em `localStorage`.
- **Base Limpa (Sem Dados Fictícios)**: Zero atletas, feeds, cargas ou históricos pré-preenchidos; todos os registros, `"Ant:"`, `"PR!"` e calendário usam exclusivamente dados e datas reais do dispositivo.
- **Usuários Ilimitados (Conta Master Isenta)**: Sem trava de número máximo de usuários simultâneos tanto no app quanto em `server.js`.
- **Compartilhamento Exclusivo Master**: O botão **Compartilhar** e a seção **Grupos ao Vivo** ficam completamente ocultos para usuários comuns e são liberados apenas após desbloqueio da **Conta Master** na aba `Admin` com PIN (`9890`, alterável nas configurações Master).
- **Módulo de Cardio (Dia Só de Cardio ou Integrado)**: Seletor para **Dia Só de Cardio** ou **Cardio dentro do Treino**, escolha da máquina (`Esteira`, `Caminhada livre`, `Elíptico`, `Bicicleta`, `Escada`, `Remo`, `Outro`), tempo total em minutos, marcação de concluído e contabilização completa no Dashboard, Calendário e Exportação.

## Link Público Oficial

- **App Online**: `https://thiagobentto-cell.github.io/automate-gym/`

## Executar Servidor Tempo Real Localmente

```bash
npm start
```

Por padrão inicia na porta `4173` (`PORT` configurável via variável de ambiente), com SSE tempo real e **usuários ilimitados**.

## Endpoints da API

- `GET /api/beta/info` — metadados e versão (`v1.0.0-beta.2`, `unlimitedUsers: true`, `masterExempt: true`).
- `GET /api/room/:code/status` — estado atual da sala (`activeUsers` conta apenas convidados; Master isento).
- `POST /api/room/:code/join` — entra na sala sem limite de usuários.
- `POST /api/room/:code/leave` — remove conexão da sala.
- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
