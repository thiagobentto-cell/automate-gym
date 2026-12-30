# Automate Gym — Build Beta (`v1.7.0-login`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.7.0-login`
- **Service Worker PWA:** `automate-gym-pwa-v1-7-0` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Novidades da `v1.7.0-login`

- **Tela Interativa de Loading (Boot Mecânico + Circuito PCB):**
  - Montagem progressiva das 3 duplas de anilhas (`8%`, `36%`, `66%`), trilhas PCB energizadas, barra de progresso com brilho e checklist real de 4 etapas (catálogo oficial `9/74`, cache PWA/alertas, preferências visuais e Firebase Cloud).
  - Tocar no emblema central dispara anel de choque, 8 partículas radiais, feedback háptico/sonoro suave opcional (respeitando `Personalizar`) e acelera o carregamento.
  - Card de dicas rápidas interativo e execução leve via `setTimeout` encadeado (preserva o timer principal de 1s do app).
- **Tela de Login Oficial (`#auth-boot-overlay`):**
  - Exibida após o loading para visitantes sem sessão ativa, com **Entrar com Conta Google** (Firebase Auth real + feedback de erro/carregamento), **Treinar Agora sem Conta (Modo Local)** (persistindo preferência offline) e gaveta discreta **Acesso Administrativo Master (PIN)** com teclado numérico e suporte a teclado físico (sem expor o PIN na interface).
  - Transição pós-login com boas-vindas e prévia da navegação liberada (`4 abas` padrão ou `5 abas` com `Admin` para o Master) antes de entrar no app.
  - Reabertura disponível no modal de Conta offline e retorno automático à tela de login ao sair da Conta Google.

## Base Consolidada (`v1.6.0-unificado`)

- **Temporizador Universal & Alerta Contínuo em Loop:** inicia automaticamente ao marcar qualquer série (`Aquec.`, `Reconh.`, `Válida`) com controles rápidos (`-15s`, `+15s`, `Pausar`, `Pular`). Ao zerar o descanso ou encerrar uma sessão de Cardio (Contínuo ou último tiro HIIT), dispara loop contínuo (som, háptico, flash/LED Torch, pulso de borda `.alarm-loop-active` e banner `#alarm-loop-banner`) até ação explícita do usuário.
- **Logotipo Explodindo com Partículas Radiais:** expansão central com 8 partículas na cor `--accent-color`.
- **Fluxo de Treino Inteligente:** auto-transição para o próximo exercício pendente, exercícios pulados registrados como `ABANDONADO` (Calendário/Histórico, `.xlsx`, `.csv`, `.json` e `.txt`), bloqueio de reabertura no mesmo dia (`lockedWorkouts`) e modal de confirmação de abandono (`0` séries).
- **Cabeçalho Limpo & Aba Personalizar:** toda customização visual/sonora concentrada na aba **Personalizar**, mantendo `Admin` e compartilhamento exclusivos do Master (`thiagobentto@gmail.com` / PIN `9890`).

## Execução Local e Endpoints do Servidor

```bash
npm start
```

- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
