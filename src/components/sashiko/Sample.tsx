import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Section } from './primitives';
import { previews } from './content';
export function Sample() {
  const [active, setActive] = useState(0);
  const preview = previews[active] ?? previews[0];
  if (!preview) return null;
  return <Section id="amostra" className="sample-section" eyebrow="DO TECIDO AO BORDADO" title="Abra a ficha. Veja o caminho."><p className="section-description">Um ponto simples. Uma grade marcada. Uma ficha para acompanhar.</p><div className="sample-frame"><div className="sample-heading"><span>{preview.category}</span><span>PDF · PT-BR</span></div><img src={`https://milaarlen.vercel.app/acervo-previews/pt-br/${preview.image}`} loading="lazy" width="720" height="1020" alt={`Página de amostra: ${preview.title}`} /></div><div className="sample-controls"><button aria-label="Ficha anterior" disabled={active === 0} onClick={() => setActive(active - 1)}><ArrowLeft size={18} /></button><span aria-live="polite">{active + 1} / {previews.length} · {preview.title}</span><button aria-label="Próxima ficha" disabled={active === previews.length - 1} onClick={() => setActive(active + 1)}><ArrowRight size={18} /></button></div><p className="footnote">Amostras ilustrativas de páginas do PDF. Use os arquivos originais para imprimir em tamanho real.</p></Section>;
}
