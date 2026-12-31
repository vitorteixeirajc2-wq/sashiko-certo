import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, LockKeyhole, ArrowRight, Diamond } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { calculateTotal, checkoutSchema, formatMoney, orderBumps, editionPrice, type Edition, type CheckoutValues } from '@/lib/checkout';
import { Section } from './primitives';
export interface CheckoutProps { edition: Edition; onEditionChange: (edition: Edition) => void }
export function Checkout({ edition, onEditionChange }: CheckoutProps) {
  const [method, setMethod] = useState<'pix' | 'card'>('pix');
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutValues>({ resolver: zodResolver(checkoutSchema) });
  const total = calculateTotal(selected, orderBumps, edition);
  return <Section id="checkout" className="checkout-section" eyebrow="SEU PRÓXIMO MOMENTO CRIATIVO" title="Suas fichas, a um passo de você"><p className="section-description">PDFs em português do Brasil · sem envio físico</p><form className="checkout-card" onSubmit={handleSubmit(() => setNotice(true))} noValidate>
    <div className="payment-options" role="group" aria-label="Versão escolhida"><button type="button" aria-pressed={edition === 'essential'} className={cn('payment-option', edition === 'essential' && 'is-selected')} onClick={() => onEditionChange('essential')}>Essencial · R$27</button><button type="button" aria-pressed={edition === 'complete'} className={cn('payment-option', edition === 'complete' && 'is-selected')} onClick={() => onEditionChange('complete')}>Completa · R$47</button></div>
    <div className="checkout-top"><LockKeyhole size={17} /><span>Seus dados para acesso</span><span className="checkout-step">01 / 02</span></div>
    <div className="form-fields">{(['name', 'email', 'cpf'] as const).map(field => <div className="form-field" key={field}><label htmlFor={field}>{field === 'name' ? 'Nome completo' : field === 'email' ? 'E-mail' : 'CPF'}</label><input id={field} {...register(field)} type={field === 'email' ? 'email' : 'text'} autoComplete={field === 'name' ? 'name' : field === 'email' ? 'email' : 'off'} inputMode={field === 'cpf' ? 'numeric' : undefined} placeholder={field === 'name' ? 'Seu nome e sobrenome' : field === 'email' ? 'Onde você receberá suas fichas' : '000.000.000-00'} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `${field}-error` : undefined} />{errors[field] && <span className="field-error" id={`${field}-error`}>{errors[field]?.message}</span>}</div>)}</div>
    <div className="payment-heading"><span>Forma de pagamento</span><span className="checkout-step">02 / 02</span></div><div className="payment-options" role="group" aria-label="Forma de pagamento"><button type="button" aria-pressed={method === 'pix'} className={cn('payment-option', method === 'pix' && 'is-selected')} onClick={() => setMethod('pix')}><Diamond size={19} />Pix</button><button type="button" aria-pressed={method === 'card'} className={cn('payment-option', method === 'card' && 'is-selected')} onClick={() => setMethod('card')}><CreditCard size={19} />Cartão</button></div>
    <p className="payment-detail">{method === 'pix' ? 'Pagamento único via Pix.' : 'Pagamento único no cartão. Os dados serão coletados pelo Pagar.me após a integração.'}</p>
    {orderBumps.map(bump => <label className="bump" key={bump.id}><Checkbox aria-label={`Adicionar ${bump.name}`} checked={selected.includes(bump.id)} onCheckedChange={checked => setSelected(previous => checked === true ? [...previous, bump.id] : previous.filter(id => id !== bump.id))} /><span><strong>{bump.name}</strong><small>{bump.description}</small></span><b>{formatMoney(bump.priceInCents)}</b></label>)}
    <div className="order-summary"><div><span>Sashiko Certo · {edition === "complete" ? "Completa" : "Essencial"}</span><b>{formatMoney(editionPrice(edition))}</b></div>{orderBumps.filter(bump => selected.includes(bump.id)).map(bump => <div key={bump.id}><span>{bump.name}</span><b>{formatMoney(bump.priceInCents)}</b></div>)}<div className="order-total"><span>Total</span><strong aria-live="polite" data-testid="checkout-total">{formatMoney(total)}</strong></div></div>
    <button className="cta checkout-submit" type="submit">Quero acesso imediato<ArrowRight size={18} /></button><p className="checkout-disclaimer" role="status">{notice ? 'Nenhuma cobrança foi realizada. O pagamento aguarda a integração com Pagar.me.' : 'Checkout demonstrativo. Nenhuma cobrança será realizada nesta prévia.'}</p><p className="checkout-secure"><LockKeyhole size={13} />Pagamento único · Garantia de 7 dias</p>
  </form></Section>;
}
