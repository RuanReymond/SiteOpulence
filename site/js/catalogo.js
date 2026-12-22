// Catálogo: cartões das peças e filtros por tipo.
/* ---- catálogo ---- */
PECAS.forEach(x => {
  const el = document.createElement("article"); el.className = "card" + (x.vendido ? " fora" : ""); el.dataset.tipo = x.tipo; el.style.setProperty("--cor", x.f);
  el.innerHTML = `<button class="img" aria-label="Ver ${x.n} ${x.cor}"><img src="${FOTO[x.i]}" alt=""><span class="badge mono">${x.vendido ? "Vendido" : x.b}</span></button><div class="info"><span>${x.n} ${x.cor}</span><span class="mono">${x.de ? `<s style="color:var(--mut);font-weight:400">${reais(x.de)}</s> ` : ""}${reais(x.p)}</span></div><div class="sizes"></div><button class="add mono" ${x.vendido ? "disabled" : ""}>${x.vendido ? "Vendido" : "Adicionar à sacola"}</button>`;
  tamanhos(el.querySelector(".sizes")); el.querySelector(".img").onclick = () => abre(x);
  const a = el.querySelector(".add"); a.onclick = () => adiciona(x.id, marcado(el.querySelector(".sizes")), a); $("grid").appendChild(el);
});
["Tudo", ...new Set(PECAS.map(x => x.tipo))].forEach((t, k) => {
  const b = document.createElement("button"); b.textContent = t; b.className = k ? "" : "on"; $("filtros").appendChild(b);
  b.onclick = () => { for (const o of $("filtros").children) o.className = o === b ? "on" : ""; for (const c of $("grid").children) c.hidden = k && c.dataset.tipo !== t };
});
