// Inicialização: fecha os pop-ups ao clicar fora ou no X e desenha a sacola. Carregado por último.
document.querySelectorAll("dialog").forEach(d => d.onclick = e => { if (e.target === d || e.target.className === "x") d.close() });
desenhaSacola();
