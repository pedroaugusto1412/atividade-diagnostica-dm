function calcularInternetRestante(totalContratado, internetUtilizada) {
    return totalContratado - internetUtilizada;
}

const classificarConsumo = (totalContratado, quantidadeRestante) => {
    const percentualRestante = (quantidadeRestante / totalContratado) * 100;

    if (quantidadeRestante <= 0) {
        return "Plano esgotado";
    } else if (percentualRestante > 50) {
        return "Consumo normal";
    } else if (percentualRestante >= 20) {
        return "Atenção ao consumo";
    } else {
        return "Limite próximo do fim";
    }
};

// Exemplo de uso
let totalInternet = 100;
let internetUtilizada = 65;

let internetRestante = calcularInternetRestante(
    totalInternet,
    internetUtilizada
);

let classificacao = classificarConsumo(
    totalInternet,
    internetRestante
);

console.log("Internet contratada:", totalInternet, "GB");
console.log("Internet utilizada:", internetUtilizada, "GB");
console.log("Internet restante:", internetRestante, "GB");
console.log("Classificação:", classificacao);