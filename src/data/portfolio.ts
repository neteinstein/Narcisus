import type { ImageMetadata } from 'astro';
import galeria from './galeria.json';

// Imagens otimizadas pelo Astro no build (src/assets/galeria/<tema>/NN.jpg).
const ficheiros = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/galeria/*/*.jpg',
  { eager: true },
);

export const topics = galeria.map((tema) => ({
  ...tema,
  images: tema.images.map(({ file, alt }) => {
    const chave = `../assets/galeria/${tema.id}/${file}`;
    const mod = ficheiros[chave];
    if (!mod) throw new Error(`Imagem em falta: ${chave}`);
    return { src: mod.default, alt };
  }),
}));

export const totalImagens = topics.reduce((n, t) => n + t.images.length, 0);
