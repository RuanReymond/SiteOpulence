// Forma de pagamento, avisos (crédito/dinheiro), resumo do pedido e mensagem do WhatsApp.
/* ---- pagamento, aviso e resumo do pedido ---- */
const AVISOS = {
  "Crédito/débito": {txt: ["Para pagar no crédito, utilizamos um Link de Pagamento que será enviado após a confirmação do pedido.", "Você pode parcelar em até 12x e pagar diretamente pelo aplicativo do seu banco."], ico: "⚠️", tit: "Atenção:", nota: "O valor total sofre um acréscimo devido às taxas do banco."},
  "Dinheiro": {txt: ["Para pagar em dinheiro, você precisa retirar o produto pessoalmente em nossa loja.", "Por favor, informe se precisará de troco ao retirar o pedido."], ico: "ℹ️", tit: "Importante:", nota: "Esta modalidade não permite envio por motoboy. A retirada deve ser feita presencialmente."}
};
const pagto = () => document.querySelector("[name=p]:checked").value, entrega = () => document.querySelector("[name=e]:checked").value;
const somaTotal = () => sacola.reduce((s, l) => s + l.q * peca(l.id).p, 0);
document.querySelectorAll("[name=p]").forEach(r => r.onchange = () => {
  const din = pagto() === "Dinheiro";
  if (din) document.querySelector("[name=e]").checked = true;
  document.querySelector("[name=e][value^=Entrega]").disabled = din;
  const a = AVISOS[pagto()]; if (!a) return;
  $("avTxt").innerHTML = a.txt.map(t => `<p>${t}</p>`).join("") + `<p class="caixa"><b>${a.ico} ${a.tit}</b> ${a.nota}</p><button class="cta" type="button" id="avOk">Entendi</button>`;
  $("avOk").onclick = () => $("aviso").close();
  $("aviso").showModal();
});
function atualizaZap() {
  const pg = pagto(), troco = $("troco").value.trim();
  const msg = ["Oi! Quero fazer um pedido pelo site:", ...sacola.map(l => { const x = peca(l.id); return `${l.q}x ${x.n} ${x.cor}, tamanho ${l.t}, ${reais(x.p * l.q)}` }),
    `Total: ${reais(somaTotal())} (sem frete)`, `Entrega: ${entrega()}`,
    `Pagamento: ${pg}${pg === "Crédito/débito" ? " (link de pagamento, até 12x, com acréscimo das taxas do banco)" : ""}`,
    ...(pg === "Dinheiro" ? [`Troco: ${troco || "não preciso de troco"}`] : [])].join("\n");
  $("zap").href = `https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;
}
$("continuar").onclick = () => {
  if (!sacola.length) return;
  const pg = pagto();
  $("rItens").innerHTML = sacola.map(l => { const x = peca(l.id); return `<div class="linha" style="--cor:${x.f}"><img src="${RECORTE[x.i]}" alt=""><div>${l.q}x ${x.n}<small>${x.cor}, tamanho ${l.t}</small></div><b>${reais(x.p * l.q)}</b></div>` }).join("");
  $("rEnt").textContent = entrega(); $("rPag").textContent = pg; $("rTotal").textContent = reais(somaTotal());
  const a = AVISOS[pg]; $("rObs").hidden = !a; if (a) $("rObs").innerHTML = `<b>${a.ico} ${a.tit}</b> ${a.nota}`;
  $("troco").hidden = pg !== "Dinheiro"; atualizaZap(); $("resumo").showModal();
};
$("troco").oninput = atualizaZap;
