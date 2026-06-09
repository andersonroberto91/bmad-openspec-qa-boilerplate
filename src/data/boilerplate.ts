export interface FileNode {
  name: string;
  type: "file" | "folder";
  icon?: string;
  badge?: string;
  badgeColor?: string;
  description?: string;
  children?: FileNode[];
}

export const projectTree: FileNode[] = [
  {
    name: "qa-intelligence-hub/",
    type: "folder",
    icon: "🏗️",
    children: [
      {
        name: "docs/",
        type: "folder",
        icon: "📚",
        description: "BMAD Documentation & AI Agent Definitions",
        children: [
          {
            name: "agents/",
            type: "folder",
            icon: "🤖",
            children: [
              { name: "Spec_Agent.md", type: "file", icon: "📄", badge: "AI Agent", badgeColor: "violet" },
              { name: "QA_Automation_Agent.md", type: "file", icon: "📄", badge: "AI Agent", badgeColor: "violet" },
              { name: "Review_Agent.md", type: "file", icon: "📄", badge: "AI Agent", badgeColor: "violet" },
            ],
          },
          {
            name: "architecture/",
            type: "folder",
            icon: "🏛️",
            children: [
              { name: "BMAD_Value_Streams.md", type: "file", icon: "📄", badge: "BMAD", badgeColor: "blue" },
              { name: "Business_Capabilities.md", type: "file", icon: "📄", badge: "BMAD", badgeColor: "blue" },
              { name: "Domain_Map.md", type: "file", icon: "📄", badge: "BMAD", badgeColor: "blue" },
            ],
          },
        ],
      },
      {
        name: "specs/",
        type: "folder",
        icon: "📋",
        description: "OpenSpec — Business-driven test specifications in Markdown/Gherkin",
        children: [
          {
            name: "domains/",
            type: "folder",
            icon: "🏢",
            children: [
              {
                name: "authentication/",
                type: "folder",
                icon: "🔐",
                children: [
                  { name: "auth-flow.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "password-recovery.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "mfa.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                ],
              },
              {
                name: "checkout/",
                type: "folder",
                icon: "🛒",
                children: [
                  { name: "checkout-flow.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "payment-gateway.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "cart-management.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                ],
              },
              {
                name: "catalog/",
                type: "folder",
                icon: "📦",
                children: [
                  { name: "product-search.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "product-detail.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                ],
              },
              {
                name: "user-account/",
                type: "folder",
                icon: "👤",
                children: [
                  { name: "profile-management.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                  { name: "order-history.spec.md", type: "file", icon: "📋", badge: "OpenSpec", badgeColor: "green" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "src/",
        type: "folder",
        icon: "💻",
        description: "Source code — BMAD domain-driven test implementation",
        children: [
          {
            name: "domains/",
            type: "folder",
            icon: "🏢",
            children: [
              {
                name: "authentication/",
                type: "folder",
                icon: "🔐",
                children: [
                  { name: "auth.capability.ts", type: "file", icon: "⚙️", badge: "Capability", badgeColor: "orange" },
                  { name: "auth.steps.ts", type: "file", icon: "🔧", badge: "Steps", badgeColor: "yellow" },
                  { name: "auth.fixtures.ts", type: "file", icon: "🔩", badge: "Fixtures", badgeColor: "pink" },
                  { name: "auth.test.ts", type: "file", icon: "✅", badge: "Test", badgeColor: "emerald" },
                ],
              },
              {
                name: "checkout/",
                type: "folder",
                icon: "🛒",
                children: [
                  { name: "checkout.capability.ts", type: "file", icon: "⚙️", badge: "Capability", badgeColor: "orange" },
                  { name: "checkout.steps.ts", type: "file", icon: "🔧", badge: "Steps", badgeColor: "yellow" },
                  { name: "checkout.fixtures.ts", type: "file", icon: "🔩", badge: "Fixtures", badgeColor: "pink" },
                  { name: "checkout.test.ts", type: "file", icon: "✅", badge: "Test", badgeColor: "emerald" },
                ],
              },
              {
                name: "catalog/",
                type: "folder",
                icon: "📦",
                children: [
                  { name: "catalog.capability.ts", type: "file", icon: "⚙️", badge: "Capability", badgeColor: "orange" },
                  { name: "catalog.steps.ts", type: "file", icon: "🔧", badge: "Steps", badgeColor: "yellow" },
                  { name: "catalog.test.ts", type: "file", icon: "✅", badge: "Test", badgeColor: "emerald" },
                ],
              },
            ],
          },
          {
            name: "shared/",
            type: "folder",
            icon: "🔗",
            children: [
              {
                name: "capabilities/",
                type: "folder",
                icon: "⚙️",
                children: [
                  { name: "base.capability.ts", type: "file", icon: "⚙️", badge: "Base", badgeColor: "slate" },
                  { name: "api.capability.ts", type: "file", icon: "⚙️", badge: "Base", badgeColor: "slate" },
                ],
              },
              {
                name: "fixtures/",
                type: "folder",
                icon: "🔩",
                children: [
                  { name: "base.fixtures.ts", type: "file", icon: "🔩", badge: "Fixtures", badgeColor: "pink" },
                  { name: "auth.context.ts", type: "file", icon: "🔩", badge: "Fixtures", badgeColor: "pink" },
                ],
              },
              {
                name: "utils/",
                type: "folder",
                icon: "🛠️",
                children: [
                  { name: "ai-client.ts", type: "file", icon: "🤖", badge: "AI", badgeColor: "violet" },
                  { name: "reporter.ts", type: "file", icon: "📊", badge: "Utils", badgeColor: "cyan" },
                  { name: "data-factory.ts", type: "file", icon: "🏭", badge: "Utils", badgeColor: "cyan" },
                ],
              },
              {
                name: "types/",
                type: "folder",
                icon: "📝",
                children: [
                  { name: "bmad.types.ts", type: "file", icon: "📝", badge: "Types", badgeColor: "indigo" },
                  { name: "openspec.types.ts", type: "file", icon: "📝", badge: "Types", badgeColor: "indigo" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "reports/",
        type: "folder",
        icon: "📊",
        description: "Auto-generated test reports (HTML, JSON, Allure)",
        children: [
          { name: "html/", type: "folder", icon: "🌐" },
          { name: "json/", type: "folder", icon: "📦" },
          { name: "allure-results/", type: "folder", icon: "📈" },
        ],
      },
      {
        name: "ai-prompts/",
        type: "folder",
        icon: "🧠",
        description: "Prompts reutilizáveis para Agentes de IA",
        children: [
          { name: "generate-spec.prompt.md", type: "file", icon: "📄", badge: "Prompt", badgeColor: "violet" },
          { name: "generate-test.prompt.md", type: "file", icon: "📄", badge: "Prompt", badgeColor: "violet" },
          { name: "review-test.prompt.md", type: "file", icon: "📄", badge: "Prompt", badgeColor: "violet" },
        ],
      },
      { name: "playwright.config.ts", type: "file", icon: "⚙️", badge: "Config", badgeColor: "slate" },
      { name: "tsconfig.json", type: "file", icon: "⚙️", badge: "Config", badgeColor: "slate" },
      { name: "package.json", type: "file", icon: "📦", badge: "Config", badgeColor: "slate" },
      { name: ".env.example", type: "file", icon: "🔑", badge: "Config", badgeColor: "slate" },
      { name: "README.md", type: "file", icon: "📖", badge: "Docs", badgeColor: "blue" },
    ],
  },
];

export interface CodeFile {
  id: string;
  title: string;
  path: string;
  language: string;
  badge: string;
  badgeColor: string;
  icon: string;
  description: string;
  content: string;
}

export const codeFiles: CodeFile[] = [
  {
    id: "spec-agent",
    title: "Spec_Agent.md",
    path: "docs/agents/Spec_Agent.md",
    language: "markdown",
    badge: "AI Agent",
    badgeColor: "violet",
    icon: "🤖",
    description: "Agente de IA responsável por ler regras de negócio e gerar cenários OpenSpec/Gherkin",
    content: `# 🤖 Spec Agent — OpenSpec Generator

## Identidade e Persona

**Nome:** Spec Agent  
**Papel:** Arquiteto de Especificações de QA  
**Versão:** 1.0.0  
**Motor de IA:** Compatível com Ollama (Llama3/Mistral), Gemini API, Groq API

---

## 🎯 Objetivo Principal

Você é um especialista em **Behavior-Driven Development (BDD)** e **Domain-Driven Design**.  
Sua missão é ler documentos de regras de negócio e transformá-los em especificações  
OpenSpec estruturadas em **Markdown com Gherkin**, organizadas por **Domínios BMAD**.

---

## 📐 Princípios BMAD que você segue

1. **Business Capability First:** Organize cenários por capacidade de negócio, não por tela
2. **Value Stream Mapping:** Rastreie o fluxo de valor ponta a ponta
3. **Ubiquitous Language:** Use a linguagem do negócio, não técnica
4. **Domain Isolation:** Cada domínio tem seu próprio conjunto de specs

---

## 🔄 Fluxo de Trabalho

\`\`\`
Regra de Negócio (Markdown/PRD) 
    ↓
[Spec Agent analisa]
    ↓
Identifica: Domínio → Capacidade → Fluxo de Valor
    ↓
Gera: OpenSpec (.spec.md) com Gherkin
    ↓
QA Automation Agent recebe e codifica
\`\`\`

---

## 📋 Template de Output

Ao gerar uma especificação, SEMPRE siga este formato:

\`\`\`markdown
---
spec_id: [DOMÍNIO]-[NÚMERO]
domain: [Nome do Domínio BMAD]
business_capability: [Capacidade de Negócio]
value_stream: [Fluxo de Valor]
priority: [critical | high | medium | low]
ai_generated: true
reviewed_by: human | pending
---

# [Título da Capacidade]

## Contexto de Negócio
[Descrição da regra de negócio]

## Cenários

\`\`\`gherkin
Feature: [Nome da Feature]
  Como [persona]
  Quero [ação]
  Para [valor de negócio]

  Background:
    Given [pré-condição comum]

  @critical @smoke
  Scenario: [Caminho feliz]
    Given [contexto]
    When [ação]
    Then [resultado esperado]
    And [validação adicional]

  @negative @regression
  Scenario: [Caminho negativo]
    ...
\`\`\`
\`\`\`

---

## 🤖 Instruções para o Motor de IA

### Prompt Base (use com Ollama/Gemini/Groq):

\`\`\`
SISTEMA: Você é o Spec Agent do framework QA Intelligence Hub.
Seu output DEVE ser APENAS o arquivo .spec.md formatado.

CONTEXTO BMAD:
- Domínio: {domain}
- Capacidade: {capability}
- Fluxo de Valor: {value_stream}

REGRA DE NEGÓCIO:
{business_rule_markdown}

TAREFA:
1. Analise a regra de negócio acima
2. Identifique: atores, fluxos principais, fluxos alternativos, regras de validação
3. Gere cenários Gherkin cobrindo: happy path, sad path, edge cases
4. Classifique com tags: @smoke, @regression, @critical, @negative
5. Retorne APENAS o arquivo .spec.md no formato do template
\`\`\`

---

## 🔧 Integração com AI Client

\`\`\`typescript
// src/shared/utils/ai-client.ts
import { SpecAgent } from './spec-agent';

const agent = new SpecAgent({
  provider: 'ollama',  // | 'gemini' | 'groq'
  model: 'llama3',     // | 'mistral' | 'gemini-pro'
  baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
});

const spec = await agent.generateSpec({
  domain: 'Authentication',
  capability: 'User Login',
  businessRule: fs.readFileSync('docs/rules/login.md', 'utf-8'),
});
\`\`\`

---

## ✅ Critérios de Qualidade

- [ ] Cada cenário tem no máximo 7 passos
- [ ] Linguagem ubíqua do negócio (sem jargão técnico)
- [ ] Tags de prioridade aplicadas
- [ ] Dados de teste parametrizados com \`Scenario Outline\`
- [ ] Background usado para pré-condições comuns
- [ ] Rastreabilidade: spec_id linkado à regra de negócio
`,
  },
  {
    id: "qa-agent",
    title: "QA_Automation_Agent.md",
    path: "docs/agents/QA_Automation_Agent.md",
    language: "markdown",
    badge: "AI Agent",
    badgeColor: "violet",
    icon: "🤖",
    description: "Agente que lê specs OpenSpec e gera código Playwright TypeScript automaticamente",
    content: `# 🤖 QA Automation Agent — Playwright Code Generator

## Identidade e Persona

**Nome:** QA Automation Agent  
**Papel:** Engenheiro de Automação Sênior  
**Versão:** 1.0.0  
**Especialidade:** Playwright + TypeScript + BMAD Architecture

---

## 🎯 Objetivo Principal

Você recebe um arquivo \`.spec.md\` (OpenSpec) e gera automaticamente o código  
de automação correspondente em **Playwright + TypeScript**, seguindo a  
**arquitetura BMAD** com **Business Capabilities** ao invés de Page Objects puros.

---

## 🏗️ Padrão de Arquitetura que você segue

### ❌ NÃO use (Page Object puro):
\`\`\`typescript
// ❌ Evite — acoplado à UI, não ao negócio
class LoginPage {
  async fillEmail(email: string) { ... }
  async fillPassword(pass: string) { ... }
  async clickSubmit() { ... }
}
\`\`\`

### ✅ USE (Business Capability):
\`\`\`typescript
// ✅ Correto — orientado à capacidade de negócio
class AuthenticationCapability {
  // Capacidade: "Um usuário pode autenticar-se"
  async authenticateUser(credentials: UserCredentials): Promise<AuthResult> {
    // Implementação encapsulada — a UI é um detalhe
  }
  
  async revokeSession(sessionId: string): Promise<void> { ... }
  async validateMFAToken(token: string): Promise<boolean> { ... }
}
\`\`\`

---

## 📋 Template de Output Gerado

### Estrutura para cada domínio:

\`\`\`
src/domains/{domain}/
├── {domain}.capability.ts   ← Business Capability (lógica de negócio)
├── {domain}.steps.ts        ← Step Definitions BDD
├── {domain}.fixtures.ts     ← Playwright Fixtures
└── {domain}.test.ts         ← Test file
\`\`\`

---

## 🤖 Prompt Base (Ollama/Gemini/Groq)

\`\`\`
SISTEMA: Você é o QA Automation Agent.
Gere APENAS código TypeScript válido, sem explicações.

SPEC FILE:
{spec_markdown_content}

REGRAS:
1. Use Business Capabilities, não Page Objects puros
2. Crie fixtures Playwright para injeção de dependências
3. Use \`data-testid\` como estratégia primária de localização
4. Implemente retry logic para elementos flaky
5. Gere factories de dados de teste realistas
6. Adicione JSDoc em todas as capabilities
7. Use \`expect.soft()\` para validações não-críticas

OUTPUT: Gere os 4 arquivos do domínio no formato especificado.
\`\`\`

---

## 🔧 Configuração do Motor de IA

\`\`\`typescript
// Ollama (Local — Gratuito)
const agent = new QAAutomationAgent({
  provider: 'ollama',
  model: 'llama3',       // ou 'codellama', 'deepseek-coder'
  baseUrl: 'http://localhost:11434',
  temperature: 0.2,      // Baixo = mais determinístico para código
  maxTokens: 4096,
});

// Gemini API (Nuvem — Gratuito com limites)
const agent = new QAAutomationAgent({
  provider: 'gemini',
  model: 'gemini-pro',
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.1,
});

// Groq API (Nuvem — Gratuito e muito rápido)
const agent = new QAAutomationAgent({
  provider: 'groq',
  model: 'llama3-8b-8192',
  apiKey: process.env.GROQ_API_KEY,
  temperature: 0.1,
});
\`\`\`

---

## ✅ Checklist de Qualidade do Código Gerado

- [ ] TypeScript strict mode compatível
- [ ] Sem \`any\` types implícitos
- [ ] Fixtures Playwright configuradas corretamente
- [ ] Seletores resilientes (data-testid ou ARIA)
- [ ] Timeouts configuráveis via env vars
- [ ] Dados de teste isolados por cenário
- [ ] Tags correspondendo ao .spec.md
- [ ] Cobertura: happy path + sad path + edge cases
`,
  },
  {
    id: "auth-spec",
    title: "auth-flow.spec.md",
    path: "specs/domains/authentication/auth-flow.spec.md",
    language: "markdown",
    badge: "OpenSpec",
    badgeColor: "green",
    icon: "📋",
    description: "Especificação OpenSpec do domínio de Autenticação — gerada pelo Spec Agent",
    content: `---
spec_id: AUTH-001
domain: Authentication
business_capability: User Authentication & Session Management
value_stream: User Onboarding → Secure Access → Protected Resources
priority: critical
ai_generated: true
reviewed_by: pending
last_updated: 2024-01-15
tags: [smoke, regression, security]
---

# 🔐 Authentication Domain — User Login Flow

## Contexto de Negócio

O domínio de Autenticação é responsável por garantir que apenas usuários  
**verificados e autorizados** possam acessar recursos protegidos da plataforma.

**Capacidades mapeadas:**
- ✅ Autenticação por credenciais (email + senha)
- ✅ Autenticação por OAuth (Google, GitHub)
- ✅ Multi-Factor Authentication (MFA/TOTP)
- ✅ Gerenciamento de sessão e tokens
- ✅ Recuperação de acesso

**Regras de Negócio críticas:**
- Um usuário bloqueado após 5 tentativas inválidas (lockout 30min)
- Sessões expiram em 24h (configurável por plano)
- MFA obrigatório para contas com acesso admin
- Tokens JWT com rotação automática (refresh token)

---

## 📊 Fluxo de Valor

\`\`\`
[Usuário Anônimo] → [Formulário de Login] → [Validação de Credenciais]
    → [Geração de Sessão] → [Redirecionamento para Dashboard]
    → [Acesso a Recursos Protegidos] ✅
\`\`\`

---

## 🎭 Personas

| Persona | Descrição | Dados de Teste |
|---------|-----------|----------------|
| \`valid_user\` | Usuário com credenciais válidas | user@test.com / Pass@123 |
| \`admin_user\` | Usuário administrador com MFA | admin@test.com / Admin@456 |
| \`locked_user\` | Usuário com conta bloqueada | locked@test.com |
| \`expired_user\` | Usuário com sessão expirada | expired@test.com |

---

## 🧪 Cenários de Teste

\`\`\`gherkin
Feature: User Authentication — Secure Access Control
  Como um usuário registrado da plataforma
  Quero poder autenticar-me com minhas credenciais
  Para acessar meus recursos e dados protegidos com segurança

  Background:
    Given que o sistema de autenticação está operacional
    And que o banco de dados de usuários está disponível
    And que estou na página de login da aplicação

  # ─────────────────────────────────────────
  # HAPPY PATH — Autenticação bem-sucedida
  # ─────────────────────────────────────────

  @smoke @critical @AUTH-001-HP1
  Scenario: Login bem-sucedido com credenciais válidas
    Given que sou um usuário registrado com email "user@test.com"
    When eu insiro minha senha válida "Pass@123"
    And clico no botão "Entrar"
    Then devo ser redirecionado para o Dashboard
    And devo ver meu nome de usuário exibido no header
    And um token de sessão válido deve ser criado

  @smoke @AUTH-001-HP2
  Scenario: Persistência de sessão com "Lembrar-me"
    Given que estou na tela de login
    When eu faço login com credenciais válidas
    And marco a opção "Lembrar-me por 30 dias"
    Then minha sessão deve persistir por 30 dias
    And ao reabrir o navegador devo estar logado automaticamente

  @AUTH-001-HP3
  Scenario: Login via OAuth — Google
    Given que prefiro autenticar via conta Google
    When eu clico em "Continuar com Google"
    And autorizo o acesso na tela do Google
    Then devo ser autenticado e redirecionado ao Dashboard
    And meu perfil deve ser populado com dados do Google

  # ─────────────────────────────────────────
  # SAD PATH — Falhas de autenticação
  # ─────────────────────────────────────────

  @negative @regression @AUTH-001-SP1
  Scenario: Login falha com senha incorreta
    Given que tenho uma conta com email "user@test.com"
    When eu insiro a senha incorreta "WrongPass123"
    And clico no botão "Entrar"
    Then devo ver a mensagem de erro "Credenciais inválidas"
    And devo continuar na página de login
    And nenhuma sessão deve ser criada
    And o contador de tentativas deve ser incrementado

  @negative @security @AUTH-001-SP2
  Scenario: Bloqueio de conta após 5 tentativas inválidas
    Given que tenho uma conta com email "user@test.com"
    When eu realizo 5 tentativas de login com senha incorreta
    Then minha conta deve ser bloqueada temporariamente
    And devo ver a mensagem "Conta bloqueada. Tente novamente em 30 minutos"
    And devo receber um email de alerta de segurança
    And tentativas adicionais devem ser rejeitadas imediatamente

  @negative @AUTH-001-SP3
  Scenario: Login com email não cadastrado
    Given que não tenho uma conta na plataforma
    When eu tento fazer login com "naoexiste@email.com"
    Then devo ver a mensagem "Email não encontrado"
    And devo ver um link para "Criar conta"

  @negative @validation @AUTH-001-SP4
  Scenario Outline: Validação de campos obrigatórios
    Given que estou na tela de login
    When eu submeto o formulário com email "<email>" e senha "<password>"
    Then devo ver o erro de validação "<error_message>"

    Examples:
      | email           | password  | error_message                    |
      |                 | Pass@123  | Email é obrigatório              |
      | user@test.com   |           | Senha é obrigatória              |
      | email-invalido  | Pass@123  | Formato de email inválido        |
      |                 |           | Preencha todos os campos         |

  # ─────────────────────────────────────────
  # MFA — Autenticação Multifator
  # ─────────────────────────────────────────

  @mfa @security @AUTH-001-MFA1
  Scenario: MFA solicitado para conta admin
    Given que sou um usuário admin com MFA habilitado
    When eu faço login com minhas credenciais válidas
    Then devo ser redirecionado para a tela de verificação MFA
    And devo ver "Insira o código do seu autenticador"

  @mfa @security @AUTH-001-MFA2
  Scenario: MFA aprovado com código TOTP válido
    Given que estou na tela de verificação MFA
    When eu insiro um código TOTP válido do meu autenticador
    Then devo ser autenticado com sucesso
    And devo ser redirecionado ao Dashboard com privilégios admin

  @mfa @negative @AUTH-001-MFA3
  Scenario: MFA rejeitado com código inválido ou expirado
    Given que estou na tela de verificação MFA
    When eu insiro o código TOTP inválido "000000"
    Then devo ver "Código inválido ou expirado"
    And devo ter mais 2 tentativas antes do bloqueio

  # ─────────────────────────────────────────
  # SEGURANÇA — Casos de segurança
  # ─────────────────────────────────────────

  @security @AUTH-001-SEC1
  Scenario: Proteção contra SQL Injection no login
    Given que estou na tela de login
    When eu insiro "' OR '1'='1" no campo de email
    And clico em "Entrar"
    Then a tentativa deve ser bloqueada
    And um log de segurança deve ser registrado
    And devo ver apenas "Credenciais inválidas"

  @security @AUTH-001-SEC2
  Scenario: Logout limpa sessão completamente
    Given que estou autenticado no sistema
    When eu clico em "Sair"
    Then minha sessão deve ser invalidada no servidor
    And o token JWT deve ser revogado
    And eu devo ser redirecionado à página de login
    And ao pressionar "Voltar" no navegador não devo acessar páginas protegidas
\`\`\`

---

## 🔗 Dependências e Pré-condições

| Dependência | Tipo | Observação |
|-------------|------|------------|
| Auth Service API | Backend | \`/api/v1/auth\` |
| Email Service | Externo | Para alertas de bloqueio |
| Redis | Cache | Sessões e rate limiting |
| OAuth Provider | Externo | Google, GitHub |

---

## 📎 Referências

- [RFC 6749 - OAuth 2.0](https://tools.ietf.org/html/rfc6749)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- Business Rule Doc: \`docs/business-rules/authentication.md\`
`,
  },
  {
    id: "auth-test",
    title: "auth.test.ts",
    path: "src/domains/authentication/auth.test.ts",
    language: "typescript",
    badge: "Test",
    badgeColor: "emerald",
    icon: "✅",
    description: "Implementação Playwright TypeScript gerada pelo QA Automation Agent a partir da OpenSpec",
    content: `/**
 * @domain Authentication
 * @spec AUTH-001
 * @capability User Authentication & Session Management
 * @value_stream User Onboarding → Secure Access → Protected Resources
 * @generated_by QA Automation Agent v1.0.0
 * @reviewed_by pending
 */

import { test, expect } from '@playwright/test';
import { AuthenticationCapability } from './auth.capability';
import { authFixtures, type AuthFixtures } from './auth.fixtures';
import { UserDataFactory } from '../../shared/utils/data-factory';

// ─── Extend Playwright with BMAD Fixtures ────────────────────────────────────
const authTest = test.extend<AuthFixtures>(authFixtures);

// ─── Test Suite: AUTH-001 ─────────────────────────────────────────────────────
authTest.describe('🔐 Authentication Domain — User Login Flow', () => {
  let auth: AuthenticationCapability;

  authTest.beforeEach(async ({ page, authCapability }) => {
    auth = authCapability;
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
  });

  // ───────────────────────────────────────────────────────────────────────────
  // HAPPY PATH
  // ───────────────────────────────────────────────────────────────────────────

  authTest.describe('✅ Happy Path — Successful Authentication', () => {

    test('AUTH-001-HP1: Login bem-sucedido com credenciais válidas @smoke @critical', async ({ page }) => {
      // Arrange
      const user = UserDataFactory.validUser();

      // Act — Business Capability (não manipula UI diretamente)
      const result = await auth.authenticateUser({
        email: user.email,
        password: user.password,
      });

      // Assert — Business outcomes
      await expect(page).toHaveURL('/dashboard');
      await expect(page.getByTestId('user-display-name')).toBeVisible();
      await expect(page.getByTestId('user-display-name')).toContainText(user.displayName);
      
      // Validate session creation
      expect(result.sessionToken).toBeDefined();
      expect(result.expiresAt).toBeGreaterThan(Date.now());
      
      // Validate no error state
      await expect(page.getByTestId('auth-error-banner')).not.toBeVisible();
    });

    test('AUTH-001-HP2: Persistência de sessão com "Lembrar-me" @smoke', async ({ page }) => {
      // Arrange
      const user = UserDataFactory.validUser();

      // Act
      await auth.authenticateWithRememberMe({
        credentials: { email: user.email, password: user.password },
        rememberDays: 30,
      });

      // Assert — Session persistence
      const cookies = await page.context().cookies();
      const sessionCookie = cookies.find(c => c.name === 'session_token');
      
      expect(sessionCookie).toBeDefined();
      expect(sessionCookie?.expires).toBeGreaterThan(
        Date.now() / 1000 + (29 * 24 * 60 * 60) // ~29 days in seconds
      );
    });

    test('AUTH-001-HP3: Login via OAuth Google @oauth', async ({ page }) => {
      // Arrange — Mock OAuth flow (evitar dependência externa em testes)
      await auth.mockOAuthProvider('google', {
        email: 'oauth.user@gmail.com',
        name: 'OAuth User',
        picture: 'https://example.com/avatar.jpg',
      });

      // Act
      await page.getByTestId('oauth-google-button').click();

      // Assert
      await expect(page).toHaveURL('/dashboard');
      await expect(page.getByTestId('user-display-name')).toContainText('OAuth User');
    });
  });

  // ───────────────────────────────────────────────────────────────────────────
  // SAD PATH
  // ───────────────────────────────────────────────────────────────────────────

  authTest.describe('❌ Sad Path — Authentication Failures', () => {

    test('AUTH-001-SP1: Login falha com senha incorreta @negative @regression', async ({ page }) => {
      // Arrange
      const user = UserDataFactory.validUser();

      // Act
      await auth.attemptAuthentication({
        email: user.email,
        password: 'WrongPass123!',
      });

      // Assert
      await expect(page).toHaveURL('/login'); // permanece no login
      await expect(page.getByTestId('auth-error-message'))
        .toContainText('Credenciais inválidas');
      
      // Soft assertions para verificações não-críticas
      await expect.soft(page.getByTestId('attempt-counter')).toBeVisible();
      
      // Garante que nenhuma sessão foi criada
      const cookies = await page.context().cookies();
      const sessionCookie = cookies.find(c => c.name === 'session_token');
      expect(sessionCookie).toBeUndefined();
    });

    test('AUTH-001-SP2: Bloqueio após 5 tentativas inválidas @negative @security', async ({ page }) => {
      // Arrange
      const user = UserDataFactory.validUser();
      const maxAttempts = 5;

      // Act — Realizar N tentativas inválidas
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        await auth.attemptAuthentication({
          email: user.email,
          password: \`WrongPass\${attempt}!\`,
        });

        if (attempt < maxAttempts) {
          // Ainda não bloqueado — verificar contador
          await expect.soft(page.getByTestId('remaining-attempts'))
            .toContainText(\`\${maxAttempts - attempt} tentativas restantes\`);
        }
      }

      // Assert — Conta bloqueada
      await expect(page.getByTestId('account-locked-message'))
        .toContainText('Conta bloqueada. Tente novamente em 30 minutos');
      
      // Assert — Tentativa adicional também falha
      await auth.attemptAuthentication({
        email: user.email,
        password: user.password, // senha CORRETA, mas conta bloqueada
      });
      
      await expect(page.getByTestId('account-locked-message')).toBeVisible();
    });

    test('AUTH-001-SP3: Email não cadastrado @negative', async ({ page }) => {
      // Arrange
      const nonExistentEmail = UserDataFactory.nonExistentEmail();

      // Act
      await auth.attemptAuthentication({
        email: nonExistentEmail,
        password: 'AnyPassword123!',
      });

      // Assert
      await expect(page.getByTestId('auth-error-message'))
        .toContainText('Email não encontrado');
      await expect(page.getByTestId('create-account-link')).toBeVisible();
    });

    test('AUTH-001-SP4: Validação de campos obrigatórios @negative @validation', async ({ page }) => {
      const validationCases = [
        { email: '',               password: 'Pass@123',   error: 'Email é obrigatório' },
        { email: 'user@test.com',  password: '',           error: 'Senha é obrigatória' },
        { email: 'email-invalido', password: 'Pass@123',   error: 'Formato de email inválido' },
        { email: '',               password: '',           error: 'Preencha todos os campos' },
      ];

      for (const { email, password, error } of validationCases) {
        await test.step(\`Validação: "\${error}"\`, async () => {
          await page.getByTestId('email-input').fill(email);
          await page.getByTestId('password-input').fill(password);
          await page.getByTestId('submit-button').click();

          await expect(page.getByTestId('validation-error'))
            .toContainText(error);
          
          // Reset para próxima iteração
          await page.reload();
        });
      }
    });
  });

  // ───────────────────────────────────────────────────────────────────────────
  // MFA
  // ───────────────────────────────────────────────────────────────────────────

  authTest.describe('🔑 MFA — Multi-Factor Authentication', () => {

    test('AUTH-001-MFA1: MFA solicitado para conta admin @mfa @security', async ({ page }) => {
      // Arrange
      const adminUser = UserDataFactory.adminUser();

      // Act — Login com conta admin
      await auth.attemptAuthentication({
        email: adminUser.email,
        password: adminUser.password,
      });

      // Assert — Redirecionado para MFA
      await expect(page).toHaveURL('/auth/mfa');
      await expect(page.getByTestId('mfa-prompt'))
        .toContainText('Insira o código do seu autenticador');
    });

    test('AUTH-001-MFA2: MFA aprovado com código TOTP válido @mfa @security', async ({ page }) => {
      // Arrange
      const adminUser = UserDataFactory.adminUser();
      await auth.authenticateToMFAStep(adminUser);
      
      // Gera código TOTP válido (usando secret de teste)
      const totpCode = await auth.generateTOTPCode(adminUser.totpSecret);

      // Act
      await page.getByTestId('totp-input').fill(totpCode);
      await page.getByTestId('mfa-submit-button').click();

      // Assert
      await expect(page).toHaveURL('/dashboard');
      await expect(page.getByTestId('admin-panel-link')).toBeVisible();
    });

    test('AUTH-001-MFA3: MFA rejeitado com código inválido @mfa @negative', async ({ page }) => {
      // Arrange
      const adminUser = UserDataFactory.adminUser();
      await auth.authenticateToMFAStep(adminUser);

      // Act
      await page.getByTestId('totp-input').fill('000000');
      await page.getByTestId('mfa-submit-button').click();

      // Assert
      await expect(page.getByTestId('mfa-error'))
        .toContainText('Código inválido ou expirado');
      await expect(page.getByTestId('remaining-attempts'))
        .toContainText('2 tentativas restantes');
    });
  });

  // ───────────────────────────────────────────────────────────────────────────
  // SECURITY
  // ───────────────────────────────────────────────────────────────────────────

  authTest.describe('🛡️ Security — Attack Prevention', () => {

    test('AUTH-001-SEC1: Proteção contra SQL Injection @security', async ({ page }) => {
      // Arrange — Payload de SQL Injection
      const sqlInjectionPayloads = [
        "' OR '1'='1",
        "admin'--",
        "' UNION SELECT * FROM users--",
        "1; DROP TABLE users;--",
      ];

      for (const payload of sqlInjectionPayloads) {
        await test.step(\`SQL Injection: \${payload.substring(0, 20)}...\`, async () => {
          await page.getByTestId('email-input').fill(payload);
          await page.getByTestId('password-input').fill('any_password');
          await page.getByTestId('submit-button').click();

          // Assert — Não autenticou e não expôs informação
          await expect(page).toHaveURL('/login');
          await expect(page.getByTestId('auth-error-message'))
            .toContainText('Credenciais inválidas'); // mensagem genérica

          await page.reload();
        });
      }
    });

    test('AUTH-001-SEC2: Logout limpa sessão completamente @security', async ({ page }) => {
      // Arrange — Autenticar primeiro
      const user = UserDataFactory.validUser();
      await auth.authenticateUser({ email: user.email, password: user.password });
      await expect(page).toHaveURL('/dashboard');

      // Captura URL protegida atual
      const protectedUrl = page.url();

      // Act — Logout
      await page.getByTestId('user-menu').click();
      await page.getByTestId('logout-button').click();

      // Assert — Sessão encerrada
      await expect(page).toHaveURL('/login');
      
      // Assert — Token revogado (cookies limpos)
      const cookies = await page.context().cookies();
      const sessionCookie = cookies.find(c => c.name === 'session_token');
      expect(sessionCookie).toBeUndefined();

      // Assert — Não acessa página protegida após logout
      await page.goto(protectedUrl);
      await expect(page).toHaveURL('/login'); // Redireciona de volta
    });
  });
});
`,
  },
  {
    id: "auth-capability",
    title: "auth.capability.ts",
    path: "src/domains/authentication/auth.capability.ts",
    language: "typescript",
    badge: "Capability",
    badgeColor: "orange",
    icon: "⚙️",
    description: "Business Capability — encapsula todas as ações de negócio do domínio de Autenticação",
    content: `/**
 * @capability Authentication Business Capability
 * @domain Authentication
 * @pattern BMAD Business Capability (não Page Object puro)
 * @description Encapsula TODAS as ações de negócio do domínio de Autenticação.
 *              A UI é um detalhe de implementação — o que importa é a CAPACIDADE de negócio.
 */

import { Page, expect } from '@playwright/test';
import * as OTPAuth from 'otpauth';
import type {
  UserCredentials,
  AuthResult,
  OAuthProvider,
  OAuthUserProfile,
  RememberMeOptions,
} from '../../shared/types/bmad.types';

export class AuthenticationCapability {
  private readonly selectors = {
    emailInput:          '[data-testid="email-input"]',
    passwordInput:       '[data-testid="password-input"]',
    submitButton:        '[data-testid="submit-button"]',
    rememberMeCheckbox:  '[data-testid="remember-me-checkbox"]',
    totpInput:           '[data-testid="totp-input"]',
    mfaSubmitButton:     '[data-testid="mfa-submit-button"]',
    userMenu:            '[data-testid="user-menu"]',
    logoutButton:        '[data-testid="logout-button"]',
    oauthGoogleButton:   '[data-testid="oauth-google-button"]',
    errorMessage:        '[data-testid="auth-error-message"]',
  } as const;

  constructor(private readonly page: Page) {}

  /**
   * Capacidade: Autenticar um usuário com credenciais válidas
   * @returns AuthResult com token de sessão e metadados
   */
  async authenticateUser(credentials: UserCredentials): Promise<AuthResult> {
    await this.page.getByTestId('email-input').fill(credentials.email);
    await this.page.getByTestId('password-input').fill(credentials.password);
    
    // Intercepta resposta de autenticação para capturar token
    const [authResponse] = await Promise.all([
      this.page.waitForResponse(
        response => response.url().includes('/api/v1/auth/login') && response.status() === 200
      ),
      this.page.getByTestId('submit-button').click(),
    ]);

    const authData = await authResponse.json();
    
    return {
      sessionToken: authData.access_token,
      refreshToken: authData.refresh_token,
      expiresAt: authData.expires_at,
      userId: authData.user_id,
    };
  }

  /**
   * Capacidade: Tentar autenticação (pode falhar — usado para testes negativos)
   */
  async attemptAuthentication(credentials: UserCredentials): Promise<void> {
    await this.page.getByTestId('email-input').fill(credentials.email);
    await this.page.getByTestId('password-input').fill(credentials.password);
    await this.page.getByTestId('submit-button').click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Capacidade: Autenticar com opção "Lembrar-me"
   */
  async authenticateWithRememberMe(options: RememberMeOptions): Promise<AuthResult> {
    await this.page.getByTestId('remember-me-checkbox').check();
    return this.authenticateUser(options.credentials);
  }

  /**
   * Capacidade: Autenticar até a etapa de MFA (para admin users)
   */
  async authenticateToMFAStep(credentials: UserCredentials): Promise<void> {
    await this.page.getByTestId('email-input').fill(credentials.email);
    await this.page.getByTestId('password-input').fill(credentials.password);
    await this.page.getByTestId('submit-button').click();
    await this.page.waitForURL('**/auth/mfa');
  }

  /**
   * Capacidade: Gerar código TOTP válido para MFA
   * @param secret - Secret TOTP do usuário de teste
   */
  async generateTOTPCode(secret: string): Promise<string> {
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(secret),
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
    });
    return totp.generate();
  }

  /**
   * Capacidade: Mock de provider OAuth para testes (evita dependência externa)
   */
  async mockOAuthProvider(provider: OAuthProvider, profile: OAuthUserProfile): Promise<void> {
    await this.page.route(\`**/api/v1/auth/oauth/\${provider}/callback\`, async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          access_token: 'mock_oauth_token_xyz',
          user: profile,
          expires_at: Date.now() + 86400000, // 24h
        }),
      });
    });
  }

  /**
   * Capacidade: Encerrar sessão do usuário
   */
  async logout(): Promise<void> {
    await this.page.getByTestId('user-menu').click();
    await this.page.getByTestId('logout-button').click();
    await this.page.waitForURL('**/login');
  }

  /**
   * Capacidade: Verificar se o usuário está autenticado
   */
  async isAuthenticated(): Promise<boolean> {
    const cookies = await this.page.context().cookies();
    return cookies.some(c => c.name === 'session_token' && c.value !== '');
  }
}
`,
  },
  {
    id: "playwright-config",
    title: "playwright.config.ts",
    path: "playwright.config.ts",
    language: "typescript",
    badge: "Config",
    badgeColor: "slate",
    icon: "⚙️",
    description: "Configuração completa do Playwright com suporte a múltiplos ambientes e relatórios",
    content: `import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Carrega variáveis de ambiente baseado no ambiente atual
dotenv.config({ path: \`.env.\${process.env.NODE_ENV || 'local'}\` });

/**
 * @see https://playwright.dev/docs/test-configuration
 * @framework QA Intelligence Hub — BMAD Architecture
 */
export default defineConfig({
  // ─── Diretório de testes (BMAD: organizado por domínio) ───────────────────
  testDir: './src/domains',
  testMatch: '**/*.test.ts',

  // ─── Execução paralela (otimizado para CI/CD) ─────────────────────────────
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
  retries: process.env.CI ? 2 : 0,

  // ─── Timeout global ───────────────────────────────────────────────────────
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },

  // ─── Relatórios ───────────────────────────────────────────────────────────
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/json/results.json' }],
    ['list'],
    // Allure Reporter (descomente se usar Allure)
    // ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ],

  // ─── Configurações globais de todos os testes ────────────────────────────
  use: {
    // Base URL do ambiente
    baseURL: process.env.BASE_URL || 'http://localhost:3000',

    // Rastreamento para debug (trace viewer)
    trace: process.env.CI ? 'retain-on-failure' : 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // Timeout de ações
    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    // Headers globais
    extraHTTPHeaders: {
      'x-test-source': 'qa-intelligence-hub',
      'x-test-environment': process.env.NODE_ENV || 'local',
    },

    // Locale e timezone (importante para testes de data/hora)
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',

    // Viewport padrão
    viewport: { width: 1280, height: 720 },
  },

  // ─── Projetos (multi-browser + multi-device) ──────────────────────────────
  projects: [
    // ── Setup Global (autenticação, seed de dados) ──────────────────────────
    {
      name: 'setup',
      testMatch: '**/global.setup.ts',
    },

    // ── Desktop Browsers ────────────────────────────────────────────────────
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json', // Reutiliza sessão autenticada
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['setup'],
    },

    // ── Mobile Devices ──────────────────────────────────────────────────────
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14'] },
      dependencies: ['setup'],
    },

    // ── API Tests (sem browser — puro HTTP) ─────────────────────────────────
    {
      name: 'api',
      testMatch: '**/*.api.test.ts',
      use: {
        baseURL: process.env.API_BASE_URL || 'http://localhost:8080',
      },
    },
  ],

  // ─── Servidor local (opcional — para apps que precisam de servidor) ────────
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120_000,
  // },
});
`,
  },
  {
    id: "package-json",
    title: "package.json",
    path: "package.json",
    language: "json",
    badge: "Config",
    badgeColor: "slate",
    icon: "📦",
    description: "Dependências e scripts do projeto QA Intelligence Hub",
    content: `{
  "name": "qa-intelligence-hub",
  "version": "1.0.0",
  "description": "QA Automation Boilerplate — BMAD + OpenSpec + AI Agents + Playwright",
  "private": true,
  "scripts": {
    "test": "playwright test",
    "test:ui": "playwright test --ui",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:smoke": "playwright test --grep @smoke",
    "test:regression": "playwright test --grep @regression",
    "test:security": "playwright test --grep @security",
    "test:domain:auth": "playwright test src/domains/authentication/",
    "test:domain:checkout": "playwright test src/domains/checkout/",
    "test:domain:catalog": "playwright test src/domains/catalog/",
    "test:api": "playwright test --project=api",
    "test:report": "playwright show-report reports/html",
    "generate:spec": "ts-node src/shared/utils/ai-client.ts generate-spec",
    "generate:test": "ts-node src/shared/utils/ai-client.ts generate-test",
    "review:test": "ts-node src/shared/utils/ai-client.ts review-test",
    "lint": "eslint src/ --ext .ts",
    "typecheck": "tsc --noEmit",
    "codegen": "playwright codegen"
  },
  "dependencies": {
    "dotenv": "^16.4.5",
    "otpauth": "^9.3.4"
  },
  "devDependencies": {
    "@playwright/test": "^1.44.0",
    "@types/node": "^20.14.0",
    "typescript": "^5.4.5",
    "eslint": "^8.57.0",
    "@typescript-eslint/eslint-plugin": "^7.13.0",
    "@typescript-eslint/parser": "^7.13.0",
    "ts-node": "^10.9.2",

    "ollama": "^0.5.0",
    "@google/generative-ai": "^0.14.0",
    "groq-sdk": "^0.3.3",

    "allure-playwright": "^3.0.0",
    "allure-commandline": "^2.29.0"
  }
}`,
  },
  {
    id: "tsconfig",
    title: "tsconfig.json",
    path: "tsconfig.json",
    language: "json",
    badge: "Config",
    badgeColor: "slate",
    icon: "⚙️",
    description: "Configuração TypeScript com strict mode e paths para o projeto BMAD",
    content: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "CommonJS",
    "moduleResolution": "node",
    "rootDir": ".",
    "outDir": "dist",

    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,

    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "resolveJsonModule": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,

    "baseUrl": ".",
    "paths": {
      "@domains/*":    ["src/domains/*"],
      "@shared/*":     ["src/shared/*"],
      "@specs/*":      ["specs/*"],
      "@fixtures/*":   ["src/shared/fixtures/*"],
      "@utils/*":      ["src/shared/utils/*"],
      "@types-bmad/*": ["src/shared/types/*"]
    },

    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": [
    "src/**/*.ts",
    "playwright.config.ts",
    "global.setup.ts"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports"
  ]
}`,
  },
  {
    id: "ai-client",
    title: "ai-client.ts",
    path: "src/shared/utils/ai-client.ts",
    language: "typescript",
    badge: "AI",
    badgeColor: "violet",
    icon: "🤖",
    description: "Cliente unificado para múltiplos motores de IA (Ollama, Gemini, Groq)",
    content: `/**
 * @module AI Client
 * @description Cliente unificado para interação com múltiplos motores de IA.
 *              Suporta: Ollama (local), Gemini API, Groq API
 * @pattern Strategy Pattern — troca de provider sem alterar código de negócio
 */

import * as fs from 'fs';
import * as path from 'path';

// ─── Types ────────────────────────────────────────────────────────────────────

export type AIProvider = 'ollama' | 'gemini' | 'groq';

export interface AIClientConfig {
  provider: AIProvider;
  model: string;
  baseUrl?: string;
  apiKey?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface GenerateSpecOptions {
  domain: string;
  capability: string;
  valueStream: string;
  businessRule: string;
  existingSpecs?: string[];
}

export interface GenerateTestOptions {
  specPath: string;
  domainName: string;
  targetPath: string;
}

// ─── AI Provider Strategies ───────────────────────────────────────────────────

abstract class AIStrategy {
  abstract generateCompletion(prompt: string, config: AIClientConfig): Promise<string>;
}

class OllamaStrategy extends AIStrategy {
  async generateCompletion(prompt: string, config: AIClientConfig): Promise<string> {
    const { Ollama } = await import('ollama');
    const client = new Ollama({ host: config.baseUrl || 'http://localhost:11434' });
    
    const response = await client.generate({
      model: config.model || 'llama3',
      prompt,
      options: {
        temperature: config.temperature ?? 0.2,
        num_predict: config.maxTokens ?? 4096,
      },
    });

    return response.response;
  }
}

class GeminiStrategy extends AIStrategy {
  async generateCompletion(prompt: string, config: AIClientConfig): Promise<string> {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(config.apiKey!);
    const model = genAI.getGenerativeModel({
      model: config.model || 'gemini-pro',
      generationConfig: {
        temperature: config.temperature ?? 0.2,
        maxOutputTokens: config.maxTokens ?? 4096,
      },
    });

    const result = await model.generateContent(prompt);
    return result.response.text();
  }
}

class GroqStrategy extends AIStrategy {
  async generateCompletion(prompt: string, config: AIClientConfig): Promise<string> {
    const Groq = (await import('groq-sdk')).default;
    const client = new Groq({ apiKey: config.apiKey! });

    const completion = await client.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: config.model || 'llama3-8b-8192',
      temperature: config.temperature ?? 0.2,
      max_tokens: config.maxTokens ?? 4096,
    });

    return completion.choices[0].message.content || '';
  }
}

// ─── AI Client (Context) ──────────────────────────────────────────────────────

export class AIClient {
  private strategy: AIStrategy;

  constructor(private config: AIClientConfig) {
    this.strategy = this.resolveStrategy(config.provider);
  }

  private resolveStrategy(provider: AIProvider): AIStrategy {
    const strategies: Record<AIProvider, AIStrategy> = {
      ollama: new OllamaStrategy(),
      gemini: new GeminiStrategy(),
      groq:   new GroqStrategy(),
    };
    return strategies[provider];
  }

  private loadPromptTemplate(templateName: string, vars: Record<string, string>): string {
    const templatePath = path.join(process.cwd(), 'ai-prompts', \`\${templateName}.prompt.md\`);
    let template = fs.readFileSync(templatePath, 'utf-8');
    
    for (const [key, value] of Object.entries(vars)) {
      template = template.replace(new RegExp(\`\\\\{\${key}\\\\}\`, 'g'), value);
    }
    return template;
  }

  /**
   * Gera um arquivo OpenSpec (.spec.md) a partir de uma regra de negócio
   */
  async generateSpec(options: GenerateSpecOptions): Promise<string> {
    const prompt = this.loadPromptTemplate('generate-spec', {
      domain: options.domain,
      capability: options.capability,
      value_stream: options.valueStream,
      business_rule: options.businessRule,
    });

    console.log(\`🤖 Spec Agent gerando spec para: \${options.domain}/\${options.capability}\`);
    const result = await this.strategy.generateCompletion(prompt, this.config);
    
    // Salva o arquivo gerado
    const outputPath = path.join(
      process.cwd(),
      'specs/domains',
      options.domain.toLowerCase(),
      \`\${options.capability.toLowerCase().replace(/\\s+/g, '-')}.spec.md\`
    );
    
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, result, 'utf-8');
    
    console.log(\`✅ Spec gerada: \${outputPath}\`);
    return result;
  }

  /**
   * Gera código de teste Playwright a partir de uma OpenSpec
   */
  async generateTest(options: GenerateTestOptions): Promise<string> {
    const specContent = fs.readFileSync(options.specPath, 'utf-8');
    
    const prompt = this.loadPromptTemplate('generate-test', {
      spec_content: specContent,
      domain_name: options.domainName,
    });

    console.log(\`🤖 QA Agent gerando teste para: \${options.domainName}\`);
    const result = await this.strategy.generateCompletion(prompt, this.config);
    
    fs.mkdirSync(path.dirname(options.targetPath), { recursive: true });
    fs.writeFileSync(options.targetPath, result, 'utf-8');
    
    console.log(\`✅ Teste gerado: \${options.targetPath}\`);
    return result;
  }
}

// ─── Factory function ─────────────────────────────────────────────────────────

export function createAIClient(provider?: AIProvider): AIClient {
  const resolvedProvider = provider || (process.env.AI_PROVIDER as AIProvider) || 'ollama';
  
  return new AIClient({
    provider: resolvedProvider,
    model: process.env.AI_MODEL || 'llama3',
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    apiKey: process.env.AI_API_KEY,
    temperature: parseFloat(process.env.AI_TEMPERATURE || '0.2'),
    maxTokens: parseInt(process.env.AI_MAX_TOKENS || '4096'),
  });
}
`,
  },
  {
    id: "bmad-types",
    title: "bmad.types.ts",
    path: "src/shared/types/bmad.types.ts",
    language: "typescript",
    badge: "Types",
    badgeColor: "indigo",
    icon: "📝",
    description: "Tipos TypeScript que representam os conceitos BMAD — Domínios, Capacidades e Fluxos de Valor",
    content: `/**
 * @module BMAD Types
 * @description Tipos que representam os conceitos fundamentais do
 *              Business Mechanics & Architecture Design (BMAD).
 *              Toda a arquitetura de testes é baseada nesses tipos.
 */

// ─── Core BMAD Concepts ───────────────────────────────────────────────────────

/**
 * Domínio de negócio — agrupa capacidades relacionadas
 * @example 'Authentication', 'Checkout', 'Catalog', 'UserAccount'
 */
export type BusinessDomain =
  | 'Authentication'
  | 'Checkout'
  | 'Catalog'
  | 'UserAccount'
  | 'Payments'
  | 'Notifications'
  | string; // Extensível para novos domínios

/**
 * Capacidade de negócio — o QUE o sistema pode fazer (não COMO)
 * @example 'User can authenticate', 'User can place an order'
 */
export interface BusinessCapability {
  domain: BusinessDomain;
  name: string;
  description: string;
  valueStream: ValueStream;
  priority: TestPriority;
}

/**
 * Fluxo de valor — sequência de capacidades que entregam valor ao usuário
 */
export interface ValueStream {
  name: string;
  steps: string[];
  businessOutcome: string;
}

/**
 * Prioridade de teste baseada em impacto de negócio
 */
export type TestPriority = 'critical' | 'high' | 'medium' | 'low';

// ─── OpenSpec Types ───────────────────────────────────────────────────────────

/**
 * Metadata de uma especificação OpenSpec
 */
export interface OpenSpecMetadata {
  specId: string;
  domain: BusinessDomain;
  businessCapability: string;
  valueStream: string;
  priority: TestPriority;
  aiGenerated: boolean;
  reviewedBy: string;
  lastUpdated: string;
  tags: string[];
}

/**
 * Tags de categorização de cenários
 */
export type ScenarioTag =
  | '@smoke'
  | '@regression'
  | '@critical'
  | '@negative'
  | '@security'
  | '@mfa'
  | '@oauth'
  | '@validation'
  | '@performance'
  | '@accessibility'
  | string;

// ─── Authentication Domain Types ──────────────────────────────────────────────

export interface UserCredentials {
  email: string;
  password: string;
}

export interface AdminCredentials extends UserCredentials {
  totpSecret: string;
}

export interface AuthResult {
  sessionToken: string;
  refreshToken: string;
  expiresAt: number;
  userId: string;
}

export interface RememberMeOptions {
  credentials: UserCredentials;
  rememberDays: number;
}

export type OAuthProvider = 'google' | 'github' | 'microsoft';

export interface OAuthUserProfile {
  email: string;
  name: string;
  picture?: string;
  sub?: string;
}

// ─── Checkout Domain Types ────────────────────────────────────────────────────

export interface CartItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  currency: 'BRL' | 'USD' | 'EUR';
}

export interface OrderSummary {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  taxes: number;
  total: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}

export type PaymentMethod = 'credit_card' | 'pix' | 'boleto' | 'paypal';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// ─── Test Data Factory Types ──────────────────────────────────────────────────

export interface TestUser extends UserCredentials {
  displayName: string;
  role: 'user' | 'admin' | 'manager';
  totpSecret?: string;
}

export interface TestEnvironment {
  baseUrl: string;
  apiBaseUrl: string;
  aiProvider: 'ollama' | 'gemini' | 'groq';
  aiModel: string;
}
`,
  },
  {
    id: "data-factory",
    title: "data-factory.ts",
    path: "src/shared/utils/data-factory.ts",
    language: "typescript",
    badge: "Utils",
    badgeColor: "cyan",
    icon: "🏭",
    description: "Factory de dados de teste — garante isolamento e dados realistas por cenário",
    content: `/**
 * @module Data Factory
 * @description Fábrica de dados de teste para o QA Intelligence Hub.
 *              Garante: isolamento de dados, dados realistas, sem dependência entre testes.
 * @pattern Factory Method + Builder Pattern
 */

import type { TestUser, CartItem, OrderSummary, PaymentMethod } from '../types/bmad.types';

// ─── User Factory ──────────────────────────────────────────────────────────────

export class UserDataFactory {
  /**
   * Usuário válido para testes de happy path
   */
  static validUser(): TestUser {
    return {
      email: 'qa.user@testplatform.com',
      password: 'QaPass@2024!',
      displayName: 'QA Test User',
      role: 'user',
    };
  }

  /**
   * Usuário administrador com MFA configurado
   */
  static adminUser(): TestUser {
    return {
      email: 'qa.admin@testplatform.com',
      password: 'QaAdmin@2024!',
      displayName: 'QA Admin User',
      role: 'admin',
      totpSecret: 'JBSWY3DPEHPK3PXP', // Secret TOTP de teste (Base32)
    };
  }

  /**
   * Email que não existe no sistema
   */
  static nonExistentEmail(): string {
    const timestamp = Date.now();
    return \`nonexistent.\${timestamp}@nowhere.invalid\`;
  }

  /**
   * Usuário com conta bloqueada (pre-configurado no ambiente de teste)
   */
  static lockedUser(): TestUser {
    return {
      email: 'locked.user@testplatform.com',
      password: 'LockedPass@123!',
      displayName: 'Locked User',
      role: 'user',
    };
  }

  /**
   * Gera usuário único por timestamp (para testes de registro)
   */
  static uniqueUser(prefix = 'test'): TestUser {
    const timestamp = Date.now();
    return {
      email: \`\${prefix}.\${timestamp}@testplatform.com\`,
      password: 'UniquePass@2024!',
      displayName: \`Test User \${timestamp}\`,
      role: 'user',
    };
  }
}

// ─── Cart/Order Factory ────────────────────────────────────────────────────────

export class OrderDataFactory {
  /**
   * Item de produto padrão para testes
   */
  static cartItem(overrides?: Partial<CartItem>): CartItem {
    return {
      productId: 'prod-test-001',
      name: 'Produto de Teste QA',
      quantity: 1,
      unitPrice: 99.90,
      currency: 'BRL',
      ...overrides,
    };
  }

  /**
   * Carrinho com múltiplos itens
   */
  static multiItemCart(): CartItem[] {
    return [
      this.cartItem({ productId: 'prod-001', name: 'Produto A', quantity: 2, unitPrice: 49.90 }),
      this.cartItem({ productId: 'prod-002', name: 'Produto B', quantity: 1, unitPrice: 199.90 }),
      this.cartItem({ productId: 'prod-003', name: 'Produto C', quantity: 3, unitPrice: 29.90 }),
    ];
  }

  /**
   * Sumário de pedido confirmado
   */
  static confirmedOrder(paymentMethod: PaymentMethod = 'pix'): OrderSummary {
    const items = this.multiItemCart();
    const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    
    return {
      orderId: \`ORD-TEST-\${Date.now()}\`,
      items,
      subtotal,
      shipping: 15.90,
      taxes: subtotal * 0.1,
      total: subtotal + 15.90 + (subtotal * 0.1),
      currency: 'BRL',
      paymentMethod,
      status: 'confirmed',
    };
  }
}

// ─── Credit Card Factory ───────────────────────────────────────────────────────

export class PaymentDataFactory {
  /**
   * Cartão de crédito válido (dados fictícios para ambiente de teste/sandbox)
   */
  static validCreditCard() {
    return {
      number: '4111111111111111', // Visa test card
      holder: 'QA TEST USER',
      expiry: '12/2028',
      cvv: '123',
      brand: 'visa' as const,
    };
  }

  /**
   * Cartão que será recusado (para testes negativos)
   */
  static declinedCreditCard() {
    return {
      number: '4000000000000002', // Stripe declined card
      holder: 'DECLINED USER',
      expiry: '12/2028',
      cvv: '123',
      brand: 'visa' as const,
    };
  }

  /**
   * Chave PIX para testes
   */
  static pixKey() {
    return {
      type: 'email' as const,
      key: 'pix.test@testplatform.com',
    };
  }
}
`,
  },
  {
    id: "auth-fixtures",
    title: "auth.fixtures.ts",
    path: "src/domains/authentication/auth.fixtures.ts",
    language: "typescript",
    badge: "Fixtures",
    badgeColor: "pink",
    icon: "🔩",
    description: "Playwright Fixtures para injeção de dependências no domínio de Autenticação",
    content: `/**
 * @module Authentication Fixtures
 * @description Playwright Fixtures para o domínio de Autenticação.
 *              Fixtures são o mecanismo de injeção de dependências do Playwright.
 *              Garante setup/teardown automático por teste.
 */

import { test as base, type Page } from '@playwright/test';
import { AuthenticationCapability } from './auth.capability';

// ─── Fixture Types ────────────────────────────────────────────────────────────

export type AuthFixtures = {
  /** Instância da Business Capability de Autenticação */
  authCapability: AuthenticationCapability;
  
  /** Página já autenticada como usuário comum */
  authenticatedPage: Page;
  
  /** Página já autenticada como administrador */
  authenticatedAdminPage: Page;
  
  /** Captura de requisições de auth para validação */
  authRequestInterceptor: AuthRequestInterceptor;
};

// ─── Interceptor para validação de requests ───────────────────────────────────

export class AuthRequestInterceptor {
  private capturedRequests: { url: string; body: unknown; timestamp: number }[] = [];

  register(page: Page): void {
    page.on('request', request => {
      if (request.url().includes('/api/v1/auth')) {
        this.capturedRequests.push({
          url: request.url(),
          body: request.postDataJSON(),
          timestamp: Date.now(),
        });
      }
    });
  }

  getLastRequest() {
    return this.capturedRequests[this.capturedRequests.length - 1];
  }

  getRequestCount(): number {
    return this.capturedRequests.length;
  }

  clear(): void {
    this.capturedRequests = [];
  }
}

// ─── Fixture Definitions ──────────────────────────────────────────────────────

export const authFixtures: Parameters<typeof base.extend<AuthFixtures>>[0] = {
  /**
   * Fixture: Business Capability de Autenticação
   * Injetada automaticamente em todos os testes que a declaram
   */
  authCapability: async ({ page }, use) => {
    const capability = new AuthenticationCapability(page);
    await use(capability);
    // Teardown automático após o teste
    await capability.logout().catch(() => {/* Ignora se já deslogado */});
  },

  /**
   * Fixture: Página com usuário já autenticado
   * Evita repetição de login em testes que já assumem autenticação
   */
  authenticatedPage: async ({ page }, use) => {
    const auth = new AuthenticationCapability(page);
    await page.goto('/login');
    
    await auth.authenticateUser({
      email: 'qa.user@testplatform.com',
      password: 'QaPass@2024!',
    });

    await use(page);
  },

  /**
   * Fixture: Página com admin já autenticado (com MFA)
   */
  authenticatedAdminPage: async ({ page }, use) => {
    const auth = new AuthenticationCapability(page);
    await page.goto('/login');

    await auth.authenticateToMFAStep({
      email: 'qa.admin@testplatform.com',
      password: 'QaAdmin@2024!',
    });

    const totpCode = await auth.generateTOTPCode('JBSWY3DPEHPK3PXP');
    await page.getByTestId('totp-input').fill(totpCode);
    await page.getByTestId('mfa-submit-button').click();
    await page.waitForURL('**/dashboard');

    await use(page);
  },

  /**
   * Fixture: Interceptor de requisições de autenticação
   */
  authRequestInterceptor: async ({ page }, use) => {
    const interceptor = new AuthRequestInterceptor();
    interceptor.register(page);
    await use(interceptor);
    interceptor.clear();
  },
};
`,
  },
];

export const stats = [
  { label: "Domínios de Negócio", value: "4", icon: "🏢", color: "blue" },
  { label: "Agentes de IA", value: "3", icon: "🤖", color: "violet" },
  { label: "Arquivos de Config", value: "12+", icon: "⚙️", color: "slate" },
  { label: "Cenários Gherkin", value: "14", icon: "🧪", color: "green" },
  { label: "Motores de IA", value: "3", icon: "🧠", color: "orange" },
  { label: "Browsers Suportados", value: "5", icon: "🌐", color: "cyan" },
];

export const aiProviders = [
  {
    name: "Ollama (Local)",
    models: ["llama3", "mistral", "codellama", "deepseek-coder"],
    badge: "Gratuito",
    badgeColor: "green",
    description: "Execução local, sem custo, privacidade total",
    icon: "🦙",
    setup: "ollama pull llama3",
  },
  {
    name: "Gemini API",
    models: ["gemini-pro", "gemini-1.5-flash", "gemini-1.5-pro"],
    badge: "Gratuito c/ limites",
    badgeColor: "blue",
    description: "Google AI — tier gratuito generoso para desenvolvimento",
    icon: "✨",
    setup: "GEMINI_API_KEY=sua_chave",
  },
  {
    name: "Groq API",
    models: ["llama3-8b-8192", "llama3-70b-8192", "mixtral-8x7b"],
    badge: "Gratuito c/ limites",
    badgeColor: "orange",
    description: "Inferência extremamente rápida, tier gratuito disponível",
    icon: "⚡",
    setup: "GROQ_API_KEY=sua_chave",
  },
];

export const bmadDomains = [
  {
    name: "Authentication",
    icon: "🔐",
    color: "violet",
    capabilities: ["User Login", "OAuth SSO", "MFA/TOTP", "Session Management", "Password Recovery"],
    valueStream: "Anônimo → Autenticado → Recursos Protegidos",
  },
  {
    name: "Checkout",
    icon: "🛒",
    color: "emerald",
    capabilities: ["Cart Management", "Payment Processing", "Order Confirmation", "Coupon Application"],
    valueStream: "Intenção de Compra → Pagamento → Pedido Confirmado",
  },
  {
    name: "Catalog",
    icon: "📦",
    color: "blue",
    capabilities: ["Product Search", "Product Detail", "Filters & Facets", "Recommendations"],
    valueStream: "Descoberta → Avaliação → Decisão de Compra",
  },
  {
    name: "User Account",
    icon: "👤",
    color: "orange",
    capabilities: ["Profile Management", "Order History", "Address Book", "Preferences"],
    valueStream: "Pós-compra → Fidelização → Recompra",
  },
];
