/**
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
          password: `WrongPass${attempt}!`,
        });

        if (attempt < maxAttempts) {
          // Ainda não bloqueado — verificar contador
          await expect.soft(page.getByTestId('remaining-attempts'))
            .toContainText(`${maxAttempts - attempt} tentativas restantes`);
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
        await test.step(`Validação: "${error}"`, async () => {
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
      const totpCode = await auth.generateTOTPCode(adminUser.totpSecret || '');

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
        await test.step(`SQL Injection: ${payload.substring(0, 20)}...`, async () => {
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
