# Narcisu's

Site da Narcisu's, marca de catering e decoração de eventos (atividade temporariamente em pausa), feito com [Astro](https://astro.build).

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # resultado em dist/
```

## Estrutura

- `src/pages/index.astro`: a página única (início, sobre nós, portfólio, contactos)
- `src/components/Carousel.astro`: um carrossel por tema do portfólio, com vista ampliada
- `src/data/galeria.json`: temas, ordem das fotografias e textos alternativos
- `src/assets/galeria/<tema>/NN.jpg`: fotografias do portfólio, convertidas para WebP no build

Para acrescentar uma fotografia:

1. Coloque `NN.jpg` na pasta do tema.
2. Aplique a marca de água (uma única vez): `python3 scripts/marca-dagua.py src/assets/galeria/<tema>/NN.jpg` (requer `npm install` e Pillow).
3. Acrescente a entrada correspondente (`file` e `alt`) em `src/data/galeria.json`.

## Publicação

O workflow `.github/workflows/deploy.yml` faz o build e publica no GitHub Pages a cada push para `main`.
Configuração única: **Settings → Pages → Source: GitHub Actions**. O caminho base vem de
`actions/configure-pages`, por isso funciona tanto em `<utilizador>.github.io/<repositório>/`
como num domínio próprio (p. ex. `www.narcisus.pt`, em Settings → Pages → Custom domain).

## Regras

Ver [AGENTS.md](AGENTS.md).
