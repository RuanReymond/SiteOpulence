// Funções de apoio usadas pelos outros arquivos.
const $ = id => document.getElementById(id), reais = v => "R$ " + v.toFixed(2).replace(".", ","), peca = id => PECAS.find(x => x.id === id);
