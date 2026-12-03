"""Aplica a marca de água "Narcisu's" (fonte Allura) no canto inferior direito das fotografias.

Uso (a partir da raiz do projeto, depois de `npm install`):
    python3 scripts/marca-dagua.py src/assets/galeria/<tema>/NN.jpg [...]

Atenção: aplicar apenas uma vez a cada fotografia nova; voltar a correr sobre a
mesma imagem duplica a marca.
"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONTE = 'node_modules/@fontsource/allura/files/allura-latin-400-normal.woff'
TEXTO = "Narcisu's"


def marcar(caminho: str) -> None:
    im = Image.open(caminho).convert('RGB')
    w, h = im.size
    tamanho = max(22, int(min(w, h) * 0.075))
    fonte = ImageFont.truetype(FONTE, tamanho)
    x0, y0, x1, y1 = fonte.getbbox(TEXTO)
    margem = int(tamanho * 0.45)
    x = w - (x1 - x0) - margem - x0
    y = h - (y1 - y0) - margem - y0

    sombra = Image.new('L', im.size, 0)
    ImageDraw.Draw(sombra).text((x + 1, y + 1), TEXTO, font=fonte, fill=150)
    sombra = sombra.filter(ImageFilter.GaussianBlur(max(1, tamanho // 14)))
    im.paste((0, 0, 0), mask=sombra.point(lambda v: v * 0.55))

    texto = Image.new('L', im.size, 0)
    ImageDraw.Draw(texto).text((x, y), TEXTO, font=fonte, fill=255)
    im.paste((255, 255, 255), mask=texto.point(lambda v: v * 0.8))

    im.save(caminho, quality=85, optimize=True, progressive=True)


if __name__ == '__main__':
    for f in sys.argv[1:]:
        marcar(f)
        print('marcada:', f)
