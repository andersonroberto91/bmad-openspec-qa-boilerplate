import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Carrega variáveis de ambiente baseado no ambiente atual
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'local'}` });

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
