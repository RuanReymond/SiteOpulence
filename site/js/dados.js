// Dados das peças (cores, lista de peças, tamanhos e fotos). Na versão final isto vem da planilha/banco da loja.
// Cores reais da loja (estudo do Instagram, 11/12): quase tudo preto, com estampa branca/prata. Variação é de estampa, não de cor.
const SEM = "none";
// Na versão final esta lista vem da planilha da loja.
const PECAS = [
 {id:"kit-drop01", n:"Kit Drop 01", cor:"camiseta + calça + moletom", tipo:"Kits", p:799.9, de:899.7, i:"kit", f:SEM, b:"Kit"},
 {id:"tee-preta", n:"Camiseta oversized", cor:"Preta", tipo:"Camisetas", p:229.9, i:"camiseta", f:SEM, b:"Novo"},
 {id:"cargo-preta", n:"Calça cargo", cor:"Preta", tipo:"Calças", p:349.9, i:"calca", f:SEM, b:"Drop 01"},
 {id:"moletom-preto", n:"Moletom com capuz", cor:"Preto", tipo:"Moletons", p:319.9, i:"moletom", f:SEM, b:"Limitado"},
 {id:"tee-cruz", n:"Camiseta estampa cruz", cor:"Preta", tipo:"Camisetas", p:229.9, i:"camiseta", f:SEM, b:"Peça única", vendido:true}
];
const TAM = ["P","M","G","GG"], FOTO = {kit:"img/kit.jpeg",camiseta:"img/camiseta.jpeg",calca:"img/calca.jpeg",moletom:"img/moletom.jpeg"}, RECORTE = {kit:"img/kit-recorte.webp",camiseta:"img/camiseta-recorte.webp",calca:"img/calca-recorte.webp",moletom:"img/moletom-recorte.webp"};
