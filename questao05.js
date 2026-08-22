const aplicativo = {
    nome: "FitLife",
    categoria: "Saúde e exercícios",
    versao: "2.5.1",
    gratuito: false,
    quantidadeDownloads: 12500
};

// Desestruturação do objeto
const {
    nome,
    categoria,
    versao,
    gratuito,
    quantidadeDownloads
} = aplicativo;

// Define o tipo de acesso
let tipoAcesso;

if (gratuito === true) {
    tipoAcesso = "Gratuito";
} else {
    tipoAcesso = "Pago";
}

// Classificação por popularidade
let classificacao;

if (quantidadeDownloads < 1000) {
    classificacao = "Pouco conhecido";
} else if (quantidadeDownloads <= 9999) {
    classificacao = "Em crescimento";
} else {
    classificacao = "Popular";
}

// Exibição dos dados
console.log("Aplicativo:", nome);
console.log("Categoria:", categoria);
console.log("Versão:", versao);
console.log("Quantidade de downloads:", quantidadeDownloads);
console.log("Tipo de acesso:", tipoAcesso);
console.log("Classificação:", classificacao);