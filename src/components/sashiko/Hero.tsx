import { Cta, TrustBadges } from './primitives';
import { heroImage } from './content';
export function Hero() {
  return <section className="hero"><div className="hero-inner">
    <div className="brand"><span className="brand-flower" aria-hidden="true">✳</span>SASHIKO <span>CERTO</span></div>
    <p className="eyebrow hero-eyebrow">UM MOMENTO SEU, PONTO POR PONTO</p>
    <h1>Faça seu primeiro bordado japonês — <em>mesmo sem saber costurar ou desenhar.</em></h1>
    <p className="hero-lead">40 fichas visuais de sashiko: pontos simples, padrões japoneses, consertos criativos e presentes feitos à mão.</p>
    <p className="hero-description">O <strong>Sashiko Certo</strong> traz uma ficha por técnica: como marcar a grade, qual linha usar e em que ordem bordar. Abra a ficha, imprima o molde e aproveite um tempo só seu. Sem máquina de costura e sem bastidor.</p>
    <div className="hero-photo"><img src={heroImage} width="1536" height="1024" fetchPriority="high" alt="Fichas visuais de sashiko abertas ao lado de tecido bordado, agulha e linha" /><span className="photo-label">40 FICHAS VISUAIS · PASSO A PASSO</span></div>
    <TrustBadges /><Cta href="#oferta">Conheça as duas versões</Cta>
  </div></section>;
}
