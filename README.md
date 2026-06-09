# 🚀 BMAD & OpenSpec - AI-Driven QA Boilerplate

Este projeto é um modelo (boilerplate) de automação de testes de qualidade de software (QA) que utiliza a metodologia **BMAD** (Business Mechanics & Architecture Design) e o padrão **OpenSpec** (Especificações de software claras) combinados com **Agentes de IA** locais (Ollama) ou em nuvem (Gemini/Groq) e Playwright.

O projeto inclui tanto um **Painel Visual Interativo** (React/Vite) quanto um **Framework de Execução Real** de testes e agentes de IA integrados no mesmo repositório.

---

## 🛠️ Tecnologias Utilizadas

*   **[Playwright](https://playwright.dev/):** Ferramenta moderna e rápida para automação de testes web (Chrome, Firefox, Safari).
*   **TypeScript:** Segurança de tipos para os scripts de automação.
*   **BMAD Method:** Metodologia de estruturação baseada em capacidades e fluxos de negócio em vez de Page Objects acoplados a telas.
*   **OpenSpec:** Especificações abertas legíveis por humanos e robôs escritas em Markdown + Gherkin.
*   **AI Agents (.md):** Prompts de Personas de IA que orquestram a geração automática de cenários e código de testes.

---

## 📂 Estrutura do Projeto (Baseada em BMAD)

```text
├── ai-prompts/
│   ├── generate-spec.prompt.md     # Prompt template do Spec Agent
│   └── generate-test.prompt.md     # Prompt template do QA Agent
├── docs/
│   └── agents/
│       ├── Spec_Agent.md           # Persona da IA que cria os cenários
│       └── QA_Automation_Agent.md   # Persona da IA que escreve o código
├── specs/
│   └── domains/
│       └── authentication/
│           └── auth-flow.spec.md   # Especificação OpenSpec (Gherkin)
├── src/
│   ├── domains/
│   │   └── authentication/         # Domínio de Negócio (BMAD)
│   │       ├── auth.capability.ts  # Lógica de negócio (Business Capability)
│   │       ├── auth.fixtures.ts    # Injeção de dependências do Playwright
│   │       └── auth.test.ts        # Suite de testes Playwright
│   ├── shared/
│   │   ├── types/
│   │   │   └── bmad.types.ts       # Tipos fundamentais do BMAD
│   │   └── utils/
│   │       ├── ai-client.ts        # Cliente unificado de IA (Ollama, Gemini, Groq)
│   │       └── data-factory.ts     # Gerador de dados de teste (Factories)
│   └── App.tsx                     # Código do painel visual explicativo (Vite)
├── .env.local                      # Configuração do motor de IA local
├── playwright.config.ts            # Configuração do Playwright
├── package.json                    # Dependências e scripts unificados
└── README.md
```

---

## 🚀 Como Executar o Projeto

### 1. Iniciar o Painel Visual (React + Vite)
O dashboard explicativo roda localmente para consulta dos conceitos do framework:
```bash
npm run dev
```
Acesse no navegador em: **http://localhost:5173**

### 2. Executar os Testes Automatizados (Playwright)
O Playwright está totalmente configurado e testado.
*   **Executar todos os testes via CLI:**
    ```bash
    npm test
    ```
*   **Abrir a interface interativa (Recomendado para Debug):**
    ```bash
    npm run test:ui
    ```
*   **Visualizar o último relatório gerado:**
    ```bash
    npm run test:report
    ```

---

## 🤖 Como Usar os Agentes de IA

Os scripts de IA utilizam as configurações definidas no arquivo `.env.local`. Por padrão, estão apontados para o **Ollama local** (porta `11434` com modelo `llama3`). Caso queira utilizar Gemini ou Groq, basta descomentar e preencher as chaves de API no `.env.local`.

### 1. Geração de Specs (Spec Agent)
Para ler um documento de regra de negócio em markdown e gerar os cenários de teste Gherkin automatizados em `.spec.md`:
```bash
npm run generate:spec -- --domain NomeDoDominio --capability "NomeDaCapacidade" --rule caminho/para/regra.md
```

### 2. Geração de Código de Testes (QA Agent)
Para ler a especificação `.spec.md` gerada e programar automaticamente os testes (criando capabilities, fixtures e testes):
```bash
npm run generate:test -- --spec specs/domains/authentication/auth-flow.spec.md --domain authentication
```
*Nota: O script de geração divide as partes geradas e grava automaticamente nos respectivos arquivos no disco.*