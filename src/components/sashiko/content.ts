export const heroImage = 'https://milaarlen.vercel.app/acervo/assets/1796594327931_sashiko-hero-b87502b1-8c4f4c11.webp';
export interface VisualSheet { id: string; category: string; title: string; subtitle: string; level: string; time: string; grid: string; order: string; caution: string; image: string }
export const sheets: VisualSheet[] = [
{ id:'016', category:'Padrão tradicional', title:'Asanoha', subtitle:'Padrão folha de cânhamo', level:'2/3', time:'2 h', grid:'Grade de 2 cm', order:'Borde as horizontais e depois as duas diagonais.', caution:'Deixe uma pequena folga na linha ao mudar de direção.', image:'1796594339352_sashiko-01-asanoha-cd787302-4197032e.webp'},
{ id:'017', category:'Padrão tradicional', title:'Seigaiha', subtitle:'Ondas do mar', level:'2/3', time:'90 min', grid:'Círculos de 4 cm', order:'Comece pelos arcos de cima, uma fileira por vez.', caution:'Use uma tampa como guia, sem desenhar os arcos a olho.', image:'1796594345165_sashiko-02-seigaiha-1d80ec9f-1685b50a.webp'},
{ id:'018', category:'Padrão tradicional', title:'Shippō tsunagi', subtitle:'Sete tesouros entrelaçados', level:'1/3', time:'1 h', grid:'Grade de 3 cm', order:'Mantenha as curvas na mesma direção.', caution:'Diminua os pontos nas mudanças de curva.', image:'1796594350792_sashiko-03-shippo-43a73b04-90464503.webp'},
{ id:'071', category:'Conserto criativo', title:'Joelho desgastado', subtitle:'Remendo pelo avesso', level:'1/3', time:'1 h', grid:'Remendo: +3 cm', order:'Prenda o remendo pelo avesso antes de bordar.', caution:'Reforce uma área maior que o rasgo visível.', image:'1796594356991_sashiko-04-rodilla-85d279e9-5a737e92.webp'},
{ id:'077', category:'Conserto criativo', title:'Um rasgo maior', subtitle:'Camadas de tecido boro', level:'2/3', time:'2 h', grid:'Camadas de retalhos', order:'Sobreponha um retalho grande e outro pequeno e borde os dois.', caution:'Evite usar um tecido mais fino que o da peça.', image:'1796594362534_sashiko-05-boro-2110ed04-b4bae38a.webp'},
{ id:'101', category:'Primeiro projeto', title:'Seu primeiro porta-copos', subtitle:'Um projeto com ondas', level:'1/3', time:'30 min', grid:'Quadrado de 12 cm', order:'Marque, borde e finalize a borda.', caution:'Reserve tecido ao redor do desenho para a bainha.', image:'1796594368364_sashiko-06-posavasos-e350d466-8fcfba40.webp'},
{ id:'053', category:'Hitomezashi', title:'Kakinohanazashi', subtitle:'Flor de caqui', level:'2/3', time:'90 min', grid:'Grade de 1 cm', order:'Alterne as fileiras horizontais e depois as verticais.', caution:'Pular uma fileira impede que o padrão se complete.', image:'1796594374120_sashiko-07-kakinohana-5e7af906-a6a412ab.webp'},
{ id:'009', category:'Primeiros passos', title:'O ponto alinhavo', subtitle:'A base do sashiko', level:'1/3', time:'10 min', grid:'Proporção 3:2', order:'Coloque quatro ou cinco pontos na agulha e puxe com delicadeza.', caution:'Use a grade para manter os pontos do mesmo tamanho.', image:'1796594380350_sashiko-08-puntada-6f1ffc89-a8a9e8c8.webp'},
{ id:'108', category:'Projeto prático', title:'Ecobag bordada', subtitle:'Uma bolsa para o dia a dia', level:'2/3', time:'4 h', grid:'Painel de 20 cm', order:'Borde o painel antes de montar a bolsa.', caution:'Não feche a bolsa antes de terminar o bordado.', image:'1796594385670_sashiko-09-tote-4a38d3ca-2a2fa6db.webp'},
{ id:'015', category:'Primeiros passos', title:'Erros de iniciante', subtitle:'Entenda a causa e ajuste o ponto', level:'1/3', time:'5 min', grid:'Antes de começar', order:'Observe se a linha apertada está franzindo o tecido.', caution:'Acomode o tecido com os dedos ao terminar cada linha.', image:'1796594391438_sashiko-10-errores-31b1ff6a-fe558177.webp'},
];
export const previews = [
{ image:'01-running-stitch.webp', title:'O ponto corrido', category:'Técnica básica' },
{ image:'02-asanoha-pattern.webp', title:'Asanoha', category:'Padrão tradicional' },
{ image:'03-asanoha-template.webp', title:'Asanoha · Folha de cânhamo', category:'Molde para imprimir' },
{ image:'04-visible-mending.webp', title:'Reparando o joelho da calça', category:'Reparo visível' },
{ image:'05-first-coaster.webp', title:'Seu primeiro porta-copos', category:'Projeto artesanal' },
];
export const faqs = [
{ question:'Como recebo o material?', answer:'Depois do pagamento, o link de acesso é enviado ao e-mail usado no checkout. Os PDFs estão em português do Brasil. Confira seu e-mail antes de concluir o pedido.' },
{ question:'É um curso em vídeo?', answer:'Não. É uma coleção de 40 fichas visuais em PDF, em português do Brasil. Você pode imprimir ou consultar no celular enquanto borda. Os padrões incluem moldes em tamanho real.' },
{ question:'Preciso saber costurar ou bordar?', answer:'Não. As fichas iniciais apresentam o ponto alinhavo, os materiais e a marcação da grade antes de você partir para um projeto pequeno.' },
{ question:'Posso imprimir as fichas?', answer:'Sim. Imprima as fichas que quiser consultar e os moldes em tamanho real. As medidas estão em centímetros; imprima em 100% para manter o tamanho original.' },
{ question:'Qual é a diferença entre as versões?', answer:'A Essencial inclui as 40 fichas do Sashiko Certo. A Completa acrescenta 60 padrões avançados, moldes de todos os padrões, plano de 30 dias, guia de cores e diário de projetos para imprimir.' },
{ question:'E se não for para mim?', answer:'A oferta inclui garantia de 7 dias. Nesse prazo, você pode solicitar o reembolso integral.' },
];
