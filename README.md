# Automate Gym — Build Beta (`v1.8.0-ux`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.8.0-ux`
- **Service Worker PWA:** `automate-gym-pwa-v1-8-0` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Novidades da `v1.8.0-ux`

- **Hoje — Início Inteligente:**
  - **Sequência Semanal** real de 7 dias diferenciando musculação e cardio.
  - **Card Sugerido para Hoje** com início em 1 toque (`TR-06 → TR-07 → TR-08 → TR-09 → TR-06`), atalho para escolher outro treino ou **Dia Só de Cardio**.
  - **Evolução vs. Semana Passada** com delta real de volume (`7d` vs `7d` anteriores) e cardio semanal (zero dados fictícios).
- **Treinar — Modo Foco & Auxílios Inteligentes:**
  - Seletor de blocos/treinos recolhível, séries concluídas compactas (`44px`, toque para reabrir) e card de destaque para a **Série Atual** no alcance do polegar.
  - Sugestão de progressão de carga + **`⚡ Repetir Tudo`**, **Calculadora de Anilhas** por lado (barra olímpica `20 kg`) e detecção de **PR** em tempo real (1RM Epley).
- **Resumo Pós-Treino Motivador:**
  - Delta de volume comparado à última sessão salva do mesmo treino, destaques de novos PRs (1RM estimado) e CTA imediato para o próximo treino da sequência.
- **Login & Loading Mais Bonitos e Confortáveis (`#auth-boot-overlay`):**
  - Cartões suaves (`.boot-comfort-card` / `.boot-halo-soft`), saudação por horário, alternância **Claro/Escuro** já no Loading e no Login, prévia do treino sugerido de hoje e botões confortáveis (`h-12`/`h-14`).

## Recursos Consolidados (`v1.7.1-alarm`, `v1.7.0-login` & `v1.6.0-unificado`)

- **Alarme Contínuo Amplificado (`1s`) & Sirene:** saída com `DynamicsCompressorNode`, volume padrão `100%`, cadência de `1s` até ação explícita do usuário (`Parar Alerta`, `Dispensar` ou concluir série) e timbre **Sirene** (`sawtooth + square` `680 → 1480 → 700 Hz`).
- **Temporizador Universal & Fluxo Inteligente:** descanso automático em qualquer série, auto-transição entre exercícios e sequência de treinos, marcação explícita de exercícios pulados como `ABANDONADO` (Calendário, `.xlsx`, `.csv`, `.json`, `.txt`), bloqueio de reabertura no mesmo dia (`lockedWorkouts`) e modal de confirmação de abandono (`0` séries).
- **Cabeçalho Limpo & Acesso Master:** personalização concentrada na aba **Personalizar**, mantendo usuários ilimitados, compartilhamento e aba **Admin** exclusivos para a Conta Master (`thiagobentto@gmail.com` / PIN `9890`).

## Execução Local e Endpoints do Servidor

```bash
npm start
```

- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
