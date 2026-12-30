# Automate Gym — Build Beta (`v1.6.0-unificado`)

Aplicativo mobile web/PWA da **Automate Team** para registro ultrarrápido de treinos de musculação e cardio, com sincronização na nuvem (Firebase Auth + Realtime Database) e ergonomia *thumb-zone first*.

- **App publicado (GitHub Pages):** https://thiagobentto-cell.github.io/automate-gym/
- **Versão em vigor:** `v1.6.0-unificado`
- **Service Worker PWA:** `automate-gym-pwa-v1-6-0` ([sw.js](./sw.js), [manifest.webmanifest](./manifest.webmanifest))

## Consolidação `v1.6.0-unificado`

- **Temporizador Universal & Alerta Contínuo em Loop:** inicia automaticamente ao marcar qualquer série (`Aquec.`, `Reconh.`, `Válida`) com controles rápidos (`-15s`, `+15s`, `Pausar`, `Pular`). Ao zerar o descanso ou encerrar uma sessão de Cardio (modo Contínuo ou round final do HIIT), dispara loop contínuo e incisivo (som, vibração háptica, flash de tela / LED Torch API, pulso de borda `.alarm-loop-active` e banner sticky `#alarm-loop-banner`) que só para mediante ação explícita do usuário (`Parar Alerta`, `Dispensar`, toggle de nova série ou ajuste manual). Transições intermediárias de HIIT disparam pulso único para não interromper o fluxo dos tiros.
- **Logotipo Explodindo com Partículas Radiais:** `#logo-explosion-overlay` combina animação de expansão central com 8 partículas radiais (`.animate-particle-burst`) na cor `--accent-color` sem bloquear o toque nos controles seguintes.
- **Fluxo de Treino Inteligente (Auto-Transição, Abandono e Bloqueio):**
  - Ao concluir a última série pendente do exercício atual, o app avança automaticamente para o próximo exercício com séries pendentes.
  - Exercícios pulados ou deixados com `0` séries concluídas recebem `status: 'abandoned'` (`ABANDONADO`), visível no Histórico/Calendário e incluído nas exportações `.xlsx` (`Abandonados` e linhas `ABANDONADO`), `.csv`, `.json` e `.txt`.
  - Finalizar o treino bloqueia reabertura e edições acidentais no mesmo dia (`lockedWorkouts`), liberando atalho direto para o próximo treino da sequência (`TR-06 → TR-07 → TR-08 → TR-09 → TR-06`).
  - Modal de confirmação explícita impede descarte acidental quando o usuário tenta sair ou finalizar com `0` séries registradas no treino inteiro.
- **Cabeçalho Limpo & Aba Personalizar:** botão de tema removido do cabeçalho superior (`#btn-header-theme` eliminado). Modos (`Escuro`, `Claro`, `Automático`), 6 cores de destaque (Crimson padrão da marca, Vermelho Fênix, Azul Elétrico, Verde Esmeralda, Laranja Neon, Roxo Cíclico), timbres (`Biptonal`, `Pulso Suave`, `Sino de Academia`, `Mudo`), volume, vibração, logotipo explodindo e LED/Flash ficam reunidos na aba **Personalizar**.
- **Controle Master Only & Recursos Principais:** usuários ilimitados (Master isento), 9 treinos oficiais (`TR-01`–`TR-09`), aba **Admin** e compartilhamento exclusivos do Master (`thiagobentto@gmail.com` / PIN `9890`), Cardio diário/integrado e exportação `.xlsx` com opção de salvamento no Google Drive.

## Execução Local e Endpoints do Servidor

```bash
npm start
```

- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
