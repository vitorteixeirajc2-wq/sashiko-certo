import { Section } from './primitives';
import { sheets, type VisualSheet } from './content';
export interface SheetCardProps { sheet: VisualSheet }
function SheetCard({ sheet }: SheetCardProps) {
  return <article className="sheet-card"><img src={`https://milaarlen.vercel.app/acervo/assets/${sheet.image}`} width="640" height="480" loading="lazy" alt={`${sheet.title} — ${sheet.subtitle}`} /><div className="sheet-body"><div className="sheet-category"><span>FICHA {sheet.id}</span><span>{sheet.category}</span></div><h3>{sheet.title}</h3><p className="sheet-subtitle">{sheet.subtitle}</p><div className="sheet-metrics"><span>NÍVEL<b>{sheet.level}</b></span><span>TEMPO<b>{sheet.time}</b></span><span>MARCAÇÃO<b>{sheet.grid}</b></span></div><p className="sheet-instruction"><strong>ORDEM DO BORDADO</strong>{sheet.order}</p><p className="sheet-caution"><strong>CUIDADO COM</strong>{sheet.caution}</p><p className="sheet-footer">Molde em tamanho real incluído no PDF</p></div></article>;
}
export function Catalog() {
  return <Section id="catalogo" eyebrow="UMA FICHA PARA CADA NOVO PONTO" title="Veja 10 fichas por dentro"><p className="section-description">Resultado final, nível, tempo estimado, medidas da grade, ordem do bordado e um erro comum para evitar.</p><div className="catalog-grid">{sheets.map(sheet => <SheetCard key={sheet.id} sheet={sheet} />)}</div><p className="footnote">Medidas em centímetros. Imprima os moldes em 100% para manter o tamanho original.</p></Section>;
}
