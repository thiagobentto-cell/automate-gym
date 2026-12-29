# Automate Team App (TEAM GYM) — Build Beta (`v1.0.0-beta.1`)

Ambiente pré-teste online consolidando todas as funcionalidades e especificações das Seções 5 a 10:
- **Identidade Visual Nativa**: Modo Escuro preto fosco (`#0F0F10`) + Vermelho Fênix/Crimson (`#B42335`), emblema vetorial *Tech-Circuit Barbell* com pulso sutil nos nós e tipografia geométrica.
- **Personalização & Contraste WCAG AAA/AA**: 3 modos base (*Escuro [Padrão]*, *Claro*, *Automático [Sistema]*) e 5 cores de destaque (*Vermelho Fênix*, *Azul Elétrico*, *Verde Esmeralda*, *Laranja Neon*, *Roxo Cíclico*) com live preview e validação automática de contraste.
- **Temporizador de Descanso Automático Universal**: Dispara automaticamente ao concluir qualquer série (*Aquecimento*, *Reconhecimento* e *Válidas*), identificando a série concluída (`Descanso Aquec. #1`, etc.) com controles `-15s`, `+15s`, `Pausar/Retomar` e `Pular`.
- **Vídeos de Referência (YouTube)**: Botão compacto `▶ Vídeo` ao lado do título de cada um dos 74 exercícios (em `Treinar` e na `Ordem Oficial` de `Hoje`), com pontos-chave de execução e URL customizável salva em `localStorage`.
- **Capacidade Beta (Até 4 Usuários Simultâneos)**: Salas controladas em tempo real via SSE + REST com bloqueio automático de 5º acesso (`HTTP 429 MAX_4_USERS_REACHED`) quando `4/4` vagas estiverem ocupadas.

## Executar Localmente

```bash
npm start
```

Por padrão inicia na porta `4173` (`PORT` configurável via variável de ambiente).

## Endpoints da API Beta

- `GET /api/beta/info` — metadados e versão (`v1.0.0-beta.1`, `maxConcurrentUsers: 4`).
- `GET /api/room/:code/status` — estado atual da sala e vagas ocupadas.
- `POST /api/room/:code/join` — entra na sala (`1..4`); retorna `429` quando lotada (`4/4`).
- `POST /api/room/:code/leave` — libera vaga na sala.
- `POST /api/room/:code/sync` — transmite progresso em tempo real aos demais membros.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.

## Publicação Externa (GitHub Pages)

Link público ativo para testes em campo:
- **Principal**: `https://thiagobentto-cell.github.io/automate-team-app/?room=squad-oficial-84k`
- **Vaga 1/4**: `https://thiagobentto-cell.github.io/automate-team-app/?room=squad-oficial-84k&slot=1`
- **Vaga 2/4**: `https://thiagobentto-cell.github.io/automate-team-app/?room=squad-oficial-84k&slot=2`
- **Vaga 3/4**: `https://thiagobentto-cell.github.io/automate-team-app/?room=squad-oficial-84k&slot=3`
- **Vaga 4/4**: `https://thiagobentto-cell.github.io/automate-team-app/?room=squad-oficial-84k&slot=4`

Repositório Git pronto para publicar também o servidor tempo real `server.js` em **Render**, **Railway** ou **Fly.io** (no GitHub Pages o app opera em modo estático client-side com `BroadcastChannel` e `localStorage`, sem erros de rede).
