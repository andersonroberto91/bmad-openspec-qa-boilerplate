/**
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
