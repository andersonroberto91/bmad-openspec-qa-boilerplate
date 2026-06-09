/**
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
