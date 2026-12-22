# 🧠 Mentor.AI — SaaS Inteligente de Ciclo de Estudos para Concurseiros

> Plataforma completa onde o estudante envia o edital em PDF e o sistema extrai matérias, tópicos e pesos via IA, gerando automaticamente um ciclo de estudos dinâmico com metas diárias de horas e questões.

---

## 🚀 Proposta de Valor

- **Inicialização Limpa (Sem Mocks):** O sistema inicia 100% zerado e pronto para o primeiro uso, permitindo que cada estudante cadastre exclusivamente os editais de seu interesse.
- **Parser de Editais com IA (`unpdf`):** Upload de editais em PDF para estruturar matérias, tópicos, pesos e critérios de eliminação.
- **Gestão & Exclusão de Concursos:** Total liberdade para cadastrar, ativar, planejar e **excluir concursos** a qualquer momento com confirmação segura.
- **Ciclo Dinâmico Semanal & Algoritmo SM-2:** Grade semanal adaptativa com repetição espaçada calculando matematicamente o Fator de Facilidade ($EF$) e intervalos de revisão.
- **Analytics de Performance & Zeramento de Estatísticas:** Painel com taxa de acertos por disciplina (Bar Chart), distribuição de tempo/questões (Donut Chart), Heatmap de consistência (16 semanas) e botão para **Zerar Estatísticas** (em conformidade com a LGPD).
- **Temporizador Pomodoro & Web Audio:** Cronômetro contínuo e Pomodoro (25min / 50min) com sintetizador harmônico e notificações nativas de desktop.
- **Exportação de Relatório Executivo:** Exportação em formato de impressão A4 ou cópia em Markdown estruturado para Notion, Obsidian ou Anki.
- **Autenticação Fechada (Whitelisting):** Acesso restrito e seguro vinculado à variável de ambiente `NEXT_PUBLIC_ADMIN_EMAIL`, bloqueando cadastros públicos indesejados.
- **Backend Supabase Completo:** PostgreSQL com Row Level Security (RLS), Supabase Auth e Storage para os PDFs dos editais (`exam-notices`).

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| **Framework Web** | [Next.js 16 (App Router)](https://nextjs.org/) + React 19 + TypeScript |
| **Estilização & Tema** | [Tailwind CSS v4](https://tailwindcss.com/) (Dark Mode com acentos em `#3b82f6` e `#06b6d4`) |
| **Ícones & Notificações** | [Lucide React](https://lucide.dev/) + [Sonner](https://sonner.emilkowal.ski/) |
| **Estado Global** | [Zustand](https://github.com/pmndrs/zustand) |
| **Backend & Banco de Dados**| [Supabase](https://supabase.com/) (PostgreSQL, Auth, RLS e Storage) + Fallback Local Transacional |
| **Segurança & Tokens** | [jose](https://github.com/panva/jose) (JWT assinado com HS256 e cookies HTTP-Only) |

---

## 🗺️ Estrutura das Páginas e Rotas

1. 📊 **Dashboard (`/dashboard` e `/`):** Visão geral do concurso ativo, contagem regressiva para a prova, KPIs rápidos, Heatmap de consistência, ciclo dinâmico do dia em foco e Tutor Virtual IA.
2. 🔄 **Ciclo de Estudos (`/ciclo-estudos` e `/ciclo`):** Grade semanal (Segunda a Domingo) com blocos verticais, modal de registro de questões/tempo real com algoritmo SM-2 e recalibração com IA.
3. 📈 **Estatísticas (`/estatisticas`):** Painel de analytics com KPIs, botão de **Zerar Estatísticas**, simulador de aprovação por banca, gráfico de barras, gráfico donut e detalhamento com alerta de tópicos críticos (< 70%).
4. 📄 **Meus Editais (`/editais`):** Card ativo com cobertura de leitura pela IA, concursos em análise e planejados, com botão para **Excluir Concursos** e modal de **Edital Verticalizado**.
5. ⚙️ **Configurações (`/configuracoes`):** Seletor de método de revisão (*SRS* vs *24h/7d/30d*), alertas diários por WhatsApp/Telegram e integrações com Tec, QC e Gran.
6. 🔒 **Login Seguro (`/login`):** Portal de autenticação exclusivo para o usuário autorizado.

---

## 🔌 Rotas de API

- `GET /api/concursos` — Lista todos os concursos cadastrados e o foco ativo.
- `POST /api/concursos` — Cadastra um novo edital via upload.
- `PUT /api/concursos` — Define o concurso em foco ativo no ciclo.
- `DELETE /api/concursos?id={id}` — Exclui um concurso do banco de dados e sincroniza dependências.
- `GET /api/estatisticas` — Retorna horas líquidas, questões, acertos e ofensiva.
- `POST /api/estatisticas` — Permite zerar o histórico analítico (`{ action: "reset" }`).
- `GET/POST/PUT/DELETE /api/ciclo` — Gerenciamento dos blocos do ciclo de estudos.
- `POST /api/parser/edital` — Extração de texto e estruturação de matérias via PDF com `unpdf`.
- `POST /api/auth/login` — Autenticação com verificação de whitelist.
- `POST /api/auth/logout` — Encerramento de sessão segura.

---

## 📦 Como Rodar Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/maykonmendes-07/mentor-ai.git
cd sismentor
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Crie o arquivo `.env.local` na raiz:
```env
# E-mail autorizado a acessar a plataforma
NEXT_PUBLIC_ADMIN_EMAIL=admin@exemplo.com
ALLOWED_USER_EMAIL=admin@exemplo.com
ADMIN_NAME=Administrador

# Credenciais do Supabase (Project Settings -> API)
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui

# Chave mestra de acesso local e segredo JWT (mínimo 32 caracteres)
ADMIN_ACCESS_KEY=troque-por-uma-chave-de-acesso-forte
AUTH_SECRET=troque-por-uma-chave-secreta-forte-minimo-32-caracteres
```

### 4. Executar o schema no Supabase
Execute o conteúdo do arquivo [`supabase/schema.sql`](supabase/schema.sql) no **SQL Editor** do seu Supabase para criar as tabelas, triggers, RLS e o bucket `exam-notices`.

### 5. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.
