# SiteOpulence
Fase protótipo.

- `Opulência — Streetwear Manaus.html`: primeiro protótipo (v1).
- `site/index.html`: versão com arara animada, sacola e pedido pelo WhatsApp. Abra direto no navegador.
- `site/img/`: fotos de exemplo (não são peças da loja) e os recortes sem fundo usados na arara.
- `python3 tools/juntar.py`: gera `site/opulencie-prototipo.html`, um arquivo único com as imagens embutidas, pra mandar pelo WhatsApp.
- `tools/recortar.py`: tira o fundo das fotos das peças (precisa de opencv e numpy).
- `tools/aumentar.py`: aumenta 4x as imagens de `site/img` com IA (Real-ESRGAN). Precisa de torch, spandrel e do arquivo `RealESRGAN_x4plus.pth`.
