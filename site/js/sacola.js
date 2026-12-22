// Sacola: itens, total e gravação no navegador (localStorage).
/* ---- sacola ---- */
let sacola = [];
try { sacola = JSON.parse(localStorage.getItem("sacola") || "[]").filter(l => peca(l.id)) } catch {}
function desenhaSacola() {
  try { localStorage.setItem("sacola", JSON.stringify(sacola)) } catch {}
  const qtd = sacola.reduce((s, l) => s + l.q, 0), total = sacola.reduce((s, l) => s + l.q * peca(l.id).p, 0);
  $("n").textContent = qtd; $("total").textContent = reais(total);
  $("itens").innerHTML = sacola.map((l, k) => { const x = peca(l.id); return `<div class="linha" style="--cor:${x.f}"><img src="${RECORTE[x.i]}" alt=""><div>${l.q}x ${x.n}<small>${x.cor}, tamanho ${l.t}</small>${reais(x.p * l.q)}</div><button data-k="${k}" aria-label="Tirar ${x.n}">×</button></div>` }).join("") || '<p class="vazio">Sacola vazia. Escolhe uma peça na arara.</p>';
  $("continuar").disabled = !qtd;
}
function adiciona(id, t, botao) {
  const l = sacola.find(l => l.id === id && l.t === t); l ? l.q++ : sacola.push({id, t, q:1});
  desenhaSacola(); botao.textContent = "Adicionado ✓"; setTimeout(() => botao.textContent = "Adicionar à sacola", 1200);
}
$("itens").onclick = e => { const b = e.target.closest("[data-k]"); if (b) { sacola.splice(+b.dataset.k, 1); desenhaSacola() } };
document.querySelectorAll("[name=e]").forEach(r => r.onchange = desenhaSacola);
$("abreSacola").onclick = () => $("sacola").showModal();
