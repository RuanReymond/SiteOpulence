// Escolha de tamanho e pop-up de ficha do produto.
/* ---- tamanhos (o M já vem marcado) ---- */
function tamanhos(el) {
  el.innerHTML = TAM.map(t => `<button class="${t === "M" ? "on" : ""}" aria-pressed="${t === "M"}">${t}</button>`).join("");
  el.onclick = e => { if (e.target.tagName === "BUTTON") for (const b of el.children) { b.className = b === e.target ? "on" : ""; b.setAttribute("aria-pressed", b === e.target) } };
}
const marcado = el => el.querySelector(".on").textContent;

/* ---- ficha ---- */
function abre(x) {
  $("ficha").style.setProperty("--cor", x.f); $("fFoto").src = RECORTE[x.i]; $("fFoto").alt = `${x.n} ${x.cor}`;
  $("fNome").textContent = `${x.n} ${x.cor}`; $("fPreco").textContent = reais(x.p) + (x.de ? ` (separado sai ${reais(x.de)})` : ""); tamanhos($("fTam"));
  const b = $("fAdd"); b.disabled = !!x.vendido; b.textContent = x.vendido ? "Vendido" : "Adicionar à sacola";
  b.onclick = () => adiciona(x.id, marcado($("fTam")), b); $("ficha").showModal();
}
