// Arara animada: cada cabide balança como um pêndulo.
/* ---- arara: cada cabide é um pêndulo com mola ---- */
const CABIDE = '<svg viewBox="0 0 120 74" fill="none" stroke="#c9ccd3" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="M49 16a11 11 0 1 1 13 11q-2 1-2 5v5M60 37 12 68h96z"/></svg>';
const pend = PECAS.filter(x => !x.vendido && x.tipo !== "Kits").map((x, k) => {
  const el = document.createElement("button"); el.className = "peca " + x.i; el.style.setProperty("--cor", x.f); el.setAttribute("aria-label", `Ver ${x.n} ${x.cor}`);
  el.innerHTML = `${CABIDE}<img src="${RECORTE[x.i]}" alt="" draggable="false"><span class="etq mono">${reais(x.p)}</span>`; $("cano").appendChild(el);
  const p = {el, a:(k % 2 ? 7 : -7), v:0, fase:k * 1.3};
  el.onpointermove = e => p.v += Math.max(-14, Math.min(14, e.movementX)) * -.05;
  el.onclick = () => { if (!arrastou) abre(x) };
  return p;
});
const trilho = $("trilho"); let arrastou = false, seg = null, sx = 0, sy = scrollY;
trilho.onpointerdown = e => { arrastou = false; if (e.pointerType === "mouse") seg = {x:e.clientX, s:trilho.scrollLeft} };
addEventListener("pointermove", e => { if (!seg) return; const d = e.clientX - seg.x; if (Math.abs(d) > 6) arrastou = true; trilho.scrollLeft = seg.s - d; pend.forEach(p => p.v += e.movementX * -.02) });
addEventListener("pointerup", () => seg = null);
trilho.addEventListener("scroll", () => { const d = trilho.scrollLeft - sx; sx = trilho.scrollLeft; pend.forEach(p => p.v += Math.max(-30, Math.min(30, d)) * .03) }, {passive:true});
addEventListener("scroll", () => { const d = Math.max(-60, Math.min(60, scrollY - sy)); sy = scrollY; pend.forEach((p, k) => p.v += d * .008 * (k % 2 ? 1 : -1)) }, {passive:true});
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  let antes = 0; requestAnimationFrame(function passo(t) {
    const dt = Math.min(2, (t - antes) / 16.7); antes = t;
    for (const p of pend) { const alvo = Math.sin(t / 1400 + p.fase) * 2; p.v += (alvo - p.a) * .012 * dt; p.v *= Math.pow(.975, dt); p.a = Math.max(-24, Math.min(24, p.a + p.v * dt)); p.el.style.transform = `rotate(${p.a.toFixed(2)}deg)` }
    requestAnimationFrame(passo);
  });
}
