"""Recorta o fundo das fotos das peças da arara (GrabCut) e salva WebP transparente.
Uso: python tools/recortar.py   (precisa de opencv e numpy)"""
import cv2, numpy as np
from pathlib import Path
IMG = Path(__file__).resolve().parent.parent / "site/img"
# nome: (x, y, largura, altura da peça em fração da foto, giro em graus)
PECAS = {"camiseta": (.11, .03, .80, .90, 0), "calca": (.18, 0, .72, .985, -31), "moletom": (.14, .01, .75, .92, 0)}
# traços que com certeza são fundo, onde o GrabCut erra: (x1, y1, x2, y2, espessura)
FUNDO = {"calca": [(.491, .485, .686, .80, 5)], "moletom": [(.17, .05, .33, .05, 60), (.17, .2, .30, .2, 60), (.16, .32, .20, .32, 40), (.68, .04, .85, .2, 30)]}
for nome, (x, y, w, h, giro) in PECAS.items():
    im = cv2.imread(str(IMG / f"{nome}.jpeg"))
    im = cv2.resize(im, None, fx=3, fy=3, interpolation=cv2.INTER_LANCZOS4)
    H, W = im.shape[:2]
    m, bg, fg = np.zeros((H, W), np.uint8), np.zeros((1, 65)), np.zeros((1, 65))
    cv2.grabCut(im, m, (int(x*W), int(y*H), int(w*W), int(h*H)), bg, fg, 8, cv2.GC_INIT_WITH_RECT)
    if nome in FUNDO:
        for x1, y1, x2, y2, e in FUNDO[nome]:
            cv2.line(m, (int(x1*W), int(y1*H)), (int(x2*W), int(y2*H)), cv2.GC_BGD, e)
        cv2.grabCut(im, m, None, bg, fg, 8, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(a)
    a = np.where(lab == 1 + st[1:, 4].argmax(), 255, 0).astype(np.uint8)
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (5, 5), 0)
    out = cv2.merge([*cv2.split(cv2.convertScaleAbs(im, alpha=1.35, beta=12)), a])
    if giro:
        p = 250
        out = cv2.copyMakeBorder(out, p, p, p, p, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
        h2, w2 = out.shape[:2]
        out = cv2.warpAffine(out, cv2.getRotationMatrix2D((w2/2, h2/2), giro, 1), (w2, h2), flags=cv2.INTER_CUBIC)
    ys, xs = np.where(out[..., 3] > 40)
    out = out[ys.min():ys.max()+1, xs.min():xs.max()+1]
    cv2.imwrite(str(IMG / f"{nome}-recorte.webp"), out, [cv2.IMWRITE_WEBP_QUALITY, 86])
    print(nome, out.shape)
