/**
 * @capability Authentication Business Capability
 * @domain Authentication
 * @pattern BMAD Business Capability (não Page Object puro)
 * @description Encapsula TODAS as ações de negócio do domínio de Autenticação.
 *              A UI é um detalhe de implementação — o que importa é a CAPACIDADE de negócio.
 */

import { Page } from '@playwright/test';
import * as OTPAuth from 'otpauth';
import type {
  UserCredentials,
  AuthResult,
  OAuthProvider,
  OAuthUserProfile,
  RememberMeOptions,
} from '../../shared/types/bmad.types';

export class AuthenticationCapability {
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
    await this.page.route(`**/api/v1/auth/oauth/${provider}/callback`, async route => {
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
