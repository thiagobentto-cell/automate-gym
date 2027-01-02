# Automate Gym — Build Beta (`v1.8.2-polish`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.8.2-polish`
- **Service Worker PWA:** `automate-gym-pwa-v1-8-2` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Novidades da `v1.8.2-polish`

- **Toast Superior Não Bloqueante (`#toast`):** movido para `top-[72px]` com `pointer-events-none`, evitando sobreposição nos botões secundários da aba **Hoje**.
- **Série Ativa Acima da Dobra (`Treinar`):** botões manuais de descanso recolhidos em `#treinar-manual-rest-drawer` (ícone `⏱` `#btn-toggle-manual-rest`), cabeçalho/card compactados e `SÉRIE #1 ATUAL` exibida imediatamente abaixo do card de progressão (antes de `Passo:` e `Descanso`).

## Recursos Consolidados (`v1.8.1-clean-entry`, `v1.8.0-ux`, `v1.7.1-alarm` & `v1.6.0-unificado`)

- **Tela Minimalista de Apresentação & Entrada (`#auth-boot-overlay`):** abertura limpa com emblema PCB interativo, apresentação sem poluição (**AUTOMATE GYM**, **Continuar com Google**, **Entrar sem conta** e **Acesso Master** discreto) e boas-vindas enxuta.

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
