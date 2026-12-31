import { describe, expect, it } from 'vitest';
import { calculateTotal, checkoutSchema, isValidCpf } from '@/lib/checkout';
describe('Regras da oferta Sashiko Certo', () => {
  it('cobra R$27 sem adicionais', () => { expect(calculateTotal([])).toBe(2700); });
  it('preserva a versão Completa por R$47', () => { expect(calculateTotal([], [], 'complete')).toBe(4700); });
  it('soma apenas os adicionais selecionados uma vez, ignorando IDs desconhecidos', () => {
    const bumps = [{id:'confirmed',name:'Adicional de teste',description:'Fixture de teste; não é uma oferta real',priceInCents:500}];
    expect(calculateTotal(['confirmed','confirmed','unknown'],bumps)).toBe(3200);
    expect(calculateTotal(['unknown'],bumps)).toBe(2700);
  });
  it('exige nome completo, e-mail e CPF válidos antes de avançar', () => {
    expect(checkoutSchema.safeParse({name:'Ana',email:'invalido',cpf:'11111111111'}).success).toBe(false);
    expect(checkoutSchema.safeParse({name:'Pessoa Teste',email:'teste@example.com',cpf:'52998224725'}).success).toBe(true);
  });
  it('rejeita CPF repetido e dígitos verificadores inválidos', () => {
    expect(isValidCpf('111.111.111-11')).toBe(false);
    expect(isValidCpf('529.982.247-24')).toBe(false);
    expect(isValidCpf('529.982.247-25')).toBe(true);
  });
});
