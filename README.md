# SiteOpulence
Fase protótipo. Site da Opulênciê (streetwear, Manaus).

## Como abrir
Abra `site/index.html` direto no navegador (não precisa de servidor nem de instalação).

## Estrutura
```
SiteOpulence/
├── Opulência — Streetwear Manaus.html   primeiro protótipo (v1), guardado só como histórico
├── site/
│   ├── index.html                       só a estrutura da página (HTML)
│   ├── css/                             visual
│   │   ├── base.css                     cores (variáveis), reset, tipografia, utilitários
│   │   ├── layout.css                   cabeçalho, hero, faixa, "A loja" e rodapé
│   │   ├── catalogo.css                 grade de peças, cartões, tamanhos e filtros
│   │   ├── arara.css                    arara animada
│   │   ├── drop.css                     relógio do próximo drop
│   │   ├── modais.css                   ficha do produto, sacola, avisos e resumo do pedido
│   │   └── responsivo.css               celular e "menos movimento" (carregar por último)
│   ├── js/                              comportamento (a ordem de carregamento importa)
│   │   ├── config.js                    número do WhatsApp
│   │   ├── dados.js                     lista de peças, tamanhos e fotos
│   │   ├── util.js                      funções de apoio ($, reais, peca)
│   │   ├── sacola.js                    sacola e total
│   │   ├── pagamento.js                 Pix/crédito/dinheiro, avisos, resumo e mensagem do WhatsApp
│   │   ├── ficha.js                     tamanhos e pop-up do produto
│   │   ├── catalogo.js                  cartões e filtros
│   │   ├── arara.js                     animação da arara
│   │   ├── drop.js                      contagem regressiva
│   │   └── main.js                      inicialização (carregar por último)
│   └── img/                             fotos de exemplo (não são peças da loja) e recortes sem fundo
└── tools/                               scripts em Python (não fazem parte do site)
    ├── juntar.py                        gera site/opulencie-prototipo.html (tudo num arquivo só)
    ├── recortar.py                      tira o fundo das fotos (precisa de opencv e numpy)
    └── aumentar.py                      aumenta 4x as imagens com IA (Real-ESRGAN; precisa de torch, spandrel e RealESRGAN_x4plus.pth)
```

## Onde mexer
- **Trocar o WhatsApp da loja:** `site/js/config.js`.
- **Peças, preços e fotos:** `site/js/dados.js`.
- **Cores:** variáveis no início de `site/css/base.css`.
- **Textos da página:** `site/index.html`.
- **Formas de pagamento e mensagem do pedido:** `site/js/pagamento.js`.

## Arquivo único para mandar pelo WhatsApp
`python3 tools/juntar.py` junta o HTML, os CSS, os JS e as imagens em `site/opulencie-prototipo.html`.
