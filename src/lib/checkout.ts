import { z } from 'zod';
export interface OrderBump { id: string; name: string; description: string; priceInCents: number }
export const BASE_PRICE_IN_CENTS = 2700;
export type Edition = "essential" | "complete";
export function editionPrice(edition: Edition): number { return edition === "complete" ? 4700 : 2700; }
// Only confirmed owner-provided add-ons may be enabled here.
export const orderBumps: readonly OrderBump[] = [];
export function calculateTotal(selected: readonly string[], bumps: readonly OrderBump[] = orderBumps, edition: Edition = "essential"): number {
  return editionPrice(edition) + bumps.filter(bump => selected.includes(bump.id)).reduce((sum, bump) => sum + bump.priceInCents, 0);
}
export function formatMoney(cents: number): string { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100); }
export function isValidCpf(input: string): boolean {
  const digits = input.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  for (const length of [9, 10]) {
    let sum = 0;
    for (let i = 0; i < length; i++) sum += Number(digits[i]) * (length + 1 - i);
    const remainder = (sum * 10) % 11;
    if ((remainder === 10 ? 0 : remainder) !== Number(digits[length])) return false;
  }
  return true;
}
export const checkoutSchema = z.object({
  name: z.string().trim().min(3, 'Informe seu nome completo.').refine(value => value.split(/\s+/).length > 1, 'Informe seu nome e sobrenome.'),
  email: z.email('Informe um e-mail válido.'),
  cpf: z.string().refine(isValidCpf, 'Informe um CPF válido.'),
});
export type CheckoutValues = z.infer<typeof checkoutSchema>;
