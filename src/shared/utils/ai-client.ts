/**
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
    const templatePath = path.join(process.cwd(), 'ai-prompts', `${templateName}.prompt.md`);
    let template = fs.readFileSync(templatePath, 'utf-8');
    
    for (const [key, value] of Object.entries(vars)) {
      template = template.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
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

    console.log(`🤖 Spec Agent gerando spec para: ${options.domain}/${options.capability}`);
    const result = await this.strategy.generateCompletion(prompt, this.config);
    
    // Salva o arquivo gerado
    const outputPath = path.join(
      process.cwd(),
      'specs/domains',
      options.domain.toLowerCase(),
      `${options.capability.toLowerCase().replace(/\s+/g, '-')}.spec.md`
    );
    
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, result, 'utf-8');
    
    console.log(`✅ Spec gerada: ${outputPath}`);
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

    console.log(`🤖 QA Agent gerando teste para: ${options.domainName}`);
    const result = await this.strategy.generateCompletion(prompt, this.config);
    
    fs.mkdirSync(path.dirname(options.targetPath), { recursive: true });
    fs.writeFileSync(options.targetPath, result, 'utf-8');
    
    console.log(`✅ Teste gerado: ${options.targetPath}`);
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

// ─── CLI Runner ──────────────────────────────────────────────────────────────
if (require.main === module || (process.argv[1] && (process.argv[1].endsWith('ai-client.ts') || process.argv[1].endsWith('ai-client.js')))) {
  const args = process.argv.slice(2);
  const command = args[0];

  const getArg = (name: string): string => {
    const idx = args.indexOf(name);
    return idx !== -1 && args[idx + 1] ? args[idx + 1] : '';
  };

  const client = createAIClient();

  if (command === 'generate-spec') {
    const domain = getArg('--domain');
    const capability = getArg('--capability');
    const rulePath = getArg('--rule');

    if (!domain || !capability || !rulePath) {
      console.error('Erro: argumentos --domain, --capability e --rule são obrigatórios.');
      process.exit(1);
    }

    if (!fs.existsSync(rulePath)) {
      console.error(`Erro: Arquivo de regras não encontrado em ${rulePath}`);
      process.exit(1);
    }

    const businessRule = fs.readFileSync(rulePath, 'utf-8');

    client.generateSpec({
      domain,
      capability,
      valueStream: '',
      businessRule,
    }).catch(err => {
      console.error('Erro ao gerar spec:', err);
      process.exit(1);
    });
  } else if (command === 'generate-test') {
    const specPath = getArg('--spec');
    const domainName = getArg('--domain');

    if (!specPath || !domainName) {
      console.error('Erro: argumentos --spec e --domain são obrigatórios.');
      process.exit(1);
    }

    if (!fs.existsSync(specPath)) {
      console.error(`Erro: Arquivo spec não encontrado em ${specPath}`);
      process.exit(1);
    }

    const targetPath = path.join(process.cwd(), 'src/domains', domainName.toLowerCase(), `${domainName.toLowerCase()}.test.ts`);

    client.generateTest({
      specPath,
      domainName,
      targetPath,
    }).then(async (result) => {
      console.log('Analisando arquivos gerados pelo agente...');
      const fileMarkers = Array.from(result.matchAll(/\/\/ === FILE:\s*([^\s]+)\s*===\r?\n([\s\S]*?)(?=\/\/ === FILE:|$)/g));
      let count = 0;
      
      for (const match of fileMarkers) {
        const filePath = match[1];
        let fileContent = match[2].trim();
        
        if (fileContent.startsWith('```typescript')) {
          fileContent = fileContent.replace(/^```typescript\r?\n/, '').replace(/\r?\n```$/, '');
        } else if (fileContent.startsWith('```ts')) {
          fileContent = fileContent.replace(/^```ts\r?\n/, '').replace(/\r?\n```$/, '');
        } else if (fileContent.startsWith('```')) {
          fileContent = fileContent.replace(/^```\r?\n/, '').replace(/\r?\n```$/, '');
        }
        
        const absoluteFilePath = path.join(process.cwd(), filePath);
        fs.mkdirSync(path.dirname(absoluteFilePath), { recursive: true });
        fs.writeFileSync(absoluteFilePath, fileContent, 'utf-8');
        console.log(`  -> Extraído e gravado: ${filePath}`);
        count++;
      }
      
      if (count === 0) {
        console.log('Nenhum marcador de arquivo múltiplo encontrado. Gravando o arquivo único de teste...');
      } else {
        console.log(`Sucesso! ${count} arquivos foram extraídos e salvos.`);
      }
    }).catch(err => {
      console.error('Erro ao gerar teste:', err);
      process.exit(1);
    });
  } else if (command === 'review-test') {
    console.log('Review agent is not implemented yet.');
  } else {
    console.log('Comando desconhecido. Use: generate-spec ou generate-test');
  }
}

