import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Hero } from '@/components/sashiko/Hero';
import { Pain } from '@/components/sashiko/Story';
import { Ritual, ReferenceSteps, Contents, ReferenceComparison, Method, Editions, CreativeMoment, ReferenceAudience, Inside, ReferenceGuarantee } from '@/components/sashiko/ReferenceSections';
import { Extras } from '@/components/sashiko/Extras';
import type { Edition } from '@/lib/checkout';
import { Sample } from '@/components/sashiko/Sample';
import { Catalog } from '@/components/sashiko/Catalog';
import { Checkout } from '@/components/sashiko/Checkout';
import { Faq, Finale } from '@/components/sashiko/Faq';
import { heroImage } from '@/components/sashiko/content';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Sashiko Certo — 40 Fichas Visuais de Bordado Sashiko' },
    { name: 'description', content: '40 fichas visuais de bordado sashiko em PDF, com padrões japoneses, medidas, moldes e passo a passo. Para imprimir ou consultar no celular.' },
    { property: 'og:title', content: 'Sashiko Certo — 40 Fichas Visuais' },
    { property: 'og:description', content: 'Bordado japonês e conserto criativo, uma ficha de cada vez.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: heroImage },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: heroImage },
  ] }),
  component: Index,
});
function Index() {
  const [edition, setEdition] = useState<Edition>('essential');
  const [today, setToday] = useState('hoje');
  useEffect(() => {
    const update = () => setToday(new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return <div id="top"><div className="date-banner"><span className="banner-dot"/>Oferta válida até hoje, <span data-testid="offer-date">{today}</span></div><main><Hero/><Pain/><Ritual/><ReferenceSteps/><Contents/><Catalog/><Sample/><ReferenceComparison/><Method/><Extras/><Editions onChoose={setEdition}/><CreativeMoment/><ReferenceAudience/><Inside/>{/* Testimonials await authorized owner content. */}<ReferenceGuarantee/><Checkout edition={edition} onEditionChange={setEdition}/><Faq/><Finale/></main></div>;
}
