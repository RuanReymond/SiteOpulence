"""Junta site/index.html e as imagens num arquivo só, pra mandar pelo WhatsApp. Uso: python3 tools/juntar.py"""
import base64, re
from pathlib import Path
S = Path(__file__).resolve().parent.parent / "site"
tipo = {".jpeg": "image/jpeg", ".webp": "image/webp"}
def embute(m):
    f = S / m[0]
    return f"data:{tipo[f.suffix]};base64," + base64.b64encode(f.read_bytes()).decode()
out = S / "opulencie-prototipo.html"
out.write_text(re.sub(r"img/[\w-]+\.(?:jpeg|webp)", embute, (S / "index.html").read_text()))
print(out, out.stat().st_size // 1024, "KB")
