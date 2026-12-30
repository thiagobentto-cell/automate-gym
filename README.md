# Automate Gym — (`v1.5.0-personalizar`) • by Automate Team

Aplicativo oficial **Automate Gym** (criado pela **Automate Team**) com base oficial da planilha **Treino Thiago Bento_13-08.xlsx** (9 treinos, 74 exercícios):
- **Aba Universal `Personalizar` (`Hoje | Treinar | Evolução | Personalizar`)**: Temas (*Escuro #0F0F10*, *Claro*, *Automático*), 6 cores de destaque (*Crimson/Burgundy*, *Vermelho Fênix*, *Azul Elétrico*, *Verde Esmeralda*, *Laranja Neon*, *Roxo Cíclico*) com WCAG AA/AAA, escolha de timbre sonoro (*Biptonal*, *Pulso Suave*, *Sino de Academia*, *Mudo*) com botão *Preview* e volume, vibração háptica, intensidade visual (`--accent-color`, `--bg-surface`, `--alert-glow`), explosão do logotipo e LED/Flash.
- **Controle Exclusivo `Admin` (Master Only)**: Para alunos e convidados a barra exibe apenas as 4 abas padrão e a rota `admin` é bloqueada/redirecionada para `Hoje`. A 5ª aba **`Admin`** (Compartilhamento, Atletas na Nuvem e Placar Semanal) abre exclusivamente para o Master via Google (`thiagobentto@gmail.com`) ou acesso discreto por PIN (`9890`) dentro do modal **Conta**.
- **Alertas Pós-Série, Descanso & Timer de Cardio Unificado (`Contínuo` + `HIIT/Tiros`)**: Ao concluir série, encerrar descanso ou concluir/alternar intervalos no Timer de Cardio, o app dispara som, vibração háptica, sobreposição animada não bloqueante do logotipo Automate Gym e pulso de LED/flash de tela (com *Torch API* opcional).
- **Proteção contra Abandono Acidental de Treino**: Modal de confirmação imediato (*"Deseja realmente abandonar o treino sem registrar nenhuma série?"*) quando o usuário tenta finalizar, sair ou trocar de treino ativo sem ter concluído nenhuma repetição.
- **Aba `Evolução` + Galeria de PRs + Ergonomia `44–48px`**: Gráfico de volume semanal (7 dias), comparativo das últimas 4 semanas, Galeria de Recordes Pessoais (maior carga, melhor série e 1RM estimado) usando somente dados reais, alvos de toque `44–48px`, feedback háptico (`navigator.vibrate`), dock flutuante global do timer entre abas e **Placar Semanal de Consistência** exclusivo da Conta Master no painel **Admin**.
- **Exportação Excel (`.xlsx`) + Google Drive**: Aba **Evolução → Exportar** gera planilhas reais `.xlsx` (2 abas: `Resumo` e `Series_Detalhadas`, incluindo força e cardio, sem dependências externas) além de `CSV`, `JSON` e `TXT`, com botão direto **Salvar no meu Google Drive** (escopo `drive.file`). O **Inspetor Master** também permite baixar o `.xlsx` de cada atleta.
- **Compartilhamento com Logo Oficial (Open Graph + Modal)**: Capa `1200×630` (`icons/og-share-card.png`) com meta tags Open Graph/Twitter Card para WhatsApp, Telegram e redes sociais, além do emblema *Tech-Circuit Barbell* dentro do modal **Compartilhar** exclusivo da Conta Master.
- **Aplicativo Instalável (PWA)**: Ícones oficiais PNG (`192×192`, `512×512`, *maskable* e `apple-touch-icon` 180×180), `manifest.webmanifest`, *Service Worker* (`sw.js`) e botão **Instalar App** na tela inicial (prompt nativo no Android/Desktop + guia rápido no iPhone Safari), abrindo em tela cheia sem precisar de loja ou APK e com atualização automática.
- **Sincronização na Nuvem + Login Google (Firebase)**: Conectado ao projeto **`automate-gym-5460d`** (*Firebase Authentication* Google + *Realtime Database*). Cada atleta entra com 1 toque na Conta Google, migra automaticamente treinos locais pré-existentes e acessa todo o histórico de qualquer aparelho.
- **Painel Master em Tempo Real (`thiagobentto@gmail.com`)**: A Conta Google Master é reconhecida automaticamente (com PIN local `9890` como reserva), liberando o botão **Compartilhar** exclusivo, KPIs reais (*Atletas*, *Ativos Hoje*, *Treinos Salvos*), lista ao vivo de todos que acessaram/treinaram, log real de atividades e inspetor completo por atleta (sessão ao vivo + histórico + exportação TXT/Copiar).
- **Identidade Visual Nativa**: Modo Escuro preto fosco (`#0F0F10`) + Vermelho Crimson/Burgundy (`#B42335`), emblema vetorial *Tech-Circuit Barbell* com pulso sutil nos nós e tipografia geométrica.
- **Temporizador de Descanso Automático Universal**: Dispara automaticamente ao concluir qualquer série (*Aquecimento*, *Reconhecimento* e *Válidas*), identificando a série concluída (`Descanso Aquec. #1`, etc.) com controles `-15s`, `+15s`, `Pausar/Retomar` e `Pular`.
- **Vídeos de Referência (YouTube)**: Botão compacto `▶ Vídeo` ao lado do título de cada um dos 74 exercícios, com pontos-chave de execução e URL customizável salva em `localStorage`.
- **Base Limpa (Sem Dados Fictícios)**: Zero atletas, feeds, cargas ou históricos pré-preenchidos; todos os registros, `"Ant:"`, `"PR!"` e calendário usam exclusivamente dados e datas reais.
- **Usuários Ilimitados (Conta Master Isenta)**: Sem trava de número máximo de usuários simultâneos tanto no app quanto em `server.js`.
- **Compartilhamento Exclusivo Master**: O botão **Compartilhar** e o painel **Atletas na Nuvem** ficam completamente ocultos para usuários comuns e são liberados apenas para a **Conta Master** (`thiagobentto@gmail.com` ou PIN `9890`).
- **Módulo de Cardio (Dia Só de Cardio ou Integrado)**: Seletor para **Dia Só de Cardio** ou **Cardio dentro do Treino**, escolha da máquina (`Esteira`, `Caminhada livre`, `Elíptico`, `Bicicleta`, `Escada`, `Remo`, `Outro`), tempo total em minutos, marcação de concluído e contabilização completa no Dashboard, Calendário e Exportação.

## Link Público Oficial

- **App Online**: `https://thiagobentto-cell.github.io/automate-gym/`

## Regras Recomendadas do Firebase Realtime Database

Cole em **Realtime Database → Regras (Rules)** para garantir que cada atleta acesse apenas os próprios dados e apenas o Master (`thiagobentto@gmail.com`) veja todos os atletas (sem expiração de 30 dias):

```json
{
  "rules": {
    "users": {
      ".read": "auth != null && auth.token.email == 'thiagobentto@gmail.com'",
      "$uid": {
        ".read": "auth != null && (auth.uid == $uid || auth.token.email == 'thiagobentto@gmail.com')",
        ".write": "auth != null && (auth.uid == $uid || auth.token.email == 'thiagobentto@gmail.com')"
      }
    }
  }
}
```

## Executar Servidor Tempo Real Localmente (Opcional)

```bash
npm start
```

Por padrão inicia na porta `4173` (`PORT` configurável via variável de ambiente), com SSE tempo real e **usuários ilimitados**.

## Endpoints da API Local

- `GET /api/beta/info` — metadados e versão (`unlimitedUsers: true`, `masterExempt: true`).
- `GET /api/room/:code/status` — estado atual da sala (`activeUsers` conta apenas convidados; Master isento).
- `POST /api/room/:code/join` — entra na sala sem limite de usuários.
- `POST /api/room/:code/leave` — remove conexão da sala.
- `POST /api/room/:code/sync` — transmite progresso em tempo real.
- `GET /api/room/:code/events` — stream SSE de atualização ao vivo.
