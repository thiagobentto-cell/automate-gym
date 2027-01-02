# Automate Gym — Build Beta (`v1.8.1-clean-entry`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.8.1-clean-entry`
- **Service Worker PWA:** `automate-gym-pwa-v1-8-1` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Novidades da `v1.8.1-clean-entry`

- **Tela Minimalista de Apresentação & Entrada (`#auth-boot-overlay`):**
  - **Abertura / Loading limpo:** emblema PCB interativo com montagem progressiva das anilhas, marca completa **AUTOMATE GYM** e barra fina de progresso (sem checklist, dicas ou selos de topo).
  - **Apresentação & Entrada sem poluição:** marca centralizada sem cortes, frase curta (*"Performance, foco e evolução em cada treino."*), botão **Continuar com Google** (`h-14`), **Entrar sem conta** (`h-12`) e **Acesso Master** discreto (teclado PIN sem expor o código).
  - **Boas-vindas enxuta:** confirmação centralizada e botão direto **Abrir Automate Gym**.

## Recursos Consolidados (`v1.8.0-ux`, `v1.7.1-alarm` & `v1.6.0-unificado`)

- **Hoje — Início Inteligente:** Sequência Semanal real de 7 dias, Card **Sugerido para Hoje** (`TR-06 → TR-07 → TR-08 → TR-09 → TR-06`) e **Evolução vs. Semana Passada** (sem dados fictícios).
- **Treinar — Modo Foco & Auxílios Inteligentes:** seletor recolhível, séries concluídas compactas (`44px`), card de foco no polegar, progressão + **`⚡ Repetir Tudo`**, **Calculadora de Anilhas** (barra `20 kg`), PR em tempo real (1RM Epley) e resumo pós-treino com delta de volume.
- **Alarme Contínuo Amplificado (`1s`) & Sirene:** saída com `DynamicsCompressorNode`, volume padrão `100%`, cadência de `1s` até ação explícita do usuário (`Parar Alerta`, `Dispensar` ou concluir série) e timbre **Sirene**.
- **Temporizador Universal & Fluxo Inteligente:** descanso automático em qualquer série, auto-transição entre exercícios e sequência de treinos, marcação explícita de exercícios pulados como `ABANDONADO` (Calendário, `.xlsx`, `.csv`, `.json`, `.txt`), bloqueio de reabertura no mesmo dia (`lockedWorkouts`) e modal de confirmação de abandono (`0` séries).
- **Cabeçalho Limpo & Acesso Master:** personalização concentrada na aba **Personalizar**, mantendo usuários ilimitados, compartilhamento e aba **Admin** exclusivos para a Conta Master (`thiagobentto@gmail.com` / PIN `9890`).

## Execução Local e Endpoints do Servidor

```bash
npm start
```

- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
