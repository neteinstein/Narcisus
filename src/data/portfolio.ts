import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/portfolio/*/*.jpg',
  { eager: true },
);

function pick(topic: string, alts: string[]) {
  return alts.map((alt, i) => {
    const key = `../assets/portfolio/${topic}/${String(i + 1).padStart(2, '0')}.jpg`;
    const mod = files[key];
    if (!mod) throw new Error(`Imagem em falta: ${key}`);
    return { src: mod.default, alt };
  });
}

export const topics = [
  {
    id: 'casamentos',
    title: 'Casamentos',
    intro:
      'Cerimónias e mesas de honra pensadas ao pormenor, do altar ao último brinde.',
    images: pick('casamentos', [
      'Mesa dos noivos com arranjo corrido de rosas e lírios brancos',
      'Mesa de honra com cascata de rosas em tons de pêssego',
      'Letras “AMOR” sobre mesa de vidro com arranjos de rosas e tulipas',
      'Arco de cerimónia com tecidos brancos e passadeira floral no jardim',
      'Mesa de honra branca com cortinados e janelas sobre o jardim',
      'Cerimónia ao ar livre com passadeira vermelha e corações coloridos',
      'Mesa de cerimónia civil no jardim, rodeada de vasos com flores',
    ]),
  },
  {
    id: 'decoracao',
    title: 'Decoração & Mesas',
    intro:
      'Centros de mesa, flores naturais e mise-en-place a condizer com cada celebração.',
    images: pick('decoracao', [
      'Centro de mesa alto em taça de vidro com rosas brancas e cor-de-rosa',
      'Mesa redonda com copos âmbar e arranjo floral elevado',
      'Arranjo suspenso de rosas e folhagem sobre mesas brancas',
      'Centro de mesa com rosas laranja, velas e número de mesa',
      'Arranjo de rosas amarelas em taça dourada',
      'Mesas com copos vermelhos e arranjos de rosas vermelhas e brancas',
      'Copo vermelho em relevo e centro de mesa de rosas em taça prateada',
    ]),
  },
  {
    id: 'eventos',
    title: 'Eventos & Sabores',
    intro:
      'Jantares de empresa, festas e os doces da casa, servidos com o mesmo cuidado.',
    images: pick('eventos', [
      'Sala de jantar corporativo com palco iluminado e candelabros',
      'Sala de eventos em luz azul com mesas alinhadas até ao palco',
      'Espumante a ser servido numa fila de taças sob luz azul',
      'Bolo-Rei caseiro com frutas cristalizadas e açúcar em pó',
    ]),
  },
];
