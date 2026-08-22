const avaliacoes = [3, 6, 9, 8, 4, 7, 10];

let soma = 0;
let negativas = 0;
let regulares = 0;
let positivas = 0;

let maior = avaliacoes[0];
let menor = avaliacoes[0];

// Percorre o array
for (let i = 0; i < avaliacoes.length; i++) {
    const nota = avaliacoes[i];
    let classificacao;

    // Classificação da avaliação
    if (nota < 5) {
        classificacao = "Avaliação negativa";
        negativas++;
    } else if (nota <= 7) {
        classificacao = "Avaliação regular";
        regulares++;
    } else {
        classificacao = "Avaliação positiva";
        positivas++;
    }

    // Soma das avaliações
    soma += nota;

    // Maior avaliação
    if (nota > maior) {
        maior = nota;
    }

    // Menor avaliação
    if (nota < menor) {
        menor = nota;
    }

    // Exibe os dados da avaliação
    console.log(
        "Posição:", i,
        "| Nota:", nota,
        "| Classificação:", classificacao
    );
}

// Calcula a média
const media = soma / avaliacoes.length;

// Exibe os resultados
console.log("----------------------------");
console.log("Soma das avaliações:", soma);
console.log("Média das avaliações:", media.toFixed(2));
console.log("Avaliações negativas:", negativas);
console.log("Avaliações regulares:", regulares);
console.log("Avaliações positivas:", positivas);
console.log("Maior avaliação:", maior);
console.log("Menor avaliação:", menor);