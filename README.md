# Automate Gym — Build Beta (`v1.7.1-alarm`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.7.1-alarm`
- **Service Worker PWA:** `automate-gym-pwa-v1-7-1` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Novidades da `v1.7.1-alarm`

- **Alarme Contínuo Mais Alto & Cadência Insistente (`1s`):**
  - Saída Web Audio roteada por `DynamicsCompressorNode` (`threshold -16 dB`, `ratio 8:1`) com ganho de pico até `0.95` e volume padrão em `100%`.
  - Pulsos contínuos acelerados para **`1s`** (em vez de `2s`), vibração reforçada (`[200, 60, 200]`) e animações visuais sincronizadas (`0.78s` logo / `0.55s` borda).
  - Rajadas multi-toque no loop contínuo e no preview: **Biptonal** quádruplo (`square + sawtooth`), **Pulso Suave** em tríade ascendente e **Sino de Academia** duplo metálico.
- **Nova Opção de Sirene (`Sirene`):**
  - Novo timbre selecionável na aba **Personalizar** combinando duas camadas (`sawtooth` + `square`) com varredura contínua (`680 Hz → 1480 Hz → 700 Hz`) preenchendo o ciclo de `1s` até ação explícita do usuário (`Parar Alerta`, `Dispensar` ou concluir série).

## Recursos Consolidados (`v1.7.0-login` & `v1.6.0-unificado`)

- **Tela Interativa de Loading (Boot Mecânico PCB) & Login Oficial (`#auth-boot-overlay`):** montagem progressiva das anilhas, pulso interativo ao toque, checklist real de 4 etapas, **Entrar com Conta Google** (Firebase Auth), **Treinar Agora sem Conta (Modo Local)** e gaveta discreta de **PIN Master**.
- **Temporizador Universal & Fluxo Inteligente:** descanso automático em qualquer série, auto-transição entre exercícios e sequência de treinos, marcação explícita de exercícios pulados como `ABANDONADO` (Calendário, `.xlsx`, `.csv`, `.json`, `.txt`), bloqueio de reabertura no mesmo dia (`lockedWorkouts`) e modal de confirmação de abandono (`0` séries).
- **Cabeçalho Limpo & Acesso Master:** personalização concentrada na aba **Personalizar**, mantendo usuários ilimitados, compartilhamento e aba **Admin** exclusivos para a Conta Master (`thiagobentto@gmail.com` / PIN `9890`).

## Execução Local e Endpoints do Servidor

```bash
npm start
```

- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
