"""Aumenta 4x as imagens de site/img com o Real-ESRGAN (precisa de torch, spandrel, opencv e do arquivo do modelo).
Uso: python tools/aumentar.py caminho/RealESRGAN_x4plus.pth [largura_max]"""
import sys, cv2, numpy as np, torch
from pathlib import Path
from spandrel import ModelLoader
IMG = Path(__file__).resolve().parent.parent / "site/img"
MAX = int(sys.argv[2]) if len(sys.argv) > 2 else 1600
dev = "cuda" if torch.cuda.is_available() else "cpu"
model = ModelLoader().load_from_file(sys.argv[1]).to(dev).eval()

def up(bgr):
    t = torch.from_numpy(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)).permute(2, 0, 1).float().div(255)[None].to(dev)
    with torch.no_grad():
        o = model(t)[0].clamp(0, 1).permute(1, 2, 0).cpu().numpy()
    return cv2.cvtColor((o * 255).round().astype(np.uint8), cv2.COLOR_RGB2BGR)

for f in sorted(IMG.iterdir()):
    if f.suffix not in (".jpeg", ".webp"):
        continue
    im = cv2.imread(str(f), cv2.IMREAD_UNCHANGED)
    h, w = im.shape[:2]
    if w >= MAX:
        print(f.name, "já é grande, pulei"); continue
    if im.shape[2] == 4:  # recorte: aumenta a cor com a IA e a transparência com Lanczos
        cor = up(im[:, :, :3]); a = cv2.resize(im[:, :, 3], cor.shape[1::-1], interpolation=cv2.INTER_LANCZOS4)
        out = np.dstack([cor, a])
    else:
        out = up(im)
    s = min(1, MAX / out.shape[1])
    if s < 1:
        out = cv2.resize(out, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    q = [cv2.IMWRITE_WEBP_QUALITY, 88] if f.suffix == ".webp" else [cv2.IMWRITE_JPEG_QUALITY, 86]
    cv2.imwrite(str(f), out, q)
    print(f.name, f"{w}x{h} -> {out.shape[1]}x{out.shape[0]}")
