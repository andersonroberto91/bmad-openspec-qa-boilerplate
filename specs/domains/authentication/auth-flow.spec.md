---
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

```
[Usuário Anônimo] → [Formulário de Login] → [Validação de Credenciais]
    → [Geração de Sessão] → [Redirecionamento para Dashboard]
    → [Acesso a Recursos Protegidos] ✅
```

---

## 🎭 Personas

| Persona | Descrição | Dados de Teste |
|---------|-----------|----------------|
| `valid_user` | Usuário com credenciais válidas | user@test.com / Pass@123 |
| `admin_user` | Usuário administrador com MFA | admin@test.com / Admin@456 |
| `locked_user` | Usuário com conta bloqueada | locked@test.com |
| `expired_user` | Usuário com sessão expirada | expired@test.com |

---

## 🧪 Cenários de Teste

```gherkin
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
```

---

## 🔗 Dependências e Pré-condições

| Dependência | Tipo | Observação |
|-------------|------|------------|
| Auth Service API | Backend | `/api/v1/auth` |
| Email Service | Externo | Para alertas de bloqueio |
| Redis | Cache | Sessões e rate limiting |
| OAuth Provider | Externo | Google, GitHub |

---

## 📎 Referências

- [RFC 6749 - OAuth 2.0](https://tools.ietf.org/html/rfc6749)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- Business Rule Doc: `docs/business-rules/authentication.md`
