/**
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
    return `nonexistent.${timestamp}@nowhere.invalid`;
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
      email: `${prefix}.${timestamp}@testplatform.com`,
      password: 'UniquePass@2024!',
      displayName: `Test User ${timestamp}`,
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
      orderId: `ORD-TEST-${Date.now()}`,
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
