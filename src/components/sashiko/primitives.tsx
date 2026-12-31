import { ArrowRight, BadgeCheck, Smartphone, Zap } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
export interface SectionProps extends ComponentProps<'section'> { eyebrow?: string; title: string }
export function Section({ eyebrow, title, children, className, ...props }: SectionProps) {
  return <section className={cn('section', className)} {...props}><div className="section-inner">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="section-title">{title}</h2>{children}</div></section>;
}
export interface CtaProps extends ComponentProps<'a'> {}
export function Cta({ children = 'Quero minhas fichas visuais', className, ...props }: CtaProps) {
  return <a href="#checkout" className={cn('cta', className)} {...props}>{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}
export function TrustBadges() {
  return <div className="trust-badges"><span><BadgeCheck size={15} />Pagamento único</span><span><Zap size={15} />Acesso imediato</span><span><Smartphone size={15} />No seu celular</span></div>;
}
