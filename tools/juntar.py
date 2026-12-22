"""Junta site/index.html, os CSS, os JS e as imagens num arquivo só, pra mandar pelo WhatsApp.
Uso: python3 tools/juntar.py  ->  gera site/opulencie-prototipo.html"""
import base64, re
from pathlib import Path

S = Path(__file__).resolve().parent.parent / "site"
tipo = {".jpeg": "image/jpeg", ".webp": "image/webp"}

def embute(m):  # troca img/arquivo.ext pelas bytes da imagem (data URI)
    f = S / m[0]
    return f"data:{tipo[f.suffix]};base64," + base64.b64encode(f.read_bytes()).decode()

def inline_css(m):  # o CSS fica em css/, então ../img/ vira img/ ao ir pra dentro do HTML
    return "<style>\n" + (S / m[1]).read_text(encoding="utf-8").replace("../img/", "img/") + "</style>"

def inline_js(m):
    return "<script>\n" + (S / m[1]).read_text(encoding="utf-8") + "</script>"

html = (S / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="(css/[\w.-]+\.css)">', inline_css, html)
html = re.sub(r'<script src="(js/[\w.-]+\.js)"></script>', inline_js, html)
html = re.sub(r"img/[\w-]+\.(?:jpeg|webp)", embute, html)

out = S / "opulencie-prototipo.html"
out.write_text(html, encoding="utf-8")
print(out, out.stat().st_size // 1024, "KB")
