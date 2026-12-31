import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { faqs } from './content';
import { Section, Cta } from './primitives';
export function Faq() {
  return <Section id="faq" eyebrow="DÚVIDAS FREQUENTES" title="Antes de dar o primeiro ponto"><Accordion type="single" collapsible className="faq-list">{faqs.map(faq => <AccordionItem value={faq.question} key={faq.question}><AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger><AccordionContent className="faq-answer">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></Section>;
}
export function Finale() {
  return <><Section id="final" className="final-section" eyebrow="BAIXE. IMPRIMA. COMECE A BORDAR." title="Reserve um tempo para os seus primeiros pontos"><p className="section-description">Comece um projeto pequeno, no seu ritmo.</p><Cta>Quero minhas fichas visuais</Cta></Section><footer><a className="footer-brand" href="#top">SASHIKO CERTO</a><p>40 Fichas Visuais de Bordado Sashiko</p><p>PDFs em português do Brasil · sem envio físico</p><span>© {new Date().getFullYear()} Sashiko Certo. Todos os direitos reservados.</span></footer></>;
}
